import { useMemo, useState } from 'react'
import {
  Droplets,
  ExternalLink,
  FlaskConical,
  HandCoins,
  Info,
  Landmark,
  Leaf,
  Mic,
  Search,
  ShieldCheck,
  Sprout,
  Store,
  Tractor,
  Warehouse,
  X,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const SCHEME_ICONS = {
  'pm-kisan': HandCoins,
  pmfby: ShieldCheck,
  kcc: Landmark,
  shc: FlaskConical,
  pmksy: Droplets,
  smam: Tractor,
  enam: Store,
  pkvy: Leaf,
  aif: Warehouse,
  midh: Sprout,
  myscheme: Search,
}

/**
 * Dedicated Government Schemes section featuring category filter tabs,
 * lightweight client-side search, honest eligibility summaries,
 * bilingual English/Telugu copy, and direct official .gov.in portal links.
 */
export default function Schemes({ t, onStartTalking }) {
  const [sectionRef, isVisible] = useReveal()
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()

    return t.schemes.items.filter((scheme) => {
      const matchesCategory =
        activeCategory === 'all' || scheme.category === activeCategory

      if (!matchesCategory) return false
      if (!q) return true

      const searchable = [
        scheme.shortName,
        scheme.fullName,
        scheme.summary,
        scheme.categoryLabel,
        ...scheme.highlights,
      ]
        .join(' ')
        .toLowerCase()

      return searchable.includes(q)
    })
  }, [t.schemes.items, activeCategory, searchQuery])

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
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700 border border-forest-100">
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.schemes.eyebrow}</span>
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
            {t.schemes.heading}
          </h2>
          <p className="text-base leading-relaxed text-forest-700/80 sm:text-lg">
            {t.schemes.subtitle}
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label={t.schemes.filterAriaLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {t.schemes.categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-forest-800 text-cream-50 shadow-sm'
                      : 'bg-white text-forest-700 border border-cream-300 hover:border-forest-300 hover:bg-forest-50/70'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-600/70"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.schemes.searchPlaceholder}
              aria-label={t.schemes.searchPlaceholder}
              className="w-full rounded-full border border-cream-300 bg-white py-2.5 pl-10 pr-9 text-sm text-forest-900 placeholder:text-forest-600/60 shadow-sm transition-colors focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-forest-600 hover:bg-cream-200"
                aria-label={t.schemes.clearSearchLabel}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Schemes Grid */}
        {filteredSchemes.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSchemes.map((scheme) => {
              const Icon = SCHEME_ICONS[scheme.id] || Landmark

              return (
                <article
                  key={scheme.id}
                  className="group flex flex-col justify-between rounded-3xl border border-cream-300/90 bg-white p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-forest-300 hover:shadow-card"
                >
                  <div>
                    {/* Top Row: Icon + Scope Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-50 text-forest-700 border border-forest-100 transition-colors duration-300 group-hover:bg-forest-800 group-hover:text-cream-50">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <span className="inline-flex items-center rounded-full bg-cream-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-forest-800">
                          {scheme.categoryLabel}
                        </span>
                        <span className="inline-flex items-center rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-700 border border-forest-100">
                          {scheme.scopeLabel}
                        </span>
                      </div>
                    </div>

                    {/* Titles */}
                    <div className="mt-5 space-y-1">
                      <h3 className="font-display text-xl font-bold text-forest-900">
                        {scheme.shortName}
                      </h3>
                      <p className="text-xs font-medium text-forest-600">
                        {scheme.fullName}
                      </p>
                    </div>

                    {/* Summary */}
                    <p className="mt-3 text-sm leading-relaxed text-forest-700/85">
                      {scheme.summary}
                    </p>

                    {/* Key Highlights */}
                    <ul className="mt-4 space-y-1.5 border-t border-cream-200 pt-4">
                      {scheme.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-relaxed text-forest-800/90"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-cream-200/80">
                    <a
                      href={scheme.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-forest-800 px-4 py-2 text-xs font-semibold text-cream-50 transition-all duration-200 hover:bg-forest-700"
                    >
                      <span>{t.schemes.officialLinkLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={onStartTalking}
                      className="inline-flex items-center gap-1.5 rounded-full border border-forest-200 bg-forest-50 px-3.5 py-2 text-xs font-semibold text-forest-800 transition-colors hover:bg-forest-100"
                    >
                      <Mic className="h-3.5 w-3.5 text-forest-600" aria-hidden="true" />
                      <span>{t.schemes.askVoiceLabel}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-cream-300 bg-white p-10 text-center space-y-3">
            <p className="text-base font-semibold text-forest-900">
              {t.schemes.emptyTitle}
            </p>
            <p className="text-sm text-forest-700/80">
              {t.schemes.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all')
                setSearchQuery('')
              }}
              className="mt-2 inline-flex items-center rounded-full bg-forest-800 px-5 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700"
            >
              {t.schemes.resetFiltersLabel}
            </button>
          </div>
        )}

        {/* Transparent Reference Disclaimer */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-harvest-200 bg-harvest-100/70 px-5 py-4 text-xs leading-relaxed text-forest-800">
          <div className="flex items-start gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-harvest-600 mt-0.5" aria-hidden="true" />
            <span>{t.schemes.disclaimer}</span>
          </div>
          <a
            href="https://www.myscheme.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 font-bold text-forest-800 underline underline-offset-4 hover:text-forest-600"
          >
            <span>myscheme.gov.in</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
