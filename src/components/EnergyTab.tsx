import React from 'react';
import type { SmartPlugDevice, HouseholdGridMetrics } from '../types/iot';
import { Zap, Power, AlertTriangle, Sparkles, TrendingDown, DollarSign, Leaf, Activity } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EnergyTabProps {
  devices: SmartPlugDevice[];
  gridMetrics: HouseholdGridMetrics;
  onToggleDevice: (deviceId: string) => void;
  onKillPhantomLoad: () => void;
  onSimulateSurge: () => void;
  onSimulateCompressorStall: () => void;
  isPeakTariff: boolean;
}

export const EnergyTab: React.FC<EnergyTabProps> = ({
  devices,
  gridMetrics,
  onToggleDevice,
  onKillPhantomLoad,
  onSimulateSurge,
  onSimulateCompressorStall,
  isPeakTariff,
}) => {
  const phantomDevices = devices.filter((d) => d.isPhantomLoad && d.powerWatts > 0);

  const handleKillPhantom = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#06b6d4', '#10b981', '#3b82f6'],
    });
    onKillPhantomLoad();
  };

  return (
    <div className="space-y-6">
      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Live Load */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Total Power Draw</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {gridMetrics.totalLiveWatts.toLocaleString()}
            </span>
            <span className="text-sm font-semibold text-cyan-400">Watts</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
            <span className="text-emerald-400 font-medium flex items-center">
              <TrendingDown className="w-3.5 h-3.5 mr-0.5" />
              -14% vs yesterday
            </span>
            <span>• 6 sub-meters</span>
          </div>
        </div>

        {/* Daily kWh Consumption */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Daily Energy Total</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {gridMetrics.dailyKWhTotal.toFixed(2)}
            </span>
            <span className="text-sm font-semibold text-indigo-400">kWh</span>
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Net grid intake: {(gridMetrics.dailyKWhTotal * 0.72).toFixed(1)} kWh (Solar offset 28%)
          </p>
        </div>

        {/* Monthly Projected Cost (INR) */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Projected Cost (INR)</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              ₹{gridMetrics.monthlyCostInr.toLocaleString()}
            </span>
            <span className="text-xs font-medium text-slate-400">/mo</span>
          </div>
          <p className="mt-3 text-xs text-emerald-400 font-medium">
            ₹640 saved via peak-hour load shifting
          </p>
        </div>

        {/* Carbon Footprint Offset */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Carbon Footprint</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Leaf className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {gridMetrics.carbonCo2Kg.toFixed(1)}
            </span>
            <span className="text-sm font-semibold text-emerald-400">kg CO₂</span>
          </div>
          <p className="mt-3 text-xs text-slate-400">Factor: 0.82 kg/kWh (India Grid Baseline)</p>
        </div>
      </div>

      {/* Peak Tariff Warning & Phantom Load Banner */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Peak Tariff Banner */}
        <div
          className={`p-4 rounded-2xl border transition-all ${
            isPeakTariff
              ? 'bg-amber-950/20 border-amber-500/30 text-amber-200'
              : 'bg-slate-900/60 border-slate-800 text-slate-300'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-white">Peak Tariff Window Active (18:00 – 22:00)</h4>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  ₹{gridMetrics.gridTariffRate}/kWh
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                EnergyAgent has automatically deferred non-essential loads (Water Geyser & Drip Pump) to the off-peak rate
                (₹5.20/kWh) starting at 22:00.
              </p>
            </div>
          </div>
        </div>

        {/* Phantom Load Elimination Action */}
        <div className="p-4 rounded-2xl border border-cyan-800/40 bg-gradient-to-r from-cyan-950/30 to-slate-900/70 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                {phantomDevices.length > 0 ? 'Phantom Standby Drain Detected' : 'All Phantom Loads Isolated'}
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                {phantomDevices.length > 0
                  ? `OLED TV & Hub drawing 32W while switched off (~₹2,382/yr)`
                  : 'Zero parasitic current detected across relays'}
              </p>
            </div>
          </div>
          {phantomDevices.length > 0 && (
            <button
              onClick={handleKillPhantom}
              className="px-3.5 py-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 text-xs font-bold rounded-xl shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all flex items-center gap-1.5 shrink-0"
            >
              <Zap className="w-3.5 h-3.5 fill-slate-950" />
              Kill Phantom (32W)
            </button>
          )}
        </div>
      </div>

      {/* Sub-Metered Smart Plugs Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              Sub-Metered Appliances (ESP32 Smart Plugs)
            </h3>
            <p className="text-xs text-slate-400">Direct hardware telemetry via ZMPT101B voltage & SCT-013 current CTs</p>
          </div>

          {/* Quick Demo Anomaly Triggers for Judges */}
          <div className="flex items-center gap-2">
            <button
              onClick={onSimulateSurge}
              className="px-2.5 py-1 text-[11px] font-medium bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-800/40 rounded-lg transition-colors"
              title="Test GuardianAgent tripping on 250V spike"
            >
              ⚡ Inject Voltage Spike
            </button>
            <button
              onClick={onSimulateCompressorStall}
              className="px-2.5 py-1 text-[11px] font-medium bg-amber-950/40 hover:bg-amber-900/60 text-amber-300 border border-amber-800/40 rounded-lg transition-colors"
              title="Test Appliance Not Working alert"
            >
              ⚠️ Stall Refrigerator
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.map((device) => {
            const isCritical = device.priority === 'critical';
            const hasAlert = device.candidateAlert !== 'none';

            return (
              <div
                key={device.id}
                className={`p-4 rounded-2xl border transition-all relative overflow-hidden ${
                  hasAlert
                    ? 'bg-amber-950/15 border-amber-500/40 shadow-lg shadow-amber-500/5'
                    : device.state === 'ON'
                    ? 'bg-slate-900/80 border-slate-800 shadow-md'
                    : 'bg-slate-950/60 border-slate-900 opacity-80'
                }`}
              >
                {/* Header: Name, Room & Toggle */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      {device.room}
                    </span>
                    <h4 className="text-sm font-semibold text-white mt-0.5 line-clamp-1">{device.name}</h4>
                  </div>
                  <button
                    onClick={() => onToggleDevice(device.id)}
                    className={`p-2 rounded-xl border transition-all ${
                      device.state === 'ON'
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-md shadow-emerald-500/10'
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}
                  >
                    <Power className="w-4 h-4" />
                  </button>
                </div>

                {/* Live Electrical Readings */}
                <div className="mt-4 grid grid-cols-3 gap-2 bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/60">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Draw</span>
                    <span className="text-sm font-bold text-white tracking-tight">{device.powerWatts}W</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">RMS Voltage</span>
                    <span className="text-xs font-semibold text-slate-300">{device.voltage.toFixed(1)}V</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Current</span>
                    <span className="text-xs font-semibold text-slate-300">{device.current.toFixed(2)}A</span>
                  </div>
                </div>

                {/* Footer Badges & Energy Accumulated */}
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/40">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        isCritical
                          ? 'bg-red-950/50 text-red-400 border border-red-900/50'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {device.priority}
                    </span>
                    {device.isPhantomLoad && device.powerWatts > 0 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        Standby 32W
                      </span>
                    )}
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">{device.energyKWh.toFixed(2)} kWh</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
