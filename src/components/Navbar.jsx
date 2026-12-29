import { useEffect, useState } from 'react'
import { Menu, Mic, X } from 'lucide-react'
import Logo from './Logo'
import LanguageToggle from './LanguageToggle'

/**
 * Sticky modern navigation bar with scroll-aware glass backdrop,
 * smooth-scroll links, English/Telugu switcher, and mobile drawer.
 */
export default function Navbar({ t, language, onLanguageChange, onStartTalking }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'features', label: t.nav.features },
    { id: 'smart-tools', label: t.nav.smartTools },
    { id: 'schemes', label: t.nav.schemes },
    { id: 'how-it-works', label: t.nav.howItWorks },
    { id: 'about', label: t.nav.about },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18)

      const scrollPos = window.scrollY + 140
      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id)
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id)
          break
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/90 backdrop-blur-md border-b border-cream-300/80 shadow-soft'
          : 'bg-cream-100/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('home')
          }}
          className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 rounded-xl"
          aria-label="Kissan Vox AI Home"
        >
          <Logo showSubtext={t.brandSubtext} />
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-white/80 px-2 py-1.5 border border-cream-300/70 shadow-sm"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(item.id)
                }}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-forest-50 text-forest-800 font-semibold shadow-sm'
                    : 'text-forest-700/80 hover:text-forest-900 hover:bg-cream-100'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageToggle language={language} onChange={onLanguageChange} />

          <button
            type="button"
            onClick={onStartTalking}
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-sm transition-all duration-200 hover:bg-forest-700 hover:shadow-glow active:scale-[0.98]"
          >
            <Mic className="h-4 w-4 text-forest-300" />
            <span>{t.nav.startTalking}</span>
          </button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <LanguageToggle language={language} onChange={onLanguageChange} />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cream-300 bg-white text-forest-800 transition-colors hover:bg-forest-50"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-cream-300/80 bg-cream-50/95 backdrop-blur-md px-4 pt-3 pb-6 shadow-card">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(item.id)
                  }}
                  className={`rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-forest-100/70 text-forest-900 font-semibold'
                      : 'text-forest-700 hover:bg-cream-200/70'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onStartTalking()
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-forest-700"
          >
            <Mic className="h-4 w-4 text-forest-300" />
            <span>{t.nav.startTalking}</span>
          </button>
        </div>
      )}
    </header>
  )
}
