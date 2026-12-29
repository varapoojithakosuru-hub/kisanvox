import { useMemo, useState } from 'react'
import { Info, Mic, Ruler } from 'lucide-react'
import { SPACING_CROPS } from '../../data/irrigationOrganicSpacingData'

/**
 * Interactive Smart Plant Spacing Calculator:
 * Supports 14 crops with variety/method options, field length & width inputs,
 * input validation, approximate plant population calculation, and a clear
 * SVG top-view field diagram showing row-to-row and plant-to-plant distances.
 */
export default function SpacingCalculatorPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [cropId, setCropId] = useState('paddy')
  const [methodId, setMethodId] = useState('normal')
  const [lengthVal, setLengthVal] = useState('100')
  const [widthVal, setWidthVal] = useState('40')
  const [unit, setUnit] = useState('m') // 'm' | 'ft'

  const crop = SPACING_CROPS.find((c) => c.id === cropId) || SPACING_CROPS[0]
  const method = crop.methods.find((m) => m.id === methodId) || crop.methods[0]

  const handleCropChange = (nextId) => {
    setCropId(nextId)
    const nextCrop = SPACING_CROPS.find((c) => c.id === nextId)
    if (nextCrop?.methods?.[0]) {
      setMethodId(nextCrop.methods[0].id)
    }
  }

  const calc = useMemo(() => {
    const L = Number(lengthVal)
    const W = Number(widthVal)
    if (!Number.isFinite(L) || !Number.isFinite(W) || L <= 0 || W <= 0) {
      return { valid: false }
    }
    const factorToMeters = unit === 'ft' ? 0.3048 : 1
    const lengthM = L * factorToMeters
    const widthM = W * factorToMeters
    const areaSqM = lengthM * widthM

    const rowM = method.rowCm / 100
    const plantM = method.plantCm / 100

    const rowsCount = Math.max(1, Math.floor(widthM / rowM) + 1)
    const plantsPerRow = Math.max(1, Math.floor(lengthM / plantM) + 1)
    const totalPlants = Math.round(areaSqM / (rowM * plantM))

    return {
      valid: true,
      areaSqM: Math.round(areaSqM),
      acres: (areaSqM / 4046.86).toFixed(2),
      rowsCount,
      plantsPerRow,
      totalPlants,
    }
  }, [lengthVal, widthVal, unit, method])

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-700 border border-forest-100">
              <Ruler className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-forest-900">
                {isTe ? 'స్మార్ట్ మొక్కల మధ్య దూరం క్యాలిక్యులేటర్' : 'Smart Plant Spacing Calculator'}
              </h3>
              <p className="text-xs text-forest-700/80">
                {isTe
                  ? 'పంట మరియు సాగు పద్ధతిని ఎంచుకొని మొక్కల సంఖ్య & వరుస దూరాన్ని లెక్కించండి.'
                  : 'Calculate row-to-row, plant-to-plant spacing, and approximate plant population.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAskVoice(
                `Plant spacing for ${crop.name.en} (${method.label.en}): Row ${method.rowCm} cm x Plant ${method.plantCm} cm.`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
          >
            <Mic className="h-3.5 w-3.5 text-forest-300" />
            <span>{isTe ? 'వాయిస్‌లో అడగండి' : 'Ask Voice AI'}</span>
          </button>
        </div>

        {/* Inputs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '1. పంట' : '1. Crop'}
            </label>
            <select
              value={cropId}
              onChange={(e) => handleCropChange(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            >
              {SPACING_CROPS.map((c) => (
                <option key={c.id} value={c.id}>
                  {isTe ? c.name.te : c.name.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '2. రకం / సాగు పద్ధతి' : '2. Variety / Method'}
            </label>
            <select
              value={method.id}
              onChange={(e) => setMethodId(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            >
              {crop.methods.map((m) => (
                <option key={m.id} value={m.id}>
                  {isTe ? m.label.te : m.label.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '3. పొలం పొడవు' : '3. Field Length'}
            </label>
            <input
              type="number"
              min="1"
              step="any"
              value={lengthVal}
              onChange={(e) => setLengthVal(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '4. పొలం వెడల్పు' : '4. Field Width'}
            </label>
            <input
              type="number"
              min="1"
              step="any"
              value={widthVal}
              onChange={(e) => setWidthVal(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
              {isTe ? '5. కొలత యూనిట్' : '5. Unit'}
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
            >
              <option value="m">{isTe ? 'మీటర్లు (Meters)' : 'Meters (m)'}</option>
              <option value="ft">{isTe ? 'అడుగులు (Feet)' : 'Feet (ft)'}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results + Top-View Diagram */}
      {calc.valid ? (
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-forest-800 p-5 text-cream-50 shadow-card">
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest-300">
                {isTe ? 'వరుసల మధ్య దూరం (Row to Row)' : 'Row-to-Row Spacing'}
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold">{method.rowCm} cm</p>
            </div>

            <div className="rounded-3xl bg-forest-800 p-5 text-cream-50 shadow-card">
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest-300">
                {isTe ? 'మొక్కల మధ్య దూరం (Plant to Plant)' : 'Plant-to-Plant Spacing'}
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold">{method.plantCm} cm</p>
            </div>

            <div className="rounded-3xl border border-cream-300 bg-white p-5 shadow-soft">
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                {isTe ? 'అంచనా మొక్కల సంఖ్య' : 'Approx. Plant Population'}
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-forest-900">
                {calc.totalPlants.toLocaleString('en-IN')}
              </p>
              <p className="mt-1 text-xs text-forest-700/80">
                {isTe
                  ? `విస్తీర్ణం: ${calc.areaSqM} చ.మీ (~${calc.acres} ఎకరాలు)`
                  : `Area: ${calc.areaSqM.toLocaleString('en-IN')} sq.m (~${calc.acres} acres)`}
              </p>
            </div>

            <div className="rounded-3xl border border-cream-300 bg-white p-5 shadow-soft">
              <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                {isTe ? 'నాటే అమరిక' : 'Planting Arrangement'}
              </p>
              <p className="mt-1 font-display text-base font-bold text-forest-900">
                {isTe ? method.arrangement.te : method.arrangement.en}
              </p>
              <p className="mt-1 text-xs text-forest-700/80">
                {isTe
                  ? `సుమారు ${calc.rowsCount} వరుసలు · వరుసకు ${calc.plantsPerRow} మొక్కలు`
                  : `~${calc.rowsCount} rows × ~${calc.plantsPerRow} plants/row`}
              </p>
            </div>
          </div>

          {/* Interactive Top-View SVG Field Diagram */}
          <div className="lg:col-span-6 rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h4 className="font-display text-sm font-bold text-forest-900">
                {isTe ? 'పై నుండి పొలం నమూనా చిత్రం (Top View)' : 'Top-View Field Spacing Diagram'}
              </h4>
              <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-700">
                {method.rowCm} × {method.plantCm} cm
              </span>
            </div>

            <svg
              viewBox="0 0 360 210"
              className="w-full rounded-2xl border border-forest-100 bg-cream-50"
              role="img"
              aria-label="Top view plant spacing diagram"
            >
              {/* Furrow / Row lines */}
              {[42, 92, 142].map((y) => (
                <line
                  key={y}
                  x1="32"
                  y1={y}
                  x2="328"
                  y2={y}
                  stroke="#B1DFC3"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              ))}

              {/* Plant nodes */}
              {[42, 92, 142].map((y) =>
                [60, 120, 180, 240, 300].map((x) => (
                  <g key={`${x}-${y}`}>
                    <circle cx={x} cy={y} r="8" fill="#1F6E43" />
                    <circle cx={x} cy={y} r="3.5" fill="#7EC89B" />
                  </g>
                ))
              )}

              {/* Row-to-Row dimension arrow */}
              <line x1="20" y1="42" x2="20" y2="92" stroke="#C9922C" strokeWidth="2" />
              <text x="26" y="71" fill="#123C27" fontSize="10" fontWeight="700">
                Row: {method.rowCm} cm
              </text>

              {/* Plant-to-Plant dimension arrow */}
              <line x1="120" y1="168" x2="180" y2="168" stroke="#C9922C" strokeWidth="2" />
              <circle cx="120" cy="168" r="2.5" fill="#C9922C" />
              <circle cx="180" cy="168" r="2.5" fill="#C9922C" />
              <text x="115" y="186" fill="#123C27" fontSize="10" fontWeight="700">
                Plant: {method.plantCm} cm
              </text>
            </svg>

            <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-forest-700/85">
              <Info className="h-3.5 w-3.5 shrink-0 text-forest-600 mt-0.5" />
              <span>
                {isTe
                  ? 'గమనిక: విత్తన రకం, నేల సారం మరియు అంతర పంటలను బట్టి దూరం మారవచ్చు — మీ ప్రాంతీయ KVK సూచనను నిర్ధారించుకోండి.'
                  : 'Note: Exact spacing varies by local variety, soil fertility, and intercropping — verify with your local KVK.'}
              </span>
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-red-200 bg-red-50/80 p-5 text-xs font-semibold text-red-900">
          {isTe
            ? 'దయచేసి పొలం పొడవు మరియు వెడల్పు కోసం సున్నా కంటే ఎక్కువ సంఖ్యలను నమోదు చేయండి.'
            : 'Please enter valid positive numbers for both Field Length and Field Width.'}
        </div>
      )}
    </div>
  )
}
