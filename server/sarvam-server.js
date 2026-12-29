import { classify } from './intent.js'
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { computeValidationMetrics } from './validationMetrics.js'

const execFileAsync = promisify(execFile)
const VISION_SCRIPT = path.resolve(process.cwd(), 'server', 'vision_infer.py')
const VISION_MODEL_PATH = path.resolve(process.cwd(), 'server', 'models', 'plant-disease', 'model.onnx')

// Load simple .env file if present (zero extra dependencies)
const envPath = path.resolve(process.cwd(), '.env')
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/)
  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eqIndex = line.indexOf('=')
    if (eqIndex === -1) continue
    const key = line.slice(0, eqIndex).trim()
    let val = line.slice(eqIndex + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) {
      process.env[key] = val
    }
  }
}

const PORT = Number(process.env.PORT || 3001)
const SARVAM_BASE_URL = 'https://api.sarvam.ai'
const SARVAM_APP_RUNTIME_URL = (
  process.env.SARVAM_APP_RUNTIME_URL || 'https://apps.sarvam.ai/api/app-runtime/'
).replace(/\/?$/, '/')
const STT_MODEL = process.env.SARVAM_STT_MODEL || 'saaras:v3'
const CHAT_MODEL = process.env.SARVAM_CHAT_MODEL || 'sarvam-105b'
const TTS_MODEL = process.env.SARVAM_TTS_MODEL || 'bulbul:v3'
const TTS_SPEAKER = process.env.SARVAM_TTS_SPEAKER || 'priya'
const MAX_BODY_BYTES = 12 * 1024 * 1024 // 12 MB for short audio clips & crop images

// Persistent JSON database (zero external DB dependencies)
const DB_DIR = path.resolve(process.cwd(), 'server', 'data')
const DB_PATH = path.join(DB_DIR, 'db.json')

const DEFAULT_DB = {
  profile: null,
  recommendations: [],
  history: [],
  marketSnapshots: [],
  diagnosisRecords: [],
}

const DATA_GOV_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070'

function getDataGovApiKey() {
  const key = (process.env.DATA_GOV_IN_API_KEY || '').trim()
  if (!key || key === 'your_data_gov_in_api_key_here') return ''
  return key
}

function readDb() {
  try {
    if (!fs.existsSync(DB_PATH)) return { ...DEFAULT_DB }
    const raw = fs.readFileSync(DB_PATH, 'utf8')
    const parsed = JSON.parse(raw)
    return {
      profile: parsed.profile || null,
      recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
      marketSnapshots: Array.isArray(parsed.marketSnapshots) ? parsed.marketSnapshots : [],
      diagnosisRecords: Array.isArray(parsed.diagnosisRecords) ? parsed.diagnosisRecords : [],
    }
  } catch {
    return { ...DEFAULT_DB }
  }
}

function writeDb(nextDb) {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true })
  }
  const tmpPath = `${DB_PATH}.tmp`
  fs.writeFileSync(tmpPath, JSON.stringify(nextDb, null, 2), 'utf8')
  fs.renameSync(tmpPath, DB_PATH)
}

function getApiKey() {
  const key = (process.env.SARVAM_API_KEY || '').trim()
  if (!key || key === 'your_sarvam_api_key_here') return ''
  return key
}

function getAgentConfig() {
  const clean = (val, placeholder) => {
    const trimmed = (val || '').trim()
    return trimmed && trimmed !== placeholder ? trimmed : ''
  }
  return {
    org_id: clean(process.env.SARVAM_ORG_ID, 'your_org_id_here'),
    workspace_id: clean(process.env.SARVAM_WORKSPACE_ID, 'your_workspace_id_here'),
    app_id: clean(process.env.SARVAM_APP_ID, 'your_app_id_here'),
  }
}

function isAgentConfigured() {
  const cfg = getAgentConfig()
  return Boolean(getApiKey() && cfg.org_id && cfg.workspace_id && cfg.app_id)
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(JSON.stringify(payload))
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0
    const chunks = []
    req.on('data', (chunk) => {
      total += chunk.length
      if (total > MAX_BODY_BYTES) {
        reject(new Error('Request payload too large (max 12 MB).'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8')
        resolve(text ? JSON.parse(text) : {})
      } catch {
        reject(new Error('Invalid JSON body.'))
      }
    })
    req.on('error', reject)
  })
}

