import os
import shutil
from fastapi import APIRouter, UploadFile, File, HTTPException
from langchain_community.document_loaders import PyPDFLoader, TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.messages import SystemMessage, HumanMessage
from ..rag.pipeline import vectorstore
from ..chatbot.llm import llm
from ..database.sqlite import add_uploaded_document, get_all_uploaded_documents, delete_uploaded_document

router = APIRouter()

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "..", "knowledge_base", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

EXPLANATION_PROMPT = """
You are Justice AI, an expert legal assistant.
Analyze the following document content. 
If the document is NOT related to law or legal matters, reply exactly with:
"I am an justice ai assitant i can only answer based on law"

If the document IS related to law, provide a structured explanation in Markdown.
Structure your response exactly like this:
## Document Overview
(Brief summary of what this document is)

## Key Legal Points
- Point 1
- Point 2

## Applicable Laws / Sections
(List any mentioned acts or sections)

Document Content:
{content}
"""

@router.get("/upload/documents")
async def get_documents():
    docs = get_all_uploaded_documents()
    return {"documents": docs}

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith(('.pdf', '.txt')):
        raise HTTPException(status_code=400, detail="Only PDF and TXT files are supported.")
        
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Extract text based on file type
    try:
        if file.filename.endswith('.pdf'):
            loader = PyPDFLoader(file_path)
        else:
            loader = TextLoader(file_path, encoding='utf-8')
            
        documents = loader.load()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error reading file: {str(e)}")
        
    # Split text for ChromaDB
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    texts = text_splitter.split_documents(documents)
    
    # Store in ChromaDB
    try:
        vectorstore.add_documents(texts)
    except Exception as e:
        print("Error saving to ChromaDB:", e)
        # Continue even if Chroma fails so we can still provide the summary
        
    # Generate structured explanation
    full_text = " ".join([doc.page_content for doc in documents])
    preview_text = full_text[:3000]
    
    messages = [
        SystemMessage(content=EXPLANATION_PROMPT.format(content=preview_text))
    ]
    
    try:
        explanation = llm.invoke(messages).content
        
        # Check fallback
        if "i am an justice ai assitant i can only answer based on law" in explanation.lower():
            explanation = "I am an justice ai assitant i can only answer based on law"
            
    except Exception as e:
        explanation = f"Could not generate explanation: {str(e)}"
        
    # Save to SQLite
    add_uploaded_document(file.filename, explanation)
        
    return {
        "filename": file.filename,
        "explanation": explanation,
        "status": "success"
    }

@router.delete("/upload/{filename}")
async def delete_document(filename: str):
    file_path = os.path.join(UPLOAD_DIR, filename)
    if os.path.exists(file_path):
        os.remove(file_path)
        
    # Delete from DB even if file is missing physically
    delete_uploaded_document(filename)
    return {"status": "deleted"}

