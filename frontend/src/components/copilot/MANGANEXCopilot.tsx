import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { api } from '../../services/api';
import { Bot, Send, Sparkles, MapPin, Layers, CheckCircle2, ShieldAlert } from 'lucide-react';

export const MANGANEXCopilot: React.FC = () => {
  const currentLang = useStore((state) => state.currentLang);
  const toggleLayer = useStore((state) => state.toggleLayer);
  const flyToTarget = useStore((state) => state.flyToTarget);
  const setActiveTab = useStore((state) => state.setActiveTab);

  const [inputPrompt, setInputPrompt] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'copilot'; text: string; action?: string }>>([
    {
      sender: 'copilot',
      text: 'Greetings. I am MANGANEX AI Copilot. Ask me about manganese target prospectivity, regional production forecasts, supply shortfalls, or tell me to zoom to target zones.',
    },
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!inputPrompt.trim()) return;

    const userText = inputPrompt;
    setInputPrompt('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await api.queryCopilot(userText, currentLang);
      
      // Execute 3D Map / Tab Action if returned
      if (res.map_action === 'ENABLE_PROSPECTIVITY_LAYER') {
        toggleLayer('prospectivity');
        setActiveTab('digital_twin');
      } else if (res.map_action === 'FLY_TO_ZONE' && res.target_coords) {
        flyToTarget(res.target_coords[0], res.target_coords[1]);
        setActiveTab('digital_twin');
      } else if (res.map_action === 'SHOW_MINES') {
        toggleLayer('mines');
        setActiveTab('digital_twin');
      } else if (res.map_action === 'OPEN_SHORTFALL_VIEW') {
        setActiveTab('shortfall');
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'copilot',
          text: res.response,
          action: res.map_action,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: 'copilot', text: 'Error contacting AI backend. Please verify server connection.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col h-[520px]">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-950/80 border border-purple-500/50 text-purple-300">
            <Bot className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100 flex items-center gap-2">
              MANGANEX Copilot
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 font-mono border border-emerald-800">
                ACTIVE
              </span>
            </h3>
            <p className="text-xs text-slate-400">Natural Language Geological Intelligence & 3D Control</p>
          </div>
        </div>
        <div className="flex gap-2 text-xs">
          <button
            onClick={() => {
              setInputPrompt('Show highest priority prospectivity zone');
            }}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[11px]"
          >
            Highest Target?
          </button>
          <button
            onClick={() => {
              setInputPrompt('What is the expected 5-year shortfall?');
            }}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[11px]"
          >
            5-Yr Shortfall?
          </button>
        </div>
      </div>

      {/* Messages Window */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3.5 pr-2">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-lg ${
                m.sender === 'user'
                  ? 'bg-purple-600 text-white rounded-br-none'
                  : 'bg-slate-800/90 text-slate-200 border border-slate-700 rounded-bl-none'
              }`}
            >
              <div className="whitespace-pre-line">{m.text}</div>
              {m.action && (
                <div className="mt-2 pt-2 border-t border-slate-700/60 text-[10px] text-cyan-300 font-mono flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>3D Action Executed: {m.action}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-800 text-slate-400 rounded-2xl px-4 py-2.5 text-xs border border-slate-700 animate-pulse">
              Analyzing satellite data & geological models...
            </div>
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className="pt-3 border-t border-slate-800 flex gap-2">
        <input
          type="text"
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask a question or type 'Zoom to highest priority target'..."
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center gap-2 transition-all disabled:opacity-50"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send</span>
        </button>
      </div>
    </div>
  );
};
