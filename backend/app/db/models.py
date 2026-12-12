import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Text, Boolean, ForeignKey
from backend.app.db.database import Base

class Mine(Base):
    __tablename__ = "mines"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    region = Column(String, index=True)
    production_mt = Column(Float, default=0.0) # Million Tonnes
    capacity_mt = Column(Float, default=0.0)
    grade = Column(String, default="High Grade (>44% Mn)")
    status = Column(String, default="Active") # Active, Under Exploration, Expansion, Depleted
    operator = Column(String, default="MOIL Ltd")
    last_updated = Column(String, default="2026-08-15")

class GeologicalZone(Base):
    __tablename__ = "geological_zones"

    id = Column(Integer, primary_key=True, index=True)
    zone_code = Column(String, unique=True, index=True)
    name = Column(String)
    region = Column(String)
    latitude = Column(Float)
    longitude = Column(Float)
    geological_type = Column(String) # e.g. Sausar Group Gondite Formation
    elevation_m = Column(Float)
    slope_deg = Column(Float)
    terrain_roughness = Column(Float)
    soil_mn_ppm = Column(Float)
    dist_to_mine_km = Column(Float)
    dist_to_fault_km = Column(Float)
    estimated_tonnage_mt = Column(Float)
    geometry_geojson = Column(Text, nullable=True)

class ProspectivityResult(Base):
    __tablename__ = "prospectivity_results"

    id = Column(Integer, primary_key=True, index=True)
    zone_id = Column(Integer, ForeignKey("geological_zones.id"))
    score = Column(Float) # 0-100
    confidence = Column(Float)
    category = Column(String)
    category_color = Column(String)
    risk_score = Column(Float)
    priority_score = Column(Float)
    model_version = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class ProductionRecord(Base):
    __tablename__ = "production_records"

    id = Column(Integer, primary_key=True, index=True)
    mine_id = Column(Integer, ForeignKey("mines.id"))
    year = Column(Integer)
    production_mt = Column(Float)
    capacity_mt = Column(Float)

class DemandForecast(Base):
    __tablename__ = "demand_forecasts"

    id = Column(Integer, primary_key=True, index=True)
    year = Column(Integer)
    demand_mt = Column(Float)
    confidence = Column(Float)

class ExplorationPriority(Base):
    __tablename__ = "exploration_priorities"

    id = Column(Integer, primary_key=True, index=True)
    zone_id = Column(Integer, ForeignKey("geological_zones.id"))
    priority_score = Column(Float)
    rank = Column(Integer)
    recommended_action = Column(String)
    generated_at = Column(DateTime, default=datetime.datetime.utcnow)

class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    source = Column(String)
    version = Column(String)
    collection_date = Column(String)
    processing_date = Column(String)
    status = Column(String) # DEMO, VALIDATED, DEPRECATED
    record_count = Column(Integer)

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    action = Column(String)
    user_session = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    dataset_version = Column(String)
    model_version = Column(String)
    details = Column(Text, nullable=True)
