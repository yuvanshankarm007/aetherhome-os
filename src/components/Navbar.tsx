import React from 'react';
import { Zap, Wifi, WifiOff, Sun, BatteryCharging } from 'lucide-react';
import type { HouseholdGridMetrics } from '../types/iot';

interface NavbarProps {
  gridMetrics: HouseholdGridMetrics;
  isOfflineMode: boolean;
  onToggleOffline: () => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  nanoReady: boolean;
  onOpenProtocolModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  gridMetrics,
  isOfflineMode,
  onToggleOffline,
  activeTab,
  onSelectTab,
  nanoReady,
  onOpenProtocolModal,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0d1322]/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Live Pulse */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectTab('overview')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                  AetherHome OS
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-400 border border-cyan-800/50">
                  {nanoReady ? 'Nano Ready' : 'Hybrid v2.4'}
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
                Autonomous Smart Property Network
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex space-x-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'overview', label: '⚡ Energy & Plugs' },
              { id: 'garden', label: '🌱 Smart Garden' },
              { id: 'agents', label: '🤖 A2A Protocol' },
              { id: 'safety', label: '🛡️ Circuit Safety' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Live Telemetry & Hybrid Mode Pill */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Protocol Stack Architecture Button */}
            <button
              onClick={onOpenProtocolModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-orange-500/10 via-blue-500/10 to-purple-500/10 border border-slate-700 hover:border-cyan-500/50 text-slate-200 transition-all shadow-sm"
              title="Inspect the 2026 Agent Protocol Stack: MCP ⟷ A2A ⟷ AG-UI"
            >
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="hidden sm:inline">Stack:</span>
              <span className="text-orange-400 font-mono">MCP</span>
              <span className="text-slate-500">•</span>
              <span className="text-blue-400 font-mono">A2A</span>
              <span className="text-slate-500">•</span>
              <span className="text-purple-400 font-mono">AG-UI</span>
            </button>
            {/* Solar & Battery Pill */}
            <div className="hidden lg:flex items-center space-x-3 px-3 py-1.5 bg-slate-900/80 rounded-xl border border-slate-800 text-xs">
              <span className="flex items-center gap-1 text-amber-400 font-medium">
                <Sun className="w-3.5 h-3.5" />
                {gridMetrics.solarGenerationWatts}W
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <BatteryCharging className="w-3.5 h-3.5" />
                {gridMetrics.batteryStoragePct}%
              </span>
            </div>

            {/* Offline / Airplane Mode Switch */}
            <button
              onClick={onToggleOffline}
              title={isOfflineMode ? 'Click to restore Cloud connection' : 'Click to simulate offline / airplane mode'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
                isOfflineMode
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-lg shadow-amber-500/10'
                  : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
              }`}
            >
              {isOfflineMode ? (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span>⚡ On-Device Nano Only</span>
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                  <span>☁️ Cloud Hybrid Fallback</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