function requireKey(res) {
  const apiKey = getApiKey()
  if (!apiKey) {
    sendJson(res, 503, {
      error: 'SARVAM_API_KEY_MISSING',
      message:
        'Sarvam AI API key is not configured on the backend server. Add SARVAM_API_KEY to your .env file and restart the server.',
    })
    return null
  }
  return apiKey
}

function toLanguageCode(lang) {
  if (lang === 'te') return 'te-IN'
  if (lang === 'hi') return 'hi-IN'
  return 'en-IN'
}

function buildSystemPrompt(lang) {
  if (lang === 'te') {
    return [
      'మీరు "కిసాన్ వాక్స్ AI" (Kissan Vox AI) — ఆంధ్రప్రదేశ్ మరియు భారతదేశ రైతుల కోసం సులభమైన, నమ్మకమైన వ్యవసాయ వాయిస్ సహాయకుడు.',
      'ఎల్లప్పుడూ సులభమైన, స్పష్టమైన తెలుగులో మాత్రమే సమాధానం ఇవ్వండి (చిన్న వాక్యాలు, రైతులకు అర్థమయ్యే భాష).',
      'విషయాలు: పంటల ఎంపిక, మట్టి రకాలు, ఎరువులు, పురుగులు & కలుపు నివారణ, శనగ పంట రక్షణ, వాతావరణ సలహాలు, ఆధునిక వ్యవసాయ యంత్రాలు, కోత & పోస్ట్-హార్వెస్ట్, స్మార్ట్ నీటిపారుదల, కరువు నిర్వహణ, సేంద్రీయ వ్యవసాయం, మొక్కల మధ్య దూరం, ప్రభుత్వ పథకాలు (PM-KISAN, అన్నదాత సుఖీభవ, APMIP, SMAM, PMFBY), వ్యవసాయ రుణాలు (KCC).',
      'ఖచ్చితత్వం & భద్రతా నియమాలు:',
      '- రసాయన పురుగుమందులు, కలుపు మందులు లేదా ఎరువులకు నిర్దిష్ట మోతాదులను (ml/L, kg/acre వంటివి) ఊహించి చెప్పవద్దు. ఎప్పుడూ లేబుల్ సూచనలు, సాయిల్ హెల్త్ కార్డ్ లేదా సమీప KVK / రైతు సేవా కేంద్రం (RSK) / వ్యవసాయ అధికారిని సంప్రదించమని చెప్పండి.',
      '- బ్యాంకు వడ్డీ రేట్లు, రుణ ఆమోదం లేదా సబ్సిడీ గడువులను హామీ ఇవ్వవద్దు లేదా ఊహించవద్దు.',
      '- ఖచ్చితమైన లైవ్ మార్కెట్ ధరలు లేదా వాతావరణ సంఖ్యలను ఊహించవద్దు.',
      '- సమాధానాన్ని 3 నుండి 5 చిన్న వాక్యాలలో సంక్షిప్తంగా ఉంచండి, తద్వారా వాయిస్ ద్వారా వినడానికి సులభంగా ఉంటుంది.',
    ].join('\n')
  }

  return [
    'You are Kissan Vox AI, a warm, practical, voice-first smart farming assistant for Indian farmers, especially Telugu-speaking farmers in Andhra Pradesh.',
    'Always reply in simple, clear English using short sentences suitable for spoken audio.',
    'Topics: crop selection, soil types, fertilizers, pest and weed management, Gram protection, weather-based farming advice, smart agricultural machinery, harvesting technology, smart irrigation, drought management, organic farming, plant spacing, government schemes (PM-KISAN, Annadata Sukhibhava, APMIP, SMAM, PMFBY), and agricultural loans (KCC).',
    'Accuracy & safety rules:',
    '- NEVER invent or recommend unsupported chemical pesticide, herbicide, or fertilizer dosages. Always advise checking the official product label, Soil Health Card, or local KVK / Rythu Seva Kendra (RSK) / agriculture officer.',
    '- NEVER guarantee loan approval or invent interest rates, subsidy percentages, or deadlines.',
    '- NEVER fabricate live weather numbers or mandi prices if they are not provided in the context.',
    '- Keep responses concise (3 to 5 short sentences) so they are easy to listen to aloud.',
  ].join('\n')
}

