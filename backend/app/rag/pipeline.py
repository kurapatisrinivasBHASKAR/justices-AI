import os
from langchain_community.document_loaders import TextLoader, DirectoryLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

VECTOR_STORE_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "vector_store")
KNOWLEDGE_BASE_PATH = os.path.join(os.path.dirname(__file__), "..", "..", "knowledge_base")

# Initialize embeddings
embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")

def initialize_vector_store():
    # Initialize Chroma persistent vector store
    vectorstore = Chroma(
        embedding_function=embeddings,
        persist_directory=VECTOR_STORE_PATH
    )
    
    # Check if vector store already has data
    existing_docs = vectorstore.get()
    if len(existing_docs.get('ids', [])) > 0:
        print("Loaded Chroma vector store from local storage.")
        return vectorstore
    
    # Otherwise, load from knowledge base
    print("Initializing Chroma index from knowledge base...")
    os.makedirs(KNOWLEDGE_BASE_PATH, exist_ok=True)
    loader = DirectoryLoader(KNOWLEDGE_BASE_PATH, glob="**/*.txt", loader_cls=TextLoader)
    documents = loader.load()
    
    if not documents:
        print("No documents found in knowledge base. Creating an empty Chroma index.")
        from langchain_core.documents import Document
        documents = [Document(page_content="Empty KB", metadata={"source": "none"})]
        
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    texts = text_splitter.split_documents(documents)
    
    # Add texts to the persistent store
    vectorstore.add_documents(texts)
    
    return vectorstore

# Global vector store instance
vectorstore = initialize_vector_store()

def retrieve_context(query: str, k: int = 3):
    """
    Retrieve top k relevant documents for the query.
    """
    docs = vectorstore.similarity_search(query, k=k)
    return docs
