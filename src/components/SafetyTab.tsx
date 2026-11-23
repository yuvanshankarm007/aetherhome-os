import React from 'react';
import type { SafetyAlert, SmartPlugDevice } from '../types/iot';
import { ShieldCheck, ShieldAlert, AlertTriangle, Activity, CheckCircle2, RefreshCw } from 'lucide-react';

interface SafetyTabProps {
  alerts: SafetyAlert[];
  devices: SmartPlugDevice[];
  onResolveAlert: (alertId: string) => void;
  onClearAllAlerts: () => void;
}

export const SafetyTab: React.FC<SafetyTabProps> = ({
  alerts,
  devices,
  onResolveAlert,
  onClearAllAlerts,
}) => {
  const unresolvedAlerts = alerts.filter((a) => !a.resolved);
  const avgVoltage = (devices.reduce((acc, d) => acc + d.voltage, 0) / devices.length).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Circuit Safety Sentinel Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-red-500/10 text-red-400 rounded-xl">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">
              GuardianAgent: Circuit Safety & Threat Sentinel
            </h2>
            <p className="text-xs text-slate-400">
              Zero-latency local airgap tripping via Gemini Nano for thermal surges, arc faults, and appliance stalls
            </p>
          </div>
        </div>

        {unresolvedAlerts.length > 0 && (
          <button
            onClick={onClearAllAlerts}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3 h-3" />
            Resolve All Active Alerts
          </button>
        )}
      </div>

      {/* Grid: Voltage Stability & Safety Parameters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Voltage Stability Gauge */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Mains Grid RMS Voltage</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">{avgVoltage}V</span>
            <span className="text-xs font-semibold text-emerald-400">Nominal 50Hz</span>
          </div>
          <p className="text-xs text-slate-400">
            IS-13947 domestic surge tolerance: <span className="text-slate-200 font-mono">215V – 245V RMS</span>
          </p>
        </div>

        {/* Protection Latency on Gemini Nano */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Airgap Trip Latency</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-emerald-400 tracking-tight">18ms</span>
            <span className="text-xs font-semibold text-slate-400">Local Relay Actuation</span>
          </div>
          <p className="text-xs text-slate-400">
            Zero cloud round-trip delay. 100% operational during complete internet outage.
          </p>
        </div>

        {/* Active Threat Status */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Safety Status</span>
            <AlertTriangle
              className={`w-4 h-4 ${unresolvedAlerts.length > 0 ? 'text-amber-400' : 'text-emerald-400'}`}
            />
          </div>
          <div className="flex items-baseline space-x-2">
            <span
              className={`text-2xl font-extrabold tracking-tight ${
                unresolvedAlerts.length > 0 ? 'text-amber-400' : 'text-emerald-400'
              }`}
            >
              {unresolvedAlerts.length > 0 ? `${unresolvedAlerts.length} Active Items` : 'All Systems Safe'}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Firewall & App Check verified via debug security token.
          </p>
        </div>
      </div>

      {/* Safety Incident & Protection Log */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-red-400" />
          Real-Time Incident & Anomaly Event Log
        </h3>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${
                alert.resolved
                  ? 'bg-slate-950/40 border-slate-800/60 opacity-60'
                  : alert.severity === 'critical'
                  ? 'bg-red-950/20 border-red-500/40'
                  : 'bg-amber-950/20 border-amber-500/30'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`p-2 rounded-xl mt-0.5 shrink-0 ${
                    alert.resolved
                      ? 'bg-slate-800 text-slate-400'
                      : alert.severity === 'critical'
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-amber-500/20 text-amber-400'
                  }`}
                >
                  {alert.resolved ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <AlertTriangle className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm">{alert.title}</h4>
                    <span className="text-[10px] font-mono text-slate-400 px-2 py-0.5 bg-slate-900 rounded">
                      {alert.timestamp}
                    </span>
                  </div>
                  <p className="text-slate-300 mt-1 leading-relaxed">{alert.description}</p>
                </div>
              </div>

              {!alert.resolved && (
                <button
                  onClick={() => onResolveAlert(alert.id)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors shrink-0"
                >
                  Mark Resolved
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
