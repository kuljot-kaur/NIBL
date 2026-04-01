import asyncio
from db.supabase_client import supabase

async def test_insert():
    try:
        res = supabase.table("community_listings").insert({}).execute()
        print("Success! inserted {}. Row:", res.data)
    except Exception as e:
        print("Failed inserting {}:", e)

if __name__ == "__main__":
    asyncio.run(test_insert())
