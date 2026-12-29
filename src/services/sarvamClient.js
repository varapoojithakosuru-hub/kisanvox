/**
 * Frontend API client for the Kissan Vox AI backend server (server/sarvam-server.js).
 * All requests go to /api/... routes proxied by Vite so keys stay on the server.
 */

async function parseError(res, fallback) {
  try {
    const data = await res.json()
    return {
      code: data.error || 'API_ERROR',
      message: data.message || fallback,
    }
  } catch {
    return { code: 'NETWORK_ERROR', message: fallback }
  }
}

export async function checkSarvamHealth() {
  try {
    const res = await fetch('/api/health')
    if (!res.ok) return { reachable: false, sarvamConfigured: false }
    const data = await res.json()
    return {
      reachable: true,
      sarvamConfigured: Boolean(data.sarvamConfigured),
      databaseReady: Boolean(data.databaseReady),
      models: data.models || null,
    }
  } catch {
    return { reachable: false, sarvamConfigured: false }
  }
}

export async function transcribeAudio({ blob, language }) {
  const arrayBuffer = await blob.arrayBuffer()
  const bytes = new Uint8Array(arrayBuffer)
  let binary = ''
  const chunkSize = 0x8000
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize))
  }
  const audioBase64 = btoa(binary)

  const res = await fetch('/api/voice/stt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      audioBase64,
      mimeType: blob.type || 'audio/webm',
      language,
    }),
  })

  if (!res.ok) {
    const err = await parseError(res, 'Could not transcribe audio.')
    const e = new Error(err.message)
    e.code = err.code
    throw e
  }

  return res.json()
}

export async function askSarvamAssistant({ question, language, context = '' }) {
  const res = await fetch('/api/voice/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, language, context }),
  })

  if (!res.ok) {
    const err = await parseError(res, 'Could not get an answer from Sarvam AI.')
    const e = new Error(err.message)
    e.code = err.code
    throw e
  }

  return res.json()
}

export async function synthesizeSpeech({ text, language }) {
  const res = await fetch('/api/voice/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language }),
  })

  if (!res.ok) {
    const err = await parseError(res, 'Could not generate spoken audio.')
    const e = new Error(err.message)
    e.code = err.code
    throw e
  }

  return res.json()
}

export async function inspectCropPhoto({ cropName, symptoms, imageBase64, hasImage, language }) {
  const res = await fetch('/api/pest/inspect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cropName, symptoms, imageBase64, hasImage, language }),
  })

  if (!res.ok) {
    const err = await parseError(res, 'Could not submit crop photo.')
    throw new Error(err.message)
  }

  return res.json()
}

export async function fetchFarmerProfile() {
  const res = await fetch('/api/profile')
  if (!res.ok) throw new Error('Could not load farmer profile.')
  return res.json()
}

export async function saveFarmerProfile(profile) {
  const res = await fetch('/api/profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  })
  if (!res.ok) {
    const err = await parseError(res, 'Could not save farmer profile.')
    throw new Error(err.message)
  }
  return res.json()
}

export async function deleteFarmerProfile() {
  const res = await fetch('/api/profile', { method: 'DELETE' })
  if (!res.ok) throw new Error('Could not delete farmer profile.')
  return res.json()
}

export async function fetchRecommendations() {
  const res = await fetch('/api/recommendations')
  if (!res.ok) throw new Error('Could not load saved recommendations.')
  return res.json()
}

export async function saveRecommendation(item) {
  const res = await fetch('/api/recommendations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
  if (!res.ok) {
    const err = await parseError(res, 'Could not save recommendation.')
    throw new Error(err.message)
  }
  return res.json()
}

export async function clearRecommendations() {
  const res = await fetch('/api/recommendations', { method: 'DELETE' })
  if (!res.ok) throw new Error('Could not clear recommendations.')
  return res.json()
}

export async function fetchVoiceHistory() {
  const res = await fetch('/api/history')
  if (!res.ok) throw new Error('Could not load voice history.')
  return res.json()
}

export async function clearVoiceHistory() {
  const res = await fetch('/api/history', { method: 'DELETE' })
  if (!res.ok) throw new Error('Could not clear voice history.')
  return res.json()
}

export function base64ToAudioUrl(base64, mimeType = 'audio/wav') {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  const blob = new Blob([bytes], { type: mimeType })
  return URL.createObjectURL(blob)
}

export async function detectIntent(transcript, languageCode) {
  const res = await fetch('/api/voice/intent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transcript, languageCode }),
    signal: AbortSignal.timeout(10000),
  })
  if (!res.ok) throw await parseError(res, 'Intent detection failed.')
  return res.json()
}
