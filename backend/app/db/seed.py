import json
from sqlalchemy.orm import Session
from backend.app.db.database import engine as db_engine, Base as DBBase
from backend.app.db.models import (
    Mine, GeologicalZone, ProspectivityResult, ProductionRecord,
    DemandForecast, ExplorationPriority, Dataset, AuditLog
)
from ml.prediction.prospectivity import ProspectivityEngine

def seed_database(db: Session):
    """
    Populates database with high-fidelity realistic seed data for Indian Manganese Belts.
    """
    DBBase.metadata.create_all(bind=db_engine)
    if db.query(Mine).first():
        return # Already seeded

    print("Seeding MANGANEX 3D database...")

    # 1. Seed Mines
    mines_data = [
        {"name": "Bharweli Manganese Mine", "latitude": 21.8415, "longitude": 80.2210, "region": "Balaghat, MP", "production_mt": 0.45, "capacity_mt": 0.60, "grade": "Super High Grade (48% Mn)", "status": "Active", "operator": "MOIL Ltd"},
        {"name": "Dongri Buzurg Mine", "latitude": 21.5372, "longitude": 79.7042, "region": "Bhandara, MH", "production_mt": 0.32, "capacity_mt": 0.45, "grade": "High Grade (44-46% Mn)", "status": "Active", "operator": "MOIL Ltd"},
        {"name": "Chikla Manganese Mine", "latitude": 21.5540, "longitude": 79.7521, "region": "Bhandara, MH", "production_mt": 0.28, "capacity_mt": 0.35, "grade": "Medium-High Grade (42% Mn)", "status": "Active", "operator": "MOIL Ltd"},
        {"name": "Mansar Underground Mine", "latitude": 21.3912, "longitude": 79.2530, "region": "Nagpur, MH", "production_mt": 0.22, "capacity_mt": 0.30, "grade": "High Grade (44% Mn)", "status": "Active", "operator": "MOIL Ltd"},
        {"name": "Ukwa Open Pit & Underground", "latitude": 21.9680, "longitude": 80.4682, "region": "Balaghat, MP", "production_mt": 0.19, "capacity_mt": 0.28, "grade": "High Grade (45% Mn)", "status": "Active", "operator": "MOIL Ltd"},
        {"name": "Barbil Manganese Ore Block", "latitude": 22.1154, "longitude": 85.3942, "region": "Keonjhar, Odisha", "production_mt": 0.55, "capacity_mt": 0.70, "grade": "Ferro-Manganese Grade (42-46% Mn)", "status": "Active", "operator": "OMC Ltd"},
        {"name": "Joda West Manganese Mine", "latitude": 22.0125, "longitude": 85.4210, "region": "Keonjhar, Odisha", "production_mt": 0.40, "capacity_mt": 0.50, "grade": "High Grade (44% Mn)", "status": "Active", "operator": "Tata Steel Mining"},
        {"name": "Siljora-Kalimati Mine", "latitude": 21.9420, "longitude": 85.3580, "region": "Keonjhar, Odisha", "production_mt": 0.30, "capacity_mt": 0.42, "grade": "Silico-Manganese Grade (38-42% Mn)", "status": "Expansion", "operator": "OMC Ltd"},
        {"name": "Sandur Manganese Ore Block", "latitude": 15.0820, "longitude": 76.5460, "region": "Bellary, Karnataka", "production_mt": 0.38, "capacity_mt": 0.55, "grade": "Low-Medium Grade (34-40% Mn)", "status": "Active", "operator": "SMIORE Ltd"},
        {"name": "Garividi Manganese Deposit", "latitude": 18.2830, "longitude": 83.5350, "region": "Srikakulam, AP", "production_mt": 0.15, "capacity_mt": 0.25, "grade": "Low Grade (30-36% Mn)", "status": "Under Exploration", "operator": "APMDC"}
    ]

    for m in mines_data:
        obj = Mine(**m)
        db.add(obj)
    db.commit()

    # 2. Seed Geological Zones
    zones_data = [
        {
            "zone_code": "MN-MP-BAL-01", "name": "Bharweli-Ukwa Extension Block", "region": "Balaghat, MP",
            "latitude": 21.9050, "longitude": 80.3400, "geological_type": "Sausar Group (Gondite Series)",
            "elevation_m": 420.0, "slope_deg": 14.5, "terrain_roughness": 11.2, "soil_mn_ppm": 2450.0,
            "dist_to_mine_km": 4.2, "dist_to_fault_km": 1.8, "estimated_tonnage_mt": 14.5
        },
        {
            "zone_code": "MN-MH-BHA-02", "name": "Dongri Buzurg South Syncline", "region": "Bhandara, MH",
            "latitude": 21.5120, "longitude": 79.6850, "geological_type": "Mansar Formation Metasediments",
            "elevation_m": 310.0, "slope_deg": 9.2, "terrain_roughness": 7.8, "soil_mn_ppm": 1850.0,
            "dist_to_mine_km": 3.8, "dist_to_fault_km": 2.5, "estimated_tonnage_mt": 9.8
        },
        {
            "zone_code": "MN-OD-KEO-03", "name": "Barbil-Joda Unconformity Belt", "region": "Keonjhar, Odisha",
            "latitude": 22.0650, "longitude": 85.4050, "geological_type": "Iron Ore Supergroup (Shale-BIF Contact)",
            "elevation_m": 580.0, "slope_deg": 18.0, "terrain_roughness": 15.4, "soil_mn_ppm": 2900.0,
            "dist_to_mine_km": 2.5, "dist_to_fault_km": 1.2, "estimated_tonnage_mt": 22.4
        },
        {
            "zone_code": "MN-OD-SUN-04", "name": "Koira Valley Deep Target", "region": "Sundergarh, Odisha",
            "latitude": 21.9110, "longitude": 85.2200, "geological_type": "Waddadi Manganese Horizons",
            "elevation_m": 490.0, "slope_deg": 12.4, "terrain_roughness": 9.6, "soil_mn_ppm": 1620.0,
            "dist_to_mine_km": 7.5, "dist_to_fault_km": 4.1, "estimated_tonnage_mt": 11.2
        },
        {
            "zone_code": "MN-KA-BEL-05", "name": "Sandur Synclinorium East", "region": "Bellary, Karnataka",
            "latitude": 15.0500, "longitude": 76.5900, "geological_type": "Dharwar Craton Metavolcanics",
            "elevation_m": 670.0, "slope_deg": 21.5, "terrain_roughness": 18.2, "soil_mn_ppm": 1250.0,
            "dist_to_mine_km": 5.1, "dist_to_fault_km": 3.2, "estimated_tonnage_mt": 8.1
        },
        {
            "zone_code": "MN-AP-SRI-06", "name": "Garividi-Kodur Deep Horizon", "region": "Srikakulam, AP",
            "latitude": 18.3100, "longitude": 83.5600, "geological_type": "Eastern Ghats Mobile Belt (Kodurite)",
            "elevation_m": 180.0, "slope_deg": 5.5, "terrain_roughness": 4.2, "soil_mn_ppm": 880.0,
            "dist_to_mine_km": 6.8, "dist_to_fault_km": 7.0, "estimated_tonnage_mt": 4.5
        }
    ]

    engine = ProspectivityEngine()
    
    for idx, z in enumerate(zones_data):
        zone_obj = GeologicalZone(**z)
        db.add(zone_obj)
        db.commit()
        db.refresh(zone_obj)
        
        sample_input = {
            "soil_mn_ppm": z["soil_mn_ppm"],
            "dist_to_mine_km": z["dist_to_mine_km"],
            "dist_to_fault_km": z["dist_to_fault_km"],
            "elevation": z["elevation_m"],
            "slope": z["slope_deg"],
            "terrain_roughness": z["terrain_roughness"],
            "geology_code": 1 if "Sausar" in z["geological_type"] else (2 if "Iron" in z["geological_type"] else 3),
            "estimated_tonnage_mt": z["estimated_tonnage_mt"]
        }
        pred = engine.predict_zone(sample_input)
        
        p_res = ProspectivityResult(
            zone_id=zone_obj.id,
            score=pred["prospectivity_score"],
            confidence=pred["confidence_score"],
            category=pred["category"],
            category_color=pred["category_color"],
            risk_score=pred["risk_score"],
            priority_score=pred["priority_score"],
            model_version=pred["model_version"]
        )
        db.add(p_res)
        
        ex_p = ExplorationPriority(
            zone_id=zone_obj.id,
            priority_score=pred["priority_score"],
            rank=idx + 1,
            recommended_action="Initiate Phase-II Diamond Core Drilling" if pred["prospectivity_score"] > 75 else "Conduct Detailed Gravimetric Survey"
        )
        db.add(ex_p)

    db.commit()

    # 3. Seed Production Records
    for mine in db.query(Mine).all():
        base_p = mine.production_mt
        base_c = mine.capacity_mt
        for yr in [2021, 2022, 2023, 2024, 2025]:
            p_rec = ProductionRecord(
                mine_id=mine.id,
                year=yr,
                production_mt=round(base_p * (0.85 + (yr - 2021)*0.04), 2),
                capacity_mt=round(base_c, 2)
            )
            db.add(p_rec)

    # 4. Seed Dataset Registry
    ds = Dataset(
        name="Indian Manganese Belts Multispectral & DEM Fusion v2026.1",
        source="Sentinel-2B / Landsat-9 / Geological Survey of India Open Data",
        version="v2026.1-DEMO",
        collection_date="2026-07-20",
        processing_date="2026-08-01",
        status="DEMO",
        record_count=4850
    )
    db.add(ds)

    # 5. Audit Log
    audit = AuditLog(
        action="INITIAL_SEED_LOAD",
        user_session="SYSTEM_INIT",
        dataset_version="v2026.1-DEMO",
        model_version="v2.4-hybrid-demo",
        details="MANGANEX 3D Database successfully initialized with 10 production mines and 6 exploration target zones."
    )
    db.add(audit)
    db.commit()
    print("Database seeding completed successfully!")