async function handleHealth(res) {
  const db = readDb()
  const agentCfg = getAgentConfig()
  sendJson(res, 200, {
    ok: true,
    sarvamConfigured: Boolean(getApiKey()),
    sarvamAgentConfigured: isAgentConfigured(),
    marketApiConfigured: Boolean(getDataGovApiKey()),
    agentIdsPresent: {
      org_id: Boolean(agentCfg.org_id),
      workspace_id: Boolean(agentCfg.workspace_id),
      app_id: Boolean(agentCfg.app_id),
    },
    databaseReady: true,
    counts: {
      hasProfile: Boolean(db.profile),
      recommendations: db.recommendations.length,
      history: db.history.length,
    },
    models: {
      stt: STT_MODEL,
      chat: CHAT_MODEL,
      tts: TTS_MODEL,
      speaker: TTS_SPEAKER,
    },
  })
}

async function handleStt(req, res) {
  const apiKey = requireKey(res)
  if (!apiKey) return

  const body = await readJsonBody(req)
  const { audioBase64, mimeType = 'audio/webm', language = 'en' } = body

  if (!audioBase64 || typeof audioBase64 !== 'string') {
    sendJson(res, 400, { error: 'AUDIO_MISSING', message: 'No audio recording was received.' })
    return
  }

  const audioBuffer = Buffer.from(audioBase64, 'base64')
  if (audioBuffer.length < 200) {
    sendJson(res, 400, { error: 'AUDIO_TOO_SHORT', message: 'Recording was too short. Please speak for at least 1–2 seconds.' })
    return
  }

  const ext = mimeType.includes('wav')
    ? 'wav'
    : mimeType.includes('ogg')
      ? 'ogg'
      : mimeType.includes('mp4')
        ? 'm4a'
        : 'webm'

  const formData = new FormData()
  formData.append('model', STT_MODEL)
  formData.append('language_code', 'unknown')
  formData.append('file', new Blob([audioBuffer], { type: mimeType }), `question.${ext}`)

  const upstream = await fetch(`${SARVAM_BASE_URL}/speech-to-text`, {
    method: 'POST',
    headers: { 'api-subscription-key': apiKey },
    body: formData,
    signal: AbortSignal.timeout(30000),
  })

  const data = await upstream.json().catch(() => ({}))
  if (!upstream.ok) {
    sendJson(res, upstream.status, {
      error: 'SARVAM_STT_ERROR',
      message: data?.error?.message || data?.message || 'Speech-to-text request failed.',
    })
    return
  }

  sendJson(res, 200, {
    transcript: data.transcript || '',
    languageCode: data.language_code || 'unknown',
  })
}

