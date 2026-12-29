/**
 * Reference metadata for Live Crop Market Prices & Market Intelligence:
 * - 15 common crops (English & Telugu) mapped to AGMARKNET commodity names
 * - Andhra Pradesh prioritized states & districts
 * - Official Government of India MSP (Marketing Season 2025–26) from PIB releases
 *
 * NOTE: Zero fake live mandi prices are stored here.
 * Live prices come strictly from the backend AGMARKNET / data.gov.in proxy.
 */

export const MARKET_CROPS = [
  { id: 'All', agmarknet: '', en: 'All Crops', te: 'అన్ని పంటలు' },
  { id: 'Paddy', agmarknet: 'Paddy(Dhan)(Common)', en: 'Paddy', te: 'వరి' },
  { id: 'Maize', agmarknet: 'Maize', en: 'Maize', te: 'మొక్కజొన్న' },
  { id: 'Wheat', agmarknet: 'Wheat', en: 'Wheat', te: 'గోధుమ' },
  { id: 'Cotton', agmarknet: 'Cotton', en: 'Cotton', te: 'పత్తి' },
  { id: 'Groundnut', agmarknet: 'Groundnut', en: 'Groundnut', te: 'వేరుశనగ' },
  { id: 'Chilli', agmarknet: 'Chillies', en: 'Chilli', te: 'మిర్చి' },
  { id: 'Tomato', agmarknet: 'Tomato', en: 'Tomato', te: 'టమాటా' },
  { id: 'Onion', agmarknet: 'Onion', en: 'Onion', te: 'ఉల్లి' },
  { id: 'Potato', agmarknet: 'Potato', en: 'Potato', te: 'బంగాళాదుంప' },
  { id: 'Turmeric', agmarknet: 'Turmeric', en: 'Turmeric', te: 'పసుపు' },
  { id: 'Gram', agmarknet: 'Bengal Gram(Gram)(Whole)', en: 'Gram (Chickpea)', te: 'శనగ' },
  { id: 'Green Gram', agmarknet: 'Green Gram (Moong)(Whole)', en: 'Green Gram (Moong)', te: 'పెసర' },
  { id: 'Black Gram', agmarknet: 'Black Gram (Urd Beans)(Whole)', en: 'Black Gram (Urad)', te: 'మినుము' },
  { id: 'Sugarcane', agmarknet: 'Sugarcane', en: 'Sugarcane', te: 'చెరకు' },
  { id: 'Soybean', agmarknet: 'Soyabean', en: 'Soybean', te: 'సోయాబీన్' },
]

export const MARKET_STATES = [
  {
    id: 'Andhra Pradesh',
    en: 'Andhra Pradesh',
    te: 'ఆంధ్రప్రదేశ్',
    districts: [
      'All',
      'Guntur',
      'Krishna',
      'Kurnool',
      'Anantapur',
      'Chittoor',
      'East Godavari',
      'West Godavari',
      'Nellore',
      'Prakasam',
      'Kadapa',
      'Visakhapatnam',
      'Srikakulam',
      'Vizianagaram',
    ],
  },
  {
    id: 'Telangana',
    en: 'Telangana',
    te: 'తెలంగాణ',
    districts: ['All', 'Warangal', 'Khammam', 'Nizamabad', 'Karimnagar', 'Nalgonda', 'Mahbubnagar', 'Hyderabad'],
  },
  {
    id: 'Maharashtra',
    en: 'Maharashtra',
    te: 'మహారాష్ట్ర',
    districts: ['All', 'Nashik', 'Pune', 'Nagpur', 'Jalgaon', 'Amravati'],
  },
  {
    id: 'Karnataka',
    en: 'Karnataka',
    te: 'కర్ణాటక',
    districts: ['All', 'Dharwad', 'Raichur', 'Kolar', 'Bellary', 'Mysore'],
  },
  {
    id: 'Tamil Nadu',
    en: 'Tamil Nadu',
    te: 'తమిళనాడు',
    districts: ['All', 'Coimbatore', 'Madurai', 'Thanjavur', 'Salem', 'Erode'],
  },
  {
    id: 'Madhya Pradesh',
    en: 'Madhya Pradesh',
    te: 'మధ్యప్రదేశ్',
    districts: ['All', 'Indore', 'Ujjain', 'Bhopal', 'Sehore'],
  },
  {
    id: 'All',
    en: 'All States (India)',
    te: 'అన్ని రాష్ట్రాలు',
    districts: ['All'],
  },
]

