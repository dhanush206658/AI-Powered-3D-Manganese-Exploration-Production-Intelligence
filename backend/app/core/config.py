import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "MANGANEX 3D — AI & Space Tech Manganese Intelligence"
    API_V1_STR: str = "/api/v1"
    VERSION: str = "1.0.0"
    ML_MODEL_VERSION: str = "v2.4-hybrid-demo"
    DB_MIGRATION_VERSION: str = "v1.0.2"
    
    # Environment mode
    DEMO_MODE: bool = True
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", "development")
    
    # Database configuration (PostgreSQL/PostGIS or SQLite fallback for 1-click execution)
    POSTGRES_USER: str = os.getenv("POSTGRES_USER", "manganex")
    POSTGRES_PASSWORD: str = os.getenv("POSTGRES_PASSWORD", "manganex_pass")
    POSTGRES_SERVER: str = os.getenv("POSTGRES_SERVER", "localhost")
    POSTGRES_PORT: str = os.getenv("POSTGRES_PORT", "5432")
    POSTGRES_DB: str = os.getenv("POSTGRES_DB", "manganex_db")
    
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL",
        "sqlite:///./manganex_demo.db" # Standalone fallback
    )
    
    # CORS Origins
    BACKEND_CORS_ORIGINS: list = ["*"]

    class Config:
        case_sensitive = True

settings = Settings()
