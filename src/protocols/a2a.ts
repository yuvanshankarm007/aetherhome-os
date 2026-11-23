export interface AgentCard {
  id: string;
  name: string;
  version: string;
  protocol: 'Google-A2A/v1.0';
  role: string;
  avatarIcon: string;
  description: string;
  capabilities: string[];
  publicKeyFingerprint: string;
  priorityWeight: number; // 1-100
}

export interface A2AMessage {
  id: string;
  timestamp: string;
  senderId: string;
  senderName: string;
  recipientId: string;
  messageType: 'RESOURCE_REQUEST' | 'PROPOSAL' | 'COUNTER_PROPOSAL' | 'AGREEMENT' | 'SAFETY_OVERRIDE' | 'STATUS_BROADCAST';
  content: string;
  actionPayload?: {
    toolName: string;
    arguments: Record<string, any>;
    estimatedSavingsInr?: number;
    urgencyLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  };
  signature: string;
}

export const AGENT_CARDS: Record<string, AgentCard> = {
  energy: {
    id: 'agent-energy-01',
    name: 'EnergyAgent',
    version: '1.2.0',
    protocol: 'Google-A2A/v1.0',
    role: 'Grid Optimizer & Standby Eliminator',
    avatarIcon: 'Zap',
    description: 'Monitors per-plug wattage, predicts utility tariff peaks, and orchestrates non-critical load shifting.',
    capabilities: ['submeter_analytics', 'phantom_cutoff', 'peak_tariff_shaving', 'carbon_estimation'],
    publicKeyFingerprint: 'a2a-key-ed25519-9f7b11c3',
    priorityWeight: 80,
  },
  garden: {
    id: 'agent-garden-02',
    name: 'GardenAgent',
    version: '1.1.4',
    protocol: 'Google-A2A/v1.0',
    role: 'Botanical Health & Drip Irrigation Copilot',
    avatarIcon: 'Sprout',
    description: 'Tracks soil moisture, ambient temperature, plant vigor, and schedules water-efficient micro-irrigation.',
    capabilities: ['soil_moisture_sensing', 'irrigation_scheduling', 'plant_pathology_vision', 'weather_adaptation'],
    publicKeyFingerprint: 'a2a-key-ed25519-33d8e90a',
    priorityWeight: 75,
  },
  guardian: {
    id: 'agent-guardian-03',
    name: 'GuardianAgent',
    version: '1.4.2',
    protocol: 'Google-A2A/v1.0',
    role: 'Circuit Safety & Threat Sentinel',
    avatarIcon: 'ShieldAlert',
    description: 'Operates on local Gemini Nano with zero-lag tripping for thermal surges, overcurrent, and voltage spikes.',
    capabilities: ['arc_fault_detection', 'thermal_monitoring', 'instant_trip_cutoff', 'local_airgap_security'],
    publicKeyFingerprint: 'a2a-key-ed25519-ec412882',
    priorityWeight: 100, // Highest authority!
  },
  coordinator: {
    id: 'agent-coordinator-master',
    name: 'HomeMasterAgent',
    version: '2.0.0',
    protocol: 'Google-A2A/v1.0',
    role: 'A2A Orchestrator & Conflict Arbitrator',
    avatarIcon: 'Layers',
    description: 'Arbitrates cross-agent resource requests and renders structured action proposals to the homeowner via AG-UI.',
    capabilities: ['multi_agent_consensus', 'human_in_the_loop_dispatch', 'cloud_synthesis'],
    publicKeyFingerprint: 'a2a-key-ed25519-77a834b1',
    priorityWeight: 90,
  },
};

export const INITIAL_A2A_MESSAGES: A2AMessage[] = [
  {
    id: 'msg-001',
    timestamp: '18:32:10',
    senderId: 'agent-garden-02',
    senderName: 'GardenAgent',
    recipientId: 'agent-coordinator-master',
    messageType: 'RESOURCE_REQUEST',
    content: 'Balcony tomato bed has dropped to 28% soil moisture. Requesting 800W pump activation for 15-minute drip cycle.',
    actionPayload: {
      toolName: 'mcp_garden_valve_toggle',
      arguments: { zoneId: 'garden-zone-tomatoes', state: 'OPEN', durationMinutes: 15 },
      urgencyLevel: 'MEDIUM',
    },
    signature: 'sig-a2a-7c981a',
  },
  {
    id: 'msg-002',
    timestamp: '18:32:12',
    senderId: 'agent-energy-01',
    senderName: 'EnergyAgent',
    recipientId: 'agent-garden-02',
    messageType: 'COUNTER_PROPOSAL',
    content: 'Objection: Grid is currently in Peak Tariff hours (₹8.50/kWh until 22:00). Moisture is at 28% (threshold is 20%). Propose 2-hour deferral to save ₹38 in electricity.',
    actionPayload: {
      toolName: 'mcp_garden_valve_toggle',
      arguments: { zoneId: 'garden-zone-tomatoes', state: 'DEFERRED_UNTIL_OFFPEAK' },
      estimatedSavingsInr: 38,
      urgencyLevel: 'LOW',
    },
    signature: 'sig-a2a-99ef21',
  },
  {
    id: 'msg-003',
    timestamp: '18:32:14',
    senderId: 'agent-garden-02',
    senderName: 'GardenAgent',
    recipientId: 'agent-energy-01',
    messageType: 'AGREEMENT',
    content: 'Concur. Tomato foliage is shaded and ambient temp is 28°C. Deferring 800W pump activation to 22:00. Will trigger emergency watering if moisture breaches 20%.',
    signature: 'sig-a2a-33c842',
  },
  {
    id: 'msg-004',
    timestamp: '18:32:15',
    senderId: 'agent-coordinator-master',
    senderName: 'HomeMasterAgent',
    recipientId: 'user-broadcast',
    messageType: 'STATUS_BROADCAST',
    content: 'Consensus reached: Garden irrigation shifted to off-peak tariff window. Projected household savings: ₹38.00.',
    actionPayload: {
      toolName: 'mcp_garden_valve_toggle',
      arguments: { status: 'SCHEDULED_OFF_PEAK' },
      estimatedSavingsInr: 38,
      urgencyLevel: 'LOW',
    },
    signature: 'sig-a2a-1100aa',
  },
];
