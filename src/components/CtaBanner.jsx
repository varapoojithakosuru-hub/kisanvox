import { ArrowRight, Mic } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

/**
 * Full-width rounded CTA banner anchoring the bottom of the homepage
 * before the footer.
 */
export default function CtaBanner({ t, onStartTalking }) {
  const [sectionRef, isVisible] = useReveal()

  const scrollToHow = () => {
    const el = document.getElementById('how-it-works')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="bg-cream-100 py-16 sm:py-20">
      <div
        ref={sectionRef}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="relative overflow-hidden rounded-[2.25rem] bg-forest-800 px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-card">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-forest-500/30 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-harvest-400/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-3xl text-center space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-forest-600/70 bg-forest-900/50 px-4 py-1.5 text-xs font-semibold text-forest-200">
              <span className="h-2 w-2 rounded-full bg-forest-400" aria-hidden="true" />
              {t.cta.eyebrow}
            </span>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-cream-50 sm:text-4xl lg:text-5xl">
              {t.cta.heading}
            </h2>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-forest-100/85 sm:text-lg">
              {t.cta.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStartTalking}
                className="group inline-flex items-center gap-2.5 rounded-full bg-cream-50 px-7 py-3.5 text-sm sm:text-base font-bold text-forest-900 shadow-lg transition-all duration-200 hover:bg-white hover:-translate-y-0.5 active:translate-y-0"
              >
                <Mic className="h-4 w-4 text-forest-600" />
                <span>{t.cta.primary}</span>
              </button>

              <button
                type="button"
                onClick={scrollToHow}
                className="group inline-flex items-center gap-2 rounded-full border border-forest-500/70 bg-forest-700/40 px-7 py-3.5 text-sm sm:text-base font-semibold text-cream-50 transition-all duration-200 hover:bg-forest-700/80 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.cta.secondary}</span>
                <ArrowRight className="h-4 w-4 text-forest-200 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
