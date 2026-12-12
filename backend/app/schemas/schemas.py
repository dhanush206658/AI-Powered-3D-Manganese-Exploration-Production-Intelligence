from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class MineBase(BaseModel):
    name: str
    latitude: float
    longitude: float
    region: str
    production_mt: float
    capacity_mt: float
    grade: str
    status: str
    operator: str
    last_updated: Optional[str] = "2026-08-15"

class MineResponse(MineBase):
    id: int

    class Config:
        from_attributes = True

class GeologicalZoneBase(BaseModel):
    zone_code: str
    name: str
    region: str
    latitude: float
    longitude: float
    geological_type: str
    elevation_m: float
    slope_deg: float
    terrain_roughness: float
    soil_mn_ppm: float
    dist_to_mine_km: float
    dist_to_fault_km: float
    estimated_tonnage_mt: float

class GeologicalZoneResponse(GeologicalZoneBase):
    id: int
    prospectivity_score: Optional[float] = None
    confidence_score: Optional[float] = None
    category: Optional[str] = None
    category_color: Optional[str] = None
    priority_score: Optional[float] = None
    risk_score: Optional[float] = None

    class Config:
        from_attributes = True

class ScenarioRequest(BaseModel):
    production_modifier_pct: float = 0.0
    demand_modifier_pct: float = 0.0
    expanded_capacity_mt: float = 0.0
    exploration_budget_m_usd: float = 10.0

class CrossSectionRequest(BaseModel):
    start_lat: float
    start_lng: float
    end_lat: float
    end_lng: float
    sample_points: int = 20

class CopilotRequest(BaseModel):
    prompt: str
    language: str = "en"
    current_region: Optional[str] = None

class DataUploadRequest(BaseModel):
    name: str
    source: str
    file_type: str # CSV, GeoJSON, GeoTIFF
    content_raw: Optional[str] = None
