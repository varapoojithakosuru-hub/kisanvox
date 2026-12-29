import { Bug, Leaf, Mic, Sprout } from 'lucide-react'
import { ORGANIC_DATA } from '../../data/irrigationOrganicSpacingData'

/**
 * Organic Farming Advisor:
 * Organic Fertilizers, Organic Pest Management, Organic Practices,
 * and Organic vs Conventional comparison in English & Telugu.
 */
export default function OrganicPanel({ language, onAskVoice }) {
  const isTe = language === 'te'

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft">
        <div>
          <h3 className="font-display text-xl font-bold text-forest-900">
            {isTe ? 'సేంద్రీయ వ్యవసాయ సలహాదారు' : 'Organic Farming Advisor'}
          </h3>
          <p className="text-xs text-forest-700/80 mt-0.5">
            {isTe
              ? 'జీవ ఎరువులు, వేప ఆధారిత సస్యరక్షణ మరియు నేల ఆరోగ్య పద్ధతులు.'
              : 'Natural soil nutrition, biological pest control, and resource-conserving practices.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onAskVoice('Farmer is exploring Organic Farming fertilizers and pest management.')}
          className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
        >
          <Mic className="h-3.5 w-3.5 text-forest-300" />
          <span>{isTe ? 'వాయిస్‌లో అడగండి' : 'Ask Organic AI'}</span>
        </button>
      </div>

      {/* Organic Fertilizers */}
      <div className="space-y-3">
        <h4 className="flex items-center gap-2 font-display text-lg font-bold text-forest-900">
          <Leaf className="h-5 w-5 text-forest-600" />
          <span>{isTe ? 'సేంద్రీయ & జీవ ఎరువులు' : 'Organic Fertilizers'}</span>
        </h4>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORGANIC_DATA.fertilizers.map((item) => (
            <div
              key={item.name.en}
              className="rounded-2xl border border-cream-300 bg-white p-5 shadow-soft space-y-1.5"
            >
              <p className="font-display text-sm font-bold text-forest-900">
                {isTe ? item.name.te : item.name.en}
              </p>
              <p className="text-xs leading-relaxed text-forest-700/85">
                {isTe ? item.desc.te : item.desc.en}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Organic Pest Management */}
      <div className="space-y-3">
        <h4 className="flex items-center gap-2 font-display text-lg font-bold text-forest-900">
          <Bug className="h-5 w-5 text-forest-600" />
          <span>{isTe ? 'సేంద్రీయ సస్యరక్షణ' : 'Organic Pest Management'}</span>
        </h4>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORGANIC_DATA.pestMethods.map((item) => (
            <div
              key={item.name.en}
              className="rounded-2xl border border-forest-100 bg-forest-50/60 p-5 space-y-1.5"
            >
              <p className="font-display text-sm font-bold text-forest-900">
                {isTe ? item.name.te : item.name.en}
              </p>
              <p className="text-xs leading-relaxed text-forest-700/90">
                {isTe ? item.desc.te : item.desc.en}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Practices & Comparison */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-3">
          <h4 className="flex items-center gap-2 font-display text-lg font-bold text-forest-900">
            <Sprout className="h-5 w-5 text-forest-600" />
            <span>{isTe ? 'సేంద్రీయ సాగు పద్ధతులు' : 'Core Organic Practices'}</span>
          </h4>
          <div className="grid gap-3 sm:grid-cols-2">
            {ORGANIC_DATA.practices.map((p) => (
              <div key={p.name.en} className="rounded-2xl border border-cream-300 bg-white p-4">
                <p className="font-display text-sm font-bold text-forest-900">
                  {isTe ? p.name.te : p.name.en}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-700/85">
                  {isTe ? p.desc.te : p.desc.en}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <h4 className="font-display text-lg font-bold text-forest-900">
            {isTe ? 'సేంద్రీయ vs సాధారణ వ్యవసాయం' : 'Organic vs Conventional Farming'}
          </h4>
          <div className="space-y-3">
            {ORGANIC_DATA.comparison.map((row) => (
              <div key={row.aspect.en} className="rounded-2xl border border-cream-300 bg-white p-4 space-y-1.5">
                <p className="font-display text-sm font-bold text-forest-900">
                  {isTe ? row.aspect.te : row.aspect.en}
                </p>
                <p className="text-xs text-forest-800">
                  <span className="font-bold text-forest-600">
                    {isTe ? 'సేంద్రీయ: ' : 'Organic: '}
                  </span>
                  {isTe ? row.organic.te : row.organic.en}
                </p>
                <p className="text-xs text-forest-700">
                  <span className="font-bold text-harvest-600">
                    {isTe ? 'సాధారణ: ' : 'Conventional: '}
                  </span>
                  {isTe ? row.conventional.te : row.conventional.en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
