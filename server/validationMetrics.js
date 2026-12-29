/**
 * Mathematically verified evaluation metrics calculator for Field Validation.
 *
 * STRICT SCIENTIFIC POLICY:
 * - Only evaluates records where `expertVerified === true` AND both
 *   `expertLabel` and `aiPrediction` are non-empty strings.
 * - Unverified farmer feedback and pending predictions are EXCLUDED.
 * - Returns null metrics when no expert-verified records exist (never fabricates accuracy).
 */

export function computeValidationMetrics(records = []) {
  const verified = records.filter(
    (r) =>
      r &&
      r.expertVerified === true &&
      typeof r.expertLabel === 'string' &&
      r.expertLabel.trim() !== '' &&
      typeof r.aiPrediction === 'string' &&
      r.aiPrediction.trim() !== ''
  )

  const totalSubmitted = records.length
  const totalVerified = verified.length
  const totalUnverified = totalSubmitted - totalVerified

  if (totalVerified === 0) {
    return {
      totalSubmitted,
      totalVerified: 0,
      totalUnverified,
      overallAccuracy: null,
      macroPrecision: null,
      macroRecall: null,
      macroF1: null,
      perClass: {},
      confusionMatrix: {},
      note: 'No expert-verified records yet. Accuracy, precision, recall, and F1 cannot be reported without ground-truth labels.',
    }
  }

  const classesSet = new Set()
  for (const r of verified) {
    classesSet.add(r.expertLabel.trim())
    classesSet.add(r.aiPrediction.trim())
  }
  const classes = Array.from(classesSet).sort()

  const confusionMatrix = {}
  for (const actual of classes) {
    confusionMatrix[actual] = {}
    for (const predicted of classes) {
      confusionMatrix[actual][predicted] = 0
    }
  }

  let correctCount = 0
  for (const r of verified) {
    const actual = r.expertLabel.trim()
    const predicted = r.aiPrediction.trim()
    confusionMatrix[actual][predicted] += 1
    if (actual === predicted) correctCount += 1
  }

  const perClass = {}
  let precisionSum = 0
  let recallSum = 0
  let f1Sum = 0
  let activeClassCount = 0

  for (const cls of classes) {
    const tp = confusionMatrix[cls][cls]
    let fn = 0
    let fp = 0
    let tn = 0

    for (const other of classes) {
      if (other !== cls) {
        fn += confusionMatrix[cls][other]
        fp += confusionMatrix[other][cls]
      }
    }
    tn = totalVerified - (tp + fn + fp)

    const support = tp + fn
    const precision = tp + fp > 0 ? tp / (tp + fp) : 0
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0
    const fpr = fp + tn > 0 ? fp / (fp + tn) : 0
    const fnr = fn + tp > 0 ? fn / (fn + tp) : 0

    perClass[cls] = {
      support,
      tp,
      fp,
      fn,
      tn,
      precision: Number(precision.toFixed(4)),
      recall: Number(recall.toFixed(4)),
      f1: Number(f1.toFixed(4)),
      falsePositiveRate: Number(fpr.toFixed(4)),
      falseNegativeRate: Number(fnr.toFixed(4)),
    }

    if (support > 0) {
      precisionSum += precision
      recallSum += recall
      f1Sum += f1
      activeClassCount += 1
    }
  }

  return {
    totalSubmitted,
    totalVerified,
    totalUnverified,
    overallAccuracy: Number((correctCount / totalVerified).toFixed(4)),
    macroPrecision: activeClassCount > 0 ? Number((precisionSum / activeClassCount).toFixed(4)) : null,
    macroRecall: activeClassCount > 0 ? Number((recallSum / activeClassCount).toFixed(4)) : null,
    macroF1: activeClassCount > 0 ? Number((f1Sum / activeClassCount).toFixed(4)) : null,
    perClass,
    confusionMatrix,
    note: 'Computed strictly from expert-verified ground-truth records.',
  }
}
