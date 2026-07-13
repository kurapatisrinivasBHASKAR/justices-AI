from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from ..database.sqlite import get_all_sessions, get_session_messages

router = APIRouter()

@router.get("/history")
async def fetch_history():
    try:
        sessions = get_all_sessions()
        return {"sessions": sessions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history/{session_id}")
async def fetch_session(session_id: str):
    try:
        messages = get_session_messages(session_id)
        if not messages:
            raise HTTPException(status_code=404, detail="Session not found")
        return {"messages": messages}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
