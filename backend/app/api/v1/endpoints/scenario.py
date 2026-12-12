from fastapi import APIRouter
from backend.app.schemas.schemas import ScenarioRequest
from ml.prediction.forecasting import ForecastingEngine

router = APIRouter()

@router.post("/scenario/simulate")
def simulate_scenario(req: ScenarioRequest):
    """
    Executes what-if scenario simulation for exploration budget shifts,
    capacity expansions, and demand growth adjustments.
    """
    forecast_res = ForecastingEngine.forecast_shortfall(
        production_modifier_pct=req.production_modifier_pct,
        demand_modifier_pct=req.demand_modifier_pct,
        expanded_capacity_mt=req.expanded_capacity_mt
    )

    baseline = ForecastingEngine.forecast_shortfall(0.0, 0.0, 0.0)

    return {
        "scenario_parameters": {
            "production_modifier_pct": req.production_modifier_pct,
            "demand_modifier_pct": req.demand_modifier_pct,
            "expanded_capacity_mt": req.expanded_capacity_mt,
            "exploration_budget_m_usd": req.exploration_budget_m_usd
        },
        "baseline_summary": baseline["summary"],
        "scenario_summary": forecast_res["summary"],
        "timeline_comparison": [
            {
                "year": f["year"],
                "baseline_shortfall_mt": b["shortfall"],
                "scenario_shortfall_mt": f["shortfall"],
                "shortfall_reduction_mt": round(b["shortfall"] - f["shortfall"], 2),
                "scenario_risk_level": f["risk_level"]
            }
            for b, f in zip(baseline["forecast"], forecast_res["forecast"])
        ],
        "disclaimer": "Scenario Simulation — Not an Official Forecast"
    }
