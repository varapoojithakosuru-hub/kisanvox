import { useState } from 'react'
import { ExternalLink, Mic, Search, Tractor, Wrench } from 'lucide-react'
import { MACHINERY_LIST, TRADITIONAL_VS_MODERN } from '../../data/machineryAndHarvestData'

/**
 * SMART AGRICULTURAL MACHINERY section panel:
 * Covers all 14 machines with activity, manual work replaced,
 * suitable crops, working principle, advantages, limitations,
 * small/large farm suitability, verified portal links, and
 * Traditional vs Modern qualitative comparison.
 */
export default function MachineryPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedMachine, setSelectedMachine] = useState(MACHINERY_LIST[0])

  const categories = [
    { id: 'all', en: 'All 14 Machines', te: 'అన్ని 14 యంత్రాలు' },
    { id: 'land', en: 'Land Prep', te: 'భూమి తయారీ' },
    { id: 'sowing', en: 'Sowing & Planting', te: 'విత్తడం & నాట్లు' },
    { id: 'harvest', en: 'Harvesting & Threshing', te: 'కోత & నూర్పిడి' },
    { id: 'care', en: 'Spraying, Weeding & Solar', te: 'పిచికారీ, కలుపు & సోలార్' },
  ]

  const filtered = MACHINERY_LIST.filter((m) => {
    if (category !== 'all' && m.category !== category) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return [m.name.en, m.name.te, m.activity.en, m.crops.en].join(' ').toLowerCase().includes(q)
  })

  return (
    <div className="space-y-7">
      {/* Header + Filter Bar */}
      <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
              {isTe ? 'స్మార్ట్ వ్యవసాయ యాంత్రీకరణ' : 'SMART AGRICULTURAL MACHINERY'}
            </span>
            <h3 className="font-display text-xl font-bold text-forest-900">
              {isTe
                ? 'శ్రమను తగ్గించే 14 ఆధునిక వ్యవసాయ యంత్రాలు'
                : '14 Modern Machines That Reduce Manual Farm Labour'}
            </h3>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskVoice(
                `Farmer is exploring Smart Agricultural Machinery, currently viewing: ${selectedMachine.name.en}.`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
          >
            <Mic className="h-3.5 w-3.5 text-forest-300" />
            <span>{isTe ? 'యంత్రం గురించి అడగండి' : 'Ask Voice AI'}</span>
          </button>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat.id
                    ? 'bg-forest-800 text-cream-50'
                    : 'bg-cream-100 text-forest-700 border border-cream-300 hover:bg-forest-50'
                }`}
              >
                {isTe ? cat.te : cat.en}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-600/70" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isTe ? 'యంత్రం పేరు వెతకండి...' : 'Search machine...'}
              className="w-full rounded-full border border-cream-300 bg-cream-50 py-2 pl-10 pr-4 text-xs text-forest-900 focus:border-forest-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Master-Detail View */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* Left List */}
        <div className="lg:col-span-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 max-h-[540px] overflow-y-auto pr-1">
          {filtered.map((m) => {
            const active = selectedMachine?.id === m.id
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMachine(m)}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-forest-600 bg-forest-800 text-cream-50 shadow-card'
                    : 'border-cream-300 bg-white text-forest-900 hover:border-forest-300 hover:bg-forest-50/40'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    active ? 'bg-forest-600 text-cream-50' : 'bg-forest-50 text-forest-700'
                  }`}
                >
                  <Tractor className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold truncate">
                    {isTe ? m.name.te : m.name.en}
                  </p>
                  <p
                    className={`mt-0.5 text-xs line-clamp-1 ${
                      active ? 'text-forest-100/90' : 'text-forest-700/80'
                    }`}
                  >
                    {isTe ? m.activity.te : m.activity.en}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right Detail Card */}
        {selectedMachine && (
          <div className="lg:col-span-7 rounded-3xl border border-cream-300/90 bg-white p-6 sm:p-7 shadow-soft space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-cream-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-cream-50">
                  <Wrench className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-display text-xl font-extrabold text-forest-900">
                    {isTe ? selectedMachine.name.te : selectedMachine.name.en}
                  </h4>
                  <p className="text-xs font-semibold text-forest-600">
                    {isTe ? selectedMachine.suitability.te : selectedMachine.suitability.en}
                  </p>
                </div>
              </div>

              <a
                href={selectedMachine.portal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 border border-forest-200 px-3.5 py-1.5 text-xs font-bold text-forest-800 hover:bg-forest-100"
              >
                <span>{isTe ? selectedMachine.portalLabel.te : selectedMachine.portalLabel.en}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div className="rounded-2xl bg-cream-50 p-4 border border-cream-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                  {isTe ? 'చేసే వ్యవసాయ పని' : 'Agricultural Activity'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-900">
                  {isTe ? selectedMachine.activity.te : selectedMachine.activity.en}
                </p>
              </div>

              <div className="rounded-2xl bg-cream-50 p-4 border border-cream-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                  {isTe ? 'తగ్గించే పాత శ్రమ' : 'Manual Work Replaced'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-900">
                  {isTe ? selectedMachine.replaces.te : selectedMachine.replaces.en}
                </p>
              </div>

              <div className="rounded-2xl bg-forest-50/70 p-4 border border-forest-100 sm:col-span-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
                  {isTe ? 'పనిచేసే విధానం & అనువైన పంటలు' : 'Working Principle & Suitable Crops'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-900">
                  {isTe ? selectedMachine.principle.te : selectedMachine.principle.en}
                </p>
                <p className="mt-2 text-xs font-semibold text-forest-800">
                  {isTe ? 'పంటలు: ' : 'Crops: '}
                  {isTe ? selectedMachine.crops.te : selectedMachine.crops.en}
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 border border-forest-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                  {isTe ? 'ప్రయోజనాలు' : 'Advantages'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-800">
                  {isTe ? selectedMachine.advantages.te : selectedMachine.advantages.en}
                </p>
              </div>

              <div className="rounded-2xl bg-harvest-100/60 p-4 border border-harvest-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-harvest-600">
                  {isTe ? 'పరిమితులు / జాగ్రత్తలు' : 'Limitations'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-900">
                  {isTe ? selectedMachine.limitations.te : selectedMachine.limitations.en}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Traditional vs Modern Comparison */}
      <div className="rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft">
        <h4 className="font-display text-lg font-bold text-forest-900 mb-4">
          {isTe
            ? 'సాంప్రదాయ వ్యవసాయం vs ఆధునిక యంత్రాలు'
            : 'Traditional Farming vs Modern Machinery'}
        </h4>
        <div className="grid gap-4 md:grid-cols-2">
          {TRADITIONAL_VS_MODERN.map((row) => (
            <div
              key={row.aspect.en}
              className="rounded-2xl border border-cream-200 bg-cream-50/70 p-4 space-y-2"
            >
              <p className="font-display text-sm font-bold text-forest-900">
                {isTe ? row.aspect.te : row.aspect.en}
              </p>
              <p className="text-xs text-forest-700">
                <span className="font-bold text-harvest-600">
                  {isTe ? 'సాంప్రదాయ: ' : 'Traditional: '}
                </span>
                {isTe ? row.traditional.te : row.traditional.en}
              </p>
              <p className="text-xs text-forest-800">
                <span className="font-bold text-forest-600">
                  {isTe ? 'ఆధునిక: ' : 'Modern: '}
                </span>
                {isTe ? row.modern.te : row.modern.en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
