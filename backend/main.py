from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.auth import router as auth_router
from routers.fridge import router as fridge_router
from routers.community import router as community_router
from routers.smart import router as smart_router

app = FastAPI(title="Zero Waste Ecosystem API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(fridge_router)
app.include_router(community_router)
app.include_router(smart_router)

@app.get("/")
def root():
    return {"message": "Zero Waste Ecosystem API is running"}
