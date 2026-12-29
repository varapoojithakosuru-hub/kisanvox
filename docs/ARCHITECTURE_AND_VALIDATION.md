# KISSAN VOX AI — Crop Diagnosis, Validation & API Architecture

> **Scientific Honesty Policy:** This document separates **implemented software** from **external dependencies** (trained model weights, verified datasets, and third-party API credentials). No accuracy percentages, benchmark claims, or mock diagnoses are fabricated.

---

## 1. Current Implementation Status

| Module | Status | Notes |
| :--- | :--- | :--- |
| Frontend React/Vite + Bilingual UI (EN/తెలుగు) | **Implemented & Built** | 12+ farming tools, mobile-responsive |
| Sarvam AI Voice Agent (`@sarvam/voice-agents-sdk`) | **Live & Verified (`200 OK`)** | Backend proxy `/api/sarvam/` keeps key server-side |
| Live Weather Advisory (Open-Meteo API) | **Live** | Real forecasts + rule-based precautions |
| Live Mandi Prices (AGMARKNET / `data.gov.in`) | **Proxy Ready** | Requires free `DATA_GOV_IN_API_KEY` in `.env` |
| **Life Mundi API** | **Missing External Docs** | No public agricultural API named "Life Mundi" exists (likely meant *Live Mandi API* / AGMARKNET) |
| AI Vision Image Upload, Quality Check & Camera | **Implemented** | Multi-image upload, `capture="environment"`, client blur/brightness/resolution checks |
| AI Vision Disease Inference Model | **Pending Model Weights** | Returns `PENDING_VISION_MODEL` instead of guessing; ready to attach PyTorch/ONNX/REST model endpoint |
| Field Feedback & Expert Validation Queue | **Implemented** | Stored in persistent backend DB; keeps *unverified farmer feedback* separate from *expert-verified ground truth* |
| Real Validation Metrics Engine (`validationMetrics.js`) | **Implemented & Unit-Tested** | Computes accuracy, precision, recall, F1, FPR, FNR, and confusion matrix strictly from expert-verified labels |

---

## 2. Recommended AI Vision Pipeline (Next ML Phase)

To move from `PENDING_VISION_MODEL` to production disease classification:

1. **Candidate Architectures to Benchmark:**
   - **EfficientNet-B0 / B2** — strong accuracy-to-latency tradeoff for mobile/edge deployment.
   - **ResNet-50** — reliable baseline for transfer learning.
   - **Vision Transformer (ViT-Small / Swin-Tiny)** — evaluates global leaf context when paired with larger field datasets.
   - **YOLOv8 / YOLO11** — recommended if localizing individual lesions/pods/insects on field photos.
2. **Datasets (prevent leakage!):**
   - **PlantVillage** (controlled lab baseline only — never report this as field accuracy).
   - **PlantDoc** (real-world background variation).
   - **Expert-verified regional AP/Telangana field images** (required before production claims).
   - Split by **farm / field / capture session**, never random image shuffle, to prevent data leakage.
3. **Evaluation & Calibration:**
   - Measure **macro/per-class precision, recall, F1-score, confusion matrix**, and **ECE (temperature scaling)** on an independent held-out field set.
   - Reject low-confidence / blurry / out-of-distribution images and ask the farmer to retake the photo.

---

## 3. Running Automated Tests

```powershell
# Run validation metrics & intent tests
node --test server/platform.test.js server/intent.test.js

# Build production frontend bundle
npm.cmd run build
```

---

## 4. Environment Variables (`.env`)

```env
PORT=3001
SARVAM_API_KEY=your_sarvam_api_key
SARVAM_ORG_ID=your_org_id
SARVAM_WORKSPACE_ID=your_workspace_id
SARVAM_APP_ID=your_app_id
DATA_GOV_IN_API_KEY=your_free_data_gov_in_key
```

---

## 5. Known Limitations & Dependencies

- **No trained vision weights** are shipped in this repository; attaching an external FastAPI/ONNX inference endpoint (`VISION_API_URL`) is the next ML step.
- **No qualified plant pathologist** labels exist in the initial database; validation metrics therefore intentionally return `null` until experts verify submitted field records.
- **Life Mundi API:** Please clarify the exact official API URL/docs if you meant a specific proprietary provider other than **AGMARKNET / `data.gov.in` (Live Mandi API)**.
