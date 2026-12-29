import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Calendar,
  ExternalLink,
  Info,
  Landmark,
  Loader2,
  MapPin,
  Mic,
  RefreshCw,
  Scale,
  Search,
  TrendingUp,
} from 'lucide-react'
import {
  MARKET_CROPS,
  MARKET_STATES,
  OFFICIAL_MSP_LIST,
  SELLING_VOICE_PROMPTS,
} from '../../data/marketData'

/**
 * LIVE CROP MARKET PRICES & MARKET INTELLIGENCE
 * 1. Live Market Price Dashboard (real AGMARKNET / data.gov.in via backend proxy)
 * 2. Location-Based Market Search (Andhra Pradesh prioritized)
 * 3. Market Price Comparison across mandis
 * 4. Real Price Trend Analysis (Daily / Weekly / Monthly stored AGMARKNET snapshots)
 * 5. AI Crop Selling Assistant (wired to Sarvam AI Voice Agent)
 * 6. Official Government MSP Information (PIB / DES verified)
 *
 * ZERO FAKE LIVE PRICES: clearly shows setup/empty states if data.gov.in key is missing.
 */
export default function MarketPricesPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [subTab, setSubTab] = useState('dashboard') // dashboard | compare | trends | msp

  const [stateFilter, setStateFilter] = useState('Andhra Pradesh')
  const [districtFilter, setDistrictFilter] = useState('All')
  const [cropFilter, setCropFilter] = useState('All')
  const [cropSearch, setCropSearch] = useState('')
  const [mandiSearch, setMandiSearch] = useState('')

  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [configured, setConfigured] = useState(true)
  const [statusMessage, setStatusMessage] = useState('')
  const [fetchedAt, setFetchedAt] = useState('')
  const [records, setRecords] = useState([])

  const [trendRange, setTrendRange] = useState('daily') // daily | weekly | monthly
  const [trends, setTrends] = useState([])
  const [trendsLoading, setTrendsLoading] = useState(false)

  const selectedStateObj =
    MARKET_STATES.find((s) => s.id === stateFilter) || MARKET_STATES[0]
  const selectedCropObj =
    MARKET_CROPS.find((c) => c.id === cropFilter) || MARKET_CROPS[0]

  const filteredCropOptions = useMemo(() => {
    const q = cropSearch.trim().toLowerCase()
    if (!q) return MARKET_CROPS
    return MARKET_CROPS.filter((c) =>
      `${c.en} ${c.te} ${c.id}`.toLowerCase().includes(q)
    )
  }, [cropSearch])

  const loadMarketPrices = async () => {
    setLoading(true)
    setErrorMsg('')
    try {
      const params = new URLSearchParams({
        state: stateFilter,
        limit: '80',
      })
      if (districtFilter && districtFilter !== 'All') {
        params.set('district', districtFilter)
      }
      if (selectedCropObj.agmarknet) {
        params.set('commodity', selectedCropObj.agmarknet)
      }
      if (mandiSearch.trim()) {
        params.set('market', mandiSearch.trim())
      }

      const res = await fetch(`/api/market/prices?${params.toString()}`)
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data.message || 'Could not load market prices from backend proxy.')
      }

      setConfigured(Boolean(data.configured))
      setRecords(Array.isArray(data.records) ? data.records : [])
      setFetchedAt(data.fetchedAt || '')
      setStatusMessage(data.message || '')
    } catch (err) {
      setErrorMsg(
        err?.message ||
          (isTe
            ? 'మార్కెట్ ధరలు లోడ్ కాలేదు. బ్యాకెండ్ సర్వర్ ఆన్‌లో ఉందో లేదో తనిఖీ చేయండి.'
            : 'Failed to load market prices. Please check that the backend server is running.')
      )
      setRecords([])
    } finally {
      setLoading(false)
    }
  }

  const loadTrends = async () => {
    setTrendsLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedCropObj.agmarknet) {
        params.set('commodity', selectedCropObj.agmarknet)
      }
      if (stateFilter && stateFilter !== 'All') {
        params.set('state', stateFilter)
      }
      const res = await fetch(`/api/market/trends?${params.toString()}`)
      const data = await res.json().catch(() => ({}))
      setTrends(Array.isArray(data.points) ? data.points : [])
    } catch {
      setTrends([])
    } finally {
      setTrendsLoading(false)
    }
  }

  useEffect(() => {
    loadMarketPrices()
  }, [stateFilter, districtFilter, cropFilter])

  useEffect(() => {
    if (subTab === 'trends') {
      loadTrends()
    }
  }, [subTab, stateFilter, cropFilter])

  const visibleRecords = useMemo(() => {
    const q = mandiSearch.trim().toLowerCase()
    if (!q) return records
    return records.filter((r) =>
      `${r.market} ${r.district} ${r.commodity}`.toLowerCase().includes(q)
    )
  }, [records, mandiSearch])

  // Comparison stats (same crop or selected rows sorted by modalPrice desc)
  const comparisonRows = useMemo(() => {
    const sorted = [...visibleRecords].sort((a, b) => b.modalPrice - a.modalPrice)
    const minModal =
      sorted.length > 0 ? sorted[sorted.length - 1].modalPrice : 0
    return sorted.slice(0, 12).map((r, idx) => ({
      ...r,
      isHighest: idx === 0 && sorted.length > 1,
      diffFromLowest: r.modalPrice - minModal,
    }))
  }, [visibleRecords])

  const groupedTrendPoints = useMemo(() => {
    if (trends.length === 0) return []
    if (trendRange === 'daily') return trends.slice(-14)
    if (trendRange === 'weekly') return trends.slice(-7)
    return trends.slice(-30)
  }, [trends, trendRange])

  const formatDateTime = (iso) => {
    if (!iso) return ''
    try {
      return new Date(iso).toLocaleString(isTe ? 'te-IN' : 'en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return iso
    }
  }

  const sellingPrompts = SELLING_VOICE_PROMPTS[isTe ? 'te' : 'en']

  const buildVoiceContext = () => {
    const top = comparisonRows[0]
    if (top) {
      return `Market query: State=${stateFilter}, Crop=${selectedCropObj.en}, Top reported mandi=${top.market} (${top.district}) Modal=Rs.${top.modalPrice}/quintal (Min Rs.${top.minPrice}, Max Rs.${top.maxPrice}) on ${top.arrivalDate}. Source: AGMARKNET/data.gov.in.`
    }
    return `Market query: State=${stateFilter}, District=${districtFilter}, Crop=${selectedCropObj.en}. Live AGMARKNET data is currently unavailable; do not invent prices.`
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-forest-800 p-6 sm:p-7 text-cream-50 shadow-card relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-forest-500/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-700/80 border border-forest-500/50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-100">
              <TrendingUp className="h-3.5 w-3.5 text-harvest-400" />
              <span>
                {isTe
                  ? 'లైవ్ పంట మార్కెట్ ధరలు & ఇంటెలిజెన్స్'
                  : 'LIVE CROP MARKET PRICES & MARKET INTELLIGENCE'}
              </span>
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
              {isTe
                ? 'అధికారిక మండీ ధరలు, పోలిక & MSP సమాచారం'
                : 'Official Mandi Rates, Comparisons & MSP Reference'}
            </h3>
            <p className="text-xs sm:text-sm text-forest-100/85 max-w-2xl">
              {isTe
                ? 'AGMARKNET / data.gov.in అధికారిక డేటా ద్వారా ఆంధ్రప్రదేశ్ మరియు ఇతర రాష్ట్రాల ధరలు. నకిలీ ధరలు ఎప్పుడూ చూపబడవు.'
                : 'Powered by AGMARKNET / data.gov.in (backend proxy) with official PIB MSP reference rates. Zero fake live prices are ever generated.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onAskVoice(buildVoiceContext())}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-cream-50 px-5 py-3 text-xs sm:text-sm font-bold text-forest-900 shadow-lg hover:bg-white transition-colors"
          >
            <Mic className="h-4 w-4 text-forest-700" />
            <span>{isTe ? 'వాయిస్‌లో ధరలు అడగండి' : 'Ask Selling AI'}</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'dashboard', icon: TrendingUp, en: 'Live Mandi Prices', te: 'లైవ్ మండీ ధరలు' },
          { id: 'compare', icon: Scale, en: 'Compare Mandis', te: 'మండీల పోలిక' },
          { id: 'trends', icon: BarChart3, en: 'Price Trends', te: 'ధరల ధోరణి' },
          { id: 'msp', icon: Landmark, en: 'Official MSP (2025–26)', te: 'ప్రభుత్వ MSP ధరలు' },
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

      {/* Location & Crop Filters (shown for dashboard, compare, trends) */}
      {subTab !== 'msp' && (
        <div className="rounded-3xl border border-cream-300/90 bg-white p-5 sm:p-6 shadow-soft space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* State */}
            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'రాష్ట్రం' : 'State'}
              </label>
              <select
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value)
                  setDistrictFilter('All')
                }}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
              >
                {MARKET_STATES.map((st) => (
                  <option key={st.id} value={st.id}>
                    {isTe ? st.te : st.en}
                  </option>
                ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'జిల్లా' : 'District'}
              </label>
              <select
                value={districtFilter}
                onChange={(e) => setDistrictFilter(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2.5 text-xs font-semibold text-forest-900"
              >
                {selectedStateObj.districts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist === 'All' ? (isTe ? 'అన్ని జిల్లాలు' : 'All Districts') : dist}
                  </option>
                ))}
              </select>
            </div>

            {/* Searchable Crop Dropdown */}
            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'పంట పేరు (వెతకండి)' : 'Crop Name (Searchable)'}
              </label>
              <div className="space-y-1.5">
                <input
                  type="text"
                  value={cropSearch}
                  onChange={(e) => setCropSearch(e.target.value)}
                  placeholder={isTe ? 'పంట వెతకండి...' : 'Filter crop list...'}
                  className="w-full rounded-xl border border-cream-200 bg-white px-3 py-1.5 text-[11px] text-forest-900"
                />
                <select
                  value={cropFilter}
                  onChange={(e) => setCropFilter(e.target.value)}
                  className="w-full rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-900"
                >
                  {filteredCropOptions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {isTe ? c.te : c.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mandi Search + Refresh */}
            <div>
              <label className="block text-[11px] font-bold uppercase text-forest-600 mb-1.5">
                {isTe ? 'మండీ / మార్కెట్' : 'Mandi / Market Search'}
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-forest-600/70" />
                  <input
                    type="text"
                    value={mandiSearch}
                    onChange={(e) => setMandiSearch(e.target.value)}
                    placeholder={isTe ? 'ఉదా: గుంటూరు...' : 'e.g. Guntur...'}
                    className="w-full rounded-xl border border-cream-300 bg-cream-50 py-2.5 pl-8 pr-2 text-xs text-forest-900"
                  />
                </div>
                <button
                  type="button"
                  onClick={loadMarketPrices}
                  disabled={loading}
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-forest-800 px-3.5 py-2.5 text-cream-50 hover:bg-forest-700 disabled:opacity-50"
                  aria-label="Refresh prices"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
              {fetchedAt && (
                <p className="mt-1.5 text-[10px] text-forest-600 flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDateTime(fetchedAt)}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Honest Data Unavailable / API Key Setup Notice */}
      {subTab !== 'msp' && !loading && !errorMsg && !configured && (
        <div className="rounded-3xl border border-harvest-200 bg-harvest-100/75 p-6 space-y-3 text-xs leading-relaxed text-forest-900">
          <div className="flex items-start gap-2.5">
            <Info className="h-5 w-5 shrink-0 text-harvest-600 mt-0.5" />
            <div className="space-y-1.5">
              <p className="font-display text-sm font-bold">
                {isTe
                  ? 'లైవ్ AGMARKNET ధరలు ప్రస్తుతం అందుబాటులో లేవు (API కీ అవసరం)'
                  : 'Data Currently Unavailable — Connect Your Free data.gov.in API Key'}
              </p>
              <p>
                {isTe
                  ? 'మేము ఎప్పుడూ నకిలీ ధరలను చూపించము. నిజమైన రోజువారీ మండీ ధరలను పొందడానికి https://data.gov.in లో ఉచిత API కీ తీసుకుని, మీ బ్యాకెండ్ .env ఫైల్‌లో DATA_GOV_IN_API_KEY గా జతచేసి సర్వర్‌ను రీస్టార్ట్ చేయండి.'
                  : 'Kissan Vox AI never displays fake or simulated mandi prices. Add your free API key from data.gov.in as DATA_GOV_IN_API_KEY in backend .env and restart the server to load live AGMARKNET rates.'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pl-7">
            <a
              href="https://agmarknet.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-1.5 text-xs font-semibold text-cream-50 hover:bg-forest-700"
            >
              <span>AGMARKNET Official</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://www.enam.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-forest-300 bg-white px-4 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-50"
            >
              <span>e-NAM Live Portal</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://data.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-forest-300 bg-white px-4 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-50"
            >
              <span>data.gov.in (API Key)</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}

      {/* Loading & Error States */}
      {subTab !== 'msp' && loading && (
        <div className="flex items-center justify-center gap-3 rounded-3xl border border-cream-300 bg-white p-10 text-sm font-semibold text-forest-700">
          <Loader2 className="h-5 w-5 animate-spin text-forest-600" />
          <span>
            {isTe
              ? 'AGMARKNET / data.gov.in నుండి లైవ్ ధరలు లోడ్ అవుతున్నాయి...'
              : 'Loading latest reported prices from AGMARKNET / data.gov.in...'}
          </span>
        </div>
      )}

      {subTab !== 'msp' && !loading && errorMsg && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
          <AlertTriangle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* TAB 1: LIVE MANDI PRICES DASHBOARD */}
      {subTab === 'dashboard' && !loading && !errorMsg && configured && (
        visibleRecords.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleRecords.map((rec, i) => (
              <article
                key={`${rec.market}-${rec.commodity}-${rec.arrivalDate}-${i}`}
                className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft space-y-3 hover:border-forest-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-bold text-forest-700 border border-forest-100">
                      {rec.commodity}
                    </span>
                    <h4 className="mt-1.5 font-display text-lg font-bold text-forest-900">
                      {rec.market}
                    </h4>
                    <p className="text-xs text-forest-600 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>
                        {rec.district}, {rec.state}
                      </span>
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-forest-700 bg-cream-100 px-2.5 py-1 rounded-full">
                    {rec.arrivalDate || 'Latest reported'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-cream-50 p-3 border border-cream-200 text-center">
                  <div>
                    <p className="text-[10px] font-bold text-forest-600">{isTe ? 'కనిష్టం' : 'Min'}</p>
                    <p className="text-xs font-extrabold text-forest-900">
                      ₹{rec.minPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="border-x border-cream-200">
                    <p className="text-[10px] font-bold text-forest-700">{isTe ? 'మోడల్' : 'Modal'}</p>
                    <p className="text-sm font-extrabold text-forest-700">
                      ₹{rec.modalPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-forest-600">{isTe ? 'గరిష్టం' : 'Max'}</p>
                    <p className="text-xs font-extrabold text-forest-900">
                      ₹{rec.maxPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] text-forest-600">
                  {isTe
                    ? 'యూనిట్: ₹/క్వింటాల్ · తాజాగా నివేదించబడిన ధర'
                    : 'Unit: ₹/quintal · Latest available reported price'}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-cream-300 bg-white p-8 text-center text-sm text-forest-700">
            {statusMessage ||
              (isTe
                ? 'ఎంచుకున్న ఫిల్టర్లకు ధరల వివరాలు ప్రస్తుతం అందుబాటులో లేవు.'
                : 'No reported mandi prices found for these filters right now.')}
          </div>
        )
      )}

      {/* TAB 2: COMPARE MANDIS */}
      {subTab === 'compare' && !loading && configured && (
        <div className="space-y-4">
          {comparisonRows.length > 0 ? (
            <>
              <div className="overflow-x-auto rounded-3xl border border-cream-300 bg-white shadow-soft">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-forest-50 text-forest-800">
                    <tr>
                      <th className="px-5 py-3.5 font-bold">{isTe ? 'మండీ పేరు' : 'Market / Mandi'}</th>
                      <th className="px-5 py-3.5 font-bold">{isTe ? 'పంట' : 'Crop'}</th>
                      <th className="px-5 py-3.5 font-bold">{isTe ? 'మోడల్ ధర (₹/క్వి.)' : 'Modal Price (₹/q)'}</th>
                      <th className="px-5 py-3.5 font-bold">{isTe ? 'వ్యత్యాసం' : 'Diff vs Lowest'}</th>
                      <th className="px-5 py-3.5 font-bold">{isTe ? 'తేదీ' : 'Reported Date'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-200">
                    {comparisonRows.map((row, i) => (
                      <tr
                        key={`${row.market}-${row.commodity}-${i}`}
                        className={row.isHighest ? 'bg-forest-50/70' : 'hover:bg-cream-50'}
                      >
                        <td className="px-5 py-3.5 font-semibold text-forest-900">
                          {row.market}
                          {row.isHighest && (
                            <span className="ml-2 inline-flex items-center rounded-full bg-forest-800 px-2 py-0.5 text-[10px] font-bold text-cream-50">
                              {isTe ? 'అత్యధికం' : 'Highest Reported'}
                            </span>
                          )}
                          <span className="block text-[11px] font-normal text-forest-600">
                            {row.district}, {row.state}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-forest-800">{row.commodity}</td>
                        <td className="px-5 py-3.5 font-extrabold text-forest-900">
                          ₹{row.modalPrice.toLocaleString('en-IN')}
                        </td>
                        <td className="px-5 py-3.5 text-forest-700 font-semibold">
                          {row.diffFromLowest > 0
                            ? `+₹${row.diffFromLowest.toLocaleString('en-IN')}`
                            : '—'}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-forest-600">{row.arrivalDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-harvest-200 bg-harvest-100/70 p-4 text-xs text-forest-900">
                <Info className="h-4 w-4 shrink-0 text-harvest-600 mt-0.5" />
                <span>
                  {isTe
                    ? 'ముఖ్య గమనిక: అత్యధిక ధర చూపిన మండీకి వెళ్లే ముందు రవాణా ఖర్చు, పంట నాణ్యత, తూకం మరియు అమ్మకపు ఖర్చులను కూడా లెక్కించుకోండి.'
                    : 'Important: Before choosing the highest-priced mandi, always factor in transport cost, crop quality grade, weighing, and selling charges.'}
                </span>
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-cream-300 bg-white p-8 text-center text-sm text-forest-700">
              {isTe
                ? 'మండీలను పోల్చడానికి కనీసం ఒక పంటకు లైవ్ ధరల డేటా అవసరం.'
                : 'Live AGMARKNET records are needed to compare mandis. Connect DATA_GOV_IN_API_KEY or widen your filters.'}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: REAL PRICE TREND ANALYSIS */}
      {subTab === 'trends' && (
        <div className="rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-display text-lg font-bold text-forest-900">
                {isTe ? 'నిజమైన ధరల ధోరణి విశ్లేషణ' : 'Historical Price Trend Analysis'}
              </h4>
              <p className="text-xs text-forest-600">
                {isTe
                  ? 'నిజమైన సేవ్ చేయబడిన AGMARKNET స్నాప్‌షాట్‌ల ఆధారంగా మాత్రమే చార్ట్ చూపబడుతుంది.'
                  : 'Built strictly from real fetched AGMARKNET daily snapshots stored by your backend.'}
              </p>
            </div>
            <div className="flex gap-1.5">
              {[
                { id: 'daily', en: 'Daily', te: 'రోజువారీ' },
                { id: 'weekly', en: 'Weekly', te: 'వారపు' },
                { id: 'monthly', en: 'Monthly', te: 'నెలవారీ' },
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setTrendRange(r.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                    trendRange === r.id
                      ? 'bg-forest-800 text-cream-50'
                      : 'bg-cream-100 text-forest-700 border border-cream-300'
                  }`}
                >
                  {isTe ? r.te : r.en}
                </button>
              ))}
            </div>
          </div>

          {trendsLoading ? (
            <div className="flex items-center gap-2 text-xs text-forest-700 py-8 justify-center">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading real snapshots...</span>
            </div>
          ) : groupedTrendPoints.length >= 2 ? (
            <div className="space-y-2">
              {(() => {
                const maxVal = Math.max(...groupedTrendPoints.map((p) => p.avgModal))
                const minVal = Math.min(...groupedTrendPoints.map((p) => p.avgModal))
                const span = Math.max(1, maxVal - minVal)
                const pts = groupedTrendPoints
                  .map((p, i) => {
                    const x = 40 + (i / (groupedTrendPoints.length - 1)) * 520
                    const y = 150 - ((p.avgModal - minVal) / span) * 110
                    return `${x},${y}`
                  })
                  .join(' ')
                return (
                  <svg viewBox="0 0 600 190" className="w-full rounded-2xl bg-cream-50 border border-forest-100">
                    <polyline
                      fill="none"
                      stroke="#1F6E43"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={pts}
                    />
                    {groupedTrendPoints.map((p, i) => {
                      const x = 40 + (i / (groupedTrendPoints.length - 1)) * 520
                      const y = 150 - ((p.avgModal - minVal) / span) * 110
                      return (
                        <g key={p.date}>
                          <circle cx={x} cy={y} r="4.5" fill="#123C27" />
                          <text x={x} y={y - 10} textAnchor="middle" fontSize="9" fontWeight="700" fill="#123C27">
                            ₹{p.avgModal}
                          </text>
                          <text x={x} y={175} textAnchor="middle" fontSize="8.5" fill="#1F6E43">
                            {p.date}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                )
              })()}
            </div>
          ) : (
            <div className="rounded-2xl border border-cream-200 bg-cream-50 p-8 text-center text-xs leading-relaxed text-forest-700">
              {isTe
                ? 'ధోరణి చార్ట్ చూపడానికి కనీసం 2 వేర్వేరు తేదీల నిజమైన AGMARKNET స్నాప్‌షాట్‌లు అవసరం. నకిలీ గ్రాఫ్‌లు చూపబడవు.'
                : 'At least 2 real AGMARKNET date snapshots are needed to draw a trend chart. No fake historical curves are generated.'}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: OFFICIAL GOVERNMENT MSP SECTION */}
      {subTab === 'msp' && (
        <div className="space-y-5">
          <div className="flex items-start gap-2.5 rounded-2xl border border-forest-200 bg-forest-50 p-4 text-xs leading-relaxed text-forest-900">
            <Info className="h-4 w-4 shrink-0 text-forest-700 mt-0.5" />
            <span>
              {isTe
                ? 'MSP మరియు మండీ ధరల మధ్య తేడా: కనీస మద్దతు ధర (MSP) ప్రభుత్వం ప్రకటించే సూచిక ధర. మండీలలో రోజువారీ ధరలు నాణ్యత మరియు డిమాండ్ ఆధారంగా మారతాయి; ప్రతి రైతుకు లేదా ప్రతి పంటకు MSP స్వయంచాలకంగా వర్తించదు.'
                : 'MSP vs Mandi Price: Minimum Support Price (MSP) is the official government floor announced per season. Actual mandi prices fluctuate daily based on quality and demand — not every crop or every farmer automatically receives MSP.'}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICIAL_MSP_LIST.map((item) => (
              <div
                key={`${item.crop.en}-${item.season}`}
                className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="inline-block rounded-full bg-cream-200/80 px-2.5 py-0.5 text-[10px] font-bold text-forest-800">
                    {item.season}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-forest-900">
                    {isTe ? item.crop.te : item.crop.en}
                  </h4>
                  <p className="mt-2 font-display text-2xl font-extrabold text-forest-700">
                    ₹{item.msp.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-semibold text-forest-600">/ quintal</span>
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-cream-200 text-[11px] text-forest-600">
                  <span>
                    {isTe ? 'ప్రకటన: ' : 'Year: '}
                    {item.year}
                  </span>
                  <a
                    href={item.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-forest-700 hover:text-forest-900"
                  >
                    <span>{item.sourceLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Crop Selling Assistant Prompts */}
      <div className="rounded-3xl border border-forest-200 bg-white p-5 sm:p-6 shadow-soft space-y-3">
        <div className="flex items-center gap-2">
          <Mic className="h-4 w-4 text-forest-700" />
          <h4 className="font-display text-sm font-bold text-forest-900">
            {isTe ? 'AI పంట అమ్మకపు సహాయకుడిని అడగండి' : 'AI Crop Selling Assistant (Voice Prompts)'}
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          {sellingPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => onAskVoice(`${buildVoiceContext()} Farmer question: ${prompt}`)}
              className="rounded-full border border-cream-300 bg-cream-50 px-3.5 py-2 text-xs font-medium text-forest-800 hover:border-forest-400 hover:bg-forest-50 transition-colors"
            >
              “{prompt}”
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
