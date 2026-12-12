import React from 'react';
import { useTranslation } from 'react-i18next';
import { useStore, Zone, Mine } from '../../store/useStore';
import { DigitalTwinCanvas } from '../3d/DigitalTwinCanvas';
import { Pickaxe, Flame, AreaChart as AreaIcon, ShieldAlert, Award, TrendingUp, Cpu, Database } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface OverviewDashboardProps {
  summary: any;
  zones: Zone[];
  mines: Mine[];
  shortfallData: any;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  summary,
  zones,
  mines,
  shortfallData,
}) => {
  const { t } = useTranslation();
  const kpis = summary?.kpis || {};

  return (
    <div className="space-y-6">
      {/* 8 Command Center KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.mines')}</div>
          <div className="text-lg font-bold text-white font-mono mt-1 flex items-center gap-1.5">
            <Pickaxe className="w-4 h-4 text-purple-400" />
            {kpis.total_known_mines || 10}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.high_potential')}</div>
          <div className="text-lg font-bold text-amber-400 font-mono mt-1 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-400" />
            {kpis.high_potential_zones || 4}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.exploration_area')}</div>
          <div className="text-lg font-bold text-slate-200 font-mono mt-1">
            {kpis.total_exploration_area_sqkm || 14250} km²
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.current_production')}</div>
          <div className="text-lg font-bold text-emerald-400 font-mono mt-1">
            {kpis.current_annual_production_mt || 3.18} Mt
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.forecast_demand')}</div>
          <div className="text-lg font-bold text-cyan-400 font-mono mt-1">
            {kpis.forecast_demand_2030_mt || 6.84} Mt
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.expected_shortfall')}</div>
          <div className="text-lg font-bold text-rose-400 font-mono mt-1 flex items-center gap-1">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            {kpis.expected_5yr_shortfall_mt || 6.95} Mt
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.ai_confidence')}</div>
          <div className="text-lg font-bold text-purple-300 font-mono mt-1 flex items-center gap-1">
            <Cpu className="w-4 h-4 text-purple-400" />
            {kpis.ai_model_confidence_pct || 91.2}%
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{t('kpi.data_quality')}</div>
          <div className="text-lg font-bold text-emerald-300 font-mono mt-1 flex items-center gap-1">
            <Database className="w-4 h-4 text-emerald-400" />
            {kpis.data_quality_score_pct || 92.5}%
          </div>
        </div>
      </div>

      {/* 3D Digital Twin Hero Section */}
      <DigitalTwinCanvas zones={zones} mines={mines} />

      {/* Production Chart & Shortfall Intelligence Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Production & Demand Trend Chart */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              National Manganese Production & Demand Trajectory (2020 - 2030)
            </h3>
            <span className="text-xs font-mono text-cyan-300">Unit: Million Tonnes (Mt)</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={shortfallData?.timeline || []}>
                <XAxis dataKey="year" stroke="#64748b" fontSize={11} />
                <YAxis unit=" Mt" stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="demand" name="Steel Demand (Mt)" stroke="#f97316" fill="#f97316" fillOpacity={0.25} />
                <Area type="monotone" dataKey="production" name="Manganese Production (Mt)" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Shortfall Risk Gauge Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="font-bold text-sm text-slate-100 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                Shortfall Deficit Intelligence
              </h3>
              <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 font-mono text-xs font-bold">
                HIGH RISK
              </span>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Formula:</span>
                <span className="font-mono text-amber-300">Shortfall = Demand - Production</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Peak Deficit Ratio:</span>
                <span className="font-bold text-rose-400">39.8% (Critical in 2030)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">5-Yr Total Deficit:</span>
                <span className="font-mono text-slate-100 font-bold">6.95 Mt</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Target Exploration Zones:</span>
                <span className="font-semibold text-purple-400">6 High Priority Blocks</span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-400 italic">
            * Recommended Action: Accelerate Phase-II drilling in Barbil-Joda & Sandur belts to offset projected import dependency.
          </div>
        </div>
      </div>
    </div>
  );
};
