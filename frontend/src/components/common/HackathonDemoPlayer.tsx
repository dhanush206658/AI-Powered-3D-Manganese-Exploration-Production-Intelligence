import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { useTranslation } from 'react-i18next';
import { Play, Pause, FastForward, CheckCircle2, X } from 'lucide-react';

export const HackathonDemoPlayer: React.FC = () => {
  const isDemoRunning = useStore((state) => state.isDemoRunning);
  const setDemoRunning = useStore((state) => state.setDemoRunning);
  const demoStep = useStore((state) => state.demoStep);
  const setDemoStep = useStore((state) => state.setDemoStep);
  
  const setActiveTab = useStore((state) => state.setActiveTab);
  const toggleLayer = useStore((state) => state.toggleLayer);
  const flyToTarget = useStore((state) => state.flyToTarget);
  const setLanguage = useStore((state) => state.setLanguage);
  const { i18n } = useTranslation();

  const steps = [
    { label: '1. Initialize 3D Digital Twin Canvas', action: () => setActiveTab('digital_twin') },
    { label: '2. Enable Satellite Texture Layer', action: () => toggleLayer('satellite') },
    { label: '3. Render Known Active Manganese Mines', action: () => toggleLayer('mines') },
    { label: '4. Activate AI Prospectivity Engine Overlay', action: () => toggleLayer('prospectivity') },
    { label: '5. Zoom to #1 Priority Exploration Target (Barbil-Joda)', action: () => flyToTarget(22.0650, 85.4050) },
    { label: '6. Inspect AI Feature Contribution & SHAP Breakdown', action: () => setActiveTab('prospectivity') },
    { label: '7. Analyze 5-Year National Production Outlook', action: () => setActiveTab('production') },
    { label: '8. Compute Supply-Demand Shortfall Deficit', action: () => setActiveTab('shortfall') },
    { label: '9. Rank Exploration Targets by Priority Score', action: () => setActiveTab('exploration') },
    { label: '10. Execute What-If Production Expansion Scenario', action: () => setActiveTab('scenarios') },
    { label: '11. Query MANGANEX Copilot AI Assistant', action: () => setActiveTab('copilot') },
    { label: '12. Switch Multilingual Support (Tamil / Hindi)', action: () => {
        i18n.changeLanguage('ta');
        setLanguage('ta');
      } 
    },
  ];

  useEffect(() => {
    let timer: any = null;
    if (isDemoRunning) {
      if (demoStep < steps.length) {
        steps[demoStep].action();
        timer = setTimeout(() => {
          setDemoStep(demoStep + 1);
        }, 3500); // 3.5 sec per step = ~42-60 seconds full flow
      } else {
        setDemoRunning(false);
        setDemoStep(0);
      }
    }
    return () => clearTimeout(timer);
  }, [isDemoRunning, demoStep]);

  if (!isDemoRunning) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 border border-purple-500/60 backdrop-blur-md px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-4 text-white text-xs animate-in slide-in-from-bottom duration-300">
      <div className="p-2 rounded-xl bg-purple-950 border border-purple-500 text-purple-400 font-bold">
        90s DEMO
      </div>

      <div className="space-y-0.5">
        <div className="font-bold text-slate-100 flex items-center gap-2">
          <span>{steps[demoStep]?.label || 'Demo Completed'}</span>
          <span className="font-mono text-[10px] text-purple-400">
            [{demoStep + 1}/{steps.length}]
          </span>
        </div>
        <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${((demoStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <button
        onClick={() => {
          setDemoRunning(false);
          setDemoStep(0);
        }}
        className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg ml-2"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
