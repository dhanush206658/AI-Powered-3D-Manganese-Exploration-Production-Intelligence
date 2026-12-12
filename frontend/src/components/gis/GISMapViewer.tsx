import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { useStore, Zone, Mine } from '../../store/useStore';
import { api } from '../../services/api';
import { Layers, Activity, Ruler, Target, ShieldAlert, ChevronRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

import 'leaflet/dist/leaflet.css';

// Fix Leaflet marker icon urls
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface GISMapViewerProps {
  zones: Zone[];
  mines: Mine[];
}

export const GISMapViewer: React.FC<GISMapViewerProps> = ({ zones, mines }) => {
  const setSelectedZone = useStore((state) => state.setSelectedZone);
  const setSelectedMine = useStore((state) => state.setSelectedMine);
  const flyToTarget = useStore((state) => state.flyToTarget);

  const [crossSectionPoints, setCrossSectionPoints] = useState<[number, number][]>([]);
  const [crossSectionProfile, setCrossSectionProfile] = useState<any | null>(null);
  const [isDrawMode, setIsDrawMode] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(false);

  // Leaflet map click listener for cross section drawing
  const MapClickListener = () => {
    useMapEvents({
      click(e) {
        if (isDrawMode) {
          const newPts: [number, number][] = [...crossSectionPoints, [e.latlng.lat, e.latlng.lng]];
          if (newPts.length === 2) {
            setCrossSectionPoints(newPts);
            setIsDrawMode(false);
            fetchCrossSection(newPts[0], newPts[1]);
          } else {
            setCrossSectionPoints(newPts);
          }
        }
      },
    });
    return null;
  };

  const fetchCrossSection = async (pt1: [number, number], pt2: [number, number]) => {
    setLoadingProfile(true);
    try {
      const data = await api.getCrossSection(pt1[0], pt1[1], pt2[0], pt2[1]);
      setCrossSectionProfile(data);
    } catch (err) {
      console.error("Cross section failed:", err);
    } finally {
      setLoadingProfile(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full h-[480px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
        <MapContainer
          center={[21.5, 81.0]}
          zoom={6}
          className="w-full h-full z-0"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <MapClickListener />

          {/* Mines Markers */}
          {mines.map((m) => (
            <Marker
              key={`mine-${m.id}`}
              position={[m.latitude, m.longitude]}
              eventHandlers={{
                click: () => {
                  setSelectedMine(m);
                  flyToTarget(m.latitude, m.longitude);
                },
              }}
            >
              <Popup>
                <div className="text-xs p-1">
                  <div className="font-bold text-purple-900">{m.name}</div>
                  <div>Production: {m.production_mt} Mtpa</div>
                  <div>Operator: {m.operator}</div>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Cross Section Drawn Polyline */}
          {crossSectionPoints.length > 0 && (
            <Polyline positions={crossSectionPoints} color="#06b6d4" weight={4} dashArray="6,6" />
          )}
        </MapContainer>

        {/* GIS Controls Overlay */}
        <div className="absolute top-4 left-4 z-10 bg-slate-900/90 backdrop-blur-md p-2 rounded-xl border border-slate-800 shadow-xl flex items-center gap-2">
          <button
            onClick={() => {
              setCrossSectionPoints([]);
              setCrossSectionProfile(null);
              setIsDrawMode(!isDrawMode);
            }}
            className={`px-3 py-1.5 text-xs rounded-lg font-semibold flex items-center gap-1.5 border transition-all ${
              isDrawMode
                ? 'bg-cyan-900 border-cyan-400 text-cyan-200 animate-pulse'
                : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <Ruler className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isDrawMode ? 'Click 2 Points on Map...' : 'Draw Cross-Section Line'}</span>
          </button>

          {crossSectionPoints.length > 0 && (
            <button
              onClick={() => {
                setCrossSectionPoints([]);
                setCrossSectionProfile(null);
              }}
              className="px-2 py-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700"
            >
              Clear Line
            </button>
          )}
        </div>
      </div>

      {/* Cross Section Depth Profile Visualization Panel */}
      {crossSectionProfile && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl animate-in fade-in duration-300">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                Geological Subsurface Cross-Section Profile
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Distance: {crossSectionProfile.total_distance_km} km | Coordinates: [{crossSectionProfile.start_point.join(', ')}] to [{crossSectionProfile.end_point.join(', ')}]
              </p>
            </div>
            <span className="px-2.5 py-1 rounded bg-amber-950/80 border border-amber-500/50 text-amber-300 text-[10px] font-mono">
              SIMULATED / DEMO SUBSURFACE DATA
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={crossSectionProfile.profile}>
                <XAxis dataKey="distance_km" unit=" km" stroke="#64748b" fontSize={11} />
                <YAxis unit=" m" stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="surface_elevation_m" name="Surface Elevation (m)" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                <Area type="monotone" dataKey="alluvium_bottom_m" name="Alluvium Horizon (m)" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} />
                <Area type="monotone" dataKey="manganese_ore_bottom_m" name="Manganese Ore Horizon (m)" stroke="#a855f7" fill="#a855f7" fillOpacity={0.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};
