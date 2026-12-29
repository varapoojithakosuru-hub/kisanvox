import { useState } from 'react'
import { CheckCircle2, Mic, PackageCheck, Scissors, Tractor } from 'lucide-react'
import { HARVESTING_GUIDE } from '../../data/machineryAndHarvestData'

/**
 * Crop Harvesting Advisor panel:
 * Crop selector with maturity indicators, harvesting methods,
 * suitable machines, field practices, and post-harvest storage.
 */
export default function HarvestingPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [selectedId, setSelectedId] = useState('paddy')
  const crop = HARVESTING_GUIDE.find((c) => c.id === selectedId) || HARVESTING_GUIDE[0]

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-forest-900">
              {isTe ? 'పంట కోత & పోస్ట్-హార్వెస్ట్ సలహాదారు' : 'Crop Harvesting & Post-Harvest Advisor'}
            </h3>
            <p className="text-xs text-forest-700/80 mt-0.5">
              {isTe
                ? 'సరైన కోత సమయం, యంత్రాలు మరియు ధాన్యం నిల్వ పద్ధతులను చూడడానికి పంటను ఎంచుకోండి.'
                : 'Select your crop to view maturity signs, suitable harvesting machines, and storage practices.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onAskVoice(`Crop Harvesting Advisor for ${crop.name.en}.`)}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
          >
            <Mic className="h-3.5 w-3.5 text-forest-300" />
            <span>{isTe ? 'వాయిస్‌లో అడగండి' : 'Ask Voice AI'}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {HARVESTING_GUIDE.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                item.id === selectedId
                  ? 'bg-forest-800 text-cream-50 shadow-sm'
                  : 'bg-cream-100 text-forest-800 border border-cream-300 hover:bg-forest-50'
              }`}
            >
              {isTe ? item.name.te : item.name.en}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-2">
          <div className="flex items-center gap-2 text-forest-700">
            <CheckCircle2 className="h-5 w-5" />
            <h4 className="font-display text-base font-bold text-forest-900">
              {isTe ? 'పంట కోతకు సిద్ధమైన సూచనలు' : 'Maturity Indicators'}
            </h4>
          </div>
          <p className="text-sm leading-relaxed text-forest-700/90">
            {isTe ? crop.maturity.te : crop.maturity.en}
          </p>
        </div>

        <div className="rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-2">
          <div className="flex items-center gap-2 text-forest-700">
            <Tractor className="h-5 w-5" />
            <h4 className="font-display text-base font-bold text-forest-900">
              {isTe ? 'అనువైన కోత & నూర్పిడి యంత్రాలు' : 'Suitable Harvesting Machines'}
            </h4>
          </div>
          <p className="text-sm font-semibold text-forest-800">
            {isTe ? crop.machines.te : crop.machines.en}
          </p>
          <p className="text-xs leading-relaxed text-forest-700/85">
            {isTe ? crop.method.te : crop.method.en}
          </p>
        </div>

        <div className="rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-2">
          <div className="flex items-center gap-2 text-harvest-600">
            <Scissors className="h-5 w-5" />
            <h4 className="font-display text-base font-bold text-forest-900">
              {isTe ? 'కోత సమయంలో పాటించాల్సిన పద్ధతులు' : 'Recommended Harvesting Practices'}
            </h4>
          </div>
          <p className="text-sm leading-relaxed text-forest-700/90">
            {isTe ? crop.practices.te : crop.practices.en}
          </p>
        </div>

        <div className="rounded-3xl border border-forest-200 bg-forest-50/70 p-6 shadow-soft space-y-2">
          <div className="flex items-center gap-2 text-forest-700">
            <PackageCheck className="h-5 w-5" />
            <h4 className="font-display text-base font-bold text-forest-900">
              {isTe ? 'గింజల శుభ్రత & సురక్షిత నిల్వ' : 'Grain Separation & Safe Storage'}
            </h4>
          </div>
          <p className="text-sm leading-relaxed text-forest-800">
            {isTe ? crop.postHarvest.te : crop.postHarvest.en}
          </p>
        </div>
      </div>
    </div>
  )
}
