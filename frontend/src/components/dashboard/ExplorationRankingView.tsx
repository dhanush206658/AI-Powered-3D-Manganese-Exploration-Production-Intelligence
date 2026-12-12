import React from 'react';
import { useStore, Zone } from '../../store/useStore';
import { Award, Flame, Eye, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

interface ExplorationRankingViewProps {
  zones: Zone[];
}

export const ExplorationRankingView: React.FC<ExplorationRankingViewProps> = ({ zones }) => {
  const setSelectedZone = useStore((state) => state.setSelectedZone);
  const flyToTarget = useStore((state) => state.flyToTarget);
  const setActiveTab = useStore((state) => state.setActiveTab);

  // Sort descending by priority_score
  const sorted = [...zones].sort((a, b) => b.priority_score - a.priority_score);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-500/50 text-amber-300">
            <Award className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100">National Exploration Target Priority Ranking</h3>
            <p className="text-xs text-slate-400">Ranked by AI Prospectivity, Confidence, Accessibility, & Resource Potential</p>
          </div>
        </div>
        <span className="text-xs text-slate-400 font-mono">Total Targets: {zones.length}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/50">
              <th className="p-3">Rank</th>
              <th className="p-3">Zone Code & Name</th>
              <th className="p-3">Region</th>
              <th className="p-3">Prospectivity</th>
              <th className="p-3">Confidence</th>
              <th className="p-3">Risk</th>
              <th className="p-3">Est. Tonnage</th>
              <th className="p-3">Priority Score</th>
              <th className="p-3 text-right">3D Focus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {sorted.map((z, idx) => (
              <tr
                key={z.id}
                onClick={() => {
                  setSelectedZone(z);
                  flyToTarget(z.latitude, z.longitude);
                }}
                className="hover:bg-slate-800/60 cursor-pointer transition-colors"
              >
                <td className="p-3 font-mono font-bold text-amber-400">#{idx + 1}</td>
                <td className="p-3 font-semibold text-white">
                  <div>{z.name}</div>
                  <div className="text-[10px] text-purple-400 font-mono">{z.zone_code}</div>
                </td>
                <td className="p-3 text-slate-300">{z.region}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded font-bold text-amber-300 bg-amber-950/80 border border-amber-800 font-mono">
                    {z.prospectivity_score}/100
                  </span>
                </td>
                <td className="p-3 text-emerald-400 font-semibold">{z.confidence_score}%</td>
                <td className="p-3 font-mono text-slate-400">{z.risk_score}</td>
                <td className="p-3 font-mono text-cyan-300">{z.estimated_tonnage_mt} Mt</td>
                <td className="p-3">
                  <div className="font-bold text-purple-300 text-sm font-mono">{z.priority_score}</div>
                </td>
                <td className="p-3 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedZone(z);
                      flyToTarget(z.latitude, z.longitude);
                      setActiveTab('digital_twin');
                    }}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all"
                    title="Focus 3D View"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
