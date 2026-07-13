from pydantic import BaseModel
from typing import List, Optional

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None
    history: List[ChatMessage] = []

class Citation(BaseModel):
    source: str
    content: str

class ActionPlanStep(BaseModel):
    step: str
    description: str

class ChatResponse(BaseModel):
    reply: str
    session_id: Optional[str] = None
    action_plan: List[str] = []
    citations: List[Citation] = []
