import sqlite3
import os
from datetime import datetime
import uuid

# SQLite database file path
DB_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "justiceai.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    c = conn.cursor()
    # Create chat_sessions table
    c.execute('''
        CREATE TABLE IF NOT EXISTS chat_sessions (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    # Create chat_messages table
    c.execute('''
        CREATE TABLE IF NOT EXISTS chat_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT NOT NULL,
            role TEXT NOT NULL,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(session_id) REFERENCES chat_sessions(id) ON DELETE CASCADE
        )
    ''')
    # Create uploaded_documents table
    c.execute('''
        CREATE TABLE IF NOT EXISTS uploaded_documents (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL UNIQUE,
            explanation TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    # Create bookmarks table
    c.execute('''
        CREATE TABLE IF NOT EXISTS bookmarks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

# Initialize the DB tables if they don't exist
init_db()

def create_session(title: str) -> str:
    session_id = str(uuid.uuid4())
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("INSERT INTO chat_sessions (id, title, created_at) VALUES (?, ?, ?)", 
              (session_id, title, datetime.now()))
    conn.commit()
    conn.close()
    return session_id

def add_message(session_id: str, role: str, content: str):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("INSERT INTO chat_messages (session_id, role, content, created_at) VALUES (?, ?, ?, ?)",
              (session_id, role, content, datetime.now()))
    conn.commit()
    conn.close()

def get_all_sessions():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM chat_sessions ORDER BY created_at DESC")
    sessions = c.fetchall()
    conn.close()
    return [dict(s) for s in sessions]

def get_session_messages(session_id: str):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM chat_messages WHERE session_id = ? ORDER BY created_at ASC", (session_id,))
    messages = c.fetchall()
    conn.close()
    return [dict(m) for m in messages]

def add_uploaded_document(filename: str, explanation: str):
    conn = get_db_connection()
    c = conn.cursor()
    try:
        c.execute("INSERT INTO uploaded_documents (filename, explanation, created_at) VALUES (?, ?, ?)",
                  (filename, explanation, datetime.now()))
        conn.commit()
    except sqlite3.IntegrityError:
        pass
    finally:
        conn.close()

def get_all_uploaded_documents():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM uploaded_documents ORDER BY created_at DESC")
    docs = c.fetchall()
    conn.close()
    return [dict(d) for d in docs]

def delete_uploaded_document(filename: str):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("DELETE FROM uploaded_documents WHERE filename = ?", (filename,))
    conn.commit()
    conn.close()

def add_bookmark(content: str):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("INSERT INTO bookmarks (content, created_at) VALUES (?, ?)", (content, datetime.now()))
    bookmark_id = c.lastrowid
    conn.commit()
    conn.close()
    return bookmark_id

def get_all_bookmarks():
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("SELECT * FROM bookmarks ORDER BY created_at DESC")
    bookmarks = c.fetchall()
    conn.close()
    return [dict(b) for b in bookmarks]

def delete_bookmark(bookmark_id: int):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute("DELETE FROM bookmarks WHERE id = ?", (bookmark_id,))
    conn.commit()
    conn.close()
