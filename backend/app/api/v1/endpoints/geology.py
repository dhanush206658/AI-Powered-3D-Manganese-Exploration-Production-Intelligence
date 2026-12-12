import math
import numpy as np
from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.db.database import get_db
from backend.app.db.models import GeologicalZone, ProspectivityResult
from backend.app.schemas.schemas import GeologicalZoneResponse, CrossSectionRequest

router = APIRouter()

@router.get("/geology/zones", response_model=List[GeologicalZoneResponse])
def get_geological_zones(db: Session = Depends(get_db)):
    zones = db.query(GeologicalZone).all()
    results = []
    for z in zones:
        p_res = db.query(ProspectivityResult).filter(ProspectivityResult.zone_id == z.id).first()
        res_dict = {
            "id": z.id,
            "zone_code": z.zone_code,
            "name": z.name,
            "region": z.region,
            "latitude": z.latitude,
            "longitude": z.longitude,
            "geological_type": z.geological_type,
            "elevation_m": z.elevation_m,
            "slope_deg": z.slope_deg,
            "terrain_roughness": z.terrain_roughness,
            "soil_mn_ppm": z.soil_mn_ppm,
            "dist_to_mine_km": z.dist_to_mine_km,
            "dist_to_fault_km": z.dist_to_fault_km,
            "estimated_tonnage_mt": z.estimated_tonnage_mt,
            "prospectivity_score": p_res.score if p_res else 50.0,
            "confidence_score": p_res.confidence if p_res else 80.0,
            "category": p_res.category if p_res else "Moderate",
            "category_color": p_res.category_color if p_res else "#eab308",
            "priority_score": p_res.priority_score if p_res else 60.0,
            "risk_score": p_res.risk_score if p_res else 35.0
        }
        results.append(res_dict)
    return results

@router.get("/geology/zones/{id}", response_model=GeologicalZoneResponse)
def get_geological_zone(id: int, db: Session = Depends(get_db)):
    z = db.query(GeologicalZone).filter(GeologicalZone.id == id).first()
    if not z:
        raise HTTPException(status_code=404, detail="Geological zone not found")
    p_res = db.query(ProspectivityResult).filter(ProspectivityResult.zone_id == z.id).first()
    return {
        "id": z.id,
        "zone_code": z.zone_code,
        "name": z.name,
        "region": z.region,
        "latitude": z.latitude,
        "longitude": z.longitude,
        "geological_type": z.geological_type,
        "elevation_m": z.elevation_m,
        "slope_deg": z.slope_deg,
        "terrain_roughness": z.terrain_roughness,
        "soil_mn_ppm": z.soil_mn_ppm,
        "dist_to_mine_km": z.dist_to_mine_km,
        "dist_to_fault_km": z.dist_to_fault_km,
        "estimated_tonnage_mt": z.estimated_tonnage_mt,
        "prospectivity_score": p_res.score if p_res else 50.0,
        "confidence_score": p_res.confidence if p_res else 80.0,
        "category": p_res.category if p_res else "Moderate",
        "category_color": p_res.category_color if p_res else "#eab308",
        "priority_score": p_res.priority_score if p_res else 60.0,
        "risk_score": p_res.risk_score if p_res else 35.0
    }

@router.post("/geology/cross-section")
def generate_cross_section(req: CrossSectionRequest):
    """
    Generates 2D cross-sectional depth profile between two geographic points.
    SIMULATED SUBSURFACE DATA.
    """
    pts = req.sample_points
    start_lat, start_lng = req.start_lat, req.start_lng
    end_lat, end_lng = req.end_lat, req.end_lng
    
    # Calculate geodesic distance in km (haversine approximation)
    R = 6371.0 # Earth radius
    dlat = math.radians(end_lat - start_lat)
    dlng = math.radians(end_lng - start_lng)
    a = math.sin(dlat/2)**2 + math.cos(math.radians(start_lat))*math.cos(math.radians(end_lat))*math.sin(dlng/2)**2
    total_dist_km = round(2 * R * math.asin(math.sqrt(a)), 2)
    
    profile = []
    for i in range(pts):
        fraction = i / (pts - 1)
        curr_dist = round(total_dist_km * fraction, 2)
        
        # Synthetic terrain topography profile
        surface_elev = round(350.0 + 120.0 * math.sin(fraction * math.pi * 2.5) + 35.0 * math.cos(fraction * math.pi * 5.0), 1)
        
        # Subsurface layers
        alluvium_depth = round(surface_elev - 15.0 - 5.0 * math.sin(fraction * 3.0), 1)
        manganese_ore_depth = round(alluvium_depth - 35.0 - 10.0 * math.cos(fraction * 4.0), 1)
        gondite_basement_depth = round(manganese_ore_depth - 80.0, 1)
        
        # Target zone marker
        is_target = 0.4 <= fraction <= 0.65
        
        profile.append({
            "step": i,
            "distance_km": curr_dist,
            "latitude": round(start_lat + (end_lat - start_lat) * fraction, 4),
            "longitude": round(start_lng + (end_lng - start_lng) * fraction, 4),
            "surface_elevation_m": surface_elev,
            "alluvium_bottom_m": alluvium_depth,
            "manganese_ore_bottom_m": manganese_ore_depth,
            "basement_bottom_m": gondite_basement_depth,
            "is_target_anomaly": is_target,
            "target_confidence_pct": 88.5 if is_target else 30.0
        })

    return {
        "start_point": [start_lat, start_lng],
        "end_point": [end_lat, end_lng],
        "total_distance_km": total_dist_km,
        "sample_count": pts,
        "profile": profile,
        "disclaimer": "SIMULATED / DEMO SUBSURFACE DATA. Requires borehole drilling validation."
    }
