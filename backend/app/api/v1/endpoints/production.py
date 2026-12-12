from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.db.database import get_db
from backend.app.db.models import ProductionRecord, Mine
from ml.prediction.forecasting import ForecastingEngine

router = APIRouter()

@router.get("/production")
def get_production_records(db: Session = Depends(get_db)):
    records = db.query(ProductionRecord).all()
    output = []
    for r in records:
        mine = db.query(Mine).filter(Mine.id == r.mine_id).first()
        output.append({
            "id": r.id,
            "mine_id": r.mine_id,
            "mine_name": mine.name if mine else "Unknown Mine",
            "region": mine.region if mine else "Unknown Region",
            "year": r.year,
            "production_mt": r.production_mt,
            "capacity_mt": r.capacity_mt
        })
    return output

@router.get("/production/forecast")
def get_production_forecast():
    forecast_data = ForecastingEngine.forecast_shortfall()
    return forecast_data
