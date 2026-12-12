from fastapi import APIRouter
from ml.prediction.forecasting import ForecastingEngine

router = APIRouter()

@router.get("/shortfall")
def get_shortfall_analysis():
    forecast_data = ForecastingEngine.forecast_shortfall()
    return {
        "formula": "Shortfall = Forecast Demand - Forecast Production",
        "unit": "Million Tonnes (Mt)",
        "summary": forecast_data["summary"],
        "timeline": forecast_data["forecast"],
        "historical": forecast_data["historical"]
    }
