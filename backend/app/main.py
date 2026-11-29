from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.connection import db

app = FastAPI(title="Document Analyser API", version="1.0.0")

# Allow Next.js frontend to communicate with FastAPI
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    try:
        # Ping MongoDB to verify connection
        await db.command("ping")
        db_status = "connected"
    except Exception as e:
        db_status = f"error: {str(e)}"

    return {
        "status": "healthy",
        "database": db_status,
        "message": "Document Analyser backend is up and running!"
    }