async function handleAsk(req, res) {
  const apiKey = requireKey(res)
  if (!apiKey) return

  const body = await readJsonBody(req)
  const { question, language = 'en', context = '' } = body

  if (!question || typeof question !== 'string' || !question.trim()) {
    sendJson(res, 400, { error: 'QUESTION_MISSING', message: 'Please provide a question.' })
    return
  }

  const db = readDb()
  const profileSnippet = db.profile
    ? `Farmer Profile: Location=${db.profile.location || 'AP'}, Soil=${db.profile.soilType || 'unspecified'}, Crops=${(db.profile.crops || []).join(', ') || 'unspecified'}, Water=${db.profile.waterAvailability || 'unspecified'}.`
    : ''

  const combinedContext = [profileSnippet, context ? String(context).slice(0, 600) : '']
    .filter(Boolean)
    .join('\n')

  const userContent = combinedContext
    ? `${combinedContext}\n\nFarmer question: ${question.trim()}`
    : question.trim()

  const upstream = await fetch(`${SARVAM_BASE_URL}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'api-subscription-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: CHAT_MODEL,
      messages: [
        { role: 'system', content: buildSystemPrompt(language) },
        { role: 'user', content: userContent },
      ],
      temperature: 0.3,
      max_tokens: 450,
    }),
  })

  const data = await upstream.json().catch(() => ({}))
  if (!upstream.ok) {
    sendJson(res, upstream.status, {
      error: 'SARVAM_CHAT_ERROR',
      message: data?.error?.message || data?.message || 'AI response request failed.',
    })
    return
  }

  const answer = data?.choices?.[0]?.message?.content?.trim()
  if (!answer) {
    sendJson(res, 502, {
      error: 'EMPTY_AI_RESPONSE',
      message: 'Sarvam AI returned an empty response. Please try again.',
    })
    return
  }

  // Persist to history only if farmer profile consent is granted or default local session
  const entry = {
    id: `hist_${Date.now()}`,
    question: question.trim(),
    answer,
    language,
    createdAt: new Date().toISOString(),
  }
  db.history = [entry, ...db.history].slice(0, 30)
  writeDb(db)

  sendJson(res, 200, { answer, model: CHAT_MODEL, historyEntry: entry })
}

async function handleTts(req, res) {
  const apiKey = requireKey(res)
  if (!apiKey) return

  const body = await readJsonBody(req)
  const { text, language = 'en' } = body

  if (!text || typeof text !== 'string' || !text.trim()) {
    sendJson(res, 400, { error: 'TEXT_MISSING', message: 'No text provided for speech synthesis.' })
    return
  }

  const cleanText = text.replace(/\*\*/g, '').replace(/[#_`]/g, '').trim().slice(0, 2400)

  const upstream = await fetch(`${SARVAM_BASE_URL}/text-to-speech`, {
    method: 'POST',
    headers: {
      'api-subscription-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: cleanText,
      target_language_code: toLanguageCode(language),
      model: TTS_MODEL,
      speaker: TTS_SPEAKER,
    }),
  })

  const data = await upstream.json().catch(() => ({}))
  if (!upstream.ok) {
    sendJson(res, upstream.status, {
      error: 'SARVAM_TTS_ERROR',
      message: data?.error?.message || data?.message || 'Text-to-speech request failed.',
    })
    return
  }

  const audioBase64 = data?.audios?.[0]
  if (!audioBase64) {
    sendJson(res, 502, {
      error: 'EMPTY_TTS_AUDIO',
      message: 'Sarvam AI returned no audio output.',
    })
    return
  }

  sendJson(res, 200, { audioBase64, mimeType: 'audio/wav' })
}

async function handleValidationMetrics(res) {
  const db = readDb()
  const metrics = computeValidationMetrics(db.diagnosisRecords)
  sendJson(res, 200, {
    ok: true,
    metrics,
    recentRecords: db.diagnosisRecords.slice(0, 20),
  })
}

async function handleDiagnosisFeedback(req, res) {
  const body = await readJsonBody(req)
  const {
    cropName = '',
    location = '',
    growthStage = '',
    symptoms = '',
    farmerObservation = '',
    expertLabel = '',
    expertVerified = false,
  } = body

  if (!String(cropName).trim()) {
    sendJson(res, 400, { error: 'CROP_REQUIRED', message: 'Crop name is required.' })
    return
  }

  const db = readDb()
  const record = {
    id: `diag_${Date.now()}`,
    cropName: String(cropName).trim().slice(0, 80),
    location: String(location).trim().slice(0, 100),
    growthStage: String(growthStage).trim().slice(0, 60),
    symptoms: String(symptoms).trim().slice(0, 400),
    farmerObservation: String(farmerObservation).trim().slice(0, 400),
    aiPrediction: null, // Explicitly null until a trained vision model is connected
    confidence: null,
    status: expertVerified ? 'EXPERT_VERIFIED' : 'PENDING_EXPERT_REVIEW',
    expertVerified: Boolean(expertVerified && String(expertLabel).trim()),
    expertLabel: Boolean(expertVerified) ? String(expertLabel).trim().slice(0, 120) : '',
    createdAt: new Date().toISOString(),
  }

  db.diagnosisRecords = [record, ...db.diagnosisRecords].slice(0, 200)
  writeDb(db)

  sendJson(res, 201, {
    ok: true,
    record,
    metrics: computeValidationMetrics(db.diagnosisRecords),
  })
}

