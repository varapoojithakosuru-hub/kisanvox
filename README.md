# Kissan Vox AI

> **Your Voice, Your Language, Your Farming Partner.**

Kissan Vox AI is a voice-first Agentic AI agriculture platform built for Indian farmers — especially Telugu-speaking farmers in Andhra Pradesh — bringing together live voice assistance, weather advisories, soil & crop matching, fertilizer/pest/weed guidance, machinery, harvesting, irrigation, drought management, organic farming, plant spacing, government schemes, and loan assistance in **Telugu** and **English**.

> **Status:** Live Voice & Backend Connected (`Phase 3 Completed`). Sarvam AI Voice Agent SDK (`@sarvam/voice-agents-sdk`), secure backend proxy, persistent farmer dashboard, and live Open-Meteo weather integration are active.

## Highlights

- **Bilingual UI (English & తెలుగు):** Full-page instant language switching with native `Noto Sans Telugu` typography.
- **Live Sarvam AI Voice Agent:** Official `@sarvam/voice-agents-sdk/browser` (`ConversationAgent` + `BrowserAudioInterface`) connected through a secure backend proxy (`/api/sarvam/`), keeping `SARVAM_API_KEY` strictly server-side. Supports live transcripts, listening/speaking/connecting/error states, mute/unmute, and end call.
- **12-Tool Agricultural Service Dashboard:**
  1. Live Weather-Based Farming Advice (Open-Meteo API + spray/fertilizer precautions)
  2. Soil Type & Crop Selection (6 Indian soil types)
  3. Fertilizer Advisor (crop, soil, growth stage, optional soil test)
  4. Insect, Pest & Weed Management + Crop Photo Upload checklist
  5. Dedicated Gram (Chickpea) Crop Protection
  6. Smart Agricultural Machinery (14 machines + Traditional vs Modern)
  7. Crop Harvesting & Post-Harvest Advisor
  8. Smart Irrigation (8 methods) & Drought Management
  9. Organic Farming Advisor
  10. Interactive Plant Spacing Calculator (14 crops + SVG top-view diagram)
  11. Agricultural Loan Assistant (KCC, Equipment, Tractor, Irrigation, AIF)
  12. Personalized Farmer Dashboard (consent-gated persistent profile & history)
- **Government Schemes & Benefits (Central + Andhra Pradesh):** Includes `Annadata Sukhibhava`, `YSR Rythu Bharosa` (marked Historical/Replaced), `APMIP`, `AP Agrisnet & RSKs`, `PM-KISAN`, `PMKSY`, `PM-KUSUM`, `SMAM`, `PMFBY`, `PKVY`, `Soil Health Card`, `AIF`, `e-NAM`, and `MIDH`.

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, Lucide React
- **Voice AI:** `@sarvam/voice-agents-sdk` (Sarvam Voice Agents)
- **Backend:** Node.js proxy & persistent local DB (`server/sarvam-server.js`)
- **Weather:** Open-Meteo live geocoding & forecast API

## Run Locally (Windows)

1. Copy `.env.example` to `.env` and fill in your real credentials:
   ```env
   PORT=3001
   SARVAM_API_KEY=your_sarvam_api_key
   SARVAM_ORG_ID=your_org_id
   SARVAM_WORKSPACE_ID=your_workspace_id
   SARVAM_APP_ID=your_app_id
   ```
2. Install dependencies:
   ```powershell
   npm.cmd install
   ```
3. Run the backend proxy and frontend dev server in two terminals:
   ```powershell
   npm.cmd run server   # http://localhost:3001
   npm.cmd run dev      # http://localhost:5173
   ```

## Roadmap

- **Phase 1:** Responsive frontend homepage & bilingual UI *(Completed)*
- **Phase 2:** Sarvam AI Voice Agent SDK, live speech & secure backend proxy *(Completed)*
- **Phase 3:** Live weather API, 12 smart farming tools, AP + central schemes & KCC loan assistant *(Completed)*
- **Phase 4:** Market prices proxy (`AGMARKNET / data.gov.in`), official MSP, field validation metrics engine & automated unit tests *(Completed)*
- **Phase 5:** Real MobileNetV2 ONNX trained weights (`38` PlantVillage classes, SHA-256 verified), real CPU inference & OOD safety gate *(Completed)*
- **Phase 6:** Andhra Pradesh 24-district regional dataset (`ANGRAU/ICAR/KVK`), Expert Plant Pathologist Validation Portal & Model Monitoring Dashboard *(Completed)*
- **Phase 7:** Complete Hindi (`हिंदी`) UI & Sarvam AI multilingual voice (`EN / తెలుగు / हिंदी`) + language persistence *(Completed)*
- **Phase 8:** PyTorch/YOLO retraining architecture, 3-level Plant Pathologist Audit workflow & Hackathon Demo Ready *(Completed)*

*(Note: Training large-scale regional PyTorch/YOLO weights requires real AP field photos, GPU compute, and qualified pathologist labels — never fabricated.)*
