# MANGANEX 3D — AI + SPACE TECHNOLOGY + 3D GEOLOGICAL INTELLIGENCE PLATFORM

> **Primary Tagline:** *"See Beneath the Surface."*  
> **Secondary Tagline:** *"AI-powered satellite intelligence for smarter manganese exploration and production planning."*  
> **Ministry of Steel Problem Statement:** *“Using AI/ML and Space Technology to Identify Manganese Reserves and Overcome Production Shortfalls.”*

---

## 🌟 Overview & Key Differentiators

**MANGANEX 3D** is a production-grade, full-stack, 7-language, AI-powered 3D geological intelligence command center built for government decision-makers, geological analysts, and mining planners.

```text
SPACE DATA → AI → 3D DIGITAL TWIN → EXPLORATION → PRODUCTION FORECAST → SHORTFALL → DECISION SUPPORT
```

### Key Features:
1. **3D Digital Twin Canvas**: Three.js / React Three Fiber interactive DEM heightmap terrain canvas with 3D active mine markers, prospectivity heatmap volumes, 3D drill targets, layer toggles, and smooth camera fly-to controls.
2. **AI Prospectivity & SHAP Explainability Engine**: Machine Learning classifier (`0-100` score: `Very Low`, `Low`, `Moderate`, `High`, `Very High`) incorporating multispectral Sentinel-2B/Landsat-9 ratios (Iron Oxide Index, Clay Mineral Index, NDVI), Sausar/Gondite geological formations, soil Mn ppm anomalies, and distance to faults/deposits.
3. **5-Year Production & Demand Shortfall Intelligence**: Formula: `Shortfall = Forecast Demand - Forecast Production`. Evaluates supply gaps and assigns risk levels (`LOW`, `MODERATE`, `HIGH`, `CRITICAL`).
4. **Natural Language AI Copilot**: Answers geological queries and triggers live 3D map actions across 7 languages (e.g. *"Show highest priority prospectivity zone"*).
5. **What-If Scenario Simulator**: Interactive sliders for production modifiers, steel demand growth, mine expansion capacities, and capex budgets.
6. **GIS Map & Subsurface Cross-Section Generator**: Draw 2D lines on map to construct surface elevation profiles and subsurface simulated geological strata horizons.
7. **7 Multilingual Support**: English, Tamil (தமிழ்), Telugu (తెలుగు), Kannada (ಕನ್ನಡ), Saurashtra, Simplified Chinese (简体中文), Malayalam (മലയാളം).
8. **Hackathon 90-Second Demo Story Mode**: 1-click automated 12-step guided story flow for judges and presentations.
9. **Data Center & Executive PDF Generator**: Data lineage inspector, dataset uploads, CSV exports, and printable PDF intelligence reports.

---

## 🏗 System Architecture

```text
                 SPACE TECHNOLOGY (Sentinel-2B / Landsat-9)
                       ↓
              SATELLITE SPECTRAL BANDS & DEM DATA
                       ↓
              GEOLOGICAL FEATURE EXTRACTION ENGINE (Iron Oxide / Clay Index)
                       ↓
              AI / ML ENGINE (Random Forest / XGBoost / SHAP)
                       ↓
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
 Prospectivity     Confidence       Risk
        └──────────────┼──────────────┘
                       ↓
             FASTAPI REST API + POSTGIS / SQLITE
                       ↓
              ┌────────┴────────┐
              ↓                 ↓
           2D GIS MAP      3D DIGITAL TWIN (Three.js / R3F)
              └────────┬────────┘
                       ↓
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
 Exploration      Production      Shortfall
 Priority         Forecast          Risk
        └──────────────┼──────────────┘
                       ↓
             WHAT-IF SIMULATOR + COPILOT
```

---

## 🚀 Quick Start (1-Click Local Execution)

### Prerequisites:
- Python 3.12+
- Node.js 20+

### 1. Run Backend & ML Engine
```bash
# From workspace root
python -m unittest ml/tests/test_ml.py
python -m pytest backend/tests/test_backend.py

# Start FastAPI server
uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
```
API Documentation available at: `http://localhost:8000/api/v1/docs`

### 2. Run Frontend Web App
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000` in browser.

---

## 🐳 Docker Deployment

To launch the full production container stack with PostgreSQL + PostGIS:

```bash
docker compose up --build
```

---

## ⚠️ Scientific & Responsible AI Disclaimer

> **This platform is a decision-support prototype.** AI-generated prospectivity scores and resource estimates are not certified mineral reserves and must be validated through geological surveys, field investigation, drilling, laboratory analysis, and applicable regulatory processes.