async function handleMarketPrices(req, res) {
  const apiKey = getDataGovApiKey()
  const fullUrl = new URL(req.url || '/', `http://localhost:${PORT}`)
  const state = (fullUrl.searchParams.get('state') || 'Andhra Pradesh').trim()
  const district = (fullUrl.searchParams.get('district') || '').trim()
  const commodity = (fullUrl.searchParams.get('commodity') || '').trim()
  const market = (fullUrl.searchParams.get('market') || '').trim()
  const limit = Math.min(100, Math.max(10, Number(fullUrl.searchParams.get('limit') || 60)))

  if (!apiKey) {
    sendJson(res, 200, {
      ok: true,
      configured: false,
      source: 'AGMARKNET / data.gov.in',
      fetchedAt: new Date().toISOString(),
      records: [],
      message:
        'Live AGMARKNET API key (DATA_GOV_IN_API_KEY) is not set in backend .env yet. Add your free data.gov.in key to fetch live mandi prices — no fake prices are displayed.',
    })
    return
  }

  const params = new URLSearchParams({
    'api-key': apiKey,
    format: 'json',
    limit: String(limit),
  })
  if (state && state !== 'All') params.set('filters[state]', state)
  if (district && district !== 'All') params.set('filters[district]', district)
  if (commodity && commodity !== 'All') params.set('filters[commodity]', commodity)
  if (market && market !== 'All') params.set('filters[market]', market)

  const upstreamUrl = `https://api.data.gov.in/resource/${DATA_GOV_RESOURCE_ID}?${params.toString()}`
  const upstream = await fetch(upstreamUrl, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  })

  if (!upstream.ok) {
    const errText = await upstream.text().catch(() => '')
    sendJson(res, upstream.status === 429 ? 429 : 502, {
      ok: false,
      configured: true,
      error: 'AGMARKNET_UPSTREAM_ERROR',
      message:
        upstream.status === 429
          ? 'data.gov.in rate limit reached. Please try again in a minute.'
          : 'Could not reach AGMARKNET / data.gov.in right now. Please retry shortly.',
      detail: errText.slice(0, 200),
    })
    return
  }

  const data = await upstream.json().catch(() => ({}))
  const rawRecords = Array.isArray(data.records) ? data.records : []
  const records = rawRecords
    .map((r) => ({
      state: String(r.state || '').trim(),
      district: String(r.district || '').trim(),
      market: String(r.market || '').trim(),
      commodity: String(r.commodity || '').trim(),
      variety: String(r.variety || '').trim(),
      grade: String(r.grade || '').trim(),
      arrivalDate: String(r.arrival_date || '').trim(),
      minPrice: Number(r.min_price) || 0,
      maxPrice: Number(r.max_price) || 0,
      modalPrice: Number(r.modal_price) || 0,
    }))
    .filter((r) => r.commodity && r.market && r.modalPrice > 0)

  // Save real snapshots for trend analysis (deduped by date + market + commodity)
  const fetchedAt = new Date().toISOString()
  if (records.length > 0) {
    const db = readDb()
    const seen = new Set(
      db.marketSnapshots.map((s) => `${s.arrivalDate}|${s.market}|${s.commodity}`)
    )
    let added = false
    for (const rec of records) {
      const key = `${rec.arrivalDate}|${rec.market}|${rec.commodity}`
      if (!seen.has(key) && rec.arrivalDate) {
        db.marketSnapshots.push({ ...rec, fetchedAt })
        seen.add(key)
        added = true
      }
    }
    if (added) {
      db.marketSnapshots = db.marketSnapshots.slice(-1500)
      writeDb(db)
    }
  }

  sendJson(res, 200, {
    ok: true,
    configured: true,
    source: 'AGMARKNET / data.gov.in',
    totalAvailable: Number(data.total || records.length),
    fetchedAt,
    records,
    message:
      records.length === 0
        ? 'No mandi price records were reported for the selected filters.'
        : '',
  })
}

