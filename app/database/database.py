from app.config import DATABASE_URL
from sqlalchemy import create_engine
from app.config import DATABASE_URL

def connect_db():
    print(f"connecting to: database")
    
    
    
engine = create_engine(DATABASE_URL, echo=True)