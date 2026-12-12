from fastapi import APIRouter
from ml.prediction.forecasting import ForecastingEngine

router = APIRouter()

@router.get("/demand/forecast")
def get_demand_forecast():
    forecast_data = ForecastingEngine.forecast_shortfall()
    demand_timeline = [
        {"year": item["year"], "demand_mt": item["demand"], "risk_level": item["risk_level"]}
        for item in forecast_data["forecast"]
    ]
    return {
        "unit": "Million Tonnes (Mt)",
        "national_steel_target_year": 2030,
        "steel_target_capacity_mtpa": 300.0,
        "forecast": demand_timeline
    }
