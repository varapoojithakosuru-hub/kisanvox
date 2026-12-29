import { useEffect, useState } from 'react'
import { Info, Mic, MicOff, MessageSquareQuote, X } from 'lucide-react'
import LanguageToggle from './LanguageToggle'

/**
 * Interactive Voice UI Preview Modal.
 * Explicitly transparent: does NOT record audio, does NOT call any backend,
 * and NEVER generates fake AI responses. It previews the intended voice-first
 * interface and example farmer prompts.
 */
export default function VoiceModal({ isOpen, onClose, t, language, onLanguageChange }) {
  const [isAnimating, setIsAnimating] = useState(false)
  const [selectedExample, setSelectedExample] = useState(null)

  useEffect(() => {
    if (!isOpen) {
      setIsAnimating(false)
      setSelectedExample(null)
      return
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-cream-300 bg-cream-50 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-harvest-200 bg-harvest-100 px-3 py-1 text-[11px] font-bold text-harvest-600">
            <span className="h-2 w-2 rounded-full bg-harvest-500" aria-hidden="true" />
            {t.voiceModal.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream-300 bg-white text-forest-700 transition-colors hover:bg-forest-50"
            aria-label={t.voiceModal.closeLabel}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2
              id="voice-modal-title"
              className="font-display text-2xl font-extrabold text-forest-900"
            >
              {t.voiceModal.title}
            </h2>
            <p className="text-sm text-forest-700/80 max-w-md">
              {t.voiceModal.subtitle}
            </p>
          </div>
          <LanguageToggle language={language} onChange={onLanguageChange} />
        </div>

        <div className="mt-6 flex flex-col items-center justify-center rounded-3xl border border-forest-100 bg-white px-6 py-8 shadow-soft">
          <div className="relative flex items-center justify-center">
            {isAnimating && (
              <>
                <span
                  className="absolute h-28 w-28 rounded-full bg-forest-400/25 animate-pulse-ring"
                  aria-hidden="true"
                />
                <span
                  className="absolute h-28 w-28 rounded-full bg-forest-300/25 animate-pulse-ring"
                  style={{ animationDelay: '0.8s' }}
                  aria-hidden="true"
                />
              </>
            )}

            <button
              type="button"
              onClick={() => setIsAnimating((prev) => !prev)}
              aria-pressed={isAnimating}
              className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full shadow-card transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-forest-300 ${
                isAnimating
                  ? 'bg-forest-600 text-cream-50 scale-105'
                  : 'bg-forest-800 text-cream-50 hover:bg-forest-700'
              }`}
            >
              {isAnimating ? (
                <Mic className="h-9 w-9" />
              ) : (
                <MicOff className="h-9 w-9 opacity-90" />
              )}
            </button>
          </div>

          <div className="mt-5 flex h-7 items-end gap-1.5" aria-hidden="true">
            {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
              <span
                key={bar}
                className={`w-1.5 rounded-full transition-all duration-300 ${
                  isAnimating
                    ? `h-7 bg-forest-500 animate-wave wave-delay-${bar}`
                    : 'h-2 bg-cream-300'
                }`}
              />
            ))}
          </div>

          <p className="mt-3 text-center text-xs font-semibold text-forest-700">
            {isAnimating ? t.voiceModal.activeLabel : t.voiceModal.idleLabel}
          </p>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-cream-300 bg-cream-100 p-3.5 text-xs leading-relaxed text-forest-800">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
          <span>{t.voiceModal.disclaimerBox}</span>
        </div>

        <div className="mt-6">
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-600 mb-3">
            <MessageSquareQuote className="h-4 w-4" />
            <span>{t.voiceModal.examplesTitle}</span>
          </h3>

          <div className="grid gap-2 sm:grid-cols-2">
            {t.voiceModal.examples.map((question, idx) => {
              const isSelected = selectedExample === idx
              return (
                <button
                  key={question}
                  type="button"
                  onClick={() => setSelectedExample(idx)}
                  className={`rounded-2xl border p-3 text-left text-xs leading-relaxed transition-all ${
                    isSelected
                      ? 'border-forest-500 bg-forest-50 font-semibold text-forest-900 shadow-sm'
                      : 'border-cream-300 bg-white text-forest-700 hover:border-forest-300 hover:bg-forest-50/40'
                  }`}
                >
                  “{question}”
                </button>
              )
            })}
          </div>

          {selectedExample !== null && (
            <div className="mt-3 rounded-2xl border border-forest-200 bg-forest-50/80 p-3.5 text-xs leading-relaxed text-forest-800">
              {t.voiceModal.exampleSelectedNote}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
