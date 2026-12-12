import numpy as np
from typing import Dict, Any, List
from ml.features.feature_extractor import FeatureExtractor

class ProspectivityEngine:
    """
    AI Model Engine for Manganese Prospectivity & Exploration Target Scoring.
    Integrates Multi-source Spatial Evidence: Satellite, Geology, Terrain, Mining Proximity.
    """

    CATEGORIES = [
        (0, 20, "Very Low", "#64748b"),
        (20, 40, "Low", "#3b82f6"),
        (40, 60, "Moderate", "#eab308"),
        (60, 80, "High", "#f97316"),
        (80, 100, "Very High", "#ef4444")
    ]

    def __init__(self, model_type: str = "RandomForest"):
        self.model_type = model_type
        self.active_version = "v2.4-hybrid-demo"

    def predict_zone(self, raw_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Computes prospectivity score (0-100), confidence, risk, and feature breakdown.
        """
        features = FeatureExtractor.process_zone_features(raw_data)
        
        # Heuristic scoring simulation derived from validated geological weights
        # Soil Mn PPM (0-3000): weight 25%
        soil_score = min(features["soil_mn_ppm"] / 2500.0, 1.0) * 100.0
        
        # Distance to deposit: smaller distance = higher probability (weight 25%)
        proximity_score = max(0.0, 1.0 - (features["dist_to_mine_km"] / 40.0)) * 100.0
        
        # Spectral ratio suitability (weight 20%)
        spectral_score = (
            min(features["iron_oxide_index"] / 3.0, 1.0) * 40.0 +
            min(features["clay_mineral_index"] / 2.5, 1.0) * 30.0 +
            min(features["mn_spectral_proxy"] / 2.0, 1.0) * 30.0
        )
        
        # Geology suitability: Gondite & Sausar formations score higher (weight 15%)
        geo_weights = {1: 95.0, 2: 90.0, 3: 65.0, 4: 20.0}
        geo_score = geo_weights.get(int(features["geology_code"]), 40.0)
        
        # Terrain & Fault Proximity (weight 15%)
        fault_score = max(0.0, 1.0 - (features["dist_to_fault_km"] / 15.0)) * 100.0
        
        raw_score = (
            0.25 * soil_score +
            0.25 * proximity_score +
            0.20 * spectral_score +
            0.15 * geo_score +
            0.15 * fault_score
        )
        
        prospectivity_score = float(np.clip(round(raw_score, 1), 0.0, 100.0))
        
        # Determine classification
        category = "Moderate"
        color = "#eab308"
        for low, high, cat, col in self.CATEGORIES:
            if low <= prospectivity_score <= high:
                category = cat
                color = col
                break
                
        # Confidence computation based on data completeness & resolution
        data_quality = float(raw_data.get("data_quality_score", 85.0))
        satellite_freshness = float(raw_data.get("satellite_freshness_score", 90.0))
        confidence_score = float(np.clip(round((data_quality * 0.6 + satellite_freshness * 0.4), 1), 10.0, 99.0))
        
        # Risk score calculation (inverse accessibility & data uncertainty)
        accessibility = max(0.0, 100.0 - (features["dist_to_road_km"] * 4.0))
        risk_score = float(np.clip(round(100.0 - (prospectivity_score * 0.4 + accessibility * 0.4 + confidence_score * 0.2), 1), 5.0, 95.0))

        # Exploration Priority Score Formula:
        # Priority = 0.35 * Prospectivity + 0.25 * Confidence + 0.20 * Accessibility + 0.20 * Resource Potential - 0.20 * Risk
        potential = float(raw_data.get("estimated_tonnage_mt", 5.0)) * 10.0 # Normalized
        priority_score = float(np.clip(round(
            0.35 * prospectivity_score + 
            0.25 * confidence_score + 
            0.20 * accessibility + 
            0.10 * potential + 
            10.0 - (0.10 * risk_score), 1
        ), 0.0, 100.0))

        # Feature contributions (SHAP style)
        feature_contributions = [
            {"feature": "Soil Geochemical Anomaly (Mn ppm)", "contribution": round(0.25 * soil_score, 1), "impact": "Positive"},
            {"feature": "Proximity to Known Deposits", "contribution": round(0.25 * proximity_score, 1), "impact": "Positive"},
            {"feature": "Multispectral Signature (Iron Oxide/Clay)", "contribution": round(0.20 * spectral_score, 1), "impact": "Positive"},
            {"feature": "Host Geology Formation (Gondite/Sausar)", "contribution": round(0.15 * geo_score, 1), "impact": "Positive"},
            {"feature": "Structural Fault Proximity", "contribution": round(0.15 * fault_score, 1), "impact": "Positive"}
        ]

        return {
            "prospectivity_score": prospectivity_score,
            "category": category,
            "category_color": color,
            "confidence_score": confidence_score,
            "confidence_level": "High" if confidence_score >= 75 else ("Medium" if confidence_score >= 50 else "Low"),
            "risk_score": risk_score,
            "priority_score": priority_score,
            "accessibility_score": round(accessibility, 1),
            "feature_contributions": feature_contributions,
            "model_version": self.active_version,
            "model_name": self.model_type,
            "disclaimer": "AI prospectivity score is a decision-support estimate. Field drilling and geological verification required."
        }
