from fastapi import FastAPI
from app.api import endpoints
from app.core.config import settings
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="2.0.0",
    description="Microservice for Credit Risk Analysis using Qdrant Cloud & Gemini"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all frontends (dev mode only)
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (POST, GET, etc.)
    allow_headers=["*"],
)

app.include_router(endpoints.router, prefix="/api/v1")

@app.get("/health")
async def health_check():
    return {"status": "operational", "mode": "cloud_connected"}

# To Run: uvicorn app.main:app --reload