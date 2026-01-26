from fastapi import FastAPI
from app.api import endpoints
from app.core.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    version="2.0.0",
    description="Microservice for Credit Risk Analysis using Qdrant Cloud & Gemini"
)

app.include_router(endpoints.router, prefix="/api/v1")

@app.get("/health")
async def health_check():
    return {"status": "operational", "mode": "cloud_connected"}

# To Run: uvicorn app.main:app --reload