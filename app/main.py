from fastapi import FastAPI
from app.api.v1.router import apiRouter
from app.database.database import connect_db
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://aifirstcrmhcp.netlify.app",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    connect_db()

app.include_router(apiRouter, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "Hello World"}