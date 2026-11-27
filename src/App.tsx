import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { EnergyTab } from './components/EnergyTab';
import { GardenTab } from './components/GardenTab';
import { A2AAgentFeed } from './components/A2AAgentFeed';
import { SafetyTab } from './components/SafetyTab';
import { ProtocolStackModal } from './components/ProtocolStackModal';
import {
  INITIAL_DEVICES,
  INITIAL_GARDEN_ZONES,
  INITIAL_GRID_METRICS,
  INITIAL_SAFETY_ALERTS,
} from './services/iotSimulator';
import { INITIAL_A2A_MESSAGES } from './protocols/a2a';
import type { A2AMessage } from './protocols/a2a';
import {
  runHybridInference,
  checkOnDeviceNanoAvailability,
} from './services/firebaseHybridAI';
import type { HybridInferenceResult } from './services/firebaseHybridAI';
import type { SmartPlugDevice, GardenZone, HouseholdGridMetrics, SafetyAlert } from './types/iot';

export function App() {
  const getInitialHash = () => typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';
  const initialHash = getInitialHash();
  const [activeTab, setActiveTab] = useState<string>(
    ['garden', 'agents', 'safety'].includes(initialHash) ? initialHash : 'overview'
  );
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);
  const [isProtocolModalOpen, setIsProtocolModalOpen] = useState<boolean>(initialHash === 'protocol-stack');

  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h === 'protocol-stack') {
        setIsProtocolModalOpen(true);
      } else if (['overview', 'garden', 'agents', 'safety'].includes(h)) {
        setActiveTab(h);
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);
  const [devices, setDevices] = useState<SmartPlugDevice[]>(INITIAL_DEVICES);
  const [gardenZones, setGardenZones] = useState<GardenZone[]>(INITIAL_GARDEN_ZONES);
  const [gridMetrics, setGridMetrics] = useState<HouseholdGridMetrics>(INITIAL_GRID_METRICS);
  const [alerts, setAlerts] = useState<SafetyAlert[]>(INITIAL_SAFETY_ALERTS);
  const [a2aMessages, setA2aMessages] = useState<A2AMessage[]>(INITIAL_A2A_MESSAGES);
  const [lastInferenceResult, setLastInferenceResult] = useState<HybridInferenceResult | null>(null);
  const [isProcessingAI, setIsProcessingAI] = useState<boolean>(false);
  const [isDiagnosingPlant, setIsDiagnosingPlant] = useState<boolean>(false);
  const [nanoAvailable, setNanoAvailable] = useState<boolean>(true);

  // Check Gemini Nano availability on mount
  useEffect(() => {
    checkOnDeviceNanoAvailability().then((res) => {
      setNanoAvailable(res.available);
      console.log('[Gemini Nano Status]', res);
    });
  }, []);

  // Real-Time IoT Telemetry Simulation Tick Loop (Every 3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices((prevDevices) => {
        let totalWatts = 0;
        const updated = prevDevices.map((d) => {
          if (d.state === 'OFF' && !d.isPhantomLoad) {
            return d;
          }

          // Add realistic micro-noise (± 1.5% variation)
          const noise = 1 + (Math.random() * 0.03 - 0.015);
          const currentWatts = d.isPhantomLoad && d.state === 'OFF' ? d.standbyDrawWatts : Math.round(d.powerWatts * noise);
          const currentVolts = Math.round((230 + (Math.random() * 2 - 1)) * 10) / 10;
          const currentAmps = currentWatts > 0 ? Math.round((currentWatts / currentVolts) * 100) / 100 : 0;
          const energyInc = (currentWatts * 3) / (1000 * 3600);

          totalWatts += currentWatts;

          return {
            ...d,
            powerWatts: currentWatts,
            voltage: currentVolts,
            current: currentAmps,
            energyKWh: Math.round((d.energyKWh + energyInc) * 1000) / 1000,
          };
        });

        // Update overall grid metrics based on sub-metered sums
        setGridMetrics((prev) => ({
          ...prev,
          totalLiveWatts: totalWatts,
          dailyKWhTotal: Math.round((prev.dailyKWhTotal + 0.001) * 100) / 100,
          carbonCo2Kg: Math.round(prev.dailyKWhTotal * 0.82 * 10) / 10,
        }));

        return updated;
      });

      // Slowly adjust garden soil moisture based on valve state
      setGardenZones((prevZones) =>
        prevZones.map((z) => {
          if (z.valveState === 'OPEN') {
            return {
              ...z,
              soilMoisturePct: Math.min(95, z.soilMoisturePct + 1),
            };
          }
          return z;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Toggle Smart Plug Device State
  const handleToggleDevice = (deviceId: string) => {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id === deviceId) {
          const nextState = d.state === 'ON' ? 'OFF' : 'ON';
          const nextWatts = nextState === 'ON' ? (d.powerWatts === 0 ? 150 : d.powerWatts) : d.isPhantomLoad ? d.standbyDrawWatts : 0;
          return {
            ...d,
            state: nextState,
            powerWatts: nextWatts,
            current: nextWatts > 0 ? Math.round((nextWatts / d.voltage) * 100) / 100 : 0,
          };
        }
        return d;
      })
    );
  };

  // Terminate Standby Phantom Loads
  const handleKillPhantomLoad = () => {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.isPhantomLoad) {
          return {
            ...d,
            powerWatts: 0,
            current: 0,
            isPhantomLoad: false,
            candidateAlert: 'none',
          };
        }
        return d;
      })
    );

    // Append to A2A messages
    const a2aActionMsg: A2AMessage = {
      id: `msg-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      senderId: 'agent-energy-01',
      senderName: 'EnergyAgent',
      recipientId: 'user-broadcast',
      messageType: 'STATUS_BROADCAST',
      content: 'MCP Tool executed: `mcp_kill_phantom_draws`. 32W parasitic drain on Living Room TV terminated.',
      actionPayload: {
        toolName: 'mcp_plug_toggle',
        arguments: { deviceId: 'plug-tv-living', targetState: 'OFF' },
        estimatedSavingsInr: 2382,
        urgencyLevel: 'LOW',
      },
      signature: 'sig-a2a-phantom-killed',
    };
    setA2aMessages((prev) => [a2aActionMsg, ...prev]);
  };

  // Inject High Voltage Surge for Judging Demo
  const handleSimulateSurge = async () => {
    const spikeVoltage = 251.8;
    setDevices((prev) =>
      prev.map((d) => (d.id === 'plug-workstation' ? { ...d, voltage: spikeVoltage, candidateAlert: 'voltage_fluctuation' } : d))
    );

    const newAlert: SafetyAlert = {
      id: `alert-${Date.now()}`,
      timestamp: 'Just now',
      severity: 'critical',
      title: 'Overvoltage Surge Detected (251.8V)',
      description: 'Home Studio Workstation exceeded IS-13947 safety limit. GuardianAgent on Gemini Nano engaged airgap trip.',
      deviceId: 'plug-workstation',
      sourceAgent: 'GeminiNano',
      resolved: false,
      autoMitigated: true,
    };
    setAlerts((prev) => [newAlert, ...prev]);

    // Fast-path AI inference on local Nano
    const result = await runHybridInference('Dangerous voltage surge of 251.8V detected on plug-workstation. Run airgap safety trip.', {
      forceOfflineMode: isOfflineMode,
      category: 'safety',
    });
    setLastInferenceResult(result);
  };

  // Inject Compressor Stall for Appliance-Not-Working Alert
  const handleSimulateCompressorStall = () => {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === 'plug-fridge-01' ? { ...d, current: 0.02, powerWatts: 4, candidateAlert: 'appliance_offline' } : d
      )
    );

    const newAlert: SafetyAlert = {
      id: `alert-${Date.now()}`,
      timestamp: 'Just now',
      severity: 'warning',
      title: 'Appliance Failure / Compressor Stall',
      description: 'Smart Refrigerator is switched ON but drawing negligible current (4W). Candidate flag confirmed.',
      deviceId: 'plug-fridge-01',
      sourceAgent: 'GuardianAgent',
      resolved: false,
      autoMitigated: false,
    };
    setAlerts((prev) => [newAlert, ...prev]);
  };

  // Toggle Drip Irrigation Solenoid Valve
  const handleToggleValve = (zoneId: string) => {
    setGardenZones((prev) =>
      prev.map((z) => {
        if (z.id === zoneId) {
          const nextState = z.valveState === 'OPEN' ? 'CLOSED' : 'OPEN';
          return {
            ...z,
            valveState: nextState,
            lastWateredTime: nextState === 'OPEN' ? 'Watering now' : 'Just now',
          };
        }
        return z;
      })
    );
  };

  // Run Multimodal Botanical Plant Diagnosis
  const handleDiagnosePlant = async (zoneId: string) => {
    setIsDiagnosingPlant(true);
    try {
      const result = await runHybridInference(`Run leaf disease inspection and botanical health report for zone: ${zoneId}`, {
        forceOfflineMode: isOfflineMode,
        category: 'garden',
      });
      setLastInferenceResult(result);

      // Update zone health
      setGardenZones((prev) =>
        prev.map((z) => {
          if (z.id === zoneId) {
            return {
              ...z,
              healthScore: Math.min(98, z.healthScore + 12),
              diseaseDiagnosis: {
                status: 'healthy',
                diagnosisName: 'Target Ring Lesions Cured (Copper Treatment Applied)',
                confidence: 0.96,
                recommendedTreatment: 'Continue moisture-regulated automated drip irrigation.',
                diagnosedAt: 'Just now',
              },
            };
          }
          return z;
        })
      );
    } finally {
      setIsDiagnosingPlant(false);
    }
  };

  // Send User Prompt to A2A Copilot
  const handleSendUserPrompt = async (prompt: string): Promise<HybridInferenceResult> => {
    setIsProcessingAI(true);
    try {
      const result = await runHybridInference(prompt, {
        forceOfflineMode: isOfflineMode,
        category: 'general',
      });
      setLastInferenceResult(result);

      // Append to A2A feed
      const newA2AMsg: A2AMessage = {
        id: `msg-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        senderId: 'agent-coordinator-master',
        senderName: 'HomeMasterAgent',
        recipientId: 'user-broadcast',
        messageType: 'STATUS_BROADCAST',
        content: result.text,
        signature: 'sig-a2a-response',
      };
      setA2aMessages((prev) => [newA2AMsg, ...prev]);

      return result;
    } finally {
      setIsProcessingAI(false);
    }
  };

  // Resolve Safety Alert
  const handleResolveAlert = (alertId: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, resolved: true } : a))
    );
  };

  const handleClearAllAlerts = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, resolved: true })));
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navigation */}
      <Navbar
        gridMetrics={gridMetrics}
        isOfflineMode={isOfflineMode}
        onToggleOffline={() => setIsOfflineMode(!isOfflineMode)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        nanoReady={nanoAvailable}
        onOpenProtocolModal={() => setIsProtocolModalOpen(true)}
      />

      {/* Protocol Architecture Modal */}
      <ProtocolStackModal
        isOpen={isProtocolModalOpen}
        onClose={() => setIsProtocolModalOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {activeTab === 'overview' && (
          <EnergyTab
            devices={devices}
            gridMetrics={gridMetrics}
            onToggleDevice={handleToggleDevice}
            onKillPhantomLoad={handleKillPhantomLoad}
            onSimulateSurge={handleSimulateSurge}
            onSimulateCompressorStall={handleSimulateCompressorStall}
            isPeakTariff={gridMetrics.isPeakTariffHours}
          />
        )}

        {activeTab === 'garden' && (
          <GardenTab
            gardenZones={gardenZones}
            onToggleValve={handleToggleValve}
            onDiagnosePlant={handleDiagnosePlant}
            isDiagnosing={isDiagnosingPlant}
            offlineMode={isOfflineMode}
          />
        )}

        {activeTab === 'agents' && (
          <A2AAgentFeed
            messages={a2aMessages}
            onSendUserPrompt={handleSendUserPrompt}
            lastInferenceResult={lastInferenceResult}
            isProcessing={isProcessingAI}
            offlineMode={isOfflineMode}
          />
        )}

        {activeTab === 'safety' && (
          <SafetyTab
            alerts={alerts}
            devices={devices}
            onResolveAlert={handleResolveAlert}
            onClearAllAlerts={handleClearAllAlerts}
          />
        )}
      </main>

      {/* Footer & Hackathon Compliance */}
      <footer className="border-t border-slate-800/80 bg-slate-950/70 text-slate-400 py-6 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white">AetherHome OS</span>
            <span>•</span>
            <span>#BuildHybridAI Hackathon Submission</span>
            <span>•</span>
            <span className="text-cyan-400 font-mono">Firebase AI Logic + Gemini Nano</span>
          </div>
          <div className="flex items-center gap-4 text-slate-500">
            <span>GNU GPLv3 License</span>
            <span>•</span>
            <span>App Check Verified</span>
            <span>•</span>
            <span>Google A2A v1.0 Compliant</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
