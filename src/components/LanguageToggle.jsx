import { Globe } from 'lucide-react'

/**
 * Reusable English / Telugu language segmented toggle.
 */
export default function LanguageToggle({ language, onChange, tone = 'light' }) {
  const isDark = tone === 'dark'

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center rounded-full p-1 text-xs font-semibold transition-colors ${
        isDark
          ? 'bg-forest-900/60 border border-forest-600/50'
          : 'bg-cream-200/80 border border-cream-300'
      }`}
    >
      <span
        className={`pl-2 pr-1.5 ${
          isDark ? 'text-forest-200' : 'text-forest-700/80'
        }`}
        aria-hidden="true"
      >
        <Globe className="h-3.5 w-3.5" />
      </span>

      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`rounded-full px-2.5 py-1 transition-all duration-200 ${
          language === 'en'
            ? isDark
              ? 'bg-cream-100 text-forest-900 shadow-sm'
              : 'bg-forest-800 text-cream-50 shadow-sm'
            : isDark
              ? 'text-forest-200 hover:text-cream-50'
              : 'text-forest-700 hover:text-forest-900'
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => onChange('te')}
        aria-pressed={language === 'te'}
        className={`rounded-full px-2.5 py-1 transition-all duration-200 ${
          language === 'te'
            ? isDark
              ? 'bg-cream-100 text-forest-900 shadow-sm'
              : 'bg-forest-800 text-cream-50 shadow-sm'
            : isDark
              ? 'text-forest-200 hover:text-cream-50'
              : 'text-forest-700 hover:text-forest-900'
        }`}
      >
        తెలుగు
      </button>
    </div>
  )
}

