/**
 * Live weather service powered by Open-Meteo (free, no API key required).
 * Never returns fake or mock weather data — errors are surfaced honestly.
 */

const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

const WEATHER_CODE_LABELS = {
  0: { en: 'Clear sky', te: 'నిర్మలమైన ఆకాశం', kind: 'sun' },
  1: { en: 'Mainly clear', te: 'ఎక్కువగా నిర్మలం', kind: 'sun' },
  2: { en: 'Partly cloudy', te: 'పాక్షిక మేఘావృతం', kind: 'cloud' },
  3: { en: 'Overcast', te: 'దట్టమైన మేఘాలు', kind: 'cloud' },
  45: { en: 'Foggy', te: 'పొగమంచు', kind: 'cloud' },
  48: { en: 'Rime fog', te: 'దట్టమైన పొగమంచు', kind: 'cloud' },
  51: { en: 'Light drizzle', te: 'తేలికపాటి జల్లు', kind: 'rain' },
  53: { en: 'Moderate drizzle', te: 'మోస్తరు జల్లు', kind: 'rain' },
  55: { en: 'Dense drizzle', te: 'భారీ జల్లు', kind: 'rain' },
  61: { en: 'Light rain', te: 'తేలికపాటి వర్షం', kind: 'rain' },
  63: { en: 'Moderate rain', te: 'మోస్తరు వర్షం', kind: 'rain' },
  65: { en: 'Heavy rain', te: 'భారీ వర్షం', kind: 'rain' },
  71: { en: 'Light snow', te: 'తేలికపాటి మంచు', kind: 'cloud' },
  80: { en: 'Rain showers', te: 'వర్షపు జల్లులు', kind: 'rain' },
  81: { en: 'Heavy showers', te: 'భారీ జల్లులు', kind: 'rain' },
  82: { en: 'Violent showers', te: 'తీవ్రమైన వర్షపు జల్లులు', kind: 'storm' },
  95: { en: 'Thunderstorm', te: 'ఉరుములతో వర్షం', kind: 'storm' },
  96: { en: 'Thunderstorm & hail', te: 'వడగళ్ల వర్షం', kind: 'storm' },
  99: { en: 'Severe thunderstorm', te: 'తీవ్ర తుఫాను వర్షం', kind: 'storm' },
}

export function describeWeatherCode(code) {
  return WEATHER_CODE_LABELS[code] || {
    en: 'Variable weather',
    te: 'మారుతున్న వాతావరణం',
    kind: 'cloud',
  }
}

export async function geocodeLocation(query) {
  const clean = query.trim()
  if (!clean) {
    throw new Error('Please enter a village, town, or district name.')
  }

  const url = `${GEOCODE_URL}?name=${encodeURIComponent(clean)}&count=5&language=en&format=json`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error('Could not reach the location search service. Please try again.')
  }

  const data = await res.json()
  if (!data.results || data.results.length === 0) {
    throw new Error(`No location found for "${clean}". Try a nearby town or district name.`)
  }

  // Prefer India results when available
  const indiaMatch = data.results.find((r) => r.country_code === 'IN')
  const picked = indiaMatch || data.results[0]

  return {
    name: picked.name,
    admin1: picked.admin1 || '',
    country: picked.country || '',
    latitude: picked.latitude,
    longitude: picked.longitude,
  }
}