async function handleMarketTrends(req, res) {
  const fullUrl = new URL(req.url || '/', `http://localhost:${PORT}`)
  const commodity = (fullUrl.searchParams.get('commodity') || '').trim().toLowerCase()
  const state = (fullUrl.searchParams.get('state') || '').trim().toLowerCase()
  const db = readDb()

  const filtered = db.marketSnapshots.filter((s) => {
    if (commodity && commodity !== 'all' && s.commodity.toLowerCase() !== commodity) return false
    if (state && state !== 'all' && s.state.toLowerCase() !== state) return false
    return true
  })

  // Group real snapshots by arrivalDate
  const byDate = new Map()
  for (const s of filtered) {
    if (!s.arrivalDate) continue
    if (!byDate.has(s.arrivalDate)) {
      byDate.set(s.arrivalDate, { date: s.arrivalDate, min: s.minPrice, max: s.maxPrice, sum: 0, count: 0 })
    }
    const g = byDate.get(s.arrivalDate)
    g.min = Math.min(g.min, s.minPrice)
    g.max = Math.max(g.max, s.maxPrice)
    g.sum += s.modalPrice
    g.count += 1
  }

  const points = Array.from(byDate.values()).map((g) => ({
    date: g.date,
    avgModal: Math.round(g.sum / g.count),
    minPrice: g.min,
    maxPrice: g.max,
    marketsCount: g.count,
  }))

  sendJson(res, 200, {
    ok: true,
    source: 'Stored AGMARKNET Snapshots',
    totalPoints: points.length,
    points,
  })
}

async function handleSarvamConfig(res) {
  const cfg = getAgentConfig()
  const hasApiKey = Boolean(getApiKey())
  // Never expose SARVAM_API_KEY to the browser
  sendJson(res, 200, {
    configured: isAgentConfigured(),
    hasApiKey,
    org_id: cfg.org_id,
    workspace_id: cfg.workspace_id,
    app_id: cfg.app_id,
  })
}

async function handleSarvamRuntimeProxy(req, res, urlPath) {
  const apiKey = requireKey(res)
  if (!apiKey) return

  // Strip /api/sarvam/ prefix and forward exact path + query string to Sarvam App Runtime
  const fullUrl = new URL(req.url || '/', `http://localhost:${PORT}`)
  const relativePath = urlPath.replace(/^\/api\/sarvam\/?/, '')
  if (!/^orgs\/[^/]+\/workspaces\/[^/]+\/apps\/[^/]+\/url$/.test(relativePath)) {
    sendJson(res, 400, {
      error: 'INVALID_PROXY_PATH',
      message: 'Only Sarvam voice agent signed URL requests are permitted on this proxy.',
    })
    return
  }

  const upstreamUrl = `${SARVAM_APP_RUNTIME_URL}${relativePath}${fullUrl.search}`
  const upstream = await fetch(upstreamUrl, {
    method: 'GET',
    headers: {
      'X-API-Key': apiKey,
      Accept: 'application/json',
    },
  })

  const bodyText = await upstream.text()
  res.writeHead(upstream.status, {
    'Content-Type': upstream.headers.get('content-type') || 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-API-Key',
  })
  res.end(bodyText)
}

async function handleVisionStatus(res) {
  if (!fs.existsSync(VISION_MODEL_PATH) || !fs.existsSync(VISION_SCRIPT)) {
    sendJson(res, 200, { ok: false, visionConnected: false, message: 'Model weights not found.' })
    return
  }
  try {
    const { stdout } = await execFileAsync('python', [VISION_SCRIPT, '--verify'], { timeout: 15000 })
    const parsed = JSON.parse(stdout.trim())
    sendJson(res, 200, { ...parsed, visionConnected: Boolean(parsed.ok) })
  } catch (err) {
    sendJson(res, 500, { ok: false, visionConnected: false, error: err?.message || 'Verification failed.' })
  }
}

