# Kissan Vox AI

> **Your Voice, Your Language, Your Farming Partner.**

Kissan Vox AI is a voice-first Agentic AI agriculture hackathon project designed to help farmers access clear farming guidance, crop recommendations, weather information, market prices, and government scheme summaries naturally in **Telugu** and **English**.

> **Status:** Frontend prototype (`Phase 1`). Backend services, live data APIs, speech recognition, and AI voice models are not connected yet.

## Highlights

- **Bilingual UI (English & తెలుగు):** Full-page instant language switching with native `Noto Sans Telugu` typography.
- **Voice-First UX:** Interactive *Start Talking* UI preview modal (`VoiceModal.jsx`) with a visual soundwave animation and example farmer prompts — zero fake AI responses.
- **Core Capabilities Grid:**
  - Crop Recommendations
  - Weather Information
  - Market Price Information
  - Farming Guidance
  - Government Schemes
  - Voice-Based Assistance
- **Government Schemes Explorer:** Filterable, searchable directory of 11 central Indian agricultural schemes (`PM-KISAN`, `PMFBY`, `KCC / Kisan Rin`, `AIF`, `Soil Health Card`, `PKVY`, `SMAM`, `e-NAM`, `PMKSY`, `MIDH`, `myScheme`) linking directly to verified official `.gov.in` portals.
- **How It Works:** Visual 4-step Agentic AI workflow (`Listen → Understand → Think → Respond`).
- **Responsive Design:** Green, white, and light cream palette optimized for mobile, tablet, and desktop.

## Tech Stack

- **React 18** + **Vite 6**
- **Tailwind CSS 3**
- **Lucide React** icons

## Run Locally (Windows)

```powershell
cd "kissan vox ai"
npm.cmd install
npm.cmd run dev
```

*(In Command Prompt / macOS / Linux, use `npm install` and `npm run dev`.)*

Open the local URL printed by Vite (typically `http://localhost:5173/`).

## Build for Production

```powershell
npm.cmd run build
npm.cmd run preview
```

## Roadmap

- **Phase 1:** Responsive frontend homepage, bilingual UI, and Government Schemes directory *(Completed)*
- **Phase 2:** Speech-to-text & Telugu/English intent pipeline *(Next)*
- **Phase 3:** Weather, mandi price, crop advisory & RAG scheme integrations *(Planned)*
- **Phase 4:** Voice synthesis, field testing & refinement *(Planned)*
