import numpy as np
import pandas as pd
from typing import Dict, Any, List

class FeatureExtractor:
    """
    Extracts terrain, multispectral satellite ratios, and spatial proximity indicators
    for Manganese Prospectivity Modeling.
    """
    
    @staticmethod
    def compute_spectral_ratios(red: float, blue: float, nir: float, swir1: float, swir2: float) -> Dict[str, float]:
        """
        Computes mineral & vegetation spectral ratios from multispectral bands.
        """
        # Prevent division by zero
        eps = 1e-6
        
        # NDVI: (NIR - Red) / (NIR + Red)
        ndvi = (nir - red) / (nir + red + eps)
        
        # Iron Oxide Index: Red / Blue
        iron_oxide = red / (blue + eps)
        
        # Clay Mineral Ratio: SWIR1 / SWIR2
        clay_index = swir1 / (swir2 + eps)
        
        # Manganese Absorption Signature Proxy: (SWIR1 * Red) / (NIR + eps)
        mn_spectral_proxy = (swir1 * red) / (nir + eps)
        
        return {
            "ndvi": float(np.clip(ndvi, -1.0, 1.0)),
            "iron_oxide_index": float(np.clip(iron_oxide, 0.0, 10.0)),
            "clay_mineral_index": float(np.clip(clay_index, 0.0, 10.0)),
            "mn_spectral_proxy": float(np.clip(mn_spectral_proxy, 0.0, 10.0))
        }

    @staticmethod
    def process_zone_features(data: Dict[str, Any]) -> Dict[str, float]:
        """
        Standardizes raw field & remote sensing parameters into model feature vector.
        """
        spectral = FeatureExtractor.compute_spectral_ratios(
            red=data.get("band_red", 0.15),
            blue=data.get("band_blue", 0.10),
            nir=data.get("band_nir", 0.35),
            swir1=data.get("band_swir1", 0.40),
            swir2=data.get("band_swir2", 0.25)
        )
        
        elevation = float(data.get("elevation", 350.0))
        slope = float(data.get("slope", 12.0))
        terrain_roughness = float(data.get("terrain_roughness", 8.5))
        dist_to_mine_km = float(data.get("dist_to_mine_km", 15.0))
        dist_to_fault_km = float(data.get("dist_to_fault_km", 5.0))
        soil_mn_ppm = float(data.get("soil_mn_ppm", 850.0))
        geology_code = float(data.get("geology_code", 3)) # 1: Gondite, 2: Sausar, 3: Kodurite, 4: Alluvium
        dist_to_road_km = float(data.get("dist_to_road_km", 4.0))

        return {
            **spectral,
            "elevation": elevation,
            "slope": slope,
            "terrain_roughness": terrain_roughness,
            "dist_to_mine_km": dist_to_mine_km,
            "dist_to_fault_km": dist_to_fault_km,
            "soil_mn_ppm": soil_mn_ppm,
            "geology_code": geology_code,
            "dist_to_road_km": dist_to_road_km
        }
