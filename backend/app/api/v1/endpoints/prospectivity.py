from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.db.database import get_db
from backend.app.db.models import GeologicalZone, ProspectivityResult
from ml.prediction.prospectivity import ProspectivityEngine

router = APIRouter()

@router.get("/prospectivity")
def get_all_prospectivity(db: Session = Depends(get_db)):
    results = db.query(ProspectivityResult).all()
    output = []
    engine = ProspectivityEngine()
    for r in results:
        zone = db.query(GeologicalZone).filter(GeologicalZone.id == r.zone_id).first()
        raw_data = {
            "soil_mn_ppm": zone.soil_mn_ppm,
            "dist_to_mine_km": zone.dist_to_mine_km,
            "dist_to_fault_km": zone.dist_to_fault_km,
            "elevation": zone.elevation_m,
            "slope": zone.slope_deg,
            "terrain_roughness": zone.terrain_roughness,
            "estimated_tonnage_mt": zone.estimated_tonnage_mt
        }
        pred = engine.predict_zone(raw_data)
        output.append({
            "id": r.id,
            "zone_id": zone.id,
            "zone_code": zone.zone_code,
            "zone_name": zone.name,
            "region": zone.region,
            "latitude": zone.latitude,
            "longitude": zone.longitude,
            **pred
        })
    return output

@router.get("/prospectivity/{zone_id}")
def get_zone_prospectivity(zone_id: int, db: Session = Depends(get_db)):
    zone = db.query(GeologicalZone).filter(GeologicalZone.id == zone_id).first()
    if not zone:
        raise HTTPException(status_code=404, detail="Zone not found")
    engine = ProspectivityEngine()
    raw_data = {
        "soil_mn_ppm": zone.soil_mn_ppm,
        "dist_to_mine_km": zone.dist_to_mine_km,
        "dist_to_fault_km": zone.dist_to_fault_km,
        "elevation": zone.elevation_m,
        "slope": zone.slope_deg,
        "terrain_roughness": zone.terrain_roughness,
        "estimated_tonnage_mt": zone.estimated_tonnage_mt
    }
    pred = engine.predict_zone(raw_data)
    return {
        "zone_id": zone.id,
        "zone_code": zone.zone_code,
        "zone_name": zone.name,
        "region": zone.region,
        "latitude": zone.latitude,
        "longitude": zone.longitude,
        "geological_type": zone.geological_type,
        "estimated_tonnage_mt": zone.estimated_tonnage_mt,
        **pred
    }
