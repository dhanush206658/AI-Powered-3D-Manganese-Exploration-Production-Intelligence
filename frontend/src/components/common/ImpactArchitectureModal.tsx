import React from 'react';
import { Network, Zap, ShieldCheck, Award, Sparkles, X } from 'lucide-react';

interface ImpactArchitectureModalProps {
  onClose: () => void;
}

export const ImpactArchitectureModal: React.FC<ImpactArchitectureModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-950 border border-purple-500/50 text-purple-300">
              <Network className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">System Architecture & National Impact</h3>
              <p className="text-xs text-slate-400">Why MANGANEX 3D matters for Ministry of Steel</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Why MANGANEX 3D Impact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">1. The Challenge</div>
            <p className="text-xs text-slate-300">
              Fragmented geological records, manual mineral screening, and uncoordinated mine capacity forecasting leading to steel sector supply risk.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">2. The AI & Space Solution</div>
            <p className="text-xs text-slate-300">
              Multispectral Sentinel-2B/Landsat spectral ratio fusion + DEM terrain elevation + Random Forest AI prospectivity scoring.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">3. Strategic Impact</div>
            <p className="text-xs text-slate-300">
              Accelerated target screening, reduced exploration risk, and proactive shortfall mitigation for national steel infrastructure.
            </p>
          </div>
        </div>

        {/* Interactive Architecture Flow Diagram */}
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            End-to-End System Dataflow Architecture
          </h4>

          <div className="font-mono text-[11px] bg-slate-900 p-4 rounded-xl text-slate-300 overflow-x-auto leading-relaxed border border-slate-800">
{`                 SPACE TECHNOLOGY (Sentinel-2B / Landsat-9)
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
             FASTAPI REST API + POSTGIS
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
             WHAT-IF SIMULATOR + COPILOT`}
          </div>
        </div>
      </div>
    </div>
  );
};
