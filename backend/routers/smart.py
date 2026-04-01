from fastapi import APIRouter, Header
from db.supabase_client import supabase
from datetime import date
from typing import Optional

router = APIRouter(prefix="/smart", tags=["Smart AI"])

def get_user_id(token: str):
    try:
        user = supabase.auth.get_user(token)
        return user.user.id
    except:
        return None

# ── RECIPE DATABASE ──────────────────────────
RECIPE_DB = [
    {
        "name": "Emergency Stir-Fry",
        "description": "Quick wok toss with whatever's dying in your fridge. Soy sauce fixes everything.",
        "prep_time": "15 min",
        "matches": ["spinach", "tomato", "carrot", "onion", "pepper", "vegetable"],
        "icon": "wok"
    },
    {
        "name": "Rescue Smoothie Bowl",
        "description": "Blend expiring fruits with yogurt. Top with anything crunchy.",
        "prep_time": "5 min",
        "matches": ["banana", "apple", "mango", "berry", "yogurt", "milk"],
        "icon": "blender"
    },
    {
        "name": "Fridge Clearer Pasta",
        "description": "Boil pasta, sauté everything expiring, toss together. Chef's kiss.",
        "prep_time": "20 min",
        "matches": ["tomato", "chicken", "spinach", "cheese", "cream", "mushroom"],
        "icon": "restaurant"
    },
    {
        "name": "One-Pot Dal Rescue",
        "description": "Throw in lentils, expiring veggies, and spices. Let it simmer.",
        "prep_time": "30 min",
        "matches": ["tomato", "onion", "spinach", "potato", "carrot", "rice"],
        "icon": "soup_kitchen"
    },
    {
        "name": "Egg-ceptional Omelette",
        "description": "Crack eggs, dump in veggies, fold. Breakfast saved.",
        "prep_time": "10 min",
        "matches": ["egg", "cheese", "tomato", "onion", "spinach", "mushroom"],
        "icon": "egg_alt"
    },
    {
        "name": "Paneer Tikka Wrap",
        "description": "Grill paneer with expiring veggies. Wrap in bread. Devour.",
        "prep_time": "20 min",
        "matches": ["paneer", "pepper", "onion", "tomato", "yogurt", "bread"],
        "icon": "kebab_dining"
    },
    {
        "name": "Banana Bread Emergency",
        "description": "Those brown bananas aren't trash — they're banana bread.",
        "prep_time": "45 min",
        "matches": ["banana", "egg", "milk", "yogurt", "bread"],
        "icon": "bakery_dining"
    },
]

# ── STORE PRODUCTS FOR AUTO-BASKET ───────────
STORE_PRODUCTS = {
    "dairy": [
        {"name": "Organic Butter 200g", "price": 55, "reason": "Pairs with bread & eggs"},
        {"name": "Fresh Cream 200ml", "price": 45, "reason": "Make a pasta sauce"},
    ],
    "produce": [
        {"name": "Garlic Bulb", "price": 15, "reason": "Flavor base for stir-fry"},
        {"name": "Fresh Coriander", "price": 10, "reason": "Garnish for dal & curry"},
    ],
    "meat": [
        {"name": "Ginger Paste 100g", "price": 25, "reason": "Marinate your protein"},
        {"name": "Soy Sauce 200ml", "price": 65, "reason": "Quick stir-fry sauce"},
    ],
    "bakery": [
        {"name": "Peanut Butter 250g", "price": 120, "reason": "Spread on toast"},
        {"name": "Jam (Mixed Fruit)", "price": 85, "reason": "Complete your breakfast"},
    ],
    "grains": [
        {"name": "Ghee 200ml", "price": 110, "reason": "Cook perfect rice & roti"},
        {"name": "Cumin Seeds 50g", "price": 30, "reason": "Temper your dal"},
    ],
}

# ─────────────────────────────────────────────
# 1. DYNAMIC RECIPE SUGGESTIONS
# ─────────────────────────────────────────────
@router.get("/recipes")
async def get_recipes(authorization: Optional[str] = Header(None)):
    fridge_items = []
    if authorization:
        try:
            token = authorization.replace("Bearer ", "")
            uid = get_user_id(token)
            if uid:
                res = supabase.table("grocery_items") \
                    .select("*").eq("user_id", uid) \
                    .eq("is_consumed", False).order("expiry_date").execute()
                fridge_items = res.data or []
        except Exception as e:
            print(f"Recipe fetch err: {e}")

    today = date.today()
    recipes = []
    for recipe in RECIPE_DB:
        # Group matched items by name to avoid repetition
        matches_by_name = {}
        for fi in fridge_items:
            name_lower = fi["name"].lower()
            for kw in recipe["matches"]:
                if kw in name_lower:
                    exp = date.fromisoformat(fi["expiry_date"])
                    dl = (exp - today).days
                    urgency = "critical" if dl <= 1 else "warning" if dl <= 3 else "ok"
                    
                    # Normalize name for grouping (remove [ON THE WAY] and lowercase)
                    norm_name = fi["name"].replace("[ON THE WAY] ", "").lower().strip()
                    
                    if norm_name not in matches_by_name:
                        matches_by_name[norm_name] = {
                            "name": fi["name"].replace("[ON THE WAY] ", ""),
                            "count": 0,
                            "days_left": dl,
                            "urgency": urgency
                        }
                    
                    matches_by_name[norm_name]["count"] += 1
                    # Keep the most urgent expiry
                    if dl < matches_by_name[norm_name]["days_left"]:
                        matches_by_name[norm_name]["days_left"] = dl
                        matches_by_name[norm_name]["urgency"] = urgency
                    break
        
        matched = list(matches_by_name.values())
        if matched:
            recipes.append({**recipe, "matched_items": matched, "match_count": len(matched),
                            "urgency_score": sum(1 for m in matched if m["urgency"] in ["critical","warning"])})

    recipes.sort(key=lambda r: r["urgency_score"], reverse=True)
    if not recipes:
        recipes = [{**r, "matched_items": [], "match_count": 0, "urgency_score": 0} for r in RECIPE_DB[:3]]
    return {"recipes": recipes[:5]}

