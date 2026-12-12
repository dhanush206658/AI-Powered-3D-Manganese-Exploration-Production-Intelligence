import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Sliders, TrendingUp, AlertOctagon, CheckCircle, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export const ScenarioSimulator: React.FC = () => {
  const [prodMod, setProdMod] = useState(5);
  const [demandMod, setDemandMod] = useState(2);
  const [expCap, setExpCap] = useState(0.5);
  const [budget, setBudget] = useState(25);

  const [simulationResult, setSimulationResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const data = await api.simulateScenario(prodMod, demandMod, expCap, budget);
      setSimulationResult(data);
    } catch (err) {
      console.error("Simulation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runSimulation();
  }, [prodMod, demandMod, expCap, budget]);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-950/80 border border-amber-500/50 text-amber-300">
              <Sliders className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100">Exploration & Production Scenario Simulator</h3>
              <p className="text-xs text-slate-400">Simulate production growth, mine expansion, and demand trajectory shifts</p>
            </div>
          </div>
          <span className="px-3 py-1 rounded bg-amber-950 text-amber-400 border border-amber-800 text-xs font-mono">
            SCENARIO SIMULATION — NOT AN OFFICIAL FORECAST
          </span>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-300 font-semibold">Production Growth Modifier</span>
              <span className="font-mono text-emerald-400">+{prodMod}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="25"
              step="1"
              value={prodMod}
              onChange={(e) => setProdMod(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-300 font-semibold">Steel Demand Growth Modifier</span>
              <span className="font-mono text-amber-400">+{demandMod}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="20"
              step="1"
              value={demandMod}
              onChange={(e) => setDemandMod(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-300 font-semibold">New Mine Expansion Capacity</span>
              <span className="font-mono text-cyan-400">+{expCap} Mtpa</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="2.0"
              step="0.1"
              value={expCap}
              onChange={(e) => setExpCap(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-300 font-semibold">Exploration Capex Budget</span>
              <span className="font-mono text-purple-400">${budget}M USD</span>
            </div>
            <input
              type="range"
              min="5"
              max="100"
              step="5"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Results Comparison Chart */}
      {simulationResult && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-xs text-slate-400">Baseline 5-Yr Shortfall</div>
              <div className="text-xl font-bold text-slate-200 font-mono mt-1">
                {simulationResult.baseline_summary.total_5yr_shortfall_mt} Mt
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-xs text-slate-400">Simulated 5-Yr Shortfall</div>
              <div className="text-xl font-bold text-emerald-400 font-mono mt-1">
                {simulationResult.scenario_summary.total_5yr_shortfall_mt} Mt
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-xs text-slate-400">Total Deficit Mitigated</div>
              <div className="text-xl font-bold text-cyan-400 font-mono mt-1">
                {roundVal(
                  simulationResult.baseline_summary.total_5yr_shortfall_mt -
                    simulationResult.scenario_summary.total_5yr_shortfall_mt
                )}{' '}
                Mt
              </div>
            </div>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={simulationResult.timeline_comparison}>
                <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                <YAxis unit=" Mt" stroke="#64748b" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="baseline_shortfall_mt" name="Baseline Shortfall (Mt)" fill="#f97316" radius={[4, 4, 0, 0]} />
                <Bar dataKey="scenario_shortfall_mt" name="Simulated Shortfall (Mt)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

const roundVal = (v: number) => Math.round(v * 100) / 100;
