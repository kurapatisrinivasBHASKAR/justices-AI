from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any
from ..database.sqlite import add_bookmark, get_all_bookmarks, delete_bookmark

router = APIRouter()

class BookmarkRequest(BaseModel):
    content: str

@router.get("/bookmarks")
async def fetch_bookmarks():
    try:
        bookmarks = get_all_bookmarks()
        return {"bookmarks": bookmarks}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/bookmarks")
async def create_bookmark(request: BookmarkRequest):
    try:
        bookmark_id = add_bookmark(request.content)
        return {"id": bookmark_id, "status": "success"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/bookmarks/{bookmark_id}")
async def remove_bookmark(bookmark_id: int):
    try:
        delete_bookmark(bookmark_id)
        return {"status": "deleted"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
