import numpy as np
from typing import Dict, Any, List

class ForecastingEngine:
    """
    Time-Series Forecasting and Supply-Demand Shortfall Intelligence Engine for Manganese.
    Predicts 1-year, 3-year, and 5-year production and national steel demand trends.
    """

    # Baseline historical production in Million Tonnes (Mt) per annum for India's Manganese Sector
    HISTORICAL_DATA = [
        {"year": 2020, "production": 2.38, "demand": 2.85, "imports": 0.47},
        {"year": 2021, "production": 2.52, "demand": 3.10, "imports": 0.58},
        {"year": 2022, "production": 2.70, "demand": 3.42, "imports": 0.72},
        {"year": 2023, "production": 2.84, "demand": 3.75, "imports": 0.91},
        {"year": 2024, "production": 3.02, "demand": 4.10, "imports": 1.08},
        {"year": 2025, "production": 3.18, "demand": 4.50, "imports": 1.32}
    ]

    @staticmethod
    def forecast_shortfall(
        production_modifier_pct: float = 0.0,
        demand_modifier_pct: float = 0.0,
        expanded_capacity_mt: float = 0.0
    ) -> Dict[str, Any]:
        """
        Generates 5-year production and demand outlook with optional scenario modifications.
        Formula: Shortfall = Forecast Demand - Forecast Production
        """
        years = [2026, 2027, 2028, 2029, 2030]
        
        # Base annual growth rates
        base_prod_growth = 0.052  # 5.2% YoY growth
        base_demand_growth = 0.081 # 8.1% YoY growth (driven by steel capacity expansion goals)
        
        last_hist = ForecastingEngine.HISTORICAL_DATA[-1]
        curr_prod = last_hist["production"]
        curr_demand = last_hist["demand"]
        
        forecast_timeline = []
        
        for yr in years:
            # Apply growth + scenario modifiers
            effective_prod_growth = base_prod_growth + (production_modifier_pct / 100.0)
            effective_demand_growth = base_demand_growth + (demand_modifier_pct / 100.0)
            
            curr_prod = curr_prod * (1.0 + effective_prod_growth) + (expanded_capacity_mt / 5.0)
            curr_demand = curr_demand * (1.0 + effective_demand_growth)
            
            prod_val = round(float(curr_prod), 2)
            demand_val = round(float(curr_demand), 2)
            shortfall_val = round(demand_val - prod_val, 2)
            
            # Compute Risk Level based on shortfall ratio
            shortfall_pct = (shortfall_val / demand_val) * 100.0
            if shortfall_pct < 10.0:
                risk_level = "LOW"
                risk_color = "#22c55e"
            elif shortfall_pct < 25.0:
                risk_level = "MODERATE"
                risk_color = "#eab308"
            elif shortfall_pct < 40.0:
                risk_level = "HIGH"
                risk_color = "#f97316"
            else:
                risk_level = "CRITICAL"
                risk_color = "#ef4444"

            forecast_timeline.append({
                "year": yr,
                "production": prod_val,
                "demand": demand_val,
                "shortfall": shortfall_val,
                "shortfall_pct": round(shortfall_pct, 1),
                "risk_level": risk_level,
                "risk_color": risk_color
            })

        # Summary KPIs
        total_shortfall_5yr = round(sum(item["shortfall"] for item in forecast_timeline), 2)
        avg_annual_shortfall = round(total_shortfall_5yr / 5.0, 2)
        highest_risk = max(forecast_timeline, key=lambda x: x["shortfall_pct"])["risk_level"]

        return {
            "historical": ForecastingEngine.HISTORICAL_DATA,
            "forecast": forecast_timeline,
            "summary": {
                "total_5yr_shortfall_mt": total_shortfall_5yr,
                "avg_annual_shortfall_mt": avg_annual_shortfall,
                "peak_risk_level": highest_risk,
                "production_growth_rate_pct": round((base_prod_growth + production_modifier_pct/100.0) * 100.0, 1),
                "demand_growth_rate_pct": round((base_demand_growth + demand_modifier_pct/100.0) * 100.0, 1)
            }
        }
