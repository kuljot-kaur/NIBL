from fastapi import APIRouter, HTTPException
from models.schemas import UserRegister, UserLogin
from db.supabase_client import supabase
from datetime import date, timedelta

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register")
async def register(user: UserRegister):
    try:
        res = supabase.auth.sign_up({
            "email": user.email,
            "password": user.password
        })
        if res.user:
            user_id = res.user.id
            
            # Try creating profile
            try:
                supabase.table("profiles").insert({
                    "id": user_id,
                    "name": user.name,
                    "household_size": user.household_size
                }).execute()
            except Exception as profile_error:
                print(f"Skipping profile creation due to RLS: {profile_error}")
            
            # Auto-seed grocery items for the new user
            today = date.today()
            seed_items = [
                {"user_id": user_id, "name": "Whole Milk (1L)", "category": "Dairy", "quantity": 1, "unit": "L", "expiry_date": str(today + timedelta(days=1))},
                {"user_id": user_id, "name": "Tomatoes", "category": "Produce", "quantity": 6, "unit": "pcs", "expiry_date": str(today + timedelta(days=2))},
                {"user_id": user_id, "name": "Greek Yogurt", "category": "Dairy", "quantity": 4, "unit": "cups", "expiry_date": str(today + timedelta(days=1))},
                {"user_id": user_id, "name": "Chicken Breast", "category": "Meat", "quantity": 500, "unit": "g", "expiry_date": str(today + timedelta(days=1))},
                {"user_id": user_id, "name": "Spinach", "category": "Produce", "quantity": 1, "unit": "bunch", "expiry_date": str(today + timedelta(days=3))},
                {"user_id": user_id, "name": "Brown Rice", "category": "Grains", "quantity": 2, "unit": "kg", "expiry_date": str(today + timedelta(days=30))},
                {"user_id": user_id, "name": "Eggs", "category": "Dairy", "quantity": 12, "unit": "pcs", "expiry_date": str(today + timedelta(days=5))},
                {"user_id": user_id, "name": "Sourdough Bread", "category": "Bakery", "quantity": 1, "unit": "loaf", "expiry_date": str(today)},
            ]
            
            try:
                supabase.table("grocery_items").insert(seed_items).execute()
                print(f"Seeded {len(seed_items)} grocery items for user {user_id}")
            except Exception as seed_error:
                print(f"Skipping grocery seed: {seed_error}")
                
        return {"message": "Registration successful", "user_id": res.user.id}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/login")
async def login(user: UserLogin):
    try:
        res = supabase.auth.sign_in_with_password({
            "email": user.email,
            "password": user.password
        })
        return {
            "access_token": res.session.access_token,
            "user_id": res.user.id
        }
    except Exception as e:
        raise HTTPException(status_code=401, detail="Invalid credentials")