async function handlePestInspect(req, res) {
  const body = await readJsonBody(req)
  const { cropName = '', symptoms = '', imageBase64 = '', hasImage = false, language = 'en' } = body
  const isTe = language === 'te'

  if (!hasImage && !imageBase64) {
    sendJson(res, 400, {
      error: 'IMAGE_MISSING',
      message: 'Please select a crop photograph before submitting.',
    })
    return
  }

  // If imageBase64 is provided and real ONNX model exists, run ACTUAL MobileNetV2 inference
  if (imageBase64 && fs.existsSync(VISION_MODEL_PATH) && fs.existsSync(VISION_SCRIPT)) {
    const cleanB64 = String(imageBase64).replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, '')
    const imgBuf = Buffer.from(cleanB64, 'base64')
    const tmpFile = path.join(os.tmpdir(), `kissan-vox-${Date.now()}-${Math.random().toString(36).slice(2)}.jpg`)
    try {
      fs.writeFileSync(tmpFile, imgBuf)
      const { stdout } = await execFileAsync('python', [VISION_SCRIPT, '--image', tmpFile], {
        timeout: 30000,
        maxBuffer: 2 * 1024 * 1024,
      })
      const result = JSON.parse(stdout.trim())

      // Log submission in DB (NEVER marked expertVerified automatically)
      const db = readDb()
      const entry = {
        id: `diag_${Date.now()}`,
        cropName: String(cropName || (result.topPrediction?.label?.split(' ')[0] || 'Unknown')).slice(0, 80),
        location: '',
        growthStage: '',
        symptoms: String(symptoms || '').slice(0, 400),
        farmerObservation: '',
        aiPrediction: result.topPrediction?.label || result.rawTopPrediction?.label || null,
        confidence: result.topPrediction?.confidence ?? result.rawTopPrediction?.confidence ?? null,
        status: result.inconclusive ? 'INCONCLUSIVE' : 'PENDING_EXPERT_REVIEW',
        expertVerified: false,
        expertLabel: '',
        createdAt: new Date().toISOString(),
      }
      db.diagnosisRecords = [entry, ...db.diagnosisRecords].slice(0, 200)
      writeDb(db)

      sendJson(res, 200, {
        ...result,
        recordId: entry.id,
        checklist: isTe
          ? [
              `పంట గమనిక: ${cropName || 'ఆటో-డిటెక్ట్ చేయబడింది'}`,
              `సూచించిన పరిశీలన: తీవ్రంగా ఉంటే స్థానిక RSK లేదా KVK నిపుణులకు ఈ ఫోటోను చూపించండి.`,
              'గమనిక: ఇది AI అంచనా మాత్రమే (నిపుణులు ధృవీకరించలేదు).',
            ]
          : [
              `Crop note: ${cropName || 'Auto-detected by MobileNetV2'}`,
              'Note: This is an AI model prediction trained on PlantVillage (lab baseline) — NOT expert-verified.',
              'For severe wilting, stem rot, or unsupported crops (e.g., Gram/Chilli/Paddy), consult your local RSK or KVK.',
            ],
      })
      return
    } catch (err) {
      sendJson(res, 500, {
        ok: false,
        visionConnected: false,
        error: 'VISION_INFERENCE_ERROR',
        message: err?.message || 'ONNX inference failed.',
      })
      return
    } finally {
      if (fs.existsSync(tmpFile)) {
        try {
          fs.unlinkSync(tmpFile)
        } catch {
          // ignore cleanup failure
        }
      }
    }
  }

  sendJson(res, 200, {
    visionConnected: false,
    status: 'PENDING_VISION_MODEL',
    message: isTe
      ? 'ఫోటో అప్‌లోడ్ స్వీకరించబడింది. పూర్తి AI ఇమేజ్ అనాలిసిస్ కోసం imageBase64 పంపండి.'
      : 'Photo received. Send imageBase64 to run real MobileNetV2 ONNX inference.',
    checklist: [
      `Crop: ${cropName || 'Not specified'}`,
      `Observed notes: ${symptoms || 'Check leaf undersides, stem collar, and pods.'}`,
    ],
  })
}

