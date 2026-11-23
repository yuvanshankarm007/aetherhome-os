# Devpost Submission Text — AetherHome OS
**Hackathon:** Google Firebase #BuildHybridAI Hackathon  
**Platforms:** Web (Chrome) & Android  
**Repositories:** Public GitHub repository (GNU General Public License v3.0 / GPL-3.0)  

---

### Project Title
**AetherHome OS** — Agentic Hybrid Smart Home & Botanical IoT Operating System

### Tagline
Autonomous home energy optimization, sub-metered safety, and precision garden IoT powered by the 2026 Agent Protocol Stack (MCP + A2A + AG-UI) and Firebase AI Logic Hybrid Inference.

---

### 1. What it Does
**AetherHome OS** is a next-generation home and garden automation operating system that unifies electricity monitoring, electrical fire prevention, and precision drip irrigation under an autonomous multi-agent swarm.

Key Capabilities:
- **Sub-Metered Energy Autonomy (WattWise Heritage):** Measures individual appliance wattage, voltage, current, and power factor via ESP32 smart plugs (ZMPT101B and SCT-013 CT sensors).
- **Parasitic Standby Elimination:** Automatically detects phantom loads (such as idle OLED TVs and entertainment hubs consuming 32W while switched off) and isolates relays with a single click or autonomous agent command.
- **Dynamic Tariff Arbitrage:** Schedulers correlate live consumption with peak grid tariff windows (6:00 PM – 10:00 PM at ₹8.50/kWh), automatically deferring energy-intensive loads like water heaters and irrigation pumps to off-peak periods (₹5.20/kWh).
- **Zero-Latency Circuit Safety Sentinel:** GuardianAgent monitors RMS voltage stability and trips relays in under 20ms during overvoltage surges or harmonic distortion.
- **Precision Botanical IoT & Multimodal Plant Doctor:** Capacitive soil probes, ambient lux meters, and solenoid valves maintain soil moisture across hydroponic and planter beds, while Gemini multimodal vision scans foliage photos to diagnose diseases like Early Blight and prescribe treatments.

---

### 2. How We Used Firebase AI Logic & Hybrid Inference
We implemented **Firebase AI Logic (`@firebase/ai`)** with `InferenceMode.PREFER_ON_DEVICE` to deliver a genuine hybrid edge/cloud architecture:

1. **On-Device (Gemini Nano via Web/Chrome Prompt API & Android):**
   - **Split-Second Safety Decisions:** Circuit safety anomalies (surges, arcing) and relay actuations execute in under 25ms locally.
   - **100% Offline / Airplane Mode Resilience:** If home internet or Wi-Fi drops, local Gemini Nano continues managing drip irrigation schedules and electrical load limits with zero downtime.
   - **Zero-Leak Privacy:** In-home occupancy and daily electrical routines are evaluated on local device memory without streaming private telemetry to cloud servers.
   - **Zero API Cost:** Routine micro-decisions cost ₹0.00.

2. **Cloud Fallback (Gemini 1.5 Flash via Firebase AI Logic):**
   - **Complex Cross-Property Reasoning:** Seamlessly engages when online to process long-term utility billing trends, seasonal weather forecasts, and deep agricultural research.
   - **Multi-Modal Botanical Diagnosis:** High-resolution camera images of plant leaves are analyzed by Gemini 1.5 Flash in the cloud for comprehensive pathogen identification.

3. **Firebase Ecosystem Integration:**
   - **Firebase App Check:** Integrated with custom debug token verification to secure API requests against tampering.
   - **Remote Config & Firestore:** Manages dynamic utility tariff schedules and synchronizes historical telemetry.

---

### 3. Existing App Summary (WattWise Evolution)
AetherHome OS builds directly on our previous prototype, **WattWise**:
- **What Existed Before:** WattWise was an initial hardware prototype centered on an ESP32 smart plug measuring voltage (ZMPT101B) and current (SCT-013) with basic Firebase Realtime Database logging and static, hardcoded if/then rules.
- **What We Built During the Submission Period:**
  1. Complete transition from static heuristics to the **2026 Agent Protocol Stack (MCP, Google A2A v1.0, and AG-UI)**.
  2. Integration of **Firebase AI Logic Hybrid Inference (`firebase/ai`)** with on-device Gemini Nano prioritization and automatic cloud fallback.
  3. Expansion from single-plug power tracking into an integrated whole-property system covering **energy, circuit safety, and precision garden IoT**.
  4. Built-in Multimodal Botanical Pathology Scanner for plant leaf disease diagnosis.
  5. Interactive AG-UI dark-mode dashboard with real-time offline simulation toggle for judging.

---

### 4. How We Built It
- **Frontend & AG-UI:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons, and Canvas Confetti.
- **Protocols:** Model Context Protocol (MCP) tool schema for hardware relay/valve actuation; Google Agent2Agent (A2A) v1.0 signed Agent Cards (Ed25519) for inter-agent communication.
- **Inference Layer:** `@firebase/ai` hybrid inference router, Chrome Built-in AI (`window.ai`), Gemini Nano 4, and Gemini 1.5 Flash.
- **Security:** Firebase App Check with debug token provider.

---

### 5. Challenges & Accomplishments
- **Dynamic Fallback Tuning:** Ensuring seamless transitions when toggling between online cloud inference and on-device Gemini Nano without causing UI flickering or dropped state.
- **Multi-Agent Negotiation Balance:** Implementing A2A conflict resolution so EnergyAgent's drive to save electricity during peak tariff hours does not endanger GardenAgent's plants or override GuardianAgent's safety rules.
- **Zero-Crash Resilience:** All IoT telemetry and inference calls include defensive fallbacks so demonstrations function reliably even in total offline/airplane mode.

---

### 6. What's Next for AetherHome OS
- Physical PCB fabrication for integrated DIN-rail home circuit breaker boxes.
- Direct Matter / Thread protocol bridging so any commercial smart plug can be auto-discovered by MCP.
- Local voice interaction running purely on Gemini Nano on smart displays.
