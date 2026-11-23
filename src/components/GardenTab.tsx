import React, { useState } from 'react';
import type { GardenZone } from '../types/iot';
import { Sprout, Droplets, Sun, Thermometer, AlertCircle, Scan, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GardenTabProps {
  gardenZones: GardenZone[];
  onToggleValve: (zoneId: string) => void;
  onDiagnosePlant: (zoneId: string) => Promise<void>;
  isDiagnosing: boolean;
  offlineMode: boolean;
}

export const GardenTab: React.FC<GardenTabProps> = ({
  gardenZones,
  onToggleValve,
  onDiagnosePlant,
  isDiagnosing,
  offlineMode,
}) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>('garden-zone-tomatoes');

  const selectedZone = gardenZones.find((z) => z.id === selectedZoneId) || gardenZones[0];

  const handleScanPlant = async () => {
    await onDiagnosePlant(selectedZoneId);
    confetti({
      particleCount: 40,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#10b981', '#34d399', '#6ee7b7'],
    });
  };

  return (
    <div className="space-y-6">
      {/* Garden Overview Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Precision Botanical & Irrigation IoT</h2>
              <p className="text-xs text-slate-400">
                Automated drip irrigation, capacitive soil telemetry & on-device leaf health inspection
              </p>
            </div>
          </div>
        </div>

        {/* Aggregate Status Pill */}
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-800/50 flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5" />
            Active Micro-Irrigation Available
          </span>
        </div>
      </div>

      {/* 3 Garden Zones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {gardenZones.map((zone) => {
          const isDry = zone.soilMoisturePct < zone.targetMoistureMin;
          const isValveOpen = zone.valveState === 'OPEN';

          return (
            <div
              key={zone.id}
              onClick={() => setSelectedZoneId(zone.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer relative ${
                selectedZoneId === zone.id
                  ? 'border-emerald-500/60 bg-slate-900/90 shadow-xl shadow-emerald-500/5 ring-1 ring-emerald-500/30'
                  : 'border-slate-800 bg-slate-900/50 hover:bg-slate-900/70'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {zone.plantType}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">{zone.name}</h3>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    zone.healthScore > 90
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {zone.healthScore}% Vigor
                </span>
              </div>

              {/* Moisture Bar */}
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                    Soil Moisture
                  </span>
                  <span className={`font-bold ${isDry ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {zone.soilMoisturePct}%{' '}
                    <span className="text-[10px] text-slate-500 font-normal">(Min {zone.targetMoistureMin}%)</span>
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${
                      isDry ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(100, zone.soilMoisturePct)}%` }}
                  />
                </div>
              </div>

              {/* Environmental Telemetry */}
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/60">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>{zone.sunlightLux} Lux</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Thermometer className="w-3.5 h-3.5 text-red-400" />
                  <span>{zone.ambientTempC}°C</span>
                </div>
              </div>

              {/* Valve Control & Watered Time */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800/60">
                <span className="text-[11px] text-slate-400">Watered: {zone.lastWateredTime}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleValve(zone.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    isValveOpen
                      ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 animate-pulse'
                      : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-800/40'
                  }`}
                >
                  <Droplets className="w-3 h-3" />
                  {isValveOpen ? 'Valve OPEN (Drip Active)' : 'Drip Irigate'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Multimodal Botanical Pathology Scanner */}
      <div className="bg-gradient-to-br from-slate-900/90 to-emerald-950/20 border border-emerald-800/40 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
                <Scan className="w-4 h-4" />
              </span>
              <h3 className="text-base font-bold text-white tracking-tight">
                Multimodal Botanical Pathology Scanner (Gemini Vision)
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Currently inspecting: <span className="text-emerald-400 font-semibold">{selectedZone.name}</span> ({selectedZone.plantType})
            </p>
          </div>

          <button
            onClick={handleScanPlant}
            disabled={isDiagnosing}
            className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
            {isDiagnosing ? 'Analyzing Chlorophyll & Leaf Cells...' : 'Run Botanical Health Scan'}
          </button>
        </div>

        {/* Diagnosis Report Card */}
        {selectedZone.diseaseDiagnosis && (
          <div className="bg-slate-950/80 border border-emerald-900/50 rounded-xl p-4 text-xs space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                {selectedZone.diseaseDiagnosis.status === 'healthy' ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                )}
                <div>
                  <h4 className="font-semibold text-white text-sm">
                    {selectedZone.diseaseDiagnosis.diagnosisName}
                  </h4>
                  <span className="text-[11px] text-slate-400">
                    Confidence: {(selectedZone.diseaseDiagnosis.confidence! * 100).toFixed(1)}% • Evaluated:{' '}
                    {selectedZone.diseaseDiagnosis.diagnosedAt}
                  </span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
                {offlineMode ? 'Local Nano Vision' : 'Gemini 1.5 Flash Vision'}
              </span>
            </div>

            <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
              <span className="font-semibold text-emerald-300 block mb-1">Prescribed Botanical Protocol:</span>
              <p className="text-slate-300 leading-relaxed">
                {selectedZone.diseaseDiagnosis.recommendedTreatment}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
