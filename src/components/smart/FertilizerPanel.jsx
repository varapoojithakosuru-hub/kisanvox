import { useState } from 'react'
import { Clock, FlaskConical, Info, Mic } from 'lucide-react'
import {
  FERTILIZER_CROPS,
  SOIL_CONDITIONS,
  SOIL_TYPES,
  getFertilizerRecommendations,
} from '../../data/agronomyData'

/**
 * Dedicated Fertilizer Advisor:
 * Allows farmers to enter Crop, Soil Type, Growth Stage,
 * optional Soil Test Results (N/P/K/pH), and Location.
 * Displays nutrient requirements, organic & inorganic alternatives,
 * timing, and soil health recommendations — never unsupported dosages.
 */
export default function FertilizerPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [cropId, setCropId] = useState('gram')
  const [soilTypeId, setSoilTypeId] = useState('black')
  const [stage, setStage] = useState('basal')
  const [conditionId, setConditionId] = useState('balanced')
  const [location, setLocation] = useState('Guntur, AP')
  const [soilTestNote, setSoilTestNote] = useState('')

  const selectedCrop = FERTILIZER_CROPS.find((c) => c.id === cropId) || FERTILIZER_CROPS[0]
  const selectedSoil = SOIL_TYPES.find((s) => s.id === soilTypeId) || SOIL_TYPES[0]
  const selectedCondition =
    SOIL_CONDITIONS.find((s) => s.id === conditionId) || SOIL_CONDITIONS[0]

  const recommendations = getFertilizerRecommendations(cropId, conditionId, language)

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-forest-900">
              {isTe ? 'ఎరువుల సలహాదారు (Fertilizer Advisor)' : 'Dedicated Fertilizer Advisor'}
            </h3>
            <p className="text-xs text-forest-700/80">
              {isTe
                ? 'పంట, మట్టి రకం, దశ మరియు సాయిల్ టెస్ట్ వివరాల ఆధారంగా పోషక సూచనలు.'
                : 'Crop-specific and soil-test-guided fertilizer categories without unsafe dosage guesses.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onAskVoice(
                `Fertilizer Advisor: Crop ${selectedCrop.name.en}, Soil ${selectedSoil.name.en}, Stage ${stage}, Condition ${selectedCondition.name.en}, Location ${location}, Soil test: ${soilTestNote || 'not provided'}.`
              )
            }
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
          >
            <Mic className="h-3.5 w-3.5 text-forest-300" />
            <span>{isTe ? 'వాయిస్‌లో అడగండి' : 'Ask Fertilizer AI'}</span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '1. పంట పేరు' : '1. Crop Name'}
            </label>
            <select
              value={cropId}
              onChange={(e) => setCropId(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            >
              {FERTILIZER_CROPS.map((crop) => (
                <option key={crop.id} value={crop.id}>
                  {isTe ? crop.name.te : crop.name.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '2. మట్టి రకం' : '2. Soil Type'}
            </label>
            <select
              value={soilTypeId}
              onChange={(e) => setSoilTypeId(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            >
              {SOIL_TYPES.map((s) => (
                <option key={s.id} value={s.id}>
                  {isTe ? s.name.te : s.name.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '3. పంట పెరుగుదల దశ' : '3. Growth Stage'}
            </label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            >
              <option value="basal">{isTe ? 'విత్తే ముందు / బేసల్ దశ' : 'Sowing / Basal Stage'}</option>
              <option value="vegetative">{isTe ? 'మొక్క పెరుగుదల దశ' : 'Vegetative Growth'}</option>
              <option value="flowering">{isTe ? 'పూత & కాయ దశ' : 'Flowering & Pod/Grain Filling'}</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '4. పోషక స్థితి' : '4. Nutrient Condition'}
            </label>
            <select
              value={conditionId}
              onChange={(e) => setConditionId(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            >
              {SOIL_CONDITIONS.map((cond) => (
                <option key={cond.id} value={cond.id}>
                  {isTe ? cond.name.te : cond.name.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '5. ప్రాంతం / జిల్లా' : '5. Location'}
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Guntur, AP"
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '6. సాయిల్ టెస్ట్ ఫలితాలు (ఐచ్ఛికం)' : '6. Soil Test Results (Optional)'}
            </label>
            <input
              type="text"
              value={soilTestNote}
              onChange={(e) => setSoilTestNote(e.target.value)}
              placeholder={isTe ? 'ఉదా: pH 7.4, N తక్కువ' : 'e.g. pH 7.4, Low N'}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            />
          </div>
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {recommendations.map((rec) => (
          <article
            key={rec.name}
            className="flex flex-col justify-between rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-forest-300 hover:shadow-card"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700 border border-forest-100">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-bold text-forest-700 border border-forest-100">
                  {rec.type}
                </span>
              </div>

              <h4 className="mt-4 font-display text-lg font-bold text-forest-900">
                {rec.name}
              </h4>

              <div className="mt-3 space-y-3 text-sm">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                    {isTe ? 'ఉపయోగం' : 'Purpose'}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-forest-700/90">
                    {rec.purpose}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                    {isTe ? 'వేసే విధానం' : 'Application Guidance'}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-forest-700/90">
                    {rec.guidance}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-cream-100 px-3.5 py-2.5 text-xs font-semibold text-forest-800 border border-cream-200">
              <Clock className="h-4 w-4 text-harvest-600 shrink-0" />
              <span>
                {isTe ? 'సమయం: ' : 'Best stage: '}
                {rec.timing}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Soil Health & Safety Note */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-harvest-200 bg-harvest-100/70 px-5 py-4 text-xs leading-relaxed text-forest-800">
        <Info className="h-4 w-4 shrink-0 text-harvest-600 mt-0.5" />
        <span>
          {isTe
            ? 'భద్రతా & మట్టి ఆరోగ్య గమనిక: ఖచ్చితమైన ఎరువుల మోతాదు (కిలోలు/ఎకరాకు) నేల పరీక్ష ఆధారంగా మారుతుంది. ఎప్పుడూ మీ సాయిల్ హెల్త్ కార్డ్ లేదా సమీప KVK / RSK సూచనలను పాటించండి.'
            : 'Soil Health & Safety Note: Exact fertilizer quantities per acre depend on soil testing. Always confirm final dosages with your Soil Health Card, RSK, or local Krishi Vigyan Kendra (KVK).'}
        </span>
      </div>
    </div>
  )
}