/**
 * Official Government of India Minimum Support Prices (MSP)
 * Source: Press Information Bureau (PIB) / Ministry of Agriculture & Farmers Welfare
 */
export const OFFICIAL_MSP_LIST = [
  { crop: { en: 'Paddy (Common)', te: 'వరి (సాధారణ)' }, season: 'Kharif 2025–26', msp: 2369, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: "Paddy (Grade 'A')", te: "వరి (గ్రేడ్ 'A')" }, season: 'Kharif 2025–26', msp: 2389, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Maize', te: 'మొక్కజొన్న' }, season: 'Kharif 2025–26', msp: 2400, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Groundnut', te: 'వేరుశనగ' }, season: 'Kharif 2025–26', msp: 7263, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Soybean (Yellow)', te: 'సోయాబీన్ (పసుపు)' }, season: 'Kharif 2025–26', msp: 5328, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Cotton (Medium Staple)', te: 'పత్తి (మధ్యస్థ రకం)' }, season: 'Kharif 2025–26', msp: 7710, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Cotton (Long Staple)', te: 'పత్తి (పొడవు రకం)' }, season: 'Kharif 2025–26', msp: 8110, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Green Gram (Moong)', te: 'పెసర' }, season: 'Kharif 2025–26', msp: 8768, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Black Gram (Urad)', te: 'మినుము' }, season: 'Kharif 2025–26', msp: 7800, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Tur / Red Gram (Arhar)', te: 'కంది' }, season: 'Kharif 2025–26', msp: 8000, year: '2025', source: 'https://www.pib.gov.in', sourceLabel: 'PIB (CCEA)' },
  { crop: { en: 'Wheat', te: 'గోధుమ' }, season: 'Rabi 2025–26', msp: 2425, year: '2024–25', source: 'https://desagri.gov.in', sourceLabel: 'DES / MoAFW' },
  { crop: { en: 'Gram (Chana)', te: 'శనగ' }, season: 'Rabi 2025–26', msp: 5650, year: '2024–25', source: 'https://desagri.gov.in', sourceLabel: 'DES / MoAFW' },
  { crop: { en: 'Rapeseed & Mustard', te: 'ఆవాలు' }, season: 'Rabi 2025–26', msp: 5950, year: '2024–25', source: 'https://desagri.gov.in', sourceLabel: 'DES / MoAFW' },
  { crop: { en: 'Lentil (Masur)', te: 'మసూర్ పప్పు' }, season: 'Rabi 2025–26', msp: 6700, year: '2024–25', source: 'https://desagri.gov.in', sourceLabel: 'DES / MoAFW' },
]

export const SELLING_VOICE_PROMPTS = {
  en: [
    "What is today's paddy price?",
    'Which mandi offers a better price for chilli?',
    'What is the current groundnut market rate?',
    'Compare tomato prices in nearby markets.',
    'What was the price last week?',
  ],
  te: [
    'ఈరోజు వరి మార్కెట్ ధర ఎంత ఉంది?',
    'మిర్చికి ఏ మండీలో మంచి ధర ఉంది?',
    'ప్రస్తుతం వేరుశనగ మార్కెట్ ధర ఎంత?',
    'సమీప మార్కెట్లలో టమాటా ధరలను పోల్చండి.',
    'గత వారం ధర ఎలా ఉంది?',
  ],
}
