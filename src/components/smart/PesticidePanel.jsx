import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Bug,
  Camera,
  Leaf,
  Loader2,
  Mic,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sprout,
  Upload,
} from 'lucide-react'
import { PEST_LIST, SAFE_HANDLING_PRECAUTIONS, WEED_LIST } from '../../data/agronomyData'
import { inspectCropPhoto } from '../../services/sarvamClient'

/**
 * Pesticide & Weed Management panel:
 * A. Insect & Pest Management (symptoms, IPM, biological & chemical options, safety)
 * B. Weed Management (impact, mechanical removal, verified herbicide guidance)
 * + Crop Photo Upload for possible pest/disease inspection (honest pending-vision state).
 */
export default function PesticidePanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [subTab, setSubTab] = useState('pests') // 'pests' | 'weeds' | 'photo'
  const [selectedCrop, setSelectedCrop] = useState('all')
  const [search, setSearch] = useState('')

  // Photo upload state
  const [photoPreview, setPhotoPreview] = useState('')
  const [photoCrop, setPhotoCrop] = useState('')
  const [photoNotes, setPhotoNotes] = useState('')
  const [inspecting, setInspecting] = useState(false)
  const [inspectResult, setInspectResult] = useState(null)
  const [inspectError, setInspectError] = useState('')

  const cropFilters = [
    { id: 'all', en: 'All Crops', te: 'అన్ని పంటలు' },
    { id: 'paddy', en: 'Paddy', te: 'వరి' },
    { id: 'cotton', en: 'Cotton', te: 'పత్తి' },
    { id: 'chilli', en: 'Chilli', te: 'మిర్చి' },
    { id: 'groundnut', en: 'Groundnut', te: 'వేరుశనగ' },
    { id: 'maize', en: 'Maize', te: 'మొక్కజొన్న' },
    { id: 'gram', en: 'Gram', te: 'శనగ' },
  ]

  const filteredPests = useMemo(() => {
    const q = search.trim().toLowerCase()
    return PEST_LIST.filter((pest) => {
      if (selectedCrop !== 'all' && pest.crop !== selectedCrop) return false
      if (!q) return true
      const text = [
        pest.name.en,
        pest.name.te,
        pest.cropLabel.en,
        pest.cropLabel.te,
        pest.symptoms.en,
        pest.symptoms.te,
      ]
        .join(' ')
        .toLowerCase()
      return text.includes(q)
    })
  }, [selectedCrop, search])

  const precautions = SAFE_HANDLING_PRECAUTIONS[isTe ? 'te' : 'en']

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setInspectResult(null)
    setInspectError('')
    const reader = new FileReader()
    reader.onload = () => setPhotoPreview(String(reader.result || ''))
    reader.readAsDataURL(file)
  }

  const handleInspectSubmit = async (e) => {
    e.preventDefault()
    if (!photoPreview) {
      setInspectError(
        isTe ? 'దయచేసి ముందుగా పంట ఫోటోను ఎంచుకోండి.' : 'Please select a crop photo first.'
      )
      return
    }
    setInspecting(true)
    setInspectError('')
    try {
      const res = await inspectCropPhoto({
        cropName: photoCrop,
        symptoms: photoNotes,
        imageBase64: photoPreview,
        hasImage: true,
        language,
      })
      setInspectResult(res)
    } catch (err) {
      setInspectError(err.message || 'Could not inspect photo.')
    } finally {
      setInspecting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Sub-navigation: A. Insect & Pest Management | B. Weed Management | Photo Upload */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab('pests')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              subTab === 'pests'
                ? 'bg-forest-800 text-cream-50 shadow-sm'
                : 'bg-white text-forest-800 border border-cream-300 hover:bg-forest-50'
            }`}
          >
            <Bug className="h-4 w-4" />
            <span>{isTe ? 'A. పురుగులు & తెగుళ్ల నియంత్రణ' : 'A. Insect & Pest Management'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('weeds')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              subTab === 'weeds'
                ? 'bg-forest-800 text-cream-50 shadow-sm'
                : 'bg-white text-forest-800 border border-cream-300 hover:bg-forest-50'
            }`}
          >
            <Sprout className="h-4 w-4" />
            <span>{isTe ? 'B. కలుపు నివారణ' : 'B. Weed Management'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('photo')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              subTab === 'photo'
                ? 'bg-forest-800 text-cream-50 shadow-sm'
                : 'bg-white text-forest-800 border border-cream-300 hover:bg-forest-50'
            }`}
          >
            <Camera className="h-4 w-4" />
            <span>{isTe ? 'ఫోటో అప్‌లోడ్ చెక్' : 'Upload Crop Photo'}</span>
          </button>
        </div>
      </div>

      {/* A. Insect & Pest Management */}
      {subTab === 'pests' && (
        <>
          <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft space-y-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap gap-2">
                {cropFilters.map((crop) => (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => setSelectedCrop(crop.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selectedCrop === crop.id
                        ? 'bg-forest-800 text-cream-50 shadow-sm'
                        : 'bg-cream-100 text-forest-700 border border-cream-300 hover:bg-forest-50'
                    }`}
                  >
                    {isTe ? crop.te : crop.en}
                  </button>
                ))}
              </div>

              <div className="relative w-full md:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-600/70" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={
                    isTe
                      ? 'పురుగు లేదా లక్షణం వెతకండి...'
                      : 'Search pest or symptom (e.g. leaf curl)...'
                  }
                  className="w-full rounded-full border border-cream-300 bg-cream-50 py-2.5 pl-10 pr-4 text-sm text-forest-900 placeholder:text-forest-600/60 focus:border-forest-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-200"
                />
              </div>
            </div>
          </div>

          {filteredPests.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {filteredPests.map((pest) => (
                <article
                  key={pest.id}
                  className="flex flex-col justify-between rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-forest-300 hover:shadow-card"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700 border border-forest-100">
                          <Bug className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="inline-block rounded-full bg-cream-200/80 px-2.5 py-0.5 text-[11px] font-bold text-forest-800">
                            {isTe ? pest.cropLabel.te : pest.cropLabel.en}
                          </span>
                          <h4 className="mt-1 font-display text-lg font-bold text-forest-900">
                            {isTe ? pest.name.te : pest.name.en}
                          </h4>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onAskVoice(
                            `Pest: ${pest.name.en} in ${pest.cropLabel.en}. Symptoms: ${pest.symptoms.en}`
                          )
                        }
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50 px-3 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-100"
                      >
                        <Mic className="h-3.5 w-3.5 text-forest-600" />
                        <span>{isTe ? 'అడగండి' : 'Ask AI'}</span>
                      </button>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                        {isTe ? 'గుర్తించే లక్షణాలు' : 'How to Identify (Symptoms)'}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-forest-700/90">
                        {isTe ? pest.symptoms.te : pest.symptoms.en}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                        {isTe ? 'సమగ్ర సస్యరక్షణ (IPM & నియంత్రణ)' : 'Integrated Pest Management (IPM)'}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-forest-700/90">
                        {isTe ? pest.treatment.te : pest.treatment.en}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-2 rounded-2xl bg-forest-50/80 border border-forest-100 p-3.5 text-xs leading-relaxed text-forest-800">
                    <Leaf className="h-4 w-4 shrink-0 text-forest-600 mt-0.5" />
                    <div>
                      <span className="font-bold">
                        {isTe ? 'జీవ / సేంద్రీయ మార్గం: ' : 'Biological / Organic Option: '}
                      </span>
                      <span>{isTe ? pest.organic.te : pest.organic.en}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-cream-300 bg-white p-8 text-center text-sm text-forest-700">
              {isTe
                ? 'సరిపోయే పురుగుల వివరాలు కనిపించలేదు. దయచేసి వేరే పేరుతో వెతకండి.'
                : 'No matching pests found. Try clearing your search or selecting All Crops.'}
            </div>
          )}

          <div className="rounded-3xl border border-harvest-200 bg-harvest-100/70 p-6 shadow-soft">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-harvest-600 border border-harvest-200">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold text-forest-900">
                {isTe
                  ? 'పురుగుమందుల సురక్షిత వినియోగ జాగ్రత్తలు (మోతాదు లేకుండా)'
                  : 'Safe Handling Precautions (No Unsupported Dosages)'}
              </h4>
            </div>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {precautions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-forest-900"
                >
                  <ShieldCheck className="h-4 w-4 shrink-0 text-forest-600 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {/* B. Weed Management */}
      {subTab === 'weeds' && (
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            {WEED_LIST.map((weed) => (
              <article
                key={weed.id}
                className="rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-forest-900">
                    {isTe ? weed.name.te : weed.name.en}
                  </h4>
                  <button
                    type="button"
                    onClick={() => onAskVoice(`Weed management for ${weed.name.en}.`)}
                    className="inline-flex items-center gap-1 rounded-full border border-forest-200 bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800 hover:bg-forest-100"
                  >
                    <Mic className="h-3 w-3 text-forest-600" />
                    <span>{isTe ? 'అడగండి' : 'Ask AI'}</span>
                  </button>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-harvest-600">
                    {isTe ? 'పంటపై ప్రభావం' : 'Impact on Crops'}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-forest-700/90">
                    {isTe ? weed.impact.te : weed.impact.en}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                    {isTe ? 'యాంత్రిక కలుపు నివారణ' : 'Mechanical Removal'}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-forest-700/90">
                    {isTe ? weed.mechanical.te : weed.mechanical.en}
                  </p>
                </div>

                <div className="rounded-2xl bg-forest-50/70 border border-forest-100 p-3 text-xs leading-relaxed text-forest-800">
                  <span className="font-bold">
                    {isTe ? 'సురక్షిత కలుపు నియంత్రణ: ' : 'Safe Control & Herbicide Guidance: '}
                  </span>
                  {isTe ? weed.control.te : weed.control.en}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Crop Photo Upload for Pest/Disease Check */}
      {subTab === 'photo' && (
        <form
          onSubmit={handleInspectSubmit}
          className="rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-5"
        >
          <div>
            <h4 className="font-display text-lg font-bold text-forest-900">
              {isTe
                ? 'పంట ఫోటో అప్‌లోడ్ & తనిఖీ సహాయకుడు'
                : 'Crop Photo Upload & Inspection Assistant'}
            </h4>
            <p className="text-xs text-forest-700/80 mt-1">
              {isTe
                ? 'ప్రభావిత ఆకు లేదా కాయ ఫోటోను అప్‌లోడ్ చేయండి. నిపుణుల పరిశీలన ఎప్పుడు అవసరమో మరియు ప్రాథమిక తనిఖీ జాబితాను చూపుతాము.'
                : 'Upload a photo of an affected leaf or pod for a structured inspection checklist and guidance on when RSK/KVK expert inspection is required.'}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 items-start">
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-forest-200 bg-cream-50 p-6 text-center cursor-pointer hover:border-forest-400">
              {photoPreview ? (
                <img
                  src={photoPreview}
                  alt="Uploaded crop preview"
                  className="max-h-52 rounded-xl object-contain"
                />
              ) : (
                <div className="space-y-2 text-forest-700">
                  <Upload className="h-8 w-8 mx-auto text-forest-600" />
                  <p className="text-xs font-bold">
                    {isTe ? 'ఫోటో ఎంచుకోవడానికి క్లిక్ చేయండి' : 'Click to upload crop photograph'}
                  </p>
                  <p className="text-[11px] text-forest-600/80">JPG, PNG, WEBP</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                  {isTe ? 'పంట పేరు' : 'Crop Name'}
                </label>
                <input
                  type="text"
                  value={photoCrop}
                  onChange={(e) => setPhotoCrop(e.target.value)}
                  placeholder={isTe ? 'ఉదా: శనగ, మిర్చి, వరి' : 'e.g. Gram, Chilli, Paddy'}
                  className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                  {isTe ? 'మీరు గమనించిన లక్షణాలు' : 'Observed Symptoms'}
                </label>
                <textarea
                  rows={3}
                  value={photoNotes}
                  onChange={(e) => setPhotoNotes(e.target.value)}
                  placeholder={
                    isTe
                      ? 'ఉదా: ఆకులపై మచ్చలు, ఆకు ముడత లేదా పురుగు రంధ్రాలు'
                      : 'e.g. Yellow halos on leaves, curling, or boreholes in pods'
                  }
                  className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
                />
              </div>

              <button
                type="submit"
                disabled={inspecting}
                className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-xs font-semibold text-cream-50 hover:bg-forest-700 disabled:opacity-50"
              >
                {inspecting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{isTe ? 'ఫోటో పరిశీలించండి' : 'Submit for Inspection Check'}</span>
              </button>
            </div>
          </div>

          {inspectError && (
            <div className="flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
              <span>{inspectError}</span>
            </div>
          )}

          {inspectResult && (
            <div
              className={`rounded-2xl border p-5 space-y-3 text-xs text-forest-900 ${
                inspectResult.inconclusive
                  ? 'border-harvest-200 bg-harvest-100/75'
                  : 'border-forest-200 bg-forest-50/80'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-sm font-bold">{inspectResult.message}</p>
                {inspectResult.model?.latencyMs != null && (
                  <span className="rounded-full bg-white border border-forest-200 px-2.5 py-0.5 text-[10px] font-bold text-forest-700">
                    {inspectResult.model.architecture} · {inspectResult.model.latencyMs} ms
                  </span>
                )}
              </div>

              {inspectResult.quality && !inspectResult.quality.qualityOk && (
                <div className="rounded-xl bg-white/90 border border-harvest-200 p-3 space-y-1">
                  <p className="font-bold text-harvest-600">
                    {isTe ? 'చిత్ర నాణ్యత సూచనలు:' : 'Image Quality Issues Detected:'}
                  </p>
                  <ul className="list-disc pl-5 space-y-0.5 text-forest-800">
                    {inspectResult.quality.issues.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}

              {Array.isArray(inspectResult.allTop5) && inspectResult.allTop5.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
                    {isTe ? 'టాప్ 5 మోడల్ అంచనాలు (ధృవీకరించబడలేదు)' : 'Top 5 Model Scores (Unverified AI Prediction)'}
                  </p>
                  <div className="space-y-1.5">
                    {inspectResult.allTop5.map((pred) => (
                      <div key={pred.classId} className="space-y-0.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-forest-900">
                            {pred.label}{' '}
                            <span className="font-normal text-forest-600">({pred.category})</span>
                          </span>
                          <span className="font-bold text-forest-800">{pred.confidencePct}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-cream-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-forest-600"
                            style={{ width: `${Math.min(100, Math.max(2, pred.confidencePct))}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {inspectResult.model?.sha256 && (
                <p className="text-[10px] text-forest-600 font-mono break-all">
                  Model SHA-256 Verified: {inspectResult.model.sha256.slice(0, 16)}… · {inspectResult.model.datasetNote}
                </p>
              )}

              {Array.isArray(inspectResult.checklist) && inspectResult.checklist.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-forest-800 pt-1 border-t border-cream-300/70">
                  {inspectResult.checklist.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </form>
      )}
    </div>
  )
}
