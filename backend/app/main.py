from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.core.config import settings
from backend.app.db.database import engine, Base, SessionLocal
from backend.app.db.seed import seed_database
from backend.app.api.v1.endpoints import (
    health, mines, geology, prospectivity,
    production, demand, shortfall, exploration,
    dashboard, scenario, ai, data
)

# Ensure DB tables exist & seed data is loaded immediately
Base.metadata.create_all(bind=engine)
_init_db = SessionLocal()
try:
    seed_database(_init_db)
finally:
    _init_db.close()

@asynccontextmanager
async def lifespan(app: FastAPI):
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    version=settings.VERSION,
    description="Full-stack AI & Satellite Intelligence Platform for Manganese Exploration & Production Planning",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers under /api/v1
api_prefix = settings.API_V1_STR

app.include_router(health.router, prefix=api_prefix, tags=["Health & System"])
app.include_router(mines.router, prefix=api_prefix, tags=["Mines"])
app.include_router(geology.router, prefix=api_prefix, tags=["Geology & Terrain"])
app.include_router(prospectivity.router, prefix=api_prefix, tags=["AI Prospectivity"])
app.include_router(production.router, prefix=api_prefix, tags=["Production"])
app.include_router(demand.router, prefix=api_prefix, tags=["Demand"])
app.include_router(shortfall.router, prefix=api_prefix, tags=["Shortfall Intelligence"])
app.include_router(exploration.router, prefix=api_prefix, tags=["Exploration Priorities"])
app.include_router(dashboard.router, prefix=api_prefix, tags=["Dashboard Summary"])
app.include_router(scenario.router, prefix=api_prefix, tags=["What-If Scenarios"])
app.include_router(ai.router, prefix=api_prefix, tags=["AI & Copilot"])
app.include_router(data.router, prefix=api_prefix, tags=["Data Management"])

@app.get("/")
def root():
    return {
        "title": "MANGANEX 3D Platform API",
        "version": settings.VERSION,
        "docs": f"{settings.API_V1_STR}/docs",
        "health": f"{settings.API_V1_STR}/health"
    }
