import React from 'react';
import { X, Cpu, Users, Eye, CheckCircle2, ShieldCheck } from 'lucide-react';
import { MCP_TOOLS_CATALOG } from '../protocols/mcp';
import { AGENT_CARDS } from '../protocols/a2a';

interface ProtocolStackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProtocolStackModal: React.FC<ProtocolStackModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0b101d] border border-slate-800 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-slate-100 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-[#0b101d]/95 backdrop-blur z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-950 text-cyan-400 border border-cyan-800/60 font-mono">
                October 2026 Spec
              </span>
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                MCP vs A2A vs AG-UI Architecture in AetherHome OS
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              How AetherHome OS unifies Tools (MCP), Multi-Agent Swarms (Google A2A), and Human Interaction (AG-UI)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Protocol Columns (Matching the GenAI Works Graphic) */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. MCP Column (Model Context Protocol) */}
          <div className="bg-gradient-to-b from-orange-950/20 to-slate-950/60 border border-orange-500/30 rounded-2xl p-5 space-y-4 flex flex-col">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono text-orange-300 font-bold px-2 py-0.5 bg-orange-950/80 rounded border border-orange-800/40">
                ANTHROPIC / LINUX FDN
              </span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">MCP</h3>
              <p className="text-xs text-orange-300 font-medium">Model Context Protocol</p>
            </div>

            <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>
                <strong className="text-white">Connects:</strong> Agents ⟷ IoT Tools & Sensor Data.
              </p>
              <p>
                <strong className="text-white">Think of it as:</strong> One universal standard port for every hardware device.
              </p>
            </div>

            {/* In AetherHome OS */}
            <div className="pt-3 border-t border-slate-800/80 flex-1 space-y-2">
              <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider block">
                AetherHome IoT Tools:
              </span>
              <div className="space-y-1.5 font-mono text-[11px]">
                {MCP_TOOLS_CATALOG.map((tool) => (
                  <div key={tool.name} className="p-2 bg-slate-950/80 rounded-lg border border-slate-850 text-slate-300">
                    <span className="text-orange-400 font-bold block">{tool.name}</span>
                    <span className="text-[10px] text-slate-500 line-clamp-1">{tool.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. A2A Column (Agent2Agent Protocol) */}
          <div className="bg-gradient-to-b from-blue-950/20 to-slate-950/60 border border-blue-500/30 rounded-2xl p-5 space-y-4 flex flex-col">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono text-blue-300 font-bold px-2 py-0.5 bg-blue-950/80 rounded border border-blue-800/40">
                GOOGLE A2A v1.0
              </span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">A2A</h3>
              <p className="text-xs text-blue-300 font-medium">Agent2Agent Protocol</p>
            </div>

            <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>
                <strong className="text-white">Connects:</strong> Agents ⟷ Other Agents.
              </p>
              <p>
                <strong className="text-white">Think of it as:</strong> A shared cryptographically signed language between specialized agents.
              </p>
            </div>

            {/* In AetherHome OS */}
            <div className="pt-3 border-t border-slate-800/80 flex-1 space-y-2">
              <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                Signed Swarm Members:
              </span>
              <div className="space-y-1.5 font-mono text-[11px]">
                {Object.values(AGENT_CARDS).map((card) => (
                  <div key={card.id} className="p-2 bg-slate-950/80 rounded-lg border border-slate-850 text-slate-300">
                    <div className="flex items-center justify-between">
                      <span className="text-blue-400 font-bold">{card.name}</span>
                      <span className="text-[10px] text-emerald-400 flex items-center gap-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Ed25519
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 block">{card.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. AG-UI Column (Agent-User Interaction Protocol) */}
          <div className="bg-gradient-to-b from-purple-950/20 to-slate-950/60 border border-purple-500/30 rounded-2xl p-5 space-y-4 flex flex-col">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                <Eye className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-mono text-purple-300 font-bold px-2 py-0.5 bg-purple-950/80 rounded border border-purple-800/40">
                COPILOTKIT / GOOGLE ADK
              </span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-white">AG-UI</h3>
              <p className="text-xs text-purple-300 font-medium">Agent-User Interaction Protocol</p>
            </div>

            <div className="text-xs text-slate-300 space-y-2 leading-relaxed">
              <p>
                <strong className="text-white">Connects:</strong> Agents ⟷ The Humans Living in the Home.
              </p>
              <p>
                <strong className="text-white">Think of it as:</strong> A live interactive feed with human-in-the-loop action approval cards.
              </p>
            </div>

            {/* In AetherHome OS */}
            <div className="pt-3 border-t border-slate-800/80 flex-1 space-y-2">
              <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider block">
                Human-in-the-Loop Features:
              </span>
              <div className="space-y-1.5 text-[11px] text-slate-300">
                <div className="p-2 bg-slate-950/80 rounded-lg border border-slate-850">
                  <span className="text-purple-300 font-semibold block">Live Thought Stream</span>
                  <span className="text-[10px] text-slate-400">Users see inter-agent negotiations in real time</span>
                </div>
                <div className="p-2 bg-slate-950/80 rounded-lg border border-slate-850">
                  <span className="text-purple-300 font-semibold block">Action Approval Cards</span>
                  <span className="text-[10px] text-slate-400">One-click [Kill Phantom] & [Approve Deferral]</span>
                </div>
                <div className="p-2 bg-slate-950/80 rounded-lg border border-slate-850">
                  <span className="text-purple-300 font-semibold block">Airplane Mode Simulator</span>
                  <span className="text-[10px] text-slate-400">Instant toggle between Gemini Nano & Cloud</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Footer */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> Full Triad Implemented
            </span>
            <span>•</span>
            <span>All 3 layers working together in AetherHome OS runtime</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
