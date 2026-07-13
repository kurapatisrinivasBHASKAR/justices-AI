from fastapi import APIRouter, HTTPException
from ..models.schemas import ChatRequest, ChatResponse, ActionPlanStep, Citation
from ..chatbot.llm import generate_response
from ..database.sqlite import create_session, add_message

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    try:
        session_id = request.session_id
        if not session_id:
            # Create a new session with a title derived from the first message
            title = request.message[:30] + "..." if len(request.message) > 30 else request.message
            session_id = create_session(title)

        # Log user message
        add_message(session_id, "user", request.message)

        # Generate response using LLM
        response = await generate_response(request.message, request.history)
        
        # Log assistant message
        add_message(session_id, "assistant", response.reply)
        
        # Attach session_id to response so frontend can maintain state
        response.session_id = session_id

        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
