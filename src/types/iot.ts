export type DeviceState = 'ON' | 'OFF';
export type DevicePriority = 'critical' | 'normal' | 'deferrable';
export type CandidateAlert = 'none' | 'appliance_offline' | 'voltage_fluctuation' | 'overload' | 'phantom_draw';

export interface SmartPlugDevice {
  id: string;
  name: string;
  room: string;
  state: DeviceState;
  voltage: number;        // in Volts (e.g. 230V)
  current: number;        // in Amps (e.g. 0.8A)
  powerWatts: number;     // in Watts (e.g. 184W)
  energyKWh: number;      // total accumulated energy
  powerFactor: number;    // e.g. 0.95
  isPhantomLoad: boolean; // active when appliance draws power while idle
  standbyDrawWatts: number;
  candidateAlert: CandidateAlert;
  priority: DevicePriority;
  category: 'climate' | 'kitchen' | 'entertainment' | 'work' | 'utility';
}

export interface GardenZone {
  id: string;
  name: string;
  plantType: string;
  soilMoisturePct: number;    // 0 - 100%
  targetMoistureMin: number;   // e.g. 35%
  sunlightLux: number;         // ambient illumination
  ambientTempC: number;        // in Celsius
  valveState: 'OPEN' | 'CLOSED';
  lastWateredTime: string;
  healthScore: number;         // 0 - 100
  plantImage?: string;
  diseaseDiagnosis?: {
    status: 'healthy' | 'at_risk' | 'diseased';
    diagnosisName?: string;
    confidence?: number;
    recommendedTreatment?: string;
    diagnosedAt?: string;
  };
}

export interface HouseholdGridMetrics {
  totalLiveWatts: number;
  gridTariffRate: number;      // e.g. 8.00 INR/kWh
  isPeakTariffHours: boolean;  // e.g. 6 PM - 10 PM
  dailyKWhTotal: number;
  monthlyCostInr: number;
  carbonCo2Kg: number;
  solarGenerationWatts: number;
  batteryStoragePct: number;
}

export interface SafetyAlert {
  id: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string;
  deviceId?: string;
  sourceAgent: 'GuardianAgent' | 'EnergyAgent' | 'GardenAgent' | 'GeminiNano';
  resolved: boolean;
  autoMitigated: boolean;
}
