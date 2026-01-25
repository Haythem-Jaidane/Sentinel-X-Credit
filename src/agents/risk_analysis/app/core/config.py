from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Risk Service"
    ENVIRONMENT: str = "development"
    
    # Secrets (Must be loaded from .env or Docker)
    GOOGLE_API_KEY: str
    QDRANT_URL: str
    QDRANT_API_KEY: str | None = None
    COLLECTION_NAME: str = "credit_risk_v1"
    
    # ✅ NEW SYNTAX: Replaces 'class Config'
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"  # Keeps Docker happy if extra variables exist
    )

settings = Settings()