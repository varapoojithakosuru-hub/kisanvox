import { useState } from 'react'
import { ArrowDownRight, CheckCircle2, Globe2, Mic, Search } from 'lucide-react'

/**
 * Hero section with clean asymmetric layout, organic cream background,
 * Search farming questions bar, custom editorial farmer visual,
 * and voice-first CTA buttons.
 */
export default function Hero({ t, language = 'en', onStartTalking, onSearchQuestion }) {
  const isTe = language === 'te'
  const [searchText, setSearchText] = useState('')

  const scrollToFeatures = () => {
    const el = document.getElementById('features')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    if (!searchText.trim()) return
    if (onSearchQuestion) {
      onSearchQuestion(searchText.trim())
    } else {
      onStartTalking()
    }
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream-100 bg-cream-grid pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-[460px] w-[460px] rounded-full bg-forest-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-[380px] w-[380px] rounded-full bg-harvest-200/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-forest-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-forest-700 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest-500" />
              </span>
              <span>{t.hero.badge}</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-forest-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
                {t.hero.headingStart}
                <span className="relative inline-block text-forest-600">
                  {t.hero.headingAccent}
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full text-harvest-400/70"
                    height="8"
                    viewBox="0 0 220 8"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 6C58 2 162 2 218 6"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-sm sm:text-base font-semibold tracking-wide text-forest-600">
                {t.tagline}
              </p>

              <p className="max-w-xl text-base leading-relaxed text-forest-700/85 sm:text-lg">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onStartTalking}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest-800 px-7 py-3.5 text-sm sm:text-base font-semibold text-cream-50 shadow-card transition-all duration-200 hover:bg-forest-700 hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest-600/80 text-forest-100 transition-transform duration-200 group-hover:scale-110">
                  <Mic className="h-4 w-4" />
                </span>
                <span>{t.hero.primaryCta}</span>
              </button>

              <button
                type="button"
                onClick={scrollToFeatures}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-forest-200 bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-forest-800 shadow-sm transition-all duration-200 hover:border-forest-400 hover:bg-forest-50 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4 text-forest-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </div>

            {/* Search Farming Questions Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-2 rounded-full border border-forest-200 bg-white p-1.5 shadow-soft max-w-xl"
            >
              <Search className="ml-3 h-4 w-4 shrink-0 text-forest-600" aria-hidden="true" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder={
                  isTe
                    ? 'వ్యవసాయ ప్రశ్న వెతకండి (ఉదా: ఎరువులు, శనగ పురుగు, KCC)...'
                    : 'Search farming questions (e.g. fertilizer, gram pest, drip, KCC)...'
                }
                aria-label={isTe ? 'వ్యవసాయ ప్రశ్న వెతకండి' : 'Search farming questions'}
                className="flex-1 bg-transparent px-2 py-2 text-xs sm:text-sm text-forest-900 placeholder:text-forest-600/60 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-forest-600 px-4 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-forest-700"
              >
                {isTe ? 'అడగండి' : 'Ask AI'}
              </button>
            </form>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-3 border-t border-cream-300/90 max-w-lg">
              {t.hero.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs sm:text-sm font-medium text-forest-800/85"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-forest-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-forest-200/60 via-cream-200/50 to-harvest-100/70 -rotate-2"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-white bg-forest-900 shadow-card">
                <img
                  src="/images/hero-farmer.jpg"
                  alt={t.hero.imageAlt}
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-900/35 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="absolute -top-5 -left-2 sm:-left-6 animate-float rounded-2xl border border-cream-300/80 bg-white/95 p-3.5 shadow-card backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 border border-forest-100">
                    <div className="flex items-end gap-0.5 h-4" aria-hidden="true">
                      <span className="w-1 h-2.5 rounded-full bg-forest-500 animate-wave wave-delay-1" />
                      <span className="w-1 h-4 rounded-full bg-forest-600 animate-wave wave-delay-2" />
                      <span className="w-1 h-3 rounded-full bg-forest-400 animate-wave wave-delay-3" />
                      <span className="w-1 h-4 rounded-full bg-forest-500 animate-wave wave-delay-4" />
                    </div>
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-forest-900">
                      {t.hero.chipTopTitle}
                    </p>
                    <p className="text-[11px] font-medium text-forest-600">
                      {t.hero.chipTopSubtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-2 sm:-right-5 animate-float-delayed rounded-2xl border border-cream-300/80 bg-white/95 px-4 py-3 shadow-card backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-harvest-100 text-harvest-600">
                    <Globe2 className="h-5 w-5" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-forest-900">
                      {t.hero.chipBottomTitle}
                    </p>
                    <p className="text-[11px] font-semibold text-forest-600">
                      {t.hero.chipBottomSubtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
