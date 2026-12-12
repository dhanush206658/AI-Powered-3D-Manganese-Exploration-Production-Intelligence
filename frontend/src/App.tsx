import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore, Zone, Mine } from './store/useStore';
import { api } from './services/api';

import { OverviewDashboard } from './components/dashboard/OverviewDashboard';
import { DigitalTwinCanvas } from './components/3d/DigitalTwinCanvas';
import { GISMapViewer } from './components/gis/GISMapViewer';
import { ExplorationRankingView } from './components/dashboard/ExplorationRankingView';
import { ScenarioSimulator } from './components/scenario/ScenarioSimulator';
import { DataCenterView } from './components/datacenter/DataCenterView';
import { MANGANEXCopilot } from './components/copilot/MANGANEXCopilot';
import { ReportGenerator } from './components/reports/ReportGenerator';
import { ImpactArchitectureModal } from './components/common/ImpactArchitectureModal';
import { ResponsibleAIPage } from './components/common/ResponsibleAIPage';
import { LanguageSwitcher } from './components/common/LanguageSwitcher';
import { HackathonDemoPlayer } from './components/common/HackathonDemoPlayer';

import {
  Compass, Play, Layers, ShieldAlert, Cpu, BarChart3, Sliders,
  Database, Bot, FileText, Network, Scale, ChevronRight, Sparkles, Pickaxe
} from 'lucide-react';

export const App: React.FC = () => {
  const { t } = useTranslation();
  const activeTab = useStore((state) => state.activeTab);
  const setActiveTab = useStore((state) => state.setActiveTab);
  const setDemoRunning = useStore((state) => state.setDemoRunning);

  const [summary, setSummary] = useState<any | null>(null);
  const [zones, setZones] = useState<Zone[]>([]);
  const [mines, setMines] = useState<Mine[]>([]);
  const [shortfallData, setShortfallData] = useState<any | null>(null);

  const [showImpactModal, setShowImpactModal] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, zRes, mRes, sRes] = await Promise.all([
          api.getDashboardSummary(),
          api.getGeologicalZones(),
          api.getMines(),
          api.getShortfall(),
        ]);
        setSummary(sumRes);
        setZones(zRes);
        setMines(mRes);
        setShortfallData(sRes);
      } catch (err) {
        console.error('Failed to load backend API data:', err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white pb-12">
      {/* Top Glassmorphism Navigation Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Brand Logo & Titles */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
            <div className="p-2 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-700 shadow-lg shadow-purple-900/40">
              <Compass className="w-6 h-6 text-white animate-spin-slow" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-white font-mono">MANGANEX 3D</h1>
                <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800 font-mono font-semibold">
                  v2.4-PROD
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">
                {t('app.subtitle')}
              </p>
            </div>
          </div>

          {/* Controls & Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDemoRunning(true)}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg flex items-center gap-2 transition-all scale-105"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>{t('actions.start_demo')}</span>
            </button>

            <button
              onClick={() => setShowImpactModal(true)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Network className="w-3.5 h-3.5 text-purple-400" />
              <span>Impact & Arch</span>
            </button>

            <LanguageSwitcher />
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1 overflow-x-auto text-xs font-medium border-t border-slate-800/60 py-1.5">
          {[
            { id: 'overview', label: t('nav.overview'), icon: BarChart3 },
            { id: 'digital_twin', label: t('nav.digital_twin'), icon: Layers },
            { id: 'prospectivity', label: t('nav.prospectivity'), icon: Cpu },
            { id: 'production', label: t('nav.production'), icon: Pickaxe },
            { id: 'shortfall', label: t('nav.shortfall'), icon: ShieldAlert },
            { id: 'exploration', label: t('nav.exploration'), icon: Sparkles },
            { id: 'scenarios', label: t('nav.scenarios'), icon: Sliders },
            { id: 'datacenter', label: t('nav.datacenter'), icon: Database },
            { id: 'copilot', label: t('nav.copilot'), icon: Bot },
            { id: 'reports', label: t('nav.reports'), icon: FileText },
            { id: 'responsible_ai', label: t('nav.responsible_ai'), icon: Scale },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-purple-900/80 text-purple-200 border border-purple-500/60 font-semibold shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-purple-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Scientific Disclaimer Banner */}
      <div className="bg-amber-950/40 border-b border-amber-500/30 px-4 py-2 text-center text-[11px] text-amber-200/90 font-medium">
        <span className="font-bold text-amber-400 uppercase mr-1">Scientific Disclaimer:</span>
        {t('disclaimer.scientific')}
      </div>

      {/* Main Page Body Container */}
      <main className="max-w-7xl mx-auto px-4 pt-6 space-y-6">
        {activeTab === 'overview' && (
          <OverviewDashboard summary={summary} zones={zones} mines={mines} shortfallData={shortfallData} />
        )}

        {activeTab === 'digital_twin' && (
          <div className="space-y-6">
            <DigitalTwinCanvas zones={zones} mines={mines} />
            <GISMapViewer zones={zones} mines={mines} />
          </div>
        )}

        {activeTab === 'prospectivity' && (
          <div className="space-y-6">
            <ExplorationRankingView zones={zones} />
            <DigitalTwinCanvas zones={zones} mines={mines} />
          </div>
        )}

        {activeTab === 'production' && (
          <OverviewDashboard summary={summary} zones={zones} mines={mines} shortfallData={shortfallData} />
        )}

        {activeTab === 'shortfall' && (
          <ScenarioSimulator />
        )}

        {activeTab === 'exploration' && (
          <ExplorationRankingView zones={zones} />
        )}

        {activeTab === 'scenarios' && (
          <ScenarioSimulator />
        )}

        {activeTab === 'datacenter' && (
          <DataCenterView />
        )}

        {activeTab === 'copilot' && (
          <MANGANEXCopilot />
        )}

        {activeTab === 'reports' && (
          <ReportGenerator zones={zones} mines={mines} />
        )}

        {activeTab === 'responsible_ai' && (
          <ResponsibleAIPage />
        )}
      </main>

      {/* Overlays */}
      <HackathonDemoPlayer />
      {showImpactModal && <ImpactArchitectureModal onClose={() => setShowImpactModal(false)} />}
    </div>
  );
};
