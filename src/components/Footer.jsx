import { Info } from 'lucide-react'
import Logo from './Logo'
import LanguageToggle from './LanguageToggle'

/**
 * Clean footer with Kissan Vox AI branding, quick navigation links,
 * language switcher, and transparent hackathon prototype disclaimer.
 */
export default function Footer({ t, language, onLanguageChange }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-forest-900 text-cream-100 border-t border-forest-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Logo variant="light" showSubtext={t.brandSubtext} />
            <p className="text-sm font-semibold text-forest-300">
              {t.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-forest-200/80">
              {t.footer.description}
            </p>
            <div className="pt-2">
              <LanguageToggle
                language={language}
                onChange={onLanguageChange}
                tone="dark"
              />
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-cream-50">
              {t.footer.navTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-forest-200/85">
              {[
                { id: 'home', label: t.nav.home },
                { id: 'features', label: t.nav.features },
                { id: 'smart-tools', label: t.nav.smartTools },
                { id: 'schemes', label: t.nav.schemes },
                { id: 'how-it-works', label: t.nav.howItWorks },
                { id: 'about', label: t.nav.about },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(link.id)
                    }}
                    className="transition-colors hover:text-cream-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-cream-50">
              {t.footer.projectTitle}
            </h3>
            <div className="flex items-start gap-2.5 rounded-2xl border border-forest-700 bg-forest-800/70 p-4 text-xs leading-relaxed text-forest-100/90">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-harvest-400" />
              <span>{t.footer.disclaimer}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-forest-800 pt-7 text-xs text-forest-300/80">
          <p>{t.footer.copyright}</p>
          <p>Agriculture · Agentic AI · Voice Assistance</p>
        </div>
      </div>
    </footer>
  )
}
