import axios from 'axios';

const API_BASE = '/api/v1';

export const api = {
  getHealth: async () => (await axios.get(`${API_BASE}/health`)).data,
  getMines: async () => (await axios.get(`${API_BASE}/mines`)).data,
  getMineById: async (id: number) => (await axios.get(`${API_BASE}/mines/${id}`)).data,
  getGeologicalZones: async () => (await axios.get(`${API_BASE}/geology/zones`)).data,
  getZoneById: async (id: number) => (await axios.get(`${API_BASE}/geology/zones/${id}`)).data,
  getCrossSection: async (startLat: number, startLng: number, endLat: number, endLng: number) =>
    (await axios.post(`${API_BASE}/geology/cross-section`, {
      start_lat: startLat,
      start_lng: startLng,
      end_lat: endLat,
      end_lng: endLng,
      sample_points: 20
    })).data,
  getProspectivity: async () => (await axios.get(`${API_BASE}/prospectivity`)).data,
  getProductionForecast: async () => (await axios.get(`${API_BASE}/production/forecast`)).data,
  getShortfall: async () => (await axios.get(`${API_BASE}/shortfall`)).data,
  getExplorationPriorities: async () => (await axios.get(`${API_BASE}/exploration/priorities`)).data,
  getDashboardSummary: async () => (await axios.get(`${API_BASE}/dashboard/summary`)).data,
  simulateScenario: async (prodMod: number, demandMod: number, expCap: number, budget: number) =>
    (await axios.post(`${API_BASE}/scenario/simulate`, {
      production_modifier_pct: prodMod,
      demand_modifier_pct: demandMod,
      expanded_capacity_mt: expCap,
      exploration_budget_m_usd: budget
    })).data,
  queryCopilot: async (prompt: string, language: string) =>
    (await axios.post(`${API_BASE}/ai/copilot`, { prompt, language })).data,
  getDatasets: async () => (await axios.get(`${API_BASE}/data/datasets`)).data,
  uploadDataset: async (name: string, source: string, fileType: string) =>
    (await axios.post(`${API_BASE}/data/upload`, { name, source, file_type: fileType })).data,
  getModelRegistry: async () => (await axios.get(`${API_BASE}/ai/models`)).data,
  getModelDrift: async () => (await axios.get(`${API_BASE}/ai/drift`)).data,
};
