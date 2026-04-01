from fastapi import APIRouter, HTTPException, Header
from models.schemas import GroceryItemCreate, GroceryItemUpdate, ConsumptionLog
from db.supabase_client import supabase
from datetime import date
from typing import Optional

router = APIRouter(prefix="/fridge", tags=["fridge"])

def get_user(token: str):
    try:
        user = supabase.auth.get_user(token)
        return user.user.id
    except:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

@router.post("/items")
async def add_item(item: GroceryItemCreate, authorization: Optional[str] = Header(None)):
    token = authorization.replace("Bearer ", "")
    user = supabase.auth.get_user(token)
    user_id = user.user.id
    
    insert_data = {
        "name": item.name,
        "expiry_date": str(item.expiry_date),
        "user_id": user_id
    }
    
    if item.category: insert_data["category"] = item.category
    if item.quantity is not None: insert_data["quantity"] = item.quantity
    if item.unit: insert_data["unit"] = item.unit
    if item.purchase_date: insert_data["purchase_date"] = str(item.purchase_date)

    res = supabase.table("grocery_items").insert(insert_data).execute()
    return {"message": "Item added", "item": res.data[0]}

@router.get("/items")
async def get_items(authorization: Optional[str] = Header(None)):
    token = authorization.replace("Bearer ", "")
    user_id = get_user(token)
    res = supabase.table("grocery_items")\
        .select("*")\
        .eq("user_id", user_id)\
        .eq("is_consumed", False)\
        .order("expiry_date")\
        .execute()
    today = date.today()
    items = []
    for item in res.data:
        expiry = date.fromisoformat(item["expiry_date"])
        item["days_until_expiry"] = (expiry - today).days
        item["urgency"] = (
            "expired" if item["days_until_expiry"] < 0 else
            "critical" if item["days_until_expiry"] <= 2 else
            "warning" if item["days_until_expiry"] <= 5 else
            "ok"
        )
        items.append(item)
    return {"items": items}

@router.get("/items/expiring")
async def get_expiring(days: int = 3, authorization: Optional[str] = Header(None)):
    token = authorization.replace("Bearer ", "")
    user_id = get_user(token)
    res = supabase.table("grocery_items")\
        .select("*")\
        .eq("user_id", user_id)\
        .eq("is_consumed", False)\
        .order("expiry_date")\
        .execute()
    today = date.today()
    expiring = []
    for item in res.data:
        expiry = date.fromisoformat(item["expiry_date"])
        days_left = (expiry - today).days
        if days_left <= days:
            item["days_until_expiry"] = days_left
            expiring.append(item)
    return {"expiring_soon": expiring, "count": len(expiring)}

@router.patch("/items/{item_id}")
async def update_item(item_id: str, update: GroceryItemUpdate, authorization: Optional[str] = Header(None)):
    token = authorization.replace("Bearer ", "")
    user_id = get_user(token)
    data = {k: v for k, v in update.model_dump().items() if v is not None}
    if "expiry_date" in data:
        data["expiry_date"] = str(data["expiry_date"])
    res = supabase.table("grocery_items")\
        .update(data)\
        .eq("id", item_id)\
        .eq("user_id", user_id)\
        .execute()
    return {"message": "Item updated", "item": res.data[0]}

@router.delete("/items/{item_id}")
async def delete_item(item_id: str, authorization: Optional[str] = Header(None)):
    token = authorization.replace("Bearer ", "")
    user_id = get_user(token)
    
    # 1. Get the item details before deleting to sync with community
    item_res = supabase.table("grocery_items")\
        .select("name")\
        .eq("id", item_id)\
        .eq("user_id", user_id)\
        .execute()
    
    if item_res.data:
        item_name = item_res.data[0]["name"]
        # Clean name from [ON THE WAY] if present
        clean_name = item_name.replace("[ON THE WAY] ", "")
        
        # 2. Delete from fridge
        supabase.table("grocery_items")\
            .delete()\
            .eq("id", item_id)\
            .eq("user_id", user_id)\
            .execute()
        
        # 3. Proactively cleanup community market for this item name
        # (Assuming the user wants any listing with this name removed if they delete the inventory source)
        supabase.table("community_listings")\
            .delete()\
            .eq("name", clean_name)\
            .execute()

    return {"message": "Item deleted and market synced"}

@router.post("/consume")
async def log_consumption(log: ConsumptionLog, authorization: Optional[str] = Header(None)):
    token = authorization.replace("Bearer ", "")
    user_id = get_user(token)
    supabase.table("consumption_logs").insert({
        "user_id": user_id,
        "item_id": log.item_id,
        "quantity_consumed": log.quantity_consumed,
        "was_wasted": log.was_wasted
    }).execute()
    supabase.table("grocery_items")\
        .update({"is_consumed": True})\
        .eq("id", log.item_id)\
        .execute()
    return {"message": "Consumption logged"}

@router.get("/suggestions")
def get_suggestions():
    items = supabase.table("grocery_items").select("*").execute().data

    suggestions = []

    for item in items:
        if item.get("expiry_date"):
            suggestions.append({
                "item": item["name"],
                "suggestion": f"Use {item['name']} in a quick recipe today"
            })

    return suggestions
