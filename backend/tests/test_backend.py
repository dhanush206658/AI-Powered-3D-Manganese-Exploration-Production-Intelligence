import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)

def test_health_endpoints():
    r_health = client.get("/api/v1/health")
    assert r_health.status_code == 200
    assert r_health.json()["status"] == "healthy"

    r_ready = client.get("/api/v1/ready")
    assert r_ready.status_code == 200

    r_ver = client.get("/api/v1/version")
    assert r_ver.status_code == 200
    assert "app_version" in r_ver.json()

def test_mines_and_geology():
    r_mines = client.get("/api/v1/mines")
    assert r_mines.status_code == 200
    assert len(r_mines.json()) >= 5

    r_geo = client.get("/api/v1/geology/zones")
    assert r_geo.status_code == 200
    assert len(r_geo.json()) >= 4

def test_prospectivity_and_shortfall():
    r_p = client.get("/api/v1/prospectivity")
    assert r_p.status_code == 200
    assert len(r_p.json()) > 0
    assert "prospectivity_score" in r_p.json()[0]

    r_s = client.get("/api/v1/shortfall")
    assert r_s.status_code == 200
    assert "formula" in r_s.json()
    assert len(r_s.json()["timeline"]) == 5

def test_scenario_and_copilot():
    scen_data = {
        "production_modifier_pct": 5.0,
        "demand_modifier_pct": 2.0,
        "expanded_capacity_mt": 0.5
    }
    r_scen = client.post("/api/v1/scenario/simulate", json=scen_data)
    assert r_scen.status_code == 200
    assert "scenario_summary" in r_scen.json()

    copilot_req = {"prompt": "Show high prospectivity zones", "language": "en"}
    r_copilot = client.post("/api/v1/ai/copilot", json=copilot_req)
    assert r_copilot.status_code == 200
    assert r_copilot.json()["map_action"] == "ENABLE_PROSPECTIVITY_LAYER"
