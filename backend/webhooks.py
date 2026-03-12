from fastapi import APIRouter, Header, HTTPException
from typing import Dict, Any
import os

router = APIRouter(prefix="/api/webhooks", tags=["webhooks"])

ZAPIER_SECRET = os.getenv("ZAPIER_WEBHOOK_SECRET")

@router.post("/zapier")
async def zapier_handler(payload: Dict[str, Any], x_zapier_secret: str = Header(None)):
    """
    Handles triggers from Zapier.
    Example: When a movie is added to a watchlist, Zapier might trigger this 
    after checking JustWatch for streaming availability.
    """
    if x_zapier_secret != ZAPIER_SECRET:
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    # Logic to update user notification table in Supabase
    print(f"Received Zapier update: {payload}")
    return {"status": "success"}