export const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0]

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    })
    res.end()
    return
  }

  try {
    if (req.method === 'GET' && urlPath === '/api/health') {
      await handleHealth(res)
    } else if (req.method === 'GET' && urlPath === '/api/sarvam/config') {
      await handleSarvamConfig(res)
    } else if (req.method === 'GET' && urlPath === '/api/market/prices') {
      await handleMarketPrices(req, res)
    } else if (req.method === 'GET' && urlPath === '/api/market/trends') {
      await handleMarketTrends(req, res)
    } else if (req.method === 'GET' && urlPath === '/api/validation/metrics') {
      await handleValidationMetrics(res)
    } else if (req.method === 'POST' && urlPath === '/api/diagnosis/feedback') {
      await handleDiagnosisFeedback(req, res)
    } else if (req.method === 'GET' && urlPath === '/api/vision/status') {
      await handleVisionStatus(res)
    } else if (req.method === 'GET' && urlPath.startsWith('/api/sarvam/orgs/')) {
      await handleSarvamRuntimeProxy(req, res, urlPath)
    } else if (req.method === 'POST' && urlPath === '/api/voice/stt') {
      await handleStt(req, res)
    } else if (req.method === 'POST' && urlPath === '/api/voice/intent') {
      const body = await readJsonBody(req).catch(() => null)
      const result = classify(body)
      sendJson(res, result.error === 'UNSUPPORTED_LANGUAGE' ? 422 : result.error ? 400 : 200, result)
    } else if (req.method === 'POST' && urlPath === '/api/voice/ask') {
      await handleAsk(req, res)
    } else if (req.method === 'POST' && urlPath === '/api/voice/tts') {
      await handleTts(req, res)
    } else if (req.method === 'POST' && urlPath === '/api/pest/inspect') {
      await handlePestInspect(req, res)
    } else if (urlPath === '/api/profile') {
      const db = readDb()
      if (req.method === 'GET') {
        sendJson(res, 200, { profile: db.profile })
      } else if (req.method === 'POST') {
        const body = await readJsonBody(req)
        if (!body.consent) {
          sendJson(res, 400, {
            error: 'CONSENT_REQUIRED',
            message: 'Explicit farmer consent is required before saving profile data.',
          })
          return
        }
        db.profile = {
          name: String(body.name || '').trim().slice(0, 80),
          location: String(body.location || '').trim().slice(0, 100),
          preferredLanguage: body.preferredLanguage === 'te' ? 'te' : 'en',
          landSize: String(body.landSize || '').trim().slice(0, 40),
          soilType: String(body.soilType || 'black').trim(),
          crops: Array.isArray(body.crops) ? body.crops.slice(0, 10) : [],
          waterAvailability: String(body.waterAvailability || 'moderate').trim(),
          consent: true,
          updatedAt: new Date().toISOString(),
        }
        writeDb(db)
        sendJson(res, 200, { profile: db.profile })
      } else if (req.method === 'DELETE') {
        db.profile = null
        writeDb(db)
        sendJson(res, 200, { profile: null })
      } else {
        sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED' })
      }
    } else if (urlPath === '/api/recommendations') {
      const db = readDb()
      if (req.method === 'GET') {
        sendJson(res, 200, { items: db.recommendations })
      } else if (req.method === 'POST') {
        const body = await readJsonBody(req)
        const item = {
          id: `rec_${Date.now()}`,
          category: String(body.category || 'General').slice(0, 40),
          title: String(body.title || '').trim().slice(0, 120),
          summary: String(body.summary || '').trim().slice(0, 500),
          savedAt: new Date().toISOString(),
        }
        if (!item.title) {
          sendJson(res, 400, { error: 'TITLE_REQUIRED', message: 'Recommendation title is required.' })
          return
        }
        db.recommendations = [item, ...db.recommendations].slice(0, 30)
        writeDb(db)
        sendJson(res, 200, { items: db.recommendations, added: item })
      } else if (req.method === 'DELETE') {
        db.recommendations = []
        writeDb(db)
        sendJson(res, 200, { items: [] })
      } else {
        sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED' })
      }
    } else if (urlPath === '/api/history') {
      const db = readDb()
      if (req.method === 'GET') {
        sendJson(res, 200, { items: db.history })
      } else if (req.method === 'DELETE') {
        db.history = []
        writeDb(db)
        sendJson(res, 200, { items: [] })
      } else {
        sendJson(res, 405, { error: 'METHOD_NOT_ALLOWED' })
      }
    } else {
      sendJson(res, 404, { error: 'NOT_FOUND', message: 'API route not found.' })
    }
  } catch (err) {
    console.error('[sarvam-server] Error:', err)
    sendJson(res, 500, {
      error: 'SERVER_ERROR',
      message: err?.message || 'Unexpected backend server error.',
    })
  }
})

server.listen(PORT, () => {
  const keyStatus = getApiKey() ? 'CONFIGURED' : 'NOT SET (add SARVAM_API_KEY in .env)'
  console.log(`[Kissan Vox AI Backend] Running at http://localhost:${PORT}`)
  console.log(`[Kissan Vox AI Backend] Sarvam API Key: ${keyStatus}`)
  console.log(`[Kissan Vox AI Backend] Persistent DB: ${DB_PATH}`)
})
