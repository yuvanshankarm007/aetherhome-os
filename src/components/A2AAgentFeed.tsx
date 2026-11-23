import React, { useState } from 'react';
import { AGENT_CARDS } from '../protocols/a2a';
import type { A2AMessage, AgentCard } from '../protocols/a2a';
import type { HybridInferenceResult } from '../services/firebaseHybridAI';
import { Zap, Sprout, ShieldAlert, Layers, Send, Sparkles, Cpu, Clock, Terminal, CheckCircle2 } from 'lucide-react';

interface A2AAgentFeedProps {
  messages: A2AMessage[];
  onSendUserPrompt: (prompt: string) => Promise<HybridInferenceResult>;
  lastInferenceResult: HybridInferenceResult | null;
  isProcessing: boolean;
  offlineMode: boolean;
}

export const A2AAgentFeed: React.FC<A2AAgentFeedProps> = ({
  messages,
  onSendUserPrompt,
  lastInferenceResult,
  isProcessing,
  offlineMode,
}) => {
  const [inputPrompt, setInputPrompt] = useState('');

  const quickPrompts = [
    '⚡ Optimize home energy for peak tariff window',
    '🌱 Why was the garden drip pump deferred?',
    '🛡️ Run circuit safety diagnostic on Gemini Nano',
    '🔌 Check for phantom loads across all smart plugs',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputPrompt.trim() || isProcessing) return;
    const p = inputPrompt;
    setInputPrompt('');
    await onSendUserPrompt(p);
  };

  const getAgentIcon = (id: string) => {
    if (id.includes('energy')) return <Zap className="w-4 h-4 text-cyan-400" />;
    if (id.includes('garden')) return <Sprout className="w-4 h-4 text-emerald-400" />;
    if (id.includes('guardian')) return <ShieldAlert className="w-4 h-4 text-red-400" />;
    return <Layers className="w-4 h-4 text-indigo-400" />;
  };

  return (
    <div className="space-y-6">
      {/* 2026 Protocol Header */}
      <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl">
              <Terminal className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                A2A (Google Agent2Agent) & AG-UI Protocol Feed
              </h2>
              <p className="text-xs text-slate-400">
                Autonomous multi-agent consensus bus backed by Model Context Protocol (MCP) device tools
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-xl text-xs font-mono bg-slate-950 text-cyan-400 border border-slate-800">
            A2A Spec v1.0 • Signed Ed25519
          </span>
          <span className="px-2.5 py-1 rounded-xl text-xs font-mono bg-slate-950 text-indigo-400 border border-slate-800">
            MCP Toolbus Active
          </span>
        </div>
      </div>

      {/* 4 Specialized Agent Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.values(AGENT_CARDS).map((card: AgentCard) => (
          <div key={card.id} className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-slate-800 border border-slate-700/60">
                {getAgentIcon(card.id)}
              </div>
              <span className="text-[10px] font-mono text-slate-500">
                Weight: {card.priorityWeight}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white">{card.name}</h3>
              <p className="text-xs text-slate-400 font-medium">{card.role}</p>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">
              {card.description}
            </p>

            <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span>{card.publicKeyFingerprint}</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Signed
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* A2A Protocol Negotiation Live Stream */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <h3 className="text-sm font-bold text-white tracking-tight">Live A2A Inter-Agent Negotiation Stream</h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">{messages.length} Events Synced</span>
        </div>

        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-cyan-400 flex items-center gap-1">
                    {getAgentIcon(msg.senderId)}
                    {msg.senderName}
                  </span>
                  <span className="text-slate-500">→</span>
                  <span className="text-slate-300 font-medium">
                    {msg.recipientId === 'user-broadcast' ? 'Homeowner Broadcast' : msg.recipientId}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-amber-300 border border-slate-800">
                    {msg.messageType}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{msg.timestamp}</span>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed font-sans">{msg.content}</p>

              {msg.actionPayload && (
                <div className="flex items-center gap-2 pt-1.5 text-[11px] font-mono text-cyan-300 bg-cyan-950/20 px-2 py-1 rounded-lg border border-cyan-900/30">
                  <Terminal className="w-3 h-3 text-cyan-400" />
                  <span>Tool: {msg.actionPayload.toolName}</span>
                  {msg.actionPayload.estimatedSavingsInr && (
                    <span className="text-emerald-400 font-semibold ml-auto">
                      Savings: ₹{msg.actionPayload.estimatedSavingsInr}.00
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* AG-UI Interactive Copilot */}
      <div className="bg-gradient-to-br from-slate-900/90 to-indigo-950/20 border border-indigo-800/40 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              AG-UI Human-in-the-Loop Interactive Command
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Interact directly with the AetherHome swarm. Prompts execute on-device (Gemini Nano) or cloud hybrid fallback.
            </p>
          </div>

          {lastInferenceResult && (
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-slate-300 font-semibold">{lastInferenceResult.modelIdentifier}</span>
              <span className="text-slate-500">|</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {lastInferenceResult.latencyMs}ms
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-cyan-300">₹{lastInferenceResult.costInr.toFixed(2)} cost</span>
            </div>
          )}
        </div>

        {/* Quick Click Prompts */}
        <div className="flex flex-wrap gap-2">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => onSendUserPrompt(qp)}
              disabled={isProcessing}
              className="text-xs px-3 py-1.5 rounded-xl bg-slate-950/70 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 transition-colors"
            >
              {qp}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            placeholder={
              offlineMode
                ? '⚡ Airplane mode active: prompt runs 100% on local Gemini Nano (0ms cloud)...'
                : 'Ask AetherHome OS or dispatch a smart home command...'
            }
            className="flex-1 bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <button
            type="submit"
            disabled={isProcessing || !inputPrompt.trim()}
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-indigo-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 hover:opacity-95 transition-all shadow-md shadow-cyan-500/20 disabled:opacity-50"
          >
            <Send className="w-3.5 h-3.5 fill-slate-950" />
            {isProcessing ? 'Processing...' : 'Dispatch'}
          </button>
        </form>

        {/* Last AI Output Display */}
        {lastInferenceResult && (
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 leading-relaxed space-y-2">
            <div className="flex items-center justify-between pb-1 border-b border-slate-800/60 text-[11px] text-slate-400 font-mono">
              <span className="text-cyan-400 font-bold">
                {lastInferenceResult.engine === 'ON_DEVICE_GEMINI_NANO' ? '⚡ On-Device Gemini Nano Execution' : '☁️ Firebase AI Logic Cloud Fallback'}
              </span>
              <span>Tokens: ~{lastInferenceResult.tokensEstimated}</span>
            </div>
            <div className="whitespace-pre-line font-sans">{lastInferenceResult.text}</div>
          </div>
        )}
      </div>
    </div>
  );
};
