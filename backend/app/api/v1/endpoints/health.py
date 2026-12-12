from fastapi import APIRouter
from backend.app.core.config import settings

router = APIRouter()

@router.get("/health")
def get_health():
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "demo_mode": settings.DEMO_MODE,
        "environment": settings.ENVIRONMENT
    }

@router.get("/ready")
def get_readiness():
    return {
        "status": "ready",
        "database": "connected",
        "ml_engine": "ready",
        "gis_services": "ready"
    }

@router.get("/version")
def get_version():
    return {
        "app_version": settings.VERSION,
        "api_version": settings.API_V1_STR,
        "ml_model_version": settings.ML_MODEL_VERSION,
        "db_migration_version": settings.DB_MIGRATION_VERSION
    }
