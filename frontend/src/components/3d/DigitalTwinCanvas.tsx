import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useStore, Zone, Mine } from '../../store/useStore';
import { Terrain3D } from './Terrain3D';
import { MineMarkers3D } from './MineMarkers3D';
import { ProspectivityHeatmap3D } from './ProspectivityHeatmap3D';
import { DrillTargets3D } from './DrillTargets3D';
import { CameraControls3D } from './CameraControls3D';
import { Layers, RotateCcw, Compass, Flame, Pickaxe, X } from 'lucide-react';

interface DigitalTwinCanvasProps {
  zones: Zone[];
  mines: Mine[];
}

export const DigitalTwinCanvas = ({ zones, mines }: DigitalTwinCanvasProps) => {
  const layers = useStore((state) => state.layers);
  const toggleLayer = useStore((state) => state.toggleLayer);
  const resetCamera = useStore((state) => state.resetCamera);
  const flyToTarget = useStore((state) => state.flyToTarget);
  
  const selectedZone = useStore((state) => state.selectedZone);
  const setSelectedZone = useStore((state) => state.setSelectedZone);
  const selectedMine = useStore((state) => state.selectedMine);
  const setSelectedMine = useStore((state) => state.setSelectedMine);

  return (
    <div className="relative w-full h-[620px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl">
      {/* 3D R3F Canvas */}
      <Canvas
        camera={{ position: [25, 25, 35], fov: 45 }}
        shadows
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[30, 40, 20]} intensity={1.4} castShadow shadow-mapSize={[1024, 1024]} />
        <pointLight position={[-20, 30, -20]} intensity={0.5} color="#c084fc" />

        <Suspense fallback={null}>
          <Terrain3D />
          <MineMarkers3D mines={mines} />
          <ProspectivityHeatmap3D zones={zones} />
          <DrillTargets3D zones={zones} />
          <CameraControls3D />
        </Suspense>
      </Canvas>

      {/* Top Floating Control Bar */}
      <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2 bg-slate-900/90 backdrop-blur-md p-2 rounded-xl border border-slate-800 shadow-xl">
        <div className="text-xs font-semibold text-purple-400 px-2 flex items-center gap-1.5 border-r border-slate-800">
          <Layers className="w-4 h-4 text-purple-400" />
          <span>3D Layers</span>
        </div>

        <button
          onClick={() => toggleLayer('terrain')}
          className={`px-2.5 py-1 text-xs rounded-lg transition-all border font-medium ${
            layers.terrain ? 'bg-purple-900/80 border-purple-500 text-purple-200' : 'bg-slate-800/60 border-slate-700 text-slate-400'
          }`}
        >
          Terrain DEM
        </button>

        <button
          onClick={() => toggleLayer('satellite')}
          className={`px-2.5 py-1 text-xs rounded-lg transition-all border font-medium ${
            layers.satellite ? 'bg-emerald-900/80 border-emerald-500 text-emerald-200' : 'bg-slate-800/60 border-slate-700 text-slate-400'
          }`}
        >
          Satellite Texture
        </button>

        <button
          onClick={() => toggleLayer('mines')}
          className={`px-2.5 py-1 text-xs rounded-lg transition-all border font-medium ${
            layers.mines ? 'bg-cyan-900/80 border-cyan-500 text-cyan-200' : 'bg-slate-800/60 border-slate-700 text-slate-400'
          }`}
        >
          Active Mines
        </button>

        <button
          onClick={() => toggleLayer('prospectivity')}
          className={`px-2.5 py-1 text-xs rounded-lg transition-all border font-medium ${
            layers.prospectivity ? 'bg-amber-900/80 border-amber-500 text-amber-200' : 'bg-slate-800/60 border-slate-700 text-slate-400'
          }`}
        >
          AI Prospectivity
        </button>

        <button
          onClick={() => toggleLayer('risk')}
          className={`px-2.5 py-1 text-xs rounded-lg transition-all border font-medium ${
            layers.risk ? 'bg-rose-900/80 border-rose-500 text-rose-200' : 'bg-slate-800/60 border-slate-700 text-slate-400'
          }`}
        >
          Exploration Risk
        </button>

        <button
          onClick={() => toggleLayer('drillTargets')}
          className={`px-2.5 py-1 text-xs rounded-lg transition-all border font-medium ${
            layers.drillTargets ? 'bg-blue-900/80 border-blue-500 text-blue-200' : 'bg-slate-800/60 border-slate-700 text-slate-400'
          }`}
        >
          3D Drill Targets
        </button>

        <button
          onClick={resetCamera}
          className="p-1.5 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-all ml-1"
          title="Reset Camera View"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Fly-To Regional Presets Drawer (Right Top) */}
      <div className="absolute top-4 right-4 z-10 bg-slate-900/90 backdrop-blur-md p-2 rounded-xl border border-slate-800 shadow-xl flex items-center gap-1.5">
        <Compass className="w-4 h-4 text-cyan-400 ml-1" />
        <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mr-1">Fly To:</span>
        
        <button
          onClick={() => flyToTarget(22.0650, 85.4050)} // Keonjhar
          className="px-2 py-0.5 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700"
        >
          Keonjhar (Odisha)
        </button>

        <button
          onClick={() => flyToTarget(21.8415, 80.2210)} // Balaghat
          className="px-2 py-0.5 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700"
        >
          Balaghat (MP)
        </button>

        <button
          onClick={() => flyToTarget(21.5372, 79.7042)} // Bhandara
          className="px-2 py-0.5 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700"
        >
          Bhandara (MH)
        </button>

        <button
          onClick={() => flyToTarget(15.0820, 76.5460)} // Sandur
          className="px-2 py-0.5 text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-700"
        >
          Sandur (Karnataka)
        </button>
      </div>

      {/* Prospectivity Legend (Bottom Left) */}
      <div className="absolute bottom-4 left-4 z-10 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs text-slate-300 shadow-xl max-w-xs">
        <div className="font-semibold text-slate-200 mb-1.5 flex items-center justify-between">
          <span>Prospectivity Index</span>
          <span className="text-[10px] text-amber-400 font-mono">0 - 100 Score</span>
        </div>
        <div className="grid grid-cols-5 gap-1 text-[10px] font-mono text-center">
          <div className="p-1 rounded bg-slate-600 text-white">Very Low</div>
          <div className="p-1 rounded bg-blue-600 text-white">Low</div>
          <div className="p-1 rounded bg-yellow-600 text-white">Mod</div>
          <div className="p-1 rounded bg-orange-600 text-white">High</div>
          <div className="p-1 rounded bg-red-600 text-white">V. High</div>
        </div>
        <div className="text-[10px] text-slate-400 mt-2 italic border-t border-slate-800 pt-1">
          * AI Predictions are decision-support estimates & NOT certified reserves.
        </div>
      </div>

      {/* Selected Zone / Mine Detail Overlay Panel (Bottom Right) */}
      {(selectedZone || selectedMine) && (
        <div className="absolute bottom-4 right-4 z-20 w-80 bg-slate-900/95 backdrop-blur-md p-4 rounded-xl border border-purple-500/40 shadow-2xl text-slate-200 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
            <div className="flex items-center gap-2">
              {selectedZone ? (
                <Flame className="w-4 h-4 text-amber-400" />
              ) : (
                <Pickaxe className="w-4 h-4 text-purple-400" />
              )}
              <h4 className="font-bold text-sm text-white">
                {selectedZone ? selectedZone.name : selectedMine?.name}
              </h4>
            </div>
            <button
              onClick={() => {
                setSelectedZone(null);
                setSelectedMine(null);
              }}
              className="text-slate-400 hover:text-white p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {selectedZone ? (
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Zone Code:</span>
                <span className="font-mono text-purple-300">{selectedZone.zone_code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Region:</span>
                <span className="text-slate-200">{selectedZone.region}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">AI Prospectivity:</span>
                <span className="font-bold text-amber-400">{selectedZone.prospectivity_score}/100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Model Confidence:</span>
                <span className="font-semibold text-emerald-400">{selectedZone.confidence_score}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Estimated Potential:</span>
                <span className="font-mono text-cyan-300">{selectedZone.estimated_tonnage_mt} Mt</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Geology:</span>
                <span className="text-slate-300 truncate max-w-[140px]">{selectedZone.geological_type}</span>
              </div>
              <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400">
                <div className="text-amber-400 font-semibold mb-0.5">Recommended Action:</div>
                Initiate Phase-II Diamond Core Drilling to confirm manganese ore grade & depth.
              </div>
            </div>
          ) : (
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Operator:</span>
                <span className="font-semibold text-purple-300">{selectedMine?.operator}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Region:</span>
                <span className="text-slate-200">{selectedMine?.region}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Annual Production:</span>
                <span className="font-bold text-emerald-400">{selectedMine?.production_mt} Mtpa</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Capacity:</span>
                <span className="font-mono text-slate-300">{selectedMine?.capacity_mt} Mtpa</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Ore Grade:</span>
                <span className="text-amber-300">{selectedMine?.grade}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-semibold">
                  {selectedMine?.status}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
