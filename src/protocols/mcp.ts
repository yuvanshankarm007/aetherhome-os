export interface MCPToolDefinition {
  name: string;
  description: string;
  parameters: {
    type: 'object';
    properties: Record<string, { type: string; description: string; enum?: string[] }>;
    required: string[];
  };
}

export interface MCPToolCallResult {
  toolName: string;
  status: 'SUCCESS' | 'ERROR';
  data?: any;
  message: string;
  timestamp: string;
}

export const MCP_TOOLS_CATALOG: MCPToolDefinition[] = [
  {
    name: 'mcp_plug_toggle',
    description: 'Switch a registered smart plug ON or OFF via the relay hardware channel.',
    parameters: {
      type: 'object',
      properties: {
        deviceId: { type: 'string', description: 'Unique identifier of the smart plug' },
        targetState: { type: 'string', description: 'Desired relay state', enum: ['ON', 'OFF'] },
      },
      required: ['deviceId', 'targetState'],
    },
  },
  {
    name: 'mcp_garden_valve_toggle',
    description: 'Actuate the solenoid irrigation valve for a designated garden bed zone.',
    parameters: {
      type: 'object',
      properties: {
        zoneId: { type: 'string', description: 'Garden zone identifier' },
        state: { type: 'string', description: 'Valve state', enum: ['OPEN', 'CLOSED'] },
        durationMinutes: { type: 'number', description: 'Duration to keep open before automatic shutoff' },
      },
      required: ['zoneId', 'state'],
    },
  },
  {
    name: 'mcp_trigger_safety_cutoff',
    description: 'Emergency electrical disconnect triggered by local Gemini Nano anomaly detection.',
    parameters: {
      type: 'object',
      properties: {
        deviceId: { type: 'string', description: 'Device exhibiting unsafe telemetry or all devices' },
        reason: { type: 'string', description: 'Circuit condition triggering safety cutoff' },
      },
      required: ['deviceId', 'reason'],
    },
  },
  {
    name: 'mcp_kill_phantom_draws',
    description: 'Locates and isolates all idle smart plugs currently drawing standby power.',
    parameters: {
      type: 'object',
      properties: {
        maxThresholdWatts: { type: 'number', description: 'Wattage threshold considered idle standby waste' },
      },
      required: [],
    },
  },
  {
    name: 'mcp_diagnose_plant_health',
    description: 'Performs leaf & soil visual diagnosis for agricultural diseases using Gemini multimodal inference.',
    parameters: {
      type: 'object',
      properties: {
        zoneId: { type: 'string', description: 'Garden zone identifier' },
      },
      required: ['zoneId'],
    },
  },
];
