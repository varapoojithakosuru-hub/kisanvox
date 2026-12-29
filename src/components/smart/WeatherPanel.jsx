import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  Cloud,
  CloudLightning,
  CloudRain,
  Droplets,
  FlaskConical,
  Loader2,
  LocateFixed,
  MapPin,
  Mic,
  RefreshCw,
  Search,
  ShieldCheck,
  Sprout,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react'
import {
  buildWeatherAdvice,
  describeWeatherCode,
  fetchWeatherByCoords,
  geocodeLocation,
} from '../../services/weatherApi'

const QUICK_TOWNS = [
  { name: 'Guntur', te: 'గుంటూరు', latitude: 16.3067, longitude: 80.4365, admin1: 'Andhra Pradesh' },
  { name: 'Warangal', te: 'వరంగల్', latitude: 17.9689, longitude: 79.5941, admin1: 'Telangana' },
  { name: 'Kurnool', te: 'కర్నూలు', latitude: 15.8281, longitude: 78.0373, admin1: 'Andhra Pradesh' },
  { name: 'Hyderabad', te: 'హైదరాబాద్', latitude: 17.385, longitude: 78.4867, admin1: 'Telangana' },
  { name: 'Vijayawada', te: 'విజయవాడ', latitude: 16.5062, longitude: 80.648, admin1: 'Andhra Pradesh' },
]

function WeatherIcon({ kind, className = 'h-6 w-6' }) {
  if (kind === 'sun') return <Sun className={className} />
  if (kind === 'rain') return <CloudRain className={className} />
  if (kind === 'storm') return <CloudLightning className={className} />
  return <Cloud className={className} />
}

/**
 * Real-time Weather-Based Farming Advice panel using Open-Meteo APIs.
 * Never falls back to fake weather numbers — displays loading & error states honestly.
 */
