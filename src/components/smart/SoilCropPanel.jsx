import { useState } from 'react'
import { Calendar, Droplets, Layers, Mic, Sprout } from 'lucide-react'
import { SOIL_TYPES } from '../../data/agronomyData'

/**
 * Interactive Soil Type & Crop Selection panel.
 * Farmers choose their soil type and water availability to explore suitable crops,
 * growing requirements, and practical tips in English or Telugu.
 */
export default function SoilCropPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [selectedSoilId, setSelectedSoilId] = useState('black')
  const [waterFilter, setWaterFilter] = useState('all')
  const [seasonFilter, setSeasonFilter] = useState('all')
  const [locationInput, setLocationInput] = useState('Andhra Pradesh')

  const soil = SOIL_TYPES.find((s) => s.id === selectedSoilId) || SOIL_TYPES[0]
  const visibleCrops = soil.crops.filter((c) => {
    if (waterFilter !== 'all' && c.water !== waterFilter) return false
    if (seasonFilter !== 'all') {
      const seasonStr = c.season.en.toLowerCase()
      if (seasonFilter === 'kharif' && !seasonStr.includes('kharif') && !seasonStr.includes('year') && !seasonStr.includes('annual') && !seasonStr.includes('perennial')) return false
      if (seasonFilter === 'rabi' && !seasonStr.includes('rabi') && !seasonStr.includes('year') && !seasonStr.includes('annual') && !seasonStr.includes('perennial')) return false
      if (seasonFilter === 'zaid' && !seasonStr.includes('zaid') && !seasonStr.includes('summer') && !seasonStr.includes('year')) return false
    }
    return true
  })

  const waterOptions = [
    { id: 'all', en: 'All Water Types', te: 'అన్నీ' },
    { id: 'rainfed', en: 'Rainfed (Low Water)', te: 'వర్షాధారం' },
    { id: 'borewell', en: 'Borewell / Drip', te: 'బోరు / డ్రిప్' },
    { id: 'canal', en: 'Canal / High Water', te: 'కాలువ / అధిక నీరు' },
  ]

  return (
    <div className="space-y-6">
      {/* Soil Selection Grid */}
      <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700 border border-forest-100">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-forest-900">
                {isTe ? 'మీ మట్టి రకాన్ని ఎంచుకోండి' : 'Select Your Soil Type'}
              </h3>
              <p className="text-xs text-forest-700/80">
                {isTe
                  ? 'నేల స్వభావాన్ని బట్టి అనువైన పంటల సూచనలను చూడండి.'
                  : 'Discover suitable crops and practical growing tips based on soil properties.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskVoice(
                `Farmer selected soil type: ${soil.name.en} (pH ${soil.phRange}), Location: ${locationInput}, Season: ${seasonFilter}, Water: ${waterFilter}.`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50 px-4 py-2 text-xs font-semibold text-forest-800 hover:bg-forest-100"
          >
            <Mic className="h-3.5 w-3.5 text-forest-600" />
            <span>{isTe ? 'ఈ మట్టి గురించి అడగండి' : 'Ask Voice AI'}</span>
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SOIL_TYPES.map((item) => {
            const active = item.id === selectedSoilId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedSoilId(item.id)}
                className={`rounded-2xl border p-4 text-left transition-all duration-200 ${
                  active
                    ? 'border-forest-600 bg-forest-800 text-cream-50 shadow-card'
                    : 'border-cream-300 bg-cream-50 text-forest-900 hover:border-forest-300 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold">
                    {isTe ? item.name.te : item.name.en}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-forest-600 text-forest-100'
                        : 'bg-white text-forest-700 border border-cream-300'
                    }`}
                  >
                    pH {item.phRange}
                  </span>
                </div>
                <p
                  className={`mt-1.5 text-xs leading-relaxed ${
                    active ? 'text-forest-100/90' : 'text-forest-700/80'
                  }`}
                >
                  {isTe ? item.characteristics.te : item.characteristics.en}
                </p>
              </button>
            )
          })}
        </div>

        {/* Location, Season & Water Availability Filter */}
        <div className="grid gap-3 pt-3 border-t border-cream-200 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
              {isTe ? 'ప్రాంతం / జిల్లా' : 'Location / District'}
            </label>
            <input
              type="text"
              value={locationInput}
              onChange={(e) => setLocationInput(e.target.value)}
              placeholder="e.g. Kurnool, Andhra Pradesh"
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1">
              {isTe ? 'పంట సీజన్' : 'Season'}
            </label>
            <select
              value={seasonFilter}
              onChange={(e) => setSeasonFilter(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-900"
            >
              <option value="all">{isTe ? 'అన్ని సీజన్లు' : 'All Seasons'}</option>
              <option value="kharif">{isTe ? 'ఖరీఫ్ (వర్షాకాలం)' : 'Kharif (Monsoon)'}</option>
              <option value="rabi">{isTe ? 'రబీ (శీతాకాలం)' : 'Rabi (Winter)'}</option>
              <option value="zaid">{isTe ? 'వేసవి (జైద్)' : 'Zaid (Summer)'}</option>
            </select>
          </div>
        </div>

        {/* Water Availability Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-cream-200">
          <span className="text-xs font-semibold text-forest-600 mr-1">
            {isTe ? 'నీటి వసతి:' : 'Water source:'}
          </span>
          {waterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setWaterFilter(opt.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                waterFilter === opt.id
                  ? 'bg-forest-600 text-cream-50'
                  : 'bg-cream-100 text-forest-700 border border-cream-300 hover:bg-forest-50'
              }`}
            >
              {isTe ? opt.te : opt.en}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Soil Summary + Recommended Crops */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h4 className="font-display text-lg font-bold text-forest-900">
            {isTe
              ? `${soil.name.te} కోసం సూచించిన పంటలు`
              : `Recommended Crops for ${soil.name.en}`}
          </h4>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700 border border-forest-100">
            <Droplets className="h-3.5 w-3.5" />
            <span>{isTe ? soil.moisture.te : soil.moisture.en}</span>
          </span>
        </div>

        {visibleCrops.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleCrops.map((crop) => (
              <div
                key={crop.name.en}
                className="flex flex-col justify-between rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-forest-300 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-50 text-forest-700 border border-forest-100">
                      <Sprout className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-cream-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800">
                      {isTe ? crop.season.te : crop.season.en}
                    </span>
                  </div>

                  <h5 className="mt-4 font-display text-lg font-bold text-forest-900">
                    {isTe ? crop.name.te : crop.name.en}
                  </h5>

                  <div className="mt-2.5 flex flex-wrap gap-2 text-xs text-forest-700">
                    <span className="inline-flex items-center gap-1 rounded-full bg-forest-50 px-2.5 py-1 font-medium">
                      <Droplets className="h-3.5 w-3.5 text-forest-500" />
                      {isTe ? 'నీటి అవసరం: ' : 'Water: '}
                      {isTe ? crop.waterLabel.te : crop.waterLabel.en}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-2.5 py-1 font-medium">
                      <Calendar className="h-3.5 w-3.5 text-harvest-600" />
                      {isTe ? crop.season.te : crop.season.en}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-forest-700/85">
                    {isTe ? crop.tip.te : crop.tip.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-cream-300 bg-white p-8 text-center text-sm text-forest-700">
            <p>
              {isTe
                ? 'ఈ నీటి వసతి ఫిల్టర్‌కు సరిపోయే పంటలు లేవు. అన్ని నీటి రకాలను చూడటానికి రీసెట్ చేయండి.'
                : 'No crops match that water filter for this soil. Show all water types to see every recommendation.'}
            </p>
            <button
              type="button"
              onClick={() => setWaterFilter('all')}
              className="mt-3 rounded-full bg-forest-800 px-5 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
            >
              {isTe ? 'అన్నీ చూపండి' : 'Show All'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
