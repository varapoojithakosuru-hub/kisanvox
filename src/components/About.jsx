import { CheckCircle2, Circle, Compass, Eye, HeartHandshake } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const PILLAR_ICONS = [HeartHandshake, Eye, Compass]

/**
 * About section highlighting the project mission, sunrise visual,
 * core design pillars, and transparent hackathon roadmap.
 */
export default function About({ t }) {
  const [sectionRef, isVisible] = useReveal()

  return (
    <section
      id="about"
      className="relative bg-white py-20 sm:py-24 lg:py-28 border-t border-cream-200"
    >
      <div
        ref={sectionRef}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-cream-200/80 rotate-2"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-white shadow-card">
                <img
                  src="/images/about-sunrise.jpg"
                  alt={t.about.imageAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-cream-50/95 px-3.5 py-1.5 text-xs font-semibold text-forest-800 shadow-sm backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-forest-500" aria-hidden="true" />
                    {t.about.stageBadge}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-forest-700 mb-4">
                {t.about.roadmapTitle}
              </h3>
              <ul className="space-y-3.5">
                {t.about.roadmap.map((step) => (
                  <li key={step.phase} className="flex items-start gap-3">
                    {step.done ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-cream-300" />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-forest-600">
                          {step.phase}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                            step.done
                              ? 'bg-forest-100 text-forest-800'
                              : 'bg-white text-forest-600 border border-cream-300'
                          }`}
                        >
                          {step.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-forest-900">
                        {step.label}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center rounded-full bg-forest-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-700 border border-forest-100">
                {t.about.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-forest-900 sm:text-4xl lg:leading-[1.15]">
                {t.about.heading}
              </h2>
              <p className="text-base leading-relaxed text-forest-700/85 sm:text-lg">
                {t.about.storyP1}
              </p>
              <p className="text-base leading-relaxed text-forest-700/85">
                {t.about.storyP2}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {t.about.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] || Compass
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-cream-300/80 bg-cream-50/70 p-5 transition-all duration-300 hover:bg-cream-50 hover:border-forest-200 hover:shadow-soft"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-forest-100 text-forest-700 shadow-sm mb-3.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-forest-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest-700/80">
                      {pillar.desc}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
