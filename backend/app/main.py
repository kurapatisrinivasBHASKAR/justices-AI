from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import chat, upload, history, bookmarks

app = FastAPI(
    title="Justice AI",
    description="Your Intelligent Indian Legal Assistant",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat.router, prefix="/api")
app.include_router(upload.router, prefix="/api")
app.include_router(history.router, prefix="/api")
app.include_router(bookmarks.router, prefix="/api")

@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "Justice AI Backend is running."}
