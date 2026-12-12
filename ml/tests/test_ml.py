import unittest
from ml.prediction.prospectivity import ProspectivityEngine
from ml.prediction.forecasting import ForecastingEngine
from ml.evaluation.evaluator import ModelEvaluator
from ml.models.drift import ModelDriftMonitor

class TestMLEngine(unittest.TestCase):
    
    def test_prospectivity_range(self):
        engine = ProspectivityEngine()
        sample_data = {
            "soil_mn_ppm": 1200.0,
            "dist_to_mine_km": 8.0,
            "band_red": 0.2,
            "band_blue": 0.1,
            "band_nir": 0.4,
            "band_swir1": 0.5,
            "band_swir2": 0.3,
            "geology_code": 1
        }
        res = engine.predict_zone(sample_data)
        self.assertGreaterEqual(res["prospectivity_score"], 0.0)
        self.assertLessEqual(res["prospectivity_score"], 100.0)
        self.assertIn("category", res)
        self.assertIn("confidence_score", res)
        self.assertIn("priority_score", res)
        self.assertEqual(len(res["feature_contributions"]), 5)

    def test_forecasting(self):
        forecast = ForecastingEngine.forecast_shortfall(production_modifier_pct=2.0, demand_modifier_pct=1.0)
        self.assertEqual(len(forecast["forecast"]), 5)
        self.assertIn("summary", forecast)
        # Check formula: Shortfall = Demand - Production
        for item in forecast["forecast"]:
            calculated_shortfall = round(item["demand"] - item["production"], 2)
            self.assertAlmostEqual(item["shortfall"], calculated_shortfall, delta=0.05)

    def test_evaluator_and_drift(self):
        benchmarks = ModelEvaluator.get_model_benchmarks()
        self.assertGreaterEqual(len(benchmarks), 2)
        drift = ModelDriftMonitor.check_drift_status()
        self.assertEqual(drift["status"], "Healthy")

if __name__ == "__main__":
    unittest.main()
