import { create } from 'zustand';

export interface Zone {
  id: number;
  zone_code: string;
  name: string;
  region: string;
  latitude: number;
  longitude: number;
  geological_type: string;
  elevation_m: number;
  slope_deg: number;
  terrain_roughness: number;
  soil_mn_ppm: number;
  dist_to_mine_km: number;
  dist_to_fault_km: number;
  estimated_tonnage_mt: number;
  prospectivity_score: number;
  confidence_score: number;
  category: string;
  category_color: string;
  priority_score: number;
  risk_score: number;
}

export interface Mine {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  region: string;
  production_mt: number;
  capacity_mt: number;
  grade: string;
  status: string;
  operator: string;
  last_updated: string;
}

interface AppState {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  // Selected entities
  selectedZone: Zone | null;
  setSelectedZone: (zone: Zone | null) => void;
  selectedMine: Mine | null;
  setSelectedMine: (mine: Mine | null) => void;

  // 3D & GIS Camera Sync
  cameraFocusCoords: [number, number] | null;
  flyToTarget: (lat: number, lng: number) => void;
  cameraResetCount: number;
  resetCamera: () => void;

  // 3D Layer Toggles
  layers: {
    terrain: boolean;
    satellite: boolean;
    mines: boolean;
    prospectivity: boolean;
    confidence: boolean;
    risk: boolean;
    infrastructure: boolean;
    drillTargets: boolean;
  };
  toggleLayer: (layerKey: keyof AppState['layers']) => void;

  // Filters
  filters: {
    minProspectivity: number;
    maxRisk: number;
    searchQuery: string;
  };
  setFilters: (filters: Partial<AppState['filters']>) => void;

  // Modes
  isMissionControl: boolean;
  setMissionControl: (val: boolean) => void;
  isDemoRunning: boolean;
  setDemoRunning: (val: boolean) => void;
  demoStep: number;
  setDemoStep: (step: number) => void;

  // Language
  currentLang: string;
  setLanguage: (lang: string) => void;
}

export const useStore = create<AppState>()((set) => ({
  activeTab: 'overview',
  setActiveTab: (tab) => set({ activeTab: tab }),

  selectedZone: null,
  setSelectedZone: (zone) => set({ selectedZone: zone }),
  selectedMine: null,
  setSelectedMine: (mine) => set({ selectedMine: mine }),

  cameraFocusCoords: null,
  flyToTarget: (lat, lng) => set({ cameraFocusCoords: [lat, lng] }),
  cameraResetCount: 0,
  resetCamera: () => set((state) => ({ cameraResetCount: state.cameraResetCount + 1, cameraFocusCoords: null })),

  layers: {
    terrain: true,
    satellite: true,
    mines: true,
    prospectivity: true,
    confidence: false,
    risk: false,
    infrastructure: true,
    drillTargets: true,
  },
  toggleLayer: (key) =>
    set((state) => ({
      layers: { ...state.layers, [key]: !state.layers[key] },
    })),

  filters: {
    minProspectivity: 0,
    maxRisk: 100,
    searchQuery: '',
  },
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  isMissionControl: false,
  setMissionControl: (val) => set({ isMissionControl: val }),
  isDemoRunning: false,
  setDemoRunning: (val) => set({ isDemoRunning: val }),
  demoStep: 0,
  setDemoStep: (step) => set({ demoStep: step }),

  currentLang: localStorage.getItem('manganex_lang') || 'en',
  setLanguage: (lang) => {
    localStorage.setItem('manganex_lang', lang);
    set({ currentLang: lang });
  },
}));