# ─────────────────────────────────────────────
# 2. REAL-TIME ALERTS
# ─────────────────────────────────────────────
@router.get("/alerts")
async def get_alerts(authorization: Optional[str] = Header(None)):
    alerts = []
    if authorization:
        try:
            token = authorization.replace("Bearer ", "")
            uid = get_user_id(token)
            if uid:
                res = supabase.table("grocery_items") \
                    .select("*").eq("user_id", uid) \
                    .eq("is_consumed", False).order("expiry_date").execute()
                today = date.today()
                for item in (res.data or []):
                    exp = date.fromisoformat(item["expiry_date"])
                    dl = (exp - today).days
                    if dl <= 0:
                        alerts.append({"id": f"exp-{item['id']}", "type": "expired", "severity": "critical",
                                       "icon": "delete_forever", "title": f"{item['name']} has expired!",
                                       "message": "Share on Community Market or discard.", "action": "community"})
                    elif dl <= 1:
                        alerts.append({"id": f"crit-{item['id']}", "type": "expiring", "severity": "critical",
                                       "icon": "warning", "title": f"{item['name']} expires today!",
                                       "message": f"Only ~{dl*24}h left. Use or share now.", "action": "fridge"})
                    elif dl <= 3:
                        alerts.append({"id": f"warn-{item['id']}", "type": "expiring", "severity": "warning",
                                       "icon": "schedule", "title": f"{item['name']} — {dl} days left",
                                       "message": "Plan a recipe this week.", "action": "fridge"})
                    
                    if "[ON THE WAY]" in item.get("name", ""):
                        alerts.append({"id": f"otw-{item['id']}", "type": "claim", "severity": "info",
                                       "icon": "local_shipping", "title": f"{item['name'].replace('[ON THE WAY] ', '')} Claimed!",
                                       "message": "Protocol engaged. Item is on the way to your inventory.", "action": "fridge"})
        except Exception as e:
            print(f"Alert fridge err: {e}")

    try:
        community = supabase.table("community_listings") \
            .select("*").eq("status", "available").execute()
        high = [i for i in (community.data or []) if i.get("urgency") == "HIGH"]
        if high:
            alerts.append({"id": "community-high", "type": "community", "severity": "info",
                           "icon": "groups", "title": f"{len(high)} high-urgency items nearby",
                           "message": f"Claim {high[0]['name']} before it expires!", "action": "community"})
    except Exception as e:
        print(f"Alert community err: {e}")

    sev = {"critical": 0, "warning": 1, "info": 2}
    alerts.sort(key=lambda a: sev.get(a["severity"], 3))
    return {"alerts": alerts, "count": len(alerts)}

# ─────────────────────────────────────────────
# 3. AUTO-BASKET
# ─────────────────────────────────────────────
@router.get("/auto-basket")
async def get_auto_basket(authorization: Optional[str] = Header(None)):
    basket, fridge_items, total_savings = [], [], 0
    summary = "Login to get personalized basket recommendations."

    if authorization:
        try:
            token = authorization.replace("Bearer ", "")
            uid = get_user_id(token)
            if uid:
                res = supabase.table("grocery_items") \
                    .select("*").eq("user_id", uid) \
                    .eq("is_consumed", False).order("expiry_date").execute()
                fridge_items = res.data or []
        except Exception as e:
            print(f"Basket err: {e}")

    if fridge_items:
        today = date.today()
        expiring = [i for i in fridge_items if (date.fromisoformat(i["expiry_date"]) - today).days <= 3]
        cats = set((i.get("category") or "other").lower() for i in fridge_items)

        for cat in cats:
            if cat in STORE_PRODUCTS:
                for p in STORE_PRODUCTS[cat][:2]:
                    orig = int(p["price"] * 1.4)
                    sv = orig - p["price"]
                    total_savings += sv
                    basket.append({**p, "original_price": orig, "savings": sv, "category": cat})

        if expiring:
            names = [i["name"] for i in expiring[:3]]
            summary = f"You have {', '.join(names)} expiring soon. We added items to help you use them!"
        else:
            summary = "Your fridge is healthy! Here are complementary items for your inventory."
    else:
        for cat in ["dairy", "produce"]:
            for p in STORE_PRODUCTS[cat]:
                orig = int(p["price"] * 1.4)
                total_savings += orig - p["price"]
                basket.append({**p, "original_price": orig, "savings": orig - p["price"], "category": cat})

    return {"items": basket, "summary": summary,
            "total_price": sum(i["price"] for i in basket), "total_savings": total_savings}
