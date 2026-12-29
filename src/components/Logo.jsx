/**
 * Custom Kissan Vox AI brand logo:
 * Combines a minimal organic leaf silhouette with subtle voice-wave bars
 * inside a rounded deep forest green badge.
 */
export default function Logo({ variant = 'dark', showSubtext = false }) {
  const isLight = variant === 'light'

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-cream-100 text-forest-800'
            : 'bg-forest-800 text-cream-50'
        }`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M19.5 4.5C12.5 4.5 6.5 8.5 5 15.5C4.7 16.9 4.5 18.2 4.5 19.5C5.8 19.5 7.1 19.3 8.5 19C15.5 17.5 19.5 11.5 19.5 4.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.5V12.5"
            stroke={isLight ? '#1F6E43' : '#7EC89B'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12.5 14.5V9.5"
            stroke={isLight ? '#1F6E43' : '#7EC89B'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M15.5 12.2V10.8"
            stroke={isLight ? '#C9922C' : '#DFAA44'}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            isLight ? 'text-cream-50' : 'text-forest-800'
          }`}
        >
          Kissan <span className={isLight ? 'text-forest-300' : 'text-forest-600'}>Vox</span>{' '}
          <span
            className={`text-xs font-bold tracking-wider px-1.5 py-0.5 rounded-md align-middle ml-0.5 ${
              isLight
                ? 'bg-forest-600 text-cream-50'
                : 'bg-forest-50 text-forest-700 border border-forest-200'
            }`}
          >
            AI
          </span>
        </span>
        {showSubtext && (
          <span
            className={`text-[10px] font-medium mt-1 ${
              isLight ? 'text-forest-200' : 'text-forest-600/80'
            }`}
          >
            కిసాన్ వాక్స్ AI
          </span>
        )}
      </div>
    </div>
  )
}
