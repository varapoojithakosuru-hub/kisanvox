import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  CloudSun,
  Info,
  Landmark,
  Mic,
  Sprout,
  TrendingUp,
  Wheat,
  X,
} from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const ICON_MAP = {
  crops: Sprout,
  weather: CloudSun,
  market: TrendingUp,
  guidance: Wheat,
  schemes: Landmark,
  voice: Mic,
}

/**
 * Features section displaying the 5 core Kissan Vox AI capabilities
 * in a clean, rounded, responsive grid with honest detail previews.
 */
export default function Features({ t, onStartTalking, onOpenSmartTool }) {
  const [sectionRef, isVisible] = useReveal()
  const [selectedFeature, setSelectedFeature] = useState(null)

  const featureToSmartTab = {
    crops: 'soil',
    weather: 'weather',
    market: 'market',
    guidance: 'fertilizer',
  }

  const handleOpenVoice = () => {
    setSelectedFeature(null)
    onStartTalking()
  }

  return (
    <section
      id="features"
      className="relative bg-white py-20 sm:py-24 lg:py-28 border-y border-cream-200"
    >
      <div
        ref={sectionRef}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center rounded-full bg-forest-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700 border border-forest-100">
            {t.features.eyebrow}
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
            {t.features.heading}
          </h2>
          <p className="text-base leading-relaxed text-forest-700/80 sm:text-lg">
            {t.features.subtitle}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((item) => {
            const Icon = ICON_MAP[item.id] || Sprout
            const isFeatured = Boolean(item.featured)

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedFeature(item)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 text-left transition-all duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 ${
                  isFeatured
                    ? 'bg-forest-800 text-cream-50 shadow-card border border-forest-700 hover:bg-forest-900'
                    : 'bg-cream-50 text-forest-900 border border-cream-300/80 shadow-soft hover:bg-white hover:border-forest-300 hover:shadow-card'
                }`}
              >
                {isFeatured && (
                  <div
                    className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-forest-500/25 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                )}

                <div className="relative space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                        isFeatured
                          ? 'bg-forest-600/80 text-cream-50 border border-forest-500/40'
                          : 'bg-forest-50 text-forest-700 border border-forest-100 group-hover:bg-forest-600 group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isFeatured
                          ? 'bg-forest-700 text-forest-100 border border-forest-500/40'
                          : 'bg-cream-200/80 text-forest-700 border border-cream-300'
                      }`}
                    >
                      {item.status === 'core'
                        ? t.features.statusCore
                        : t.features.statusPlanned}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3
                      className={`font-display text-xl font-bold tracking-tight ${
                        isFeatured ? 'text-cream-50' : 'text-forest-900'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed sm:text-[15px] ${
                        isFeatured ? 'text-forest-100/90' : 'text-forest-700/80'
                      }`}
                    >
                      {item.shortDesc}
                    </p>
                  </div>

                  {isFeatured && (
                    <div
                      className="flex items-end gap-1.5 h-8 pt-1"
                      aria-hidden="true"
                    >
                      <span className="w-1.5 h-3 rounded-full bg-forest-400 animate-wave wave-delay-1" />
                      <span className="w-1.5 h-6 rounded-full bg-forest-300 animate-wave wave-delay-2" />
                      <span className="w-1.5 h-4 rounded-full bg-harvest-400 animate-wave wave-delay-3" />
                      <span className="w-1.5 h-7 rounded-full bg-forest-300 animate-wave wave-delay-4" />
                      <span className="w-1.5 h-5 rounded-full bg-forest-400 animate-wave wave-delay-5" />
                      <span className="w-1.5 h-3 rounded-full bg-forest-300 animate-wave wave-delay-6" />
                      <span className="w-1.5 h-6 rounded-full bg-forest-400 animate-wave wave-delay-7" />
                    </div>
                  )}
                </div>

                <div
                  className={`relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${
                    isFeatured ? 'text-harvest-200' : 'text-forest-600'
                  }`}
                >
                  <span>{t.features.previewPrompt}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {selectedFeature && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-900/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedFeature(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="feature-modal-title"
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-cream-50 border border-cream-300 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedFeature(null)}
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-white border border-cream-300 text-forest-700 hover:bg-forest-50 transition-colors"
              aria-label="Close details"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3.5 pr-10">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest-800 text-cream-50">
                {(() => {
                  const Icon = ICON_MAP[selectedFeature.id] || Sprout
                  return <Icon className="h-6 w-6" />
                })()}
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-forest-600">
                  {selectedFeature.status === 'core'
                    ? t.features.statusCore
                    : t.features.statusPlanned}
                </span>
                <h3
                  id="feature-modal-title"
                  className="font-display text-2xl font-bold text-forest-900"
                >
                  {selectedFeature.title}
                </h3>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-forest-700 sm:text-base">
              {selectedFeature.detailDesc}
            </p>

            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-forest-600 mb-3">
                {t.features.plannedCapabilitiesLabel}
              </h4>
              <ul className="space-y-2.5">
                {selectedFeature.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-sm text-forest-800"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-harvest-200 bg-harvest-100/70 p-3.5 text-xs leading-relaxed text-forest-800">
              <Info className="h-4 w-4 shrink-0 text-harvest-600 mt-0.5" />
              <span>{t.features.modalNote}</span>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="rounded-full border border-cream-300 bg-white px-5 py-2.5 text-sm font-semibold text-forest-800 hover:bg-cream-100 transition-colors"
              >
                {t.voiceModal.closeLabel}
              </button>
              {featureToSmartTab[selectedFeature.id] && onOpenSmartTool && (
                <button
                  type="button"
                  onClick={() => {
                    const tabId = featureToSmartTab[selectedFeature.id]
                    setSelectedFeature(null)
                    onOpenSmartTool(tabId)
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
                >
                  <span>{t.features.openToolCta}</span>
                </button>
              )}
              {selectedFeature.id === 'schemes' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFeature(null)
                    const el = document.getElementById('schemes')
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
                >
                  <Landmark className="h-4 w-4 text-forest-300" />
                  <span>{t.features.exploreSchemesCta}</span>
                </button>
              )}
              {selectedFeature.id === 'voice' && (
                <button
                  type="button"
                  onClick={handleOpenVoice}
                  className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
                >
                  <Mic className="h-4 w-4 text-forest-300" />
                  <span>{t.hero.primaryCta}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
