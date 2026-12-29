import { useEffect, useState } from 'react'
import {
  Activity,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Info,
  Loader2,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { AP_DISTRICTS_DATA, VERIFIED_INSTITUTIONS } from '../../data/apRegionalData'

/**
 * Expert Plant Pathologist Validation, AP 24-District Regional Dataset,
 * and Model Monitoring Dashboard.
 *
 * SCIENTIFIC INTEGRITY:
 * - Fetches REAL backend metrics (/api/validation/metrics & /api/vision/status).
 * - Never fabricates accuracy scores, expert approvals, or retraining logs.
 */
export default function ExpertValidationPanel({ language }) {
  const isTe = language === 'te'
  const [subTab, setSubTab] = useState('districts') // districts | validation | monitoring
  const [districtSearch, setDistrictSearch] = useState('')

  const [loading, setLoading] = useState(false)
  const [visionStatus, setVisionStatus] = useState(null)
  const [metricsData, setMetricsData] = useState(null)

  // Field observation submission form
  const [cropName, setCropName] = useState('Paddy')
  const [location, setLocation] = useState('Guntur')
  const [growthStage, setGrowthStage] = useState('Flowering')
  const [symptoms, setSymptoms] = useState('')
  const [expertLabel, setExpertLabel] = useState('')
  const [markAsExpert, setMarkAsExpert] = useState(false)
  const [submitMsg, setSubmitMsg] = useState('')

  const loadMonitoring = async () => {
    setLoading(true)
    try {
      const [vRes, mRes] = await Promise.all([
        fetch('/api/vision/status').then((r) => r.json()).catch(() => null),
        fetch('/api/validation/metrics').then((r) => r.json()).catch(() => null),
      ])
      setVisionStatus(vRes)
      setMetricsData(mRes)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (subTab === 'validation' || subTab === 'monitoring') {
      loadMonitoring()
    }
  }, [subTab])

  const filteredDistricts = AP_DISTRICTS_DATA.filter((d) => {
    const q = districtSearch.trim().toLowerCase()
    if (!q) return true
    return [d.name, d.zone, d.soil, ...d.crops, ...d.issues].join(' ').toLowerCase().includes(q)
  })

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault()
    setSubmitMsg('')
    const res = await fetch('/api/diagnosis/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cropName,
        location,
        growthStage,
        symptoms,
        expertLabel: markAsExpert ? expertLabel : '',
        expertVerified: Boolean(markAsExpert && expertLabel.trim()),
      }),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok) {
      setSubmitMsg(
        markAsExpert && expertLabel.trim()
          ? isTe
            ? 'నిపుణుల ధృవీకరించిన రికార్డు సేవ్ చేయబడింది.'
            : 'Expert-verified ground-truth record saved.'
          : isTe
            ? 'ఫీల్డ్ రికార్డు సమీక్ష క్యూలో సేవ్ చేయబడింది (ఇంకా ధృవీకరించబడలేదు).'
            : 'Field observation saved to Unverified Review Queue (NOT used for training yet).'
      )
      setSymptoms('')
      setExpertLabel('')
      setMarkAsExpert(false)
      loadMonitoring()
    } else {
      setSubmitMsg(data.message || 'Submission failed.')
    }
  }

  const m = metricsData?.metrics

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'districts', icon: MapPin, en: 'AP 24 Districts Dataset', te: 'ఏపీ 24 జిల్లాల డేటాసెట్' },
            { id: 'validation', icon: ClipboardCheck, en: 'Expert Validation Queue', te: 'నిపుణుల ధృవీకరణ' },
            { id: 'monitoring', icon: Activity, en: 'Model Monitoring', te: 'మోడల్ పర్యవేక్షణ' },
          ].map((tab) => {
            const Icon = tab.icon
            const active = subTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-forest-800 text-cream-50 shadow-sm'
                    : 'bg-white text-forest-800 border border-cream-300 hover:bg-forest-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{isTe ? tab.te : tab.en}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* TAB 1: AP 24 DISTRICTS */}
      {subTab === 'districts' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-3xl border border-cream-300 bg-white p-5 shadow-soft">
            <div>
              <h3 className="font-display text-lg font-bold text-forest-900">
                {isTe ? 'ఆంధ్రప్రదేశ్ 24 జిల్లాల ప్రాంతీయ వ్యవసాయ డేటాసెట్' : 'Andhra Pradesh 24-District Regional Dataset'}
              </h3>
              <p className="text-xs text-forest-700/80">
                {isTe
                  ? 'ANGRAU, ICAR మరియు KVK సూచనల ఆధారంగా నేల, పంటలు మరియు చీడపీడల వివరాలు.'
                  : 'Agro-climatic soil, crop, common pest/disease, and irrigation profiles grounded in ANGRAU, ICAR & KVK sources.'}
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-600/70" />
              <input
                type="text"
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                placeholder={isTe ? 'జిల్లా లేదా పంట వెతకండి...' : 'Search district or crop...'}
                className="w-full rounded-full border border-cream-300 bg-cream-50 py-2 pl-9 pr-3 text-xs text-forest-900"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDistricts.map((d) => (
              <article key={d.name} className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-base font-bold text-forest-900">{d.name}</h4>
                    <p className="text-[11px] font-semibold text-forest-600">{d.zone} Zone · {d.soil}</p>
                  </div>
                </div>
                <p className="text-xs text-forest-800">
                  <span className="font-bold">Crops:</span> {d.crops.join(', ')}
                </p>
                <p className="text-xs text-forest-700">
                  <span className="font-bold text-harvest-600">Common Risks:</span> {d.issues.join(', ')}
                </p>
                <p className="text-[11px] text-forest-600 pt-2 border-t border-cream-200 flex items-center justify-between">
                  <span>{d.irrigation}</span>
                  <span className="font-semibold">{d.source}</span>
                </p>
              </article>
            ))}
          </div>

          {/* Verified Institutions */}
          <div className="rounded-3xl border border-forest-200 bg-forest-50/70 p-5 space-y-3">
            <h4 className="font-display text-sm font-bold text-forest-900">
              {isTe ? 'అధికారిక భారత వ్యవసాయ పరిశోధన సంస్థలు' : 'Verified India-Specific Sources'}
            </h4>
            <div className="flex flex-wrap gap-2">
              {VERIFIED_INSTITUTIONS.map((inst) => (
                <a
                  key={inst.name}
                  href={inst.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-white px-3.5 py-1.5 text-xs font-bold text-forest-800 hover:bg-forest-100"
                >
                  <span>{inst.name}</span>
                  <ExternalLink className="h-3 w-3 text-forest-600" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXPERT PATHOLOGIST VALIDATION QUEUE */}
      {subTab === 'validation' && (
        <div className="grid gap-6 lg:grid-cols-12 items-start">
          <form onSubmit={handleFeedbackSubmit} className="lg:col-span-6 rounded-3xl border border-cream-300 bg-white p-6 shadow-soft space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-forest-900">
                {isTe ? 'ఫీల్డ్ పరిశీలన & నిపుణుల ధృవీకరణ నమోదు' : 'Submit Field Observation / Expert Review'}
              </h3>
              <p className="text-xs text-forest-700/80 mt-0.5">
                {isTe
                  ? 'రైతు అప్‌లోడ్‌లు నేరుగా శిక్షణకు వాడబడవు — నిపుణుల ధృవీకరణ తర్వాతే ఆమోదించబడతాయి.'
                  : 'Unverified submissions stay strictly separated from expert-confirmed ground truth.'}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">Crop</label>
                <input
                  value={cropName}
                  onChange={(e) => setCropName(e.target.value)}
                  className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">AP District</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-900"
                >
                  {AP_DISTRICTS_DATA.map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">Growth Stage</label>
              <input
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">Observed Symptoms</label>
              <textarea
                rows={2}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe visible leaf/stem/pod symptoms..."
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
              />
            </div>

            <label className="flex items-start gap-2 rounded-2xl border border-forest-200 bg-forest-50/70 p-3 text-xs text-forest-900 cursor-pointer">
              <input
                type="checkbox"
                checked={markAsExpert}
                onChange={(e) => setMarkAsExpert(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-forest-300"
              />
              <span>
                I am a qualified Plant Pathologist / KVK Officer confirming the ground-truth disease label below.
              </span>
            </label>

            {markAsExpert && (
              <div>
                <label className="block text-[11px] font-bold uppercase text-forest-700 mb-1">Verified Disease / Condition Label</label>
                <input
                  value={expertLabel}
                  onChange={(e) => setExpertLabel(e.target.value)}
                  placeholder="e.g. Healthy, Fusarium Wilt, Gram Pod Borer"
                  className="w-full rounded-xl border border-forest-300 bg-white px-3 py-2 text-xs text-forest-900"
                />
              </div>
            )}

            <button
              type="submit"
              className="rounded-full bg-forest-800 px-5 py-2.5 text-xs font-semibold text-cream-50 hover:bg-forest-700"
            >
              Save Record to Validation Queue
            </button>

            {submitMsg && (
              <p className="text-xs font-semibold text-forest-800 bg-forest-50 border border-forest-200 rounded-xl p-3">
                {submitMsg}
              </p>
            )}
          </form>

          <div className="lg:col-span-6 rounded-3xl border border-cream-300 bg-white p-6 shadow-soft space-y-3">
            <h4 className="font-display text-sm font-bold text-forest-900">
              Recent Validation Records ({metricsData?.recentRecords?.length || 0})
            </h4>
            {loading ? (
              <div className="flex items-center gap-2 text-xs text-forest-700 py-4">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Loading records...</span>
              </div>
            ) : metricsData?.recentRecords?.length > 0 ? (
              <ul className="space-y-2 max-h-96 overflow-y-auto">
                {metricsData.recentRecords.map((rec) => (
                  <li key={rec.id} className="rounded-2xl border border-cream-200 bg-cream-50 p-3.5 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-forest-900">{rec.cropName} · {rec.location || 'AP'}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${rec.expertVerified ? 'bg-forest-100 text-forest-800' : 'bg-harvest-100 text-harvest-600'}`}>
                        {rec.expertVerified ? 'Expert Verified' : 'Unverified'}
                      </span>
                    </div>
                    {rec.aiPrediction && <p className="text-forest-700">AI: {rec.aiPrediction} ({Math.round((rec.confidence || 0) * 100)}%)</p>}
                    {rec.expertLabel && <p className="text-forest-900 font-semibold">Expert Label: {rec.expertLabel}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-forest-700/80">
                No field observations submitted yet. Records uploaded via the Crop Photo tab or this form will appear here.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: MODEL MONITORING */}
      {subTab === 'monitoring' && (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-3xl bg-forest-800 p-5 text-cream-50 shadow-card">
              <p className="text-[11px] font-bold uppercase text-forest-300">Total Submitted</p>
              <p className="mt-1 font-display text-3xl font-extrabold">{m?.totalSubmitted ?? 0}</p>
            </div>
            <div className="rounded-3xl border border-cream-300 bg-white p-5 shadow-soft">
              <p className="text-[11px] font-bold uppercase text-forest-600">Expert Verified</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-forest-900">{m?.totalVerified ?? 0}</p>
            </div>
            <div className="rounded-3xl border border-cream-300 bg-white p-5 shadow-soft">
              <p className="text-[11px] font-bold uppercase text-forest-600">Unverified Queue</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-harvest-600">{m?.totalUnverified ?? 0}</p>
            </div>
            <div className="rounded-3xl border border-cream-300 bg-white p-5 shadow-soft">
              <p className="text-[11px] font-bold uppercase text-forest-600">Measured Field Accuracy</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-forest-900">
                {m?.overallAccuracy != null ? `${(m.overallAccuracy * 100).toFixed(1)}%` : 'N/A'}
              </p>
            </div>
          </div>

          {visionStatus && (
            <div className="rounded-3xl border border-forest-200 bg-white p-6 shadow-soft space-y-2 text-xs">
              <div className="flex items-center gap-2 font-display text-sm font-bold text-forest-900">
                <ShieldCheck className="h-5 w-5 text-forest-600" />
                <span>Deployed Vision Model Verification</span>
                {visionStatus.checksumVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-forest-100 px-2.5 py-0.5 text-[10px] font-bold text-forest-800">
                    <CheckCircle2 className="h-3 w-3" /> SHA-256 Verified
                  </span>
                )}
              </div>
              <p><span className="font-bold">Model:</span> {visionStatus.modelId}</p>
              <p><span className="font-bold">Architecture:</span> {visionStatus.architecture} ({visionStatus.numClasses} classes)</p>
              <p className="font-mono text-[11px] break-all"><span className="font-bold font-sans">SHA-256:</span> {visionStatus.sha256}</p>
              <p className="text-forest-600">{visionStatus.datasetProvenance}</p>
            </div>
          )}

          <div className="flex items-start gap-2.5 rounded-2xl border border-harvest-200 bg-harvest-100/70 p-4 text-xs text-forest-900">
            <Info className="h-4 w-4 shrink-0 text-harvest-600 mt-0.5" />
            <span>
              {m?.note || 'No expert-verified records yet. Field accuracy, precision, recall, and F1 are never fabricated.'}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
