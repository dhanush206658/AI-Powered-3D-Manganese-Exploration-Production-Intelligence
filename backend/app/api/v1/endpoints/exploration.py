from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.db.database import get_db
from backend.app.db.models import GeologicalZone, ProspectivityResult, ExplorationPriority
from ml.prediction.prospectivity import ProspectivityEngine

router = APIRouter()

@router.get("/exploration/priorities")
def get_exploration_priorities(db: Session = Depends(get_db)):
    zones = db.query(GeologicalZone).all()
    engine = ProspectivityEngine()
    priorities = []

    for z in zones:
        raw_data = {
            "soil_mn_ppm": z.soil_mn_ppm,
            "dist_to_mine_km": z.dist_to_mine_km,
            "dist_to_fault_km": z.dist_to_fault_km,
            "elevation": z.elevation_m,
            "slope": z.slope_deg,
            "terrain_roughness": z.terrain_roughness,
            "estimated_tonnage_mt": z.estimated_tonnage_mt
        }
        pred = engine.predict_zone(raw_data)
        priorities.append({
            "zone_id": z.id,
            "zone_code": z.zone_code,
            "zone_name": z.name,
            "region": z.region,
            "latitude": z.latitude,
            "longitude": z.longitude,
            "prospectivity_score": pred["prospectivity_score"],
            "confidence_score": pred["confidence_score"],
            "accessibility_score": pred["accessibility_score"],
            "risk_score": pred["risk_score"],
            "potential_mt": z.estimated_tonnage_mt,
            "priority_score": pred["priority_score"],
            "recommended_action": "Phase-II Core Drilling Target" if pred["priority_score"] >= 75 else "Semi-detailed Geological Mapping"
        })

    # Sort descending by priority_score
    priorities.sort(key=lambda x: x["priority_score"], reverse=True)
    for rank, p in enumerate(priorities, 1):
        p["rank"] = rank

    return priorities
