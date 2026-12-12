from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.db.database import get_db
from backend.app.db.models import Mine, GeologicalZone, ProspectivityResult
from ml.prediction.forecasting import ForecastingEngine

router = APIRouter()

@router.get("/dashboard/summary")
def get_dashboard_summary(db: Session = Depends(get_db)):
    mines = db.query(Mine).all()
    zones = db.query(GeologicalZone).all()
    p_results = db.query(ProspectivityResult).all()
    
    total_mines = len(mines)
    total_current_prod = sum(m.production_mt for m in mines)
    
    high_potential_zones = sum(1 for p in p_results if p.score >= 60.0)
    avg_confidence = round(sum(p.confidence for p in p_results) / len(p_results), 1) if p_results else 88.0
    
    forecast_info = ForecastingEngine.forecast_shortfall()
    shortfall_summary = forecast_info["summary"]
    
    return {
        "kpis": {
            "total_known_mines": total_mines,
            "high_potential_zones": high_potential_zones,
            "total_exploration_area_sqkm": 14250.0,
            "current_annual_production_mt": round(total_current_prod, 2),
            "forecast_demand_2030_mt": forecast_info["forecast"][-1]["demand"],
            "expected_5yr_shortfall_mt": shortfall_summary["total_5yr_shortfall_mt"],
            "ai_model_confidence_pct": avg_confidence,
            "data_quality_score_pct": 92.5
        },
        "shortfall_risk_level": shortfall_summary["peak_risk_level"],
        "active_ai_model": "Random Forest Prospectivity v2.4-hybrid",
        "demo_mode": True
    }
