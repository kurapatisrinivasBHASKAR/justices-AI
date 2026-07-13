import json
from langchain_ollama import ChatOllama
from langchain_core.messages import HumanMessage, SystemMessage
from ..models.schemas import ChatResponse, Citation

# Initialize Ollama LLM
# Ensure Ollama is running locally with the qwen2.5:0.5b model
llm = ChatOllama(model="qwen2.5:0.5b", temperature=0.2)

SYSTEM_PROMPT = """
You are Justice AI, an intelligent Indian Legal Assistant.

Your purpose is to answer legal questions STRICTLY based on the following topics:
- Consumer Rights: Know your rights as a consumer and learn how to file complaints.
- Cyber Crime: Guidance on reporting online fraud, UPI scams, and digital harassment.
- Traffic Rules: Understand traffic violations, challans, and your rights during stops.
- Employment Laws: Information on workplace rights, PF, gratuity, and termination rules.
- Property Laws: Navigate rental agreements, tenant rights, and property disputes.
- Legal Documents: Simple explanations of common legal notices and procedures.
- Court Information: Learn about different courts and their jurisdictions.
- More Topics: Explore our full library of Indian legal resources.

CRITICAL RULE: If the user asks a question that is NOT related to Indian Law or the topics above, you MUST NOT provide any information. Instead, you MUST reply exactly with this phrase:
"i am an justice ai assitant i can only answer based on law"

If the question is related to the allowed legal topics, you must provide your response in the following JSON format strictly:
{{
    "reply": "Your explanation of the legal issue and relevant laws in simple terms. Use markdown formatting.",
    "action_plan": [
        "Step 1: Immediate action to take.",
        "Step 2: Where to complain or register."
    ]
}}

Guidelines for legal answers:
1. Do not hallucinate. Provide accurate, basic Indian legal information based on your training.
2. Include a disclaimer at the end of the `reply` that this is for educational purposes only.
3. Do not output anything outside of the JSON structure.
"""

async def generate_response(message: str, history: list) -> ChatResponse:
    # RAG is completely disabled for general chat.
    messages = [SystemMessage(content=SYSTEM_PROMPT)]
    
    # Add history
    for chat in history:
        # Pydantic model might be dict or object depending on FastAPI passing
        role = chat.role if hasattr(chat, 'role') else chat.get('role', 'user')
        content = chat.content if hasattr(chat, 'content') else chat.get('content', '')
        if role == "user":
            messages.append(HumanMessage(content=content))
        else:
            messages.append(SystemMessage(content=content))
    
    messages.append(HumanMessage(content=message))
    
    # Generate response
    response_content = llm.invoke(messages).content
    
    # Check for strict fallback
    if "i am an justice ai assitant i can only answer based on law" in response_content.lower():
        return ChatResponse(
            reply="i am an justice ai assitant i can only answer based on law",
            action_plan=[],
            citations=[]
        )
    
    # Parse JSON
    try:
        start_idx = response_content.find('{')
        end_idx = response_content.rfind('}') + 1
        
        if start_idx != -1 and end_idx != 0:
            json_str = response_content[start_idx:end_idx]
            parsed = json.loads(json_str)
            reply = parsed.get("reply", "I'm sorry, I couldn't generate a proper response.")
            action_plan = parsed.get("action_plan", [])
        else:
            reply = response_content
            action_plan = []
        
    except Exception as e:
        reply = "I'm sorry, I couldn't parse the response correctly. Error: " + str(e)
        action_plan = []
        
    return ChatResponse(
        reply=reply,
        action_plan=action_plan,
        citations=[]
    )
