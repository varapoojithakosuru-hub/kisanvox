import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  History,
  Info,
  Landmark,
  Mic,
  Search,
  X,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'
import { EXPANDED_SCHEMES, LAST_VERIFIED_LABEL } from '../data/loansAndSchemesData'

/**
 * FARMER GOVERNMENT SCHEMES AND BENEFITS section:
 * Covers Central + Andhra Pradesh schemes across income support,
 * irrigation, solar pumps, machinery, seeds, crop insurance, organic farming,
 * and agricultural infrastructure. Clearly distinguishes Active vs Historical schemes.
 */
export default function Schemes({ language = 'en', onStartTalking }) {
  const isTe = language === 'te'
  const [sectionRef, isVisible] = useReveal()
  const [activeCategory, setActiveCategory] = useState('all')
  const [scopeFilter, setScopeFilter] = useState('all') // 'all' | 'Andhra Pradesh' | 'Central'
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedId, setExpandedId] = useState(null)

  const schemesList = EXPANDED_SCHEMES[isTe ? 'te' : 'en']

  const categories = isTe
    ? [
        { id: 'all', label: 'అన్ని పథకాలు' },
        { id: 'income', label: 'ఆదాయ సహాయం' },
        { id: 'irrigation', label: 'నీటిపారుదల & సోలార్' },
        { id: 'machinery', label: 'యంత్రాలు & విత్తనాలు' },
        { id: 'insurance', label: 'పంట బీమా' },
        { id: 'organic', label: 'సేంద్రీయ & మట్టి' },
        { id: 'infra', label: 'మౌలిక సదుపాయాలు & మార్కెట్' },
      ]
    : [
        { id: 'all', label: 'All Schemes' },
        { id: 'income', label: 'Income Support' },
        { id: 'irrigation', label: 'Irrigation & Solar' },
        { id: 'machinery', label: 'Machinery & Seeds' },
        { id: 'insurance', label: 'Insurance' },
        { id: 'organic', label: 'Organic & Soil' },
        { id: 'infra', label: 'Infra & Markets' },
      ]

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return schemesList.filter((s) => {
      if (activeCategory !== 'all' && s.category !== activeCategory) return false
      if (scopeFilter === 'ap' && !['Andhra Pradesh', 'ఆంధ్రప్రదేశ్'].includes(s.scopeLabel)) {
        return false
      }
      if (scopeFilter === 'central' && !['Central', 'కేంద్రం'].includes(s.scopeLabel)) {
        return false
      }
      if (!q) return true
      return [s.shortName, s.fullName, s.purpose, s.benefits, s.scopeLabel]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [schemesList, activeCategory, scopeFilter, searchQuery])

  return (
    <section
      id="schemes"
      className="relative bg-cream-50 py-20 sm:py-24 lg:py-28 border-b border-cream-200"
    >
      <div
        ref={sectionRef}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700 border border-forest-100">
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTe ? 'కేంద్ర & ఆంధ్రప్రదేశ్ పథకాలు' : 'CENTRAL & ANDHRA PRADESH SCHEMES'}</span>
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
            {isTe
              ? 'రైతు ప్రభుత్వ పథకాలు మరియు ప్రయోజనాలు'
              : 'FARMER GOVERNMENT SCHEMES AND BENEFITS'}
          </h2>
          <p className="text-base leading-relaxed text-forest-700/80 sm:text-lg">
            {isTe
              ? 'అధికారిక .gov.in పోర్టల్‌లకు అనుసంధానం చేసిన ప్రస్తుత మరియు గత రైతు సంక్షేమ పథకాల స్పష్టమైన వివరాలు.'
              : 'Verified central and Andhra Pradesh agricultural schemes with clear eligibility, required documents, application steps, and active vs historical status.'}
          </p>
        </div>

        {/* Scope & Search Controls */}
        <div className="mt-10 space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', en: 'All (Central + AP)', te: 'అన్నీ (కేంద్రం + AP)' },
                { id: 'ap', en: 'Andhra Pradesh', te: 'ఆంధ్రప్రదేశ్' },
                { id: 'central', en: 'Central Govt', te: 'కేంద్ర ప్రభుత్వం' },
              ].map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScopeFilter(sc.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    scopeFilter === sc.id
                      ? 'bg-forest-600 text-cream-50'
                      : 'bg-white text-forest-800 border border-cream-300 hover:bg-forest-50'
                  }`}
                >
                  {isTe ? sc.te : sc.en}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-600/70" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isTe
                    ? 'పథకం వెతకండి (ఉదా: అన్నదాత, APMIP, PM-KISAN)...'
                    : 'Search schemes (e.g. Annadata, APMIP, SMAM)...'
                }
                className="w-full rounded-full border border-cream-300 bg-white py-2.5 pl-10 pr-9 text-xs sm:text-sm text-forest-900 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-200"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-forest-600 hover:bg-cream-200"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-forest-800 text-cream-50 shadow-sm'
                    : 'bg-white text-forest-700 border border-cream-300 hover:bg-forest-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSchemes.map((scheme) => {
            const isExpanded = expandedId === scheme.id
            const isHistorical = scheme.status === 'historical'

            return (
              <article
                key={scheme.id}
                className={`flex flex-col justify-between rounded-3xl border p-6 shadow-soft transition-all duration-200 ${
                  isHistorical
                    ? 'border-cream-300 bg-cream-100/80 opacity-90'
                    : 'border-cream-300/90 bg-white hover:-translate-y-1 hover:border-forest-300 hover:shadow-card'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-bold text-forest-700 border border-forest-100">
                      {scheme.scopeLabel}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        isHistorical
                          ? 'bg-cream-200 text-forest-700'
                          : 'bg-forest-100 text-forest-800'
                      }`}
                    >
                      {isHistorical ? (
                        <History className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3 text-forest-600" />
                      )}
                      <span>{scheme.statusLabel}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-forest-900">
                      {scheme.shortName}
                    </h3>
                    <p className="text-xs font-medium text-forest-600">{scheme.fullName}</p>
                  </div>

                  <p className="text-xs leading-relaxed text-forest-700/90">
                    {scheme.purpose}
                  </p>

                  {/* Expandable Official Details */}
                  {isExpanded && (
                    <div className="space-y-2.5 border-t border-cream-200 pt-3 text-xs leading-relaxed text-forest-800">
                      <p>
                        <span className="font-bold text-forest-900">
                          {isTe ? 'అర్హత: ' : 'Eligibility: '}
                        </span>
                        {scheme.eligibility}
                      </p>
                      <p>
                        <span className="font-bold text-forest-900">
                          {isTe ? 'ప్రయోజనాలు: ' : 'Benefits: '}
                        </span>
                        {scheme.benefits}
                      </p>
                      <p>
                        <span className="font-bold text-forest-900">
                          {isTe ? 'దరఖాస్తు విధానం: ' : 'Application Process: '}
                        </span>
                        {scheme.applicationProcess}
                      </p>
                      <p>
                        <span className="font-bold text-forest-900">
                          {isTe ? 'పత్రాలు: ' : 'Required Documents: '}
                        </span>
                        {scheme.documents}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-3 pt-4 border-t border-cream-200/80">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={scheme.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-3.5 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
                    >
                      <span>{isTe ? 'అధికారిక వెబ్‌సైట్' : 'Official Portal'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : scheme.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-800 hover:bg-forest-50"
                    >
                      <span>
                        {isExpanded
                          ? isTe
                            ? 'తక్కువ చూపు'
                            : 'Less Details'
                          : isTe
                            ? 'పూర్తి వివరాలు'
                            : 'Eligibility & Docs'}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-forest-600">
                    <span>
                      {isTe ? 'పరిశీలన: ' : 'Verified: '}
                      {scheme.verifiedDate}
                    </span>
                    <button
                      type="button"
                      onClick={onStartTalking}
                      className="inline-flex items-center gap-1 font-bold text-forest-700 hover:text-forest-900"
                    >
                      <Mic className="h-3 w-3" />
                      <span>{isTe ? 'వాయిస్‌లో అడగండి' : 'Ask Voice AI'}</span>
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Verified Source & Honesty Footer */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-harvest-200 bg-harvest-100/70 px-5 py-4 text-xs leading-relaxed text-forest-800">
          <div className="flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-harvest-600 mt-0.5" />
            <span>
              {isTe ? LAST_VERIFIED_LABEL.te : LAST_VERIFIED_LABEL.en}
            </span>
          </div>
          <a
            href="https://www.myscheme.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-bold text-forest-800 underline underline-offset-4 hover:text-forest-600"
          >
            <span>myscheme.gov.in</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
