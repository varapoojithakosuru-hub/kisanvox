import { ArrowDown, ArrowRight, BrainCircuit, Languages, Mic, Volume2 } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const STEP_ICONS = {
  listen: Mic,
  understand: Languages,
  think: BrainCircuit,
  respond: Volume2,
}

/**
 * How It Works section showcasing the 4-stage Agentic AI pipeline:
 * Listen -> Understand -> Think -> Respond
 * paired with our bespoke farmland soundwave editorial illustration.
 */
export default function HowItWorks({ t }) {
  const [sectionRef, isVisible] = useReveal()

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-cream-100 bg-cream-grid py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-[320px] w-[720px] rounded-full bg-forest-200/30 blur-3xl"
        aria-hidden="true"
      />

      <div
        ref={sectionRef}
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700 border border-cream-300 shadow-sm">
            {t.howItWorks.eyebrow}
          </span>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl">
            {t.howItWorks.heading}
          </h2>
          <p className="text-base leading-relaxed text-forest-700/80 sm:text-lg">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-[2rem] border-4 border-white bg-cream-50 shadow-card">
          <div className="relative aspect-[16/7] sm:aspect-[21/7] w-full overflow-hidden">
            <img
              src="/images/farmland-illustration.jpg"
              alt={t.howItWorks.illustrationAlt}
              className="h-full w-full object-cover object-[50%_65%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/55 via-forest-900/15 to-transparent px-5 py-4 sm:px-8 flex items-end justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-forest-800 backdrop-blur-sm shadow-sm">
                <span className="h-2 w-2 rounded-full bg-forest-500" aria-hidden="true" />
                {t.howItWorks.illustrationCaption}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-4 lg:gap-5 relative">
          {t.howItWorks.steps.map((step, index) => {
            const Icon = STEP_ICONS[step.key] || Mic
            const isLast = index === t.howItWorks.steps.length - 1

            return (
              <div key={step.key} className="relative flex flex-col">
                <div className="group flex h-full flex-col rounded-3xl border border-cream-300/90 bg-white p-6 sm:p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-forest-300 hover:shadow-card">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-800 text-cream-50 shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-forest-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-cream-300 transition-colors group-hover:text-forest-200">
                      {step.number}
                    </span>
                  </div>

                  <div className="mt-5">
                    <span className="inline-block rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-semibold text-forest-700 border border-forest-100">
                      {step.tag}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-forest-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-forest-700/80">
                    {step.desc}
                  </p>
                </div>

                {!isLast && (
                  <div
                    className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-8 w-8 items-center justify-center rounded-full border border-forest-200 bg-cream-50 text-forest-600 shadow-sm"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </div>
                )}

                {!isLast && (
                  <div
                    className="flex lg:hidden justify-center -mb-3 mt-3 z-10"
                    aria-hidden="true"
                  >
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-forest-200 bg-white text-forest-600 shadow-sm">
                      <ArrowDown className="h-4 w-4" />
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
