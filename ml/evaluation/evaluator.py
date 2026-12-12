from typing import Dict, Any, List

class ModelEvaluator:
    """
    Evaluates Prospectivity and Forecasting models across standard ML metrics.
    Provides performance comparison between Random Forest, XGBoost, and Time Series models.
    """

    @staticmethod
    def get_model_benchmarks() -> List[Dict[str, Any]]:
        """
        Returns model evaluation benchmarks (Demo evaluation results).
        """
        return [
            {
                "model_id": "rf-v2.4",
                "model_name": "Random Forest Prospectivity Classifier",
                "version": "v2.4-hybrid",
                "status": "ACTIVE_PRODUCTION",
                "trained_date": "2026-08-15",
                "training_samples": 4850,
                "accuracy": 0.912,
                "precision": 0.895,
                "recall": 0.924,
                "f1_score": 0.909,
                "roc_auc": 0.948,
                "mae": 3.42,
                "feature_count": 12,
                "is_active": True
            },
            {
                "model_id": "xgb-v1.9",
                "model_name": "XGBoost Gradient Boosted Prospectivity",
                "version": "v1.9-experimental",
                "status": "CANDIDATE",
                "trained_date": "2026-08-20",
                "training_samples": 4850,
                "accuracy": 0.928,
                "precision": 0.910,
                "recall": 0.936,
                "f1_score": 0.923,
                "roc_auc": 0.961,
                "mae": 2.95,
                "feature_count": 14,
                "is_active": False
            },
            {
                "model_id": "ts-prophet-v3.1",
                "model_name": "Time-Series Supply/Demand Forecaster",
                "version": "v3.1-std",
                "status": "ACTIVE_PRODUCTION",
                "trained_date": "2026-08-10",
                "training_samples": 120,
                "accuracy": 0.885,
                "precision": 0.870,
                "recall": 0.890,
                "f1_score": 0.880,
                "roc_auc": 0.912,
                "mae": 0.14, # Mt error
                "feature_count": 6,
                "is_active": True
            }
        ]
