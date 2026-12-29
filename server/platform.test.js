import test from 'node:test'
import assert from 'node:assert/strict'
import { computeValidationMetrics } from './validationMetrics.js'

test('computeValidationMetrics returns null metrics when no expert-verified records exist', () => {
  const result = computeValidationMetrics([
    { expertVerified: false, expertLabel: 'Wilt', aiPrediction: 'Wilt' },
    { expertVerified: false, expertLabel: '', aiPrediction: 'Healthy' },
  ])
  assert.equal(result.totalSubmitted, 2)
  assert.equal(result.totalVerified, 0)
  assert.equal(result.totalUnverified, 2)
  assert.equal(result.overallAccuracy, null)
  assert.equal(result.macroPrecision, null)
  assert.equal(result.macroRecall, null)
  assert.equal(result.macroF1, null)
})

test('computeValidationMetrics computes exact accuracy, precision, recall, F1, and confusion matrix', () => {
  const records = [
    { expertVerified: true, expertLabel: 'Healthy', aiPrediction: 'Healthy' },
    { expertVerified: true, expertLabel: 'Healthy', aiPrediction: 'Healthy' },
    { expertVerified: true, expertLabel: 'Wilt', aiPrediction: 'Wilt' },
    { expertVerified: true, expertLabel: 'Wilt', aiPrediction: 'Healthy' },
    // Unverified record must be ignored
    { expertVerified: false, expertLabel: 'Blight', aiPrediction: 'Blight' },
  ]

  const result = computeValidationMetrics(records)
  assert.equal(result.totalSubmitted, 5)
  assert.equal(result.totalVerified, 4)
  assert.equal(result.totalUnverified, 1)
  assert.equal(result.overallAccuracy, 0.75)
  assert.equal(result.confusionMatrix.Healthy.Healthy, 2)
  assert.equal(result.confusionMatrix.Wilt.Healthy, 1)
  assert.equal(result.confusionMatrix.Wilt.Wilt, 1)
  assert.equal(result.perClass.Wilt.recall, 0.5)
  assert.equal(result.perClass.Wilt.precision, 1)
  assert.equal(result.perClass.Healthy.precision, Number((2 / 3).toFixed(4)))
  assert.equal(result.perClass.Healthy.recall, 1)
})

test('computeValidationMetrics handles empty input cleanly', () => {
  const result = computeValidationMetrics([])
  assert.equal(result.totalSubmitted, 0)
  assert.equal(result.totalVerified, 0)
  assert.equal(result.overallAccuracy, null)
})
