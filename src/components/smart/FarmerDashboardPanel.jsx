import { useEffect, useState } from 'react'
import {
  BookmarkCheck,
  CheckCircle2,
  CloudSun,
  History,
  Landmark,
  Loader2,
  Mic,
  Sprout,
  Trash2,
  UserCheck,
} from 'lucide-react'
import {
  clearRecommendations,
  clearVoiceHistory,
  deleteFarmerProfile,
  fetchFarmerProfile,
  fetchRecommendations,
  fetchVoiceHistory,
  saveFarmerProfile,
  saveRecommendation,
} from '../../services/sarvamClient'

/**
 * Personalized Farmer Dashboard:
 * Consent-gated persistent profile saved via backend /api/profile,
 * displaying My Crops, My Farming Advice, Saved Recommendations,
 * Voice Conversation History, Weather & Schemes quick links.
 */
export default function FarmerDashboardPanel({
  language,
  onAskVoice,
  onOpenTool,
  onJumpToSchemes,
}) {
  const isTe = language === 'te'

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const [name, setName] = useState('')
  const [location, setLocation] = useState('Guntur, Andhra Pradesh')
  const [preferredLanguage, setPreferredLanguage] = useState(language)
  const [landSize, setLandSize] = useState('')
  const [soilType, setSoilType] = useState('black')
  const [cropsText, setCropsText] = useState('Gram, Paddy')
  const [waterAvailability, setWaterAvailability] = useState('moderate')
  const [consent, setConsent] = useState(false)

  const [savedProfile, setSavedProfile] = useState(null)
  const [recommendations, setRecommendations] = useState([])
  const [history, setHistory] = useState([])

  const loadAll = async () => {
    setLoading(true)
    setErrorMsg('')
    try {
      const [profRes, recRes, histRes] = await Promise.all([
        fetchFarmerProfile(),
        fetchRecommendations(),
        fetchVoiceHistory(),
      ])
      if (profRes.profile) {
        const p = profRes.profile
        setSavedProfile(p)
        setName(p.name || '')
        setLocation(p.location || 'Guntur, Andhra Pradesh')
        setPreferredLanguage(p.preferredLanguage || language)
        setLandSize(p.landSize || '')
        setSoilType(p.soilType || 'black')
        setCropsText((p.crops || []).join(', '))
        setWaterAvailability(p.waterAvailability || 'moderate')
        setConsent(Boolean(p.consent))
      }
      setRecommendations(recRes.items || [])
      setHistory(histRes.items || [])
    } catch {
      setErrorMsg(
        isTe
          ? 'డాష్‌బోర్డ్ డేటా లోడ్ చేయడానికి బ్యాకెండ్ సర్వర్ (npm run server) ఆన్‌లో ఉండాలి.'
          : 'Start the backend server (npm.cmd run server) to persist your farmer profile and history.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadAll()
  }, [])

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    setStatusMsg('')
    setErrorMsg('')

    if (!consent) {
      setErrorMsg(
        isTe
          ? 'మీ వివరాలను సేవ్ చేయడానికి ముందు దయచేసి సమ్మతి బాక్స్‌ను టిక్ చేయండి.'
          : 'Please check the consent box before saving your profile.'
      )
      return
    }

    setSaving(true)
    try {
      const crops = cropsText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean)
      const res = await saveFarmerProfile({
        name,
        location,
        preferredLanguage,
        landSize,
        soilType,
        crops,
        waterAvailability,
        consent: true,
      })
      setSavedProfile(res.profile)
      setStatusMsg(isTe ? 'మీ రైతు ప్రొఫైల్ సేవ్ చేయబడింది!' : 'Farmer profile saved securely.')
    } catch (err) {
      setErrorMsg(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteProfile = async () => {
    try {
      await deleteFarmerProfile()
      setSavedProfile(null)
      setConsent(false)
      setStatusMsg(isTe ? 'ప్రొఫైల్ తొలగించబడింది.' : 'Profile deleted.')
    } catch (err) {
      setErrorMsg(err.message)
    }
  }

  const handleSaveSampleNote = async () => {
    const soilLabel = soilType
    const cropsLabel = cropsText || 'General crops'
    try {
      const res = await saveRecommendation({
        category: 'Farm Plan',
        title: isTe ? `${cropsLabel} – ${soilLabel} ప్రణాళిక` : `${cropsLabel} – ${soilLabel} soil plan`,
        summary: isTe
          ? `${location || 'AP'} లో ${waterAvailability} నీటి వసతితో సాగు సలహా.`
          : `Saved for ${location || 'AP'} with ${waterAvailability} water availability.`,
      })
      setRecommendations(res.items || [])
    } catch (err) {
      setErrorMsg(err.message)
    }
  }

  return (
    <div className="space-y-7">
      {loading && (
        <div className="flex items-center gap-2 rounded-2xl bg-white p-5 border border-cream-300 text-xs font-semibold text-forest-700">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>{isTe ? 'డాష్‌బోర్డ్ లోడ్ అవుతోంది...' : 'Loading farmer dashboard...'}</span>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-2xl border border-harvest-200 bg-harvest-100/80 p-4 text-xs font-semibold text-forest-900">
          {errorMsg}
        </div>
      )}

      {statusMsg && (
        <div className="flex items-center gap-2 rounded-2xl border border-forest-200 bg-forest-50 p-4 text-xs font-semibold text-forest-900">
          <CheckCircle2 className="h-4 w-4 text-forest-600" />
          <span>{statusMsg}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Consent-Gated Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-6 rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700 border border-forest-100">
                <UserCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-forest-900">
                  {isTe ? 'నా రైతు ప్రొఫైల్' : 'My Farmer Profile'}
                </h3>
                <p className="text-[11px] text-forest-600">
                  {isTe ? 'సరైన సలహాల కోసం మీ పొలం వివరాలు' : 'Personalizes AI & agronomy guidance'}
                </p>
              </div>
            </div>
            {savedProfile && (
              <button
                type="button"
                onClick={handleDeleteProfile}
                className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100"
              >
                <Trash2 className="h-3 w-3" />
                <span>{isTe ? 'తొలగించు' : 'Delete'}</span>
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                {isTe ? 'పేరు' : 'Farmer Name'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isTe ? 'మీ పేరు' : 'e.g. Ramarao'}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                {isTe ? 'ప్రాంతం / జిల్లా' : 'Location'}
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Guntur, AP"
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                {isTe ? 'భూమి విస్తీర్ణం' : 'Land Size (Acres)'}
              </label>
              <input
                type="text"
                value={landSize}
                onChange={(e) => setLandSize(e.target.value)}
                placeholder={isTe ? 'ఉదా: 3 ఎకరాలు' : 'e.g. 3 acres'}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                {isTe ? 'మట్టి రకం' : 'Soil Type'}
              </label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-900"
              >
                <option value="black">{isTe ? 'నల్లరేగడి మట్టి' : 'Black Soil'}</option>
                <option value="red">{isTe ? 'ఎర్ర మట్టి' : 'Red Soil'}</option>
                <option value="alluvial">{isTe ? 'ఒండ్రు మట్టి' : 'Alluvial Soil'}</option>
                <option value="loamy">{isTe ? 'గరప మట్టి' : 'Loamy Soil'}</option>
                <option value="sandy">{isTe ? 'ఇసుక నేల' : 'Sandy Soil'}</option>
                <option value="clay">{isTe ? 'బంక మట్టి' : 'Clay Soil'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                {isTe ? 'సాగు పంటలు' : 'Cultivated Crops'}
              </label>
              <input
                type="text"
                value={cropsText}
                onChange={(e) => setCropsText(e.target.value)}
                placeholder="e.g. Gram, Paddy, Chilli"
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs text-forest-900"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
                {isTe ? 'నీటి లభ్యత' : 'Water Availability'}
              </label>
              <select
                value={waterAvailability}
                onChange={(e) => setWaterAvailability(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-900"
              >
                <option value="low">{isTe ? 'తక్కువ / వర్షాధారం' : 'Low / Rainfed'}</option>
                <option value="moderate">{isTe ? 'మోస్తరు' : 'Moderate'}</option>
                <option value="good">{isTe ? 'సమృద్ధిగా' : 'Good'}</option>
              </select>
            </div>
          </div>

          <label className="flex items-start gap-2.5 rounded-2xl border border-cream-200 bg-cream-50 p-3 text-xs text-forest-800 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-forest-300 text-forest-700"
            />
            <span>
              {isTe
                ? 'వ్యక్తిగత వ్యవసాయ సలహాల కోసం నా పొలం వివరాలను స్థానిక డేటాబేస్‌లో సేవ్ చేయడానికి నేను అంగీకరిస్తున్నాను.'
                : 'I consent to saving my farm details locally so Kissan Vox AI can personalize farming advice.'}
            </span>
          </label>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-forest-800 px-5 py-2.5 text-xs font-semibold text-cream-50 hover:bg-forest-700 disabled:opacity-50"
            >
              {saving
                ? isTe
                  ? 'సేవ్ అవుతోంది...'
                  : 'Saving...'
                : isTe
                  ? 'ప్రొఫైల్ సేవ్ చేయండి'
                  : 'Save Profile'}
            </button>

            <button
              type="button"
              onClick={handleSaveSampleNote}
              className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50 px-4 py-2.5 text-xs font-semibold text-forest-800 hover:bg-forest-100"
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              <span>{isTe ? 'ప్రస్తుత పంట ప్లాన్ సేవ్ చేయి' : 'Bookmark Current Plan'}</span>
            </button>
          </div>
        </form>

        {/* Right Column: My Crops, Quick Access & Saved Items */}
        <div className="lg:col-span-6 space-y-5">
          {/* Quick Action Tiles */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onOpenTool('weather')}
              className="flex items-center gap-3 rounded-2xl border border-cream-300 bg-white p-4 text-left shadow-soft hover:border-forest-300"
            >
              <CloudSun className="h-6 w-6 text-forest-600 shrink-0" />
              <div>
                <p className="font-display text-sm font-bold text-forest-900">
                  {isTe ? 'వాతావరణ అప్‌డేట్లు' : 'Weather Updates'}
                </p>
                <p className="text-[11px] text-forest-700/80">{location || 'Andhra Pradesh'}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={onJumpToSchemes}
              className="flex items-center gap-3 rounded-2xl border border-cream-300 bg-white p-4 text-left shadow-soft hover:border-forest-300"
            >
              <Landmark className="h-6 w-6 text-forest-600 shrink-0" />
              <div>
                <p className="font-display text-sm font-bold text-forest-900">
                  {isTe ? 'ప్రభుత్వ పథకాలు' : 'Government Schemes'}
                </p>
                <p className="text-[11px] text-forest-700/80">Annadata Sukhibhava · PM-KISAN</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenTool('fertilizer')}
              className="flex items-center gap-3 rounded-2xl border border-cream-300 bg-white p-4 text-left shadow-soft hover:border-forest-300"
            >
              <Sprout className="h-6 w-6 text-forest-600 shrink-0" />
              <div>
                <p className="font-display text-sm font-bold text-forest-900">
                  {isTe ? 'నా పంటలు & సలహా' : 'My Crops & Advice'}
                </p>
                <p className="text-[11px] text-forest-700/80 truncate max-w-[170px]">
                  {cropsText || 'Gram, Paddy'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                onAskVoice(
                  `Personalized Farmer Dashboard: Location ${location}, Soil ${soilType}, Crops ${cropsText}, Water ${waterAvailability}.`
                )
              }
              className="flex items-center gap-3 rounded-2xl bg-forest-800 p-4 text-left text-cream-50 shadow-card hover:bg-forest-700"
            >
              <Mic className="h-6 w-6 text-forest-300 shrink-0" />
              <div>
                <p className="font-display text-sm font-bold">
                  {isTe ? 'వాయిస్ సహాయకుడు' : 'Voice Assistant'}
                </p>
                <p className="text-[11px] text-forest-200">
                  {isTe ? 'మీ పొలం గురించి అడగండి' : 'Ask about your farm'}
                </p>
              </div>
            </button>
          </div>

          {/* Saved Recommendations */}
          <div className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-bold text-forest-900 flex items-center gap-2">
                <BookmarkCheck className="h-4 w-4 text-forest-600" />
                <span>{isTe ? 'సేవ్ చేసిన సలహాలు' : 'Saved Recommendations'}</span>
              </h4>
              {recommendations.length > 0 && (
                <button
                  type="button"
                  onClick={async () => {
                    await clearRecommendations()
                    setRecommendations([])
                  }}
                  className="text-[11px] font-semibold text-forest-600 hover:text-red-600"
                >
                  {isTe ? 'అన్నీ తొలగించు' : 'Clear'}
                </button>
              )}
            </div>

            {recommendations.length > 0 ? (
              <ul className="space-y-2 max-h-40 overflow-y-auto">
                {recommendations.map((rec) => (
                  <li
                    key={rec.id}
                    className="rounded-xl border border-cream-200 bg-cream-50 px-3.5 py-2.5 text-xs"
                  >
                    <p className="font-bold text-forest-900">{rec.title}</p>
                    <p className="text-forest-700/85 mt-0.5">{rec.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-forest-700/75">
                {isTe
                  ? 'ఇంకా సేవ్ చేసిన సలహాలు లేవు. పై బటన్ నొక్కి మీ పంట ప్లాన్ సేవ్ చేయండి.'
                  : 'No saved recommendations yet. Click "Bookmark Current Plan" to save one.'}
              </p>
            )}
          </div>

          {/* Voice Conversation History */}
          <div className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-sm font-bold text-forest-900 flex items-center gap-2">
                <History className="h-4 w-4 text-forest-600" />
                <span>{isTe ? 'వాయిస్ సంభాషణ చరిత్ర' : 'Voice Conversation History'}</span>
              </h4>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={async () => {
                    await clearVoiceHistory()
                    setHistory([])
                  }}
                  className="text-[11px] font-semibold text-forest-600 hover:text-red-600"
                >
                  {isTe ? 'తొలగించు' : 'Clear'}
                </button>
              )}
            </div>

            {history.length > 0 ? (
              <ul className="space-y-2 max-h-44 overflow-y-auto">
                {history.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-cream-200 bg-cream-50 px-3.5 py-2.5 text-xs space-y-1"
                  >
                    <p className="font-bold text-forest-900">“{item.question}”</p>
                    <p className="text-forest-700/90 line-clamp-2">{item.answer}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-forest-700/75">
                {isTe
                  ? 'Sarvam AI వాయిస్ సహాయకుడిని అడిగిన ప్రశ్నలు ఇక్కడ కనిపిస్తాయి.'
                  : 'Questions asked via the Sarvam AI Voice Assistant will appear here.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
