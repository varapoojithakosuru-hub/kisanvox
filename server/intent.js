// Each phrase is a labelled training sample for a nearest-neighbour classifier.
const examples = {
  weather: [
    'weather forecast', 'rain tomorrow', 'raining today', 'rainfall this week', 'temperature', 'humidity', 'wind speed', 'storm cyclone', 'sunny cloudy', 'monsoon',
    'వాతావరణం ఎలా ఉంటుంది', 'రేపు వర్షం పడుతుందా', 'వాన', 'ఉష్ణోగ్రత', 'గాలి వేగం', 'తుఫాను', 'వర్షాలు', 'ఎండ', 'వర్ష సూచన',
  ],
  mandi_price: [
    'market price', 'prices', 'mandi rates', 'rate per quintal', 'selling price', 'how much per kg', 'quintal', 'mandi', 'msp', 'minimum support price', 'market value',
    'మార్కెట్ ధర', 'మండి ధరలు', 'రేటు ఎంత', 'క్వింటాల్ ఎంత', 'మద్దతు ధర', 'ధరలు', 'ధర', 'మార్కెట్లో ఎంత', 'రేట్లు',
  ],
  crop_advisory: [
    'how to grow', 'planting seeds', 'sowing time', 'when to plant', 'water', 'plant', 'fertilizer', 'fertiliser', 'pests', 'pest control', 'disease', 'yellow leaves', 'yellowing', 'leaf spots', 'irrigation', 'water my crop', 'harvest', 'which crop', 'spray', 'yield', 'crop advice', 'weeds', 'seed treatment', 'cultivate',
    'ఎలా పండించాలి', 'తెగుళ్లు', 'ఎరువులు', 'ఎరువు', 'పురుగులు', 'నీరు పెట్టాలి', 'విత్తనాలు', 'నాటాలి', 'ఆకులు పసుపు', 'పంట సలహా', 'ఏ పంట', 'మందు', 'ఎప్పుడు వేయాలి', 'సాగు చేయాలి', 'విత్తాలి', 'దిగుబడి', 'కోత',
  ],
  general_agriculture: [
    'agriculture', 'organic farming', 'farmer schemes', 'farmers', 'subsidies', 'subsidy', 'loans', 'crop insurance', 'tractor', 'soil health', 'compost', 'farm equipment', 'pm kisan', 'agricultural policy', 'sustainable farming', 'crops',
    'వ్యవసాయం', 'సేంద్రియ వ్యవసాయం', 'రైతు పథకాలు', 'రైతులకు', 'రుణాలు', 'బీమా', 'సబ్సిడీ', 'వ్యవసాయ యంత్రాలు', 'నేల', 'రైతులు', 'పంటలు',
  ],
}

const stopWords = new Set('how to my the a is are of for in what when will it do this today tomorrow i can at on and me please tell much రేపు ఈ రోజు ఎలా ఎంత ఉంటుంది ఎప్పుడు లో కు'.split(' '))
for (const term of ['time', 'week', 'my', 'per', 'minimum', 'support', 'speed', 'value', 'control']) stopWords.add(term)

function features(text) {
  const grams = new Set()
  for (const word of text.toLowerCase().match(/[\p{L}\p{M}]+/gu) || []) {
    if (stopWords.has(word)) continue
    grams.add(word)
    const padded = '^' + word + '$'
    for (let i = 0; i <= padded.length - 3; i++) grams.add('#' + padded.slice(i, i + 3))
  }
  return grams
}

const samples = Object.entries(examples).flatMap(([intent, phrases]) =>
  phrases.map(phrase => ({ intent, terms: features(phrase) })))
const counts = new Map()
for (const { terms } of samples) {
  for (const term of terms) counts.set(term, (counts.get(term) || 0) + 1)
}

// Cosine similarity with inverse document frequency and extra weight for whole words.
function vector(terms) {
  const weights = new Map()
  let sum = 0
  for (const term of terms) {
    if (!counts.has(term)) continue
    const weight = Math.log(samples.length / counts.get(term)) * (term.startsWith('#') ? 1 : 3)
    weights.set(term, weight)
    sum += weight ** 2
  }
  return { weights, norm: Math.sqrt(sum) }
}
const model = samples.map(({ intent, terms }) => ({ intent, ...vector(terms) }))

export function classify(body) {
  const transcript = typeof body?.transcript === 'string' ? body.transcript.trim().normalize() : ''
  if (!transcript || transcript.length > 1000 || !/\p{L}/u.test(transcript)) {
    return { error: 'INVALID_TRANSCRIPT', message: 'Enter a question of up to 1000 characters.' }
  }
  const code = body.languageCode ?? 'unknown'
  const telugu = /\p{Script=Telugu}/u.test(transcript)
  const foreign = /[^\p{Script=Telugu}\p{Script=Latin}\p{Script=Common}\p{Script=Inherited}]/u
  const words = transcript.toLowerCase().match(/[a-z]+/g) || []
  const english = words.some(w => counts.has(w) || stopWords.has(w) ||
    /^(why|where|who|does|did|could|would|should|have|need|help|hello|hi|there|which|about|rice|cotton|paddy|tomato|wheat|maize)$/.test(w))
  if (typeof code !== 'string' || !/^(unknown|(?:te|en)(?:-[a-z]{2})?)$/i.test(code) ||
      foreign.test(transcript) || (!telugu && !english && code === 'unknown')) {
    return { error: 'UNSUPPORTED_LANGUAGE', message: 'Please use Telugu or English.' }
  }
  const language = telugu || /^te\b/i.test(code) ? 'te' : 'en'
  const query = vector(features(transcript))
  let intent = 'unknown'
  let best = 0.24
  for (const sample of model) {
    let dot = 0
    let exact = false
    for (const [term, weight] of sample.weights) {
      if (!query.weights.has(term)) continue
      dot += weight ** 2
      if (!term.startsWith('#')) exact = true
    }
    const score = dot / (query.norm * sample.norm)
    if (score > best && (exact || dot / sample.norm ** 2 > 0.28)) {
      best = score
      intent = sample.intent
    }
  }
  return { transcript, language, intent }
}
