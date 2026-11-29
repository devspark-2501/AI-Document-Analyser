import os
from pymongo import AsyncMongoClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "document_analyser")

# Initialize the async MongoDB client
client = AsyncMongoClient(MONGODB_URI)
db = client[DATABASE_NAME]

def get_database():
    return db