export default function WeatherPanel({ language, onAskVoice }) {
  const isTe = language === 'te'
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [locating, setLocating] = useState(false)

  const loadByCoords = async (coords) => {
    setLoading(true)
    setError('')
    try {
      const result = await fetchWeatherByCoords(coords)
      setWeather(result)
    } catch (err) {
      setError(err.message || (isTe ? 'వాతావరణ సమాచారం లోడ్ కాలేదు.' : 'Failed to load weather data.'))
    } finally {
      setLoading(false)
    }
  }

  // Load initial real weather for Guntur so users immediately see live Open-Meteo data
  useEffect(() => {
    loadByCoords(QUICK_TOWNS[0])
  }, [])

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError('')
    try {
      const place = await geocodeLocation(query)
      const result = await fetchWeatherByCoords(place)
      setWeather(result)
    } catch (err) {
      setError(err.message || (isTe ? 'ప్రాంతం కనుగొనబడలేదు.' : 'Location search failed.'))
    } finally {
      setLoading(false)
    }
  }

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError(
        isTe
          ? 'మీ బ్రౌజర్‌లో GPS లొకేషన్ సపోర్ట్ లేదు. దయచేసి మీ ఊరు పేరు టైప్ చేయండి.'
          : 'Geolocation is not supported in your browser. Please search by town name.'
      )
      return
    }
    setLocating(true)
    setError('')
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        setLocating(false)
        await loadByCoords({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          name: isTe ? 'మీ ప్రస్తుత ప్రాంతం' : 'Your Location',
        })
      },
      () => {
        setLocating(false)
        setError(
          isTe
            ? 'లొకేషన్ అనుమతి నిరాకరించబడింది. దయచేసి మీ పట్టణం లేదా జిల్లా పేరు వెతకండి.'
            : 'Location permission denied. Please search using your town or district name.'
        )
      },
      { timeout: 10000 }
    )
  }

  const advice = weather ? buildWeatherAdvice(weather, language) : null
  const currentMeta = weather ? describeWeatherCode(weather.current.weatherCode) : null

  const formatDay = (dateStr, idx) => {
    if (idx === 0) return isTe ? 'ఈరోజు' : 'Today'
    if (idx === 1) return isTe ? 'రేపు' : 'Tomorrow'
    const d = new Date(`${dateStr}T00:00:00`)
    return d.toLocaleDateString(isTe ? 'te-IN' : 'en-IN', { weekday: 'short', day: 'numeric' })
  }

  return (
    <div className="space-y-6">
      {/* Search Bar & GPS */}
      <div className="rounded-3xl border border-cream-300/80 bg-white p-5 sm:p-6 shadow-soft space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <form onSubmit={handleSearch} className="relative flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-600/70" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isTe
                    ? 'మీ పట్టణం లేదా జిల్లా పేరు నమోదు చేయండి...'
                    : 'Enter your town or district (e.g. Warangal, Kurnool)...'
                }
                className="w-full rounded-full border border-cream-300 bg-cream-50 py-2.5 pl-10 pr-4 text-sm text-forest-900 placeholder:text-forest-600/60 focus:border-forest-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-200"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="rounded-full bg-forest-800 px-5 py-2.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-forest-700 disabled:opacity-50"
            >
              {isTe ? 'వెతకండి' : 'Check'}
            </button>
          </form>

          <button
            type="button"
            onClick={handleUseLocation}
            disabled={locating || loading}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-200 bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-800 transition-colors hover:bg-forest-100 disabled:opacity-50"
          >
            {locating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LocateFixed className="h-4 w-4 text-forest-600" />
            )}
            <span>{isTe ? 'నా లొకేషన్' : 'Use My Location'}</span>
          </button>
        </div>

        {/* Quick Town Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-forest-600 mr-1">
            {isTe ? 'త్వరిత ఎంపిక:' : 'Quick select:'}
          </span>
          {QUICK_TOWNS.map((town) => {
            const active = weather?.location?.name === town.name
            return (
              <button
                key={town.name}
                type="button"
                onClick={() => loadByCoords(town)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-forest-800 text-cream-50'
                    : 'bg-cream-100 text-forest-700 border border-cream-300 hover:bg-forest-50'
                }`}
              >
                {isTe ? town.te : town.name}
              </button>
            )
          })}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center gap-3 rounded-3xl border border-cream-300 bg-white p-12 text-sm font-semibold text-forest-700 shadow-soft">
          <Loader2 className="h-5 w-5 animate-spin text-forest-600" />
          <span>
            {isTe
              ? 'లైవ్ వాతావరణ సమాచారం Open-Meteo నుండి లోడ్ అవుతోంది...'
              : 'Fetching live weather forecast from Open-Meteo...'}
          </span>
        </div>
      )}

      {/* Honest Error State */}
      {!loading && error && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-red-200 bg-red-50/80 p-5 text-sm text-red-900">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
            <div>
              <p className="font-bold">
                {isTe ? 'వాతావరణ సమాచారం పొందలేకపోయాము' : 'Could Not Load Live Weather'}
              </p>
              <p className="mt-0.5 text-xs text-red-800">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => loadByCoords(weather?.location || QUICK_TOWNS[0])}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white border border-red-200 px-4 py-2 text-xs font-semibold text-red-800 hover:bg-red-100"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{isTe ? 'మళ్లీ ప్రయత్నించండి' : 'Retry'}</span>
          </button>
        </div>
      )}

      {/* Live Weather Dashboard */}
      {!loading && weather && advice && (
        <div className="space-y-6">
          {/* Current Conditions Banner */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-forest-800 p-6 sm:p-7 text-cream-50 shadow-card">
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-forest-500/30 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-200">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>
                        {weather.location.name}
                        {weather.location.admin1 ? `, ${weather.location.admin1}` : ''}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] font-medium text-forest-300">
                      {isTe ? 'లైవ్ డేటా · Open-Meteo API' : 'Live Data · Open-Meteo API'}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-700/80 text-harvest-200">
                    <WeatherIcon kind={currentMeta.kind} className="h-6 w-6" />
                  </div>
                </div>

                <div className="flex items-end gap-3">
                  <span className="font-display text-5xl font-extrabold tracking-tight">
                    {Math.round(weather.current.temp)}°C
                  </span>
                  <span className="pb-1.5 text-sm font-semibold text-forest-100">
                    {isTe ? currentMeta.te : currentMeta.en}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-forest-700/80">
                  <div className="rounded-2xl bg-forest-900/50 p-3">
                    <div className="flex items-center gap-1 text-[11px] text-forest-300">
                      <Droplets className="h-3.5 w-3.5" />
                      <span>{isTe ? 'తేమ' : 'Humidity'}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold">{weather.current.humidity}%</p>
                  </div>
                  <div className="rounded-2xl bg-forest-900/50 p-3">
                    <div className="flex items-center gap-1 text-[11px] text-forest-300">
                      <Wind className="h-3.5 w-3.5" />
                      <span>{isTe ? 'గాలి' : 'Wind'}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold">{Math.round(weather.current.windSpeed)} km/h</p>
                  </div>
                  <div className="rounded-2xl bg-forest-900/50 p-3">
                    <div className="flex items-center gap-1 text-[11px] text-forest-300">
                      <Thermometer className="h-3.5 w-3.5" />
                      <span>{isTe ? 'అనిపిస్తుంది' : 'Feels'}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold">{Math.round(weather.current.feelsLike)}°C</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 5-Day Forecast Strip */}
            <div className="lg:col-span-7 rounded-3xl border border-cream-300/90 bg-white p-6 shadow-soft flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="font-display text-lg font-bold text-forest-900">
                  {isTe ? '5 రోజుల వాతావరణ సూచన' : '5-Day Weather Forecast'}
                </h3>
                <button
                  type="button"
                  onClick={() => loadByCoords(weather.location)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-forest-600 hover:text-forest-800"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{isTe ? 'తాజా చేయి' : 'Refresh'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {weather.daily.map((day, idx) => {
                  const meta = describeWeatherCode(day.weatherCode)
                  return (
                    <div
                      key={day.date}
                      className={`rounded-2xl border p-3.5 text-center transition-colors ${
                        idx === 0
                          ? 'border-forest-200 bg-forest-50/70'
                          : 'border-cream-200 bg-cream-50/60'
                      }`}
                    >
                      <p className="text-xs font-bold text-forest-900">
                        {formatDay(day.date, idx)}
                      </p>
                      <div className="my-2.5 flex justify-center text-forest-600">
                        <WeatherIcon kind={meta.kind} className="h-6 w-6" />
                      </div>
                      <p className="text-sm font-extrabold text-forest-900">
                        {Math.round(day.tempMax)}°{' '}
                        <span className="font-medium text-forest-600/80">
                          / {Math.round(day.tempMin)}°
                        </span>
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-forest-700">
                        <Droplets className="h-3 w-3 text-forest-500" />
                        <span>{day.rainChance}%</span>
                      </p>
                    </div>
                  )
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-cream-200 text-xs text-forest-700/80">
                <span>
                  {isTe
                    ? 'నిజమైన Open-Meteo వాతావరణ డేటా ఆధారంగా రూపొందించబడిన సలహాలు.'
                    : 'Farming advice below is generated directly from these live forecast values.'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onAskVoice(
                      `Weather in ${weather.location.name}: ${Math.round(weather.current.temp)}°C, ${weather.current.humidity}% humidity, wind ${Math.round(weather.current.windSpeed)} km/h, today rain chance ${weather.daily[0]?.rainChance ?? 0}%.`
                    )
                  }
                  className="inline-flex items-center gap-1.5 font-bold text-forest-700 hover:text-forest-900"
                >
                  <Mic className="h-3.5 w-3.5" />
                  <span>{isTe ? 'వాయిస్‌లో అడగండి' : 'Ask Voice AI'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Alerts Row */}
          <div className="grid gap-3 md:grid-cols-2">
            {advice.alerts.map((alert) => {
              const style =
                alert.level === 'warn'
                  ? 'border-harvest-200 bg-harvest-100/80 text-forest-900'
                  : alert.level === 'good'
                    ? 'border-forest-200 bg-forest-50 text-forest-900'
                    : 'border-cream-300 bg-white text-forest-900'
              const iconColor =
                alert.level === 'warn'
                  ? 'text-harvest-600'
                  : alert.level === 'good'
                    ? 'text-forest-600'
                    : 'text-forest-700'

              return (
                <div
                  key={alert.title}
                  className={`flex items-start gap-3 rounded-2xl border p-4 shadow-sm ${style}`}
                >
                  {alert.level === 'good' ? (
                    <ShieldCheck className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
                  ) : (
                    <AlertTriangle className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
                  )}
                  <div>
                    <h4 className="font-display text-sm font-bold">{alert.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-forest-800/90">
                      {alert.text}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* 3-Column Farming / Pesticide / Fertilizer Precautions */}
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                  <Sprout className="h-5 w-5" />
                </div>
                <h4 className="font-display text-base font-bold text-forest-900">
                  {isTe ? 'వ్యవసాయ సూచనలు' : 'Farming Advice'}
                </h4>
              </div>
              <ul className="space-y-2">
                {advice.farmingTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-xs leading-relaxed text-forest-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-harvest-100 text-harvest-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h4 className="font-display text-base font-bold text-forest-900">
                  {isTe ? 'పురుగుమందు జాగ్రత్తలు' : 'Spray Precautions'}
                </h4>
              </div>
              <ul className="space-y-2">
                {advice.sprayPrecautions.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-xs leading-relaxed text-forest-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-harvest-500" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-cream-300/90 bg-white p-5 shadow-soft">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <h4 className="font-display text-base font-bold text-forest-900">
                  {isTe ? 'ఎరువుల జాగ్రత్తలు' : 'Fertilizer Precautions'}
                </h4>
              </div>
              <ul className="space-y-2">
                {advice.fertilizerPrecautions.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-xs leading-relaxed text-forest-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
