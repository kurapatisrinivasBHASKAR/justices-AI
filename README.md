# ⚖️ Justice AI

> **Your Intelligent Indian Legal Assistant**

Justice AI is an AI-powered legal assistant that helps users understand Indian laws, legal rights, government procedures, and legal documents in simple language. It uses Retrieval-Augmented Generation (RAG) to provide accurate, context-aware answers with source citations.

**Disclaimer:** Justice AI is intended for educational and informational purposes only. It does not replace professional legal advice from a qualified lawyer.

## Project Structure

- `frontend/`: React + Vite + Tailwind CSS application providing a ChatGPT-style modern UI.
- `backend/`: FastAPI backend handling API requests, RAG pipeline with LangChain & FAISS, and LLM integration via Ollama.

## Setup Instructions

### Prerequisites

1.  **Node.js**: For running the frontend.
2.  **Python 3.10+**: For the backend.
3.  **Ollama**: Install [Ollama](https://ollama.com/) and run a local model:
    ```bash
    ollama run llama3.1
    ```
4.  **MongoDB**: Ensure MongoDB is running locally on the default port `27017`, or update the `MONGO_URI` in `backend/.env`.

### 1. Backend Setup

Open a terminal and navigate to the `backend` directory:

```bash
cd backend
python -m venv .venv

# Activate virtual environment
# On Windows:
.\.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn app.main:app --reload
```

The backend API will run at `http://localhost:8000`.

### 2. Frontend Setup

Open another terminal and navigate to the `frontend` directory:

```bash
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

The frontend will run at `http://localhost:5173`.

## Features

*   **AI Legal Chatbot**: Chat with an AI model fine-tuned for legal context via RAG.
*   **Action Plan**: Get actionable steps tailored to your specific situation (e.g., how to report a UPI scam).
*   **Modern UI**: Beautiful Blue + Gold theme, responsive design, and smooth animations using Framer Motion.
*   **Source Citations**: AI responses include citations back to the provided legal knowledge base.
