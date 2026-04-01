from pydantic import BaseModel
from typing import Optional
from datetime import date

class UserRegister(BaseModel):
    email: str
    password: str
    name: str
    household_size: Optional[int] = 1

class UserLogin(BaseModel):
    email: str
    password: str

class GroceryItemCreate(BaseModel):
    name: str
    category: Optional[str] = None
    quantity: Optional[float] = None
    unit: Optional[str] = None
    purchase_date: Optional[date] = None
    expiry_date: date

class GroceryItemUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    quantity: Optional[float] = None
    unit: Optional[str] = None
    expiry_date: Optional[date] = None
    is_consumed: Optional[bool] = None

class ConsumptionLog(BaseModel):
    item_id: str
    quantity_consumed: float
    was_wasted: bool = False
