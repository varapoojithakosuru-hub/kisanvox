import { useState } from 'react'
import { CloudRain, Droplets, Mic, Sprout, Sun } from 'lucide-react'
import {
  IRRIGATION_METHODS,
  getDroughtRecommendations,
  recommendIrrigation,
} from '../../data/irrigationOrganicSpacingData'

/**
 * Combined Smart Irrigation Advisor (8 methods) &
 * Drought / Water-Scarcity Management module.
 */
export default function IrrigationDroughtPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [subTab, setSubTab] = useState('irrigation')

  // Smart Irrigation Inputs
  const [cropId, setCropId] = useState('chilli')
  const [soilId, setSoilId] = useState('red')
  const [waterAvail, setWaterAvail] = useState('low')
  const [source, setSource] = useState('borewell')
  const [stage, setStage] = useState('flowering')

  // Drought Inputs
  const [droughtCrop, setDroughtCrop] = useState('gram')
  const [droughtSeverity, setDroughtSeverity] = useState('moderate')

  const rec = recommendIrrigation({ cropId, soilId, waterAvail, source, stage, language })
  const drought = getDroughtRecommendations({
    cropId: droughtCrop,
    waterAvail: droughtSeverity,
    language,
  })

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubTab('irrigation')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              subTab === 'irrigation'
                ? 'bg-forest-800 text-cream-50 shadow-sm'
                : 'bg-white text-forest-800 border border-cream-300 hover:bg-forest-50'
            }`}
          >
            <Droplets className="h-4 w-4" />
            <span>{isTe ? 'స్మార్ట్ నీటిపారుదల' : 'Smart Irrigation Advisor'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('drought')}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
              subTab === 'drought'
                ? 'bg-forest-800 text-cream-50 shadow-sm'
                : 'bg-white text-forest-800 border border-cream-300 hover:bg-forest-50'
            }`}
          >
            <Sun className="h-4 w-4" />
            <span>{isTe ? 'కరువు & నీటి పొదుపు' : 'Drought & Water Scarcity'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            onAskVoice(
              subTab === 'irrigation'
                ? `Irrigation advice for ${cropId} in ${soilId} soil with ${waterAvail} water (${source}).`
                : `Drought management for ${droughtCrop} with ${droughtSeverity} water scarcity.`
            )
          }
          className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-white px-4 py-2 text-xs font-semibold text-forest-800 hover:bg-forest-50"
        >
          <Mic className="h-3.5 w-3.5 text-forest-600" />
          <span>{isTe ? 'వాయిస్‌లో అడగండి' : 'Ask Voice AI'}</span>
        </button>
      </div>

      {subTab === 'irrigation' ? (
        <div className="space-y-6">
          {/* Interactive Selector */}
          <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'పంట' : 'Crop'}
              </label>
              <select
                value={cropId}
                onChange={(e) => setCropId(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
              >
                <option value="chilli">{isTe ? 'మిర్చి' : 'Chilli'}</option>
                <option value="cotton">{isTe ? 'పత్తి' : 'Cotton'}</option>
                <option value="paddy">{isTe ? 'వరి' : 'Paddy'}</option>
                <option value="gram">{isTe ? 'శనగ' : 'Gram'}</option>
                <option value="groundnut">{isTe ? 'వేరుశనగ' : 'Groundnut'}</option>
                <option value="maize">{isTe ? 'మొక్కజొన్న' : 'Maize'}</option>
                <option value="sugarcane">{isTe ? 'చెరకు' : 'Sugarcane'}</option>
                <option value="wheat">{isTe ? 'గోధుమ' : 'Wheat'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'మట్టి రకం' : 'Soil Type'}
              </label>
              <select
                value={soilId}
                onChange={(e) => setSoilId(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
              >
                <option value="red">{isTe ? 'ఎర్ర మట్టి' : 'Red Soil'}</option>
                <option value="black">{isTe ? 'నల్లరేగడి' : 'Black Soil'}</option>
                <option value="sandy">{isTe ? 'ఇసుక నేల' : 'Sandy Soil'}</option>
                <option value="loamy">{isTe ? 'గరప మట్టి' : 'Loamy Soil'}</option>
                <option value="clay">{isTe ? 'బంక మట్టి' : 'Clay Soil'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'నీటి లభ్యత' : 'Water Availability'}
              </label>
              <select
                value={waterAvail}
                onChange={(e) => setWaterAvail(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
              >
                <option value="low">{isTe ? 'తక్కువ / కొరత' : 'Low / Scarce'}</option>
                <option value="moderate">{isTe ? 'మోస్తరు' : 'Moderate'}</option>
                <option value="good">{isTe ? 'సమృద్ధిగా' : 'Good'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'నీటి వనరు' : 'Irrigation Source'}
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
              >
                <option value="borewell">{isTe ? 'బోరుబావి' : 'Borewell'}</option>
                <option value="canal">{isTe ? 'కాలువ / చెరువు' : 'Canal / Tank'}</option>
                <option value="solar">{isTe ? 'సోలార్ పంపు' : 'Solar Pump'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'పంట దశ' : 'Growth Stage'}
              </label>
              <select
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
              >
                <option value="vegetative">{isTe ? 'మొక్క పెరుగుదల' : 'Vegetative'}</option>
                <option value="flowering">{isTe ? 'పూత & కాయ దశ' : 'Flowering / Pod'}</option>
                <option value="maturity">{isTe ? 'కోతకు దగ్గర' : 'Near Maturity'}</option>
              </select>
            </div>
          </div>

          {/* Highlighted Recommendation */}
          <div className="rounded-3xl bg-forest-800 p-6 sm:p-7 text-cream-50 shadow-card space-y-3">
            <span className="inline-block rounded-full bg-forest-600 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-100">
              {isTe ? 'సూచించిన నీటిపారుదల పద్ధతి' : 'Recommended Irrigation Method'}
            </span>
            <h4 className="font-display text-2xl font-extrabold">
              {isTe ? rec.method.name.te : rec.method.name.en}
            </h4>
            <p className="text-xs font-semibold text-forest-200">
              {isTe ? rec.method.waterSaving.te : rec.method.waterSaving.en}
            </p>
            <ul className="space-y-1.5 pt-2">
              {rec.reasons.map((r) => (
                <li key={r} className="text-sm leading-relaxed text-forest-100/95 flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-harvest-400" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* All 8 Irrigation Methods Reference Grid */}
          <div>
            <h4 className="font-display text-lg font-bold text-forest-900 mb-3">
              {isTe ? '8 ఆధునిక నీటిపారుదల పద్ధతులు' : 'All 8 Irrigation Methods Explained'}
            </h4>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {IRRIGATION_METHODS.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-2xl border p-4 transition-all ${
                    m.id === rec.method.id
                      ? 'border-forest-500 bg-forest-50 shadow-soft'
                      : 'border-cream-300 bg-white'
                  }`}
                >
                  <p className="font-display text-sm font-bold text-forest-900">
                    {isTe ? m.name.te : m.name.en}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-forest-600">
                    {isTe ? m.bestFor.te : m.bestFor.en}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-forest-700/85">
                    {isTe ? m.why.te : m.why.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'మీ ప్రస్తుత లేదా ప్రణాళిక పంట' : 'Select Crop'}
              </label>
              <select
                value={droughtCrop}
                onChange={(e) => setDroughtCrop(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-forest-900"
              >
                <option value="gram">{isTe ? 'శనగ' : 'Gram (Chickpea)'}</option>
                <option value="groundnut">{isTe ? 'వేరుశనగ' : 'Groundnut'}</option>
                <option value="paddy">{isTe ? 'వరి' : 'Paddy'}</option>
                <option value="cotton">{isTe ? 'పత్తి' : 'Cotton'}</option>
                <option value="millets">{isTe ? 'చిరుధాన్యాలు' : 'Millets (Jowar/Ragi)'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'నీటి కొరత స్థాయి' : 'Local Water Scarcity Level'}
              </label>
              <select
                value={droughtSeverity}
                onChange={(e) => setDroughtSeverity(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3.5 py-2.5 text-sm font-semibold text-forest-900"
              >
                <option value="moderate">{isTe ? 'మోస్తరు నీటి కొరత' : 'Moderate Scarcity'}</option>
                <option value="critical">{isTe ? 'తీవ్ర కరువు / వర్షాధారం' : 'Severe / Rainfed Only'}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-5 rounded-3xl border border-harvest-200 bg-harvest-100/70 p-6 space-y-4">
              <div className="flex items-center gap-2 text-harvest-600">
                <Sprout className="h-5 w-5" />
                <h4 className="font-display text-base font-bold text-forest-900">
                  {isTe ? 'కరువు తట్టుకునే పంటలు' : 'Drought-Tolerant Crop Options'}
                </h4>
              </div>
              <ul className="space-y-2">
                {drought.crops.map((c) => (
                  <li
                    key={c.en}
                    className="rounded-xl bg-white/90 px-3.5 py-2.5 text-xs font-bold text-forest-900 border border-harvest-200/70"
                  >
                    {isTe ? c.te : c.en}
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-white p-4 border border-harvest-200 text-xs leading-relaxed text-forest-800">
                <p className="font-bold text-forest-900 mb-1">
                  {isTe ? 'పంట వారీ నీటిపారుదల సూచన:' : 'Crop-Specific Scheduling:'}
                </p>
                {drought.scheduleNote}
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {drought.techniques.map((tech) => (
                <div
                  key={tech.title.en}
                  className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft space-y-2"
                >
                  <CloudRain className="h-5 w-5 text-forest-600" />
                  <h5 className="font-display text-base font-bold text-forest-900">
                    {isTe ? tech.title.te : tech.title.en}
                  </h5>
                  <p className="text-xs leading-relaxed text-forest-700/85">
                    {isTe ? tech.desc.te : tech.desc.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