export async function fetchWeatherByCoords({ latitude, longitude, name, admin1 = '', country = '' }) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max',
    timezone: 'auto',
    forecast_days: '5',
  })

  const res = await fetch(`${FORECAST_URL}?${params.toString()}`)
  if (!res.ok) {
    throw new Error('Unable to load live weather forecast right now. Please retry.')
  }

  const data = await res.json()
  if (!data.current || !data.daily) {
    throw new Error('Incomplete weather data received. Please try again.')
  }

  const days = data.daily.time.map((dateStr, i) => ({
    date: dateStr,
    weatherCode: data.daily.weather_code[i],
    tempMax: data.daily.temperature_2m_max[i],
    tempMin: data.daily.temperature_2m_min[i],
    rainSum: data.daily.precipitation_sum[i] ?? 0,
    rainChance: data.daily.precipitation_probability_max?.[i] ?? 0,
    windMax: data.daily.wind_speed_10m_max?.[i] ?? 0,
  }))

  return {
    location: {
      name: name || `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
      admin1,
      country,
      latitude,
      longitude,
      timezone: data.timezone || 'local',
    },
    fetchedAt: new Date().toISOString(),
    current: {
      temp: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      precipitation: data.current.precipitation ?? 0,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
    },
    daily: days,
  }
}

/**
 * Generates transparent, rule-based farming advisories and precautions
 * strictly derived from the real fetched Open-Meteo weather values.
 */
export function buildWeatherAdvice(weather, lang = 'en') {
  const isTe = lang === 'te'
  const c = weather.current
  const today = weather.daily[0] || {}
  const tomorrow = weather.daily[1] || {}

  const rainSoon = (today.rainChance ?? 0) >= 50 || (tomorrow.rainChance ?? 0) >= 50 || c.precipitation > 0
  const heavyRain = (today.rainSum ?? 0) >= 15 || (tomorrow.rainSum ?? 0) >= 15
  const highWind = c.windSpeed >= 20 || (today.windMax ?? 0) >= 25
  const highHeat = c.temp >= 36 || (today.tempMax ?? 0) >= 38
  const highHumidity = c.humidity >= 80
  const coolNight = (today.tempMin ?? 20) <= 14

  const alerts = []
  const farmingTips = []
  const sprayPrecautions = []
  const fertilizerPrecautions = []

  // Alerts
  if (heavyRain) {
    alerts.push({
      level: 'warn',
      title: isTe ? 'భారీ వర్ష సూచన హెచ్చరిక' : 'Heavy Rain Alert',
      text: isTe
        ? 'రాబోయే 48 గంటల్లో భారీ వర్షం పడే అవకాశం ఉంది. పొలాల్లో నీరు నిల్వ ఉండకుండా మురుగు కాల్వలను శుభ్రం చేసుకోండి.'
        : 'Significant rainfall is forecast within the next 48 hours. Clear field drainage channels to prevent waterlogging, especially in gram and vegetable plots.',
    })
  } else if (rainSoon) {
    alerts.push({
      level: 'info',
      title: isTe ? 'వర్షం పడే అవకాశం ఉంది' : 'Rain Likely Soon',
      text: isTe
        ? 'వర్ష సూచన ఎక్కువగా ఉంది. కోసిన పంటను సురక్షితంగా కప్పి ఉంచండి మరియు అనవసర నీటిపారుదలను వాయిదా వేయండి.'
        : 'Rain probability is elevated. Cover harvested produce safely and pause unnecessary irrigation.',
    })
  }

  if (highHeat) {
    alerts.push({
      level: 'warn',
      title: isTe ? 'అధిక ఉష్ణోగ్రత హెచ్చరిక' : 'High Temperature Stress',
      text: isTe
        ? 'ఎండ తీవ్రత ఎక్కువగా ఉంది. తేలికపాటి నీటిపారుదలను ఉదయం లేదా సాయంత్రం మాత్రమే ఇవ్వండి.'
        : 'High daytime heat can stress flowering crops. Prefer light irrigation during early morning or evening hours.',
    })
  }

  if (highWind) {
    alerts.push({
      level: 'warn',
      title: isTe ? 'వేగవంతమైన గాలులు' : 'Strong Wind Advisory',
      text: isTe
        ? 'గాలి వేగం ఎక్కువగా ఉన్నందున పురుగుమందుల పిచికారీని వాయిదా వేయండి.'
        : 'High wind speeds increase spray drift and reduce effectiveness. Delay foliar spraying until wind calms.',
    })
  }

  if (highHumidity) {
    alerts.push({
      level: 'info',
      title: isTe ? 'అధిక తేమ — తెగుళ్ల పర్యవేక్షణ' : 'High Humidity — Disease Watch',
      text: isTe
        ? 'గాలిలో తేమ ఎక్కువగా ఉన్నందున శనగ మరియు ఆకు కూరల పంటల్లో ఫంగస్ తెగుళ్లను గమనించండి.'
        : 'High humidity can encourage fungal diseases such as blight and mildew. Inspect crop leaves closely.',
    })
  }

  if (alerts.length === 0) {
    alerts.push({
      level: 'good',
      title: isTe ? 'అనుకూలమైన వాతావరణం' : 'Favorable Field Conditions',
      text: isTe
        ? 'ప్రస్తుతం తీవ్రమైన వాతావరణ హెచ్చరికలు లేవు. సాధారణ పంట పనులను కొనసాగించవచ్చు.'
        : 'No severe weather triggers detected right now. Normal field scouting and maintenance can continue.',
    })
  }

  // General Farming Suggestions
  if (rainSoon) {
    farmingTips.push(
      isTe
        ? 'నీటిపారుదలను తాత్కాలికంగా ఆపి, సహజ వర్షపు నీటిని సద్వినియోగం చేసుకోండి.'
        : 'Hold off scheduled irrigation to conserve water and avoid soggy root zones.'
    )
  } else if (highHeat) {
    farmingTips.push(
      isTe
        ? 'మట్టి తేమను కాపాడుకోవడానికి మల్చింగ్ (ఎండు ఆకులు/గడ్డి కప్పడం) వాడండి.'
        : 'Use organic mulching to retain soil moisture and protect young roots from heat.'
    )
  } else {
    farmingTips.push(
      isTe
        ? 'ఉదయం పూట పొలంలో తిరిగి ఆకుల్లో చీడపీడల సంకేతాలను పరిశీలించండి.'
        : 'Good window for morning field scouting, weeding, and monitoring crop health.'
    )
  }

  if (coolNight) {
    farmingTips.push(
      isTe
        ? 'రాత్రిపూట చలిగా ఉన్నందున శనగ వంటి రబీ పంటలకు పొద్దున్నే మంచు ప్రభావాన్ని గమనించండి.'
        : 'Cool nights favor rabi crops like gram, though early morning dew can encourage fungal spots.'
    )
  }

  // Pesticide Precautions
  if (rainSoon) {
    sprayPrecautions.push(
      isTe
        ? 'వర్షానికి ముందు పిచికారీ చేయవద్దు — మందు వర్షపు నీటిలో కరిగిపోయి వృథా అవుతుంది.'
        : 'Avoid pesticide spraying before rain, as wash-off wastes input and reduces pest control.'
    )
  }
  if (highWind) {
    sprayPrecautions.push(
      isTe
        ? 'గాలి ఎక్కువగా ఉన్నప్పుడు పిచికారీ చేస్తే పక్క పొలాలకు మందు చెదిరే ప్రమాదం ఉంటుంది.'
        : 'Avoid spraying in windy conditions to prevent chemical drift onto nearby crops or water sources.'
    )
  }
  if (highHeat) {
    sprayPrecautions.push(
      isTe
        ? 'మధ్యాహ్నం ఎండలో పిచికారీ చేయవద్దు — చల్లని ఉదయం లేదా సాయంత్రం సమయాలను ఎంచుకోండి.'
        : 'Do not spray during peak afternoon heat to avoid leaf scorch and evaporation; use calm morning/evening hours.'
    )
  }
  if (sprayPrecautions.length === 0) {
    sprayPrecautions.push(
      isTe
        ? 'ప్రస్తుతం గాలి మరియు వర్ష పరిస్థితులు అనుకూలంగా ఉన్నాయి. పిచికారీ చేసేటప్పుడు ఎల్లప్పుడూ మాస్క్, గ్లౌజులు ధరించి లేబుల్ సూచనలను పాటించండి.'
        : 'Weather conditions look suitable if spraying is needed. Always wear protective gear and follow the official product label.'
    )
  }

  // Fertilizer Precautions
  if (heavyRain) {
    fertilizerPrecautions.push(
      isTe
        ? 'భారీ వర్షానికి ముందు యూరియా లేదా పైపాటు ఎరువులు వేయవద్దు — పోషకాలు కొట్టుకుపోతాయి.'
        : 'Postpone top-dressing fertilizers before heavy rain to prevent nutrient runoff and leaching.'
    )
  } else if (rainSoon) {
    fertilizerPrecautions.push(
      isTe
        ? 'పైపాటు ఎరువులను వర్షం తగ్గిన తర్వాత తగిన మట్టి తేమ ఉన్నప్పుడు మాత్రమే వేయండి.'
        : 'Wait until heavy showers pass and soil is moist (not flooded) before applying surface fertilizers.'
    )
  }
  if (highHeat && !rainSoon) {
    fertilizerPrecautions.push(
      isTe
        ? 'వేడి ఎక్కువగా ఉన్నప్పుడు పొడి మట్టిపై ఎరువులు వేయకుండా సాయంత్రం వేళ తేమ ఉన్నప్పుడు వేయండి.'
        : 'Avoid broadcasting urea on dry, hot soil during midday; apply during cooler hours when soil has moisture.'
    )
  }
  if (fertilizerPrecautions.length === 0) {
    fertilizerPrecautions.push(
      isTe
        ? 'మట్టి తేమను చూసి సమతుల్య ఎరువులను వేయండి; ఖచ్చితమైన మోతాదు కోసం సాయిల్ హెల్త్ కార్డ్ ఆధారపడండి.'
        : 'Apply balanced fertilizers onto moist soil and rely on your Soil Health Card for exact field quantities.'
    )
  }

  return { alerts, farmingTips, sprayPrecautions, fertilizerPrecautions }
}
