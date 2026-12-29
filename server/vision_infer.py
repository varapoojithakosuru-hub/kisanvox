"""
Real trained ONNX inference script for Kissan Vox AI Crop Disease Diagnosis.

Model: onnx-community/mobilenet_v2_1.0_224-plant-disease-identification-ONNX
Architecture: MobileNetV2ForImageClassification (38 PlantVillage classes)
Weights SHA-256: C209F96F0A87A265B0FF6765C2E84D48038A7D8B8692D7629445B4513C344EB7

Usage:
    python server/vision_infer.py --image <path_to_image>
    python server/vision_infer.py --verify
"""

import argparse
import hashlib
import json
import os
import sys
import time

MODEL_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models", "plant-disease")
MODEL_PATH = os.path.join(MODEL_DIR, "model.onnx")
CONFIG_PATH = os.path.join(MODEL_DIR, "config.json")
PREPROCESSOR_PATH = os.path.join(MODEL_DIR, "preprocessor_config.json")
EXPECTED_SHA256 = "C209F96F0A87A265B0FF6765C2E84D48038A7D8B8692D7629445B4513C344EB7"
CONFIDENCE_THRESHOLD = 0.55


def compute_sha256(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest().upper()


def load_metadata():
    with open(CONFIG_PATH, "r", encoding="utf-8") as f:
        config = json.load(f)
    with open(PREPROCESSOR_PATH, "r", encoding="utf-8") as f:
        prep = json.load(f)
    return config, prep


def check_image_quality(img):
    import numpy as np

    w, h = img.size
    issues = []
    if min(w, h) < 120:
        issues.append(f"Resolution too low ({w}x{h}px). Capture closer to the leaf.")

    gray = np.asarray(img.convert("L"), dtype=np.float32)
    mean_brightness = float(gray.mean())
    if mean_brightness < 35:
        issues.append("Image is too dark. Capture in natural daylight.")
    elif mean_brightness > 235:
        issues.append("Image is overexposed / too bright. Avoid harsh direct glare.")

    # Discrete Laplacian variance heuristic for blur detection
    if gray.shape[0] > 4 and gray.shape[1] > 4:
        lap = (
            gray[:-2, 1:-1]
            + gray[2:, 1:-1]
            + gray[1:-1, :-2]
            + gray[1:-1, 2:]
            - 4.0 * gray[1:-1, 1:-1]
        )
        blur_var = float(lap.var())
    else:
        blur_var = 0.0

    if blur_var < 25.0:
        issues.append("Image appears blurry. Hold the camera steady and refocus.")

    return {
        "width": w,
        "height": h,
        "brightness": round(mean_brightness, 1),
        "sharpnessScore": round(blur_var, 1),
        "qualityOk": len(issues) == 0,
        "issues": issues,
    }


def preprocess(img, prep):
    import numpy as np
    from PIL import Image

    rgb = img.convert("RGB")
    shortest = int(prep.get("size", {}).get("shortest_edge", 256))
    w, h = rgb.size
    if w < h:
        new_w = shortest
        new_h = int(round(h * shortest / w))
    else:
        new_h = shortest
        new_w = int(round(w * shortest / h))
    rgb = rgb.resize((new_w, new_h), Image.BILINEAR)

    crop_h = int(prep.get("crop_size", {}).get("height", 224))
    crop_w = int(prep.get("crop_size", {}).get("width", 224))
    left = (new_w - crop_w) // 2
    top = (new_h - crop_h) // 2
    rgb = rgb.crop((left, top, left + crop_w, top + crop_h))

    arr = np.asarray(rgb, dtype=np.float32)
    rescale = float(prep.get("rescale_factor", 1.0 / 255.0))
    arr = arr * rescale

    mean = np.array(prep.get("image_mean", [0.5, 0.5, 0.5]), dtype=np.float32)
    std = np.array(prep.get("image_std", [0.5, 0.5, 0.5]), dtype=np.float32)
    arr = (arr - mean) / std

    # Convert HWC -> NCHW
    tensor = np.transpose(arr, (2, 0, 1))[np.newaxis, :, :, :]
    return tensor.astype(np.float32)


def softmax(logits):
    import numpy as np

    shifted = logits - np.max(logits)
    exps = np.exp(shifted)
    return exps / np.sum(exps)


def classify_category(label: str) -> str:
    lower = label.lower()
    if "healthy" in lower:
        return "Healthy"
    if "virus" in lower or "mosaic" in lower or "curl" in lower:
        return "Viral Infection"
    if "bacterial" in lower or "greening" in lower:
        return "Bacterial Infection"
    if "mite" in lower:
        return "Pest Damage"
    if any(k in lower for k in ["blight", "rust", "scab", "rot", "mildew", "mold", "spot", "esca", "scorch"]):
        return "Fungal Infection"
    return "Plant Condition"


def verify_model():
    if not os.path.exists(MODEL_PATH):
        return {"ok": False, "error": f"Model file missing at {MODEL_PATH}"}
    sha = compute_sha256(MODEL_PATH)
    checksum_match = sha == EXPECTED_SHA256
    config, _ = load_metadata()
    return {
        "ok": checksum_match,
        "modelId": "onnx-community/mobilenet_v2_1.0_224-plant-disease-identification-ONNX",
        "architecture": config.get("architectures", ["MobileNetV2ForImageClassification"])[0],
        "numClasses": len(config.get("id2label", {})),
        "fileSizeBytes": os.path.getsize(MODEL_PATH),
        "sha256": sha,
        "expectedSha256": EXPECTED_SHA256,
        "checksumVerified": checksum_match,
        "datasetProvenance": "PlantVillage (controlled lab images — field accuracy requires independent AP/India validation)",
    }


def run_inference(image_path: str):
    import numpy as np
    import onnxruntime as ort
    from PIL import Image

    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"Model weights not found at {MODEL_PATH}")

    sha = compute_sha256(MODEL_PATH)
    if sha != EXPECTED_SHA256:
        raise ValueError(f"SHA-256 mismatch! Got {sha}, expected {EXPECTED_SHA256}")

    config, prep = load_metadata()
    id2label = config.get("id2label", {})

    with Image.open(image_path) as img:
        quality = check_image_quality(img)
        input_tensor = preprocess(img, prep)

    t0 = time.perf_counter()
    session = ort.InferenceSession(MODEL_PATH, providers=["CPUExecutionProvider"])
    input_name = session.get_inputs()[0].name
    outputs = session.run(None, {input_name: input_tensor})
    latency_ms = round((time.perf_counter() - t0) * 1000, 1)

    logits = np.asarray(outputs[0][0], dtype=np.float32)
    probs = softmax(logits)
    top_indices = np.argsort(probs)[::-1][:5]

    predictions = []
    for idx in top_indices:
        label = id2label.get(str(int(idx)), f"Class_{int(idx)}")
        score = float(probs[int(idx)])
        predictions.append({
            "classId": int(idx),
            "label": label,
            "category": classify_category(label),
            "confidence": round(score, 4),
            "confidencePct": round(score * 100, 2),
        })

    top = predictions[0]
    inconclusive = (not quality["qualityOk"]) or (top["confidence"] < CONFIDENCE_THRESHOLD)

    return {
        "ok": True,
        "visionConnected": True,
        "status": "INCONCLUSIVE" if inconclusive else "PREDICTED",
        "model": {
            "id": "onnx-community/mobilenet_v2_1.0_224-plant-disease-identification-ONNX",
            "architecture": config.get("architectures", ["MobileNetV2ForImageClassification"])[0],
            "numClasses": len(id2label),
            "sha256": sha,
            "checksumVerified": True,
            "runtime": f"onnxruntime {ort.__version__} (CPU)",
            "latencyMs": latency_ms,
            "datasetNote": "Trained on PlantVillage (lab baseline). Always confirm field diagnoses with RSK/KVK experts.",
        },
        "quality": quality,
        "confidenceThreshold": CONFIDENCE_THRESHOLD,
        "inconclusive": inconclusive,
        "topPrediction": None if inconclusive else top,
        "rawTopPrediction": top,
        "alternatives": predictions[1:],
        "allTop5": predictions,
        "message": (
            "Diagnosis inconclusive. Please upload a clearer image or consult an agricultural expert."
            if inconclusive
            else f"Predicted: {top['label']} ({top['confidencePct']}% model confidence — not expert-verified)."
        ),
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify", action="store_true", help="Verify model file and SHA-256")
    parser.add_argument("--image", type=str, help="Path to crop image for real ONNX inference")
    args = parser.parse_args()

    try:
        if args.verify:
            result = verify_model()
        elif args.image:
            result = run_inference(args.image)
        else:
            result = {"ok": False, "error": "Provide --verify or --image <path>"}
    except Exception as exc:
        result = {"ok": False, "error": str(exc)}
        print(json.dumps(result))
        sys.exit(1)

    print(json.dumps(result))


if __name__ == "__main__":
    main()
