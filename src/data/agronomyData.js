/**
 * Curated, farmer-friendly, bilingual (English & Telugu) agronomy reference data
 * for Kissan Vox AI Smart Farming Tools.
 *
 * SAFETY POLICY:
 * - Zero unsupported chemical pesticide or fertilizer dosages.
 * - Always directs farmers to Soil Health Cards, official product labels,
 *   and local Krishi Vigyan Kendra (KVK) / agriculture officers for exact rates.
 */

export const SOIL_TYPES = [
  {
    id: 'black',
    name: { en: 'Black Cotton Soil', te: 'నల్లరేగడి మట్టి' },
    characteristics: {
      en: 'High clay content, holds moisture well, cracks when dry.',
      te: 'తేమను బాగా నిల్వ ఉంచుతుంది; ఎండినప్పుడు పగుళ్లు వస్తాయి.',
    },
    phRange: '7.2 – 8.5',
    moisture: { en: 'High water retention', te: 'అధిక తేమ నిల్వ' },
    crops: [
      {
        name: { en: 'Cotton', te: 'పత్తి' },
        season: { en: 'Kharif', te: 'ఖరీఫ్' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Ensure good drainage during heavy rains to prevent root stress.',
          te: 'భారీ వర్షాల సమయంలో నీరు నిల్వ ఉండకుండా మురుగు కాల్వలు ఏర్పాటు చేయండి.',
        },
      },
      {
        name: { en: 'Gram (Chickpea)', te: 'శనగ' },
        season: { en: 'Rabi', te: 'రబీ' },
        water: 'rainfed',
        waterLabel: { en: 'Low – Moderate', te: 'తక్కువ – మోస్తరు' },
        tip: {
          en: 'Thrives on residual soil moisture; avoid over-irrigation after sowing.',
          te: 'నేలలోని నిల్వ తేమతో బాగా పెరుగుతుంది; అధిక నీటిపారుదల అవసరం లేదు.',
        },
      },
      {
        name: { en: 'Soybean', te: 'సోయాబీన్' },
        season: { en: 'Kharif', te: 'ఖరీఫ్' },
        water: 'rainfed',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Use Rhizobium seed treatment to naturally support soil nitrogen.',
          te: 'నత్రజని పెరుగుదల కోసం రైజోబియం విత్తన శుద్ధి చేసుకోండి.',
        },
      },
      {
        name: { en: 'Turmeric', te: 'పసుపు' },
        season: { en: 'Kharif', te: 'ఖరీఫ్' },
        water: 'canal',
        waterLabel: { en: 'Moderate – High', te: 'మోస్తరు – అధికం' },
        tip: {
          en: 'Raised beds improve aeration and protect rhizomes from rot.',
          te: 'ఎత్తైన బెడ్లపై సాగు చేస్తే దుంప కుళ్ళు ప్రమాదం తగ్గుతుంది.',
        },
      },
    ],
  },
  {
    id: 'red',
    name: { en: 'Red Soil', te: 'ఎర్ర మట్టి' },
    characteristics: {
      en: 'Well-drained, porous, often low in nitrogen and organic matter.',
      te: 'నీరు సులభంగా ఇంకుతుంది; సాధారణంగా నత్రజని మరియు సేంద్రీయ పదార్థం తక్కువగా ఉంటుంది.',
    },
    phRange: '5.5 – 7.0',
    moisture: { en: 'Fast draining', te: 'త్వరగా నీరు ఇంకుతుంది' },
    crops: [
      {
        name: { en: 'Groundnut', te: 'వేరుశనగ' },
        season: { en: 'Kharif / Rabi', te: 'ఖరీఫ్ / రబీ' },
        water: 'rainfed',
        waterLabel: { en: 'Low – Moderate', te: 'తక్కువ – మోస్తరు' },
        tip: {
          en: 'Add well-decomposed FYM before sowing for better pod development.',
          te: 'కాయలు బాగా రావడానికి విత్తడానికి ముందు పశువుల ఎరువు వేయండి.',
        },
      },
      {
        name: { en: 'Red Gram (Pigeon Pea)', te: 'కంది' },
        season: { en: 'Kharif', te: 'ఖరీఫ్' },
        water: 'rainfed',
        waterLabel: { en: 'Low', te: 'తక్కువ' },
        tip: {
          en: 'Ideal for dryland intercropping with groundnut or millets.',
          te: 'వేరుశనగ లేదా చిరుధాన్యాలతో అంతర పంటగా సాగు చేయడానికి అనువైనది.',
        },
      },
      {
        name: { en: 'Chilli', te: 'మిర్చి' },
        season: { en: 'Kharif / Rabi', te: 'ఖరీఫ్ / రబీ' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Drip irrigation helps maintain uniform moisture and reduces leaf curl.',
          te: 'డ్రిప్ నీటిపారుదల వల్ల తేమ సమతుల్యంగా ఉండి ముడత తెగులు తగ్గుతుంది.',
        },
      },
      {
        name: { en: 'Millets (Jowar / Ragi)', te: 'చిరుధాన్యాలు (జొన్న / రాగి)' },
        season: { en: 'Kharif / Rabi', te: 'ఖరీఫ్ / రబీ' },
        water: 'rainfed',
        waterLabel: { en: 'Low', te: 'తక్కువ' },
        tip: {
          en: 'Resilient in dry spells and improves farm income stability.',
          te: 'తక్కువ వర్షపాతాన్ని తట్టుకుని స్థిరమైన దిగుబడిని ఇస్తాయి.',
        },
      },
    ],
  },
  {
    id: 'alluvial',
    name: { en: 'Alluvial Soil', te: 'ఒండ్రు మట్టి' },
    characteristics: {
      en: 'Fertile, river-deposited soil rich in potash with balanced texture.',
      te: 'చాలా సారవంతమైన నదీ తీర మట్టి; పొటాష్ సమృద్ధిగా ఉంటుంది.',
    },
    phRange: '6.5 – 7.8',
    moisture: { en: 'Balanced retention', te: 'సమతుల్య తేమ నిల్వ' },
    crops: [
      {
        name: { en: 'Paddy (Rice)', te: 'వరి' },
        season: { en: 'Kharif / Rabi', te: 'ఖరీఫ్ / రబీ' },
        water: 'canal',
        waterLabel: { en: 'High', te: 'అధికం' },
        tip: {
          en: 'Practice alternate wetting and drying (AWD) to save water.',
          te: 'నీటిని ఆదా చేయడానికి ఆల్టర్నేట్ వెట్టింగ్ అండ్ డ్రయింగ్ పద్ధతిని పాటించండి.',
        },
      },
      {
        name: { en: 'Maize', te: 'మొక్కజొన్న' },
        season: { en: 'Kharif / Rabi', te: 'ఖరీఫ్ / రబీ' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Avoid waterlogging at the seedling and tasseling stages.',
          te: 'మొలక మరియు కంకి దశల్లో పొలంలో నీరు నిల్వ ఉండకుండా చూడండి.',
        },
      },
      {
        name: { en: 'Wheat', te: 'గోధుమ' },
        season: { en: 'Rabi', te: 'రబీ' },
        water: 'canal',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Irrigate timely at the crown root initiation stage for strong roots.',
          te: 'మొదటి కణుపు వేరు దశలో తప్పనిసరిగా నీటిపారుదల ఇవ్వండి.',
        },
      },
      {
        name: { en: 'Vegetables (Tomato / Okra)', te: 'కూరగాయలు (టమాటా / బెండ)' },
        season: { en: 'Year-round', te: 'ఏడాది పొడవునా' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Mulch beds and rotate crops each season to cut soil diseases.',
          te: 'ప్రతి సీజన్‌లో పంట మార్పిడి చేస్తే నేల సంబంధిత తెగుళ్లు తగ్గుతాయి.',
        },
      },
    ],
  },
  {
    id: 'sandy',
    name: { en: 'Sandy Loam Soil', te: 'ఇసుక నేల (దోమ)' },
    characteristics: {
      en: 'Light, warm, easy to till, dries quickly and needs organic matter.',
      te: 'తేలికపాటి నేల, త్వరగా ఎండుతుంది; సేంద్రీయ ఎరువులు చాలా అవసరం.',
    },
    phRange: '6.0 – 7.5',
    moisture: { en: 'Low retention', te: 'తక్కువ తేమ నిల్వ' },
    crops: [
      {
        name: { en: 'Groundnut', te: 'వేరుశనగ' },
        season: { en: 'Kharif / Summer', te: 'ఖరీఫ్ / వేసవి' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Loose texture allows easy peg penetration and clean harvesting.',
          te: 'వదులుగా ఉండే మట్టిలో కాయలు బాగా పెరిగి తవ్వడానికి సులభంగా ఉంటుంది.',
        },
      },
      {
        name: { en: 'Watermelon / Muskmelon', te: 'పుచ్చకాయ / కర్బూజా' },
        season: { en: 'Zaid (Summer)', te: 'వేసవి' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Use drip with plastic/organic mulch to save moisture.',
          te: 'తేమ ఆవిరి కాకుండా డ్రిప్ మరియు మల్చింగ్ వాడటం మంచిది.',
        },
      },
      {
        name: { en: 'Pearl Millet (Bajra)', te: 'సజ్జలు' },
        season: { en: 'Kharif', te: 'ఖరీఫ్' },
        water: 'rainfed',
        waterLabel: { en: 'Low', te: 'తక్కువ' },
        tip: {
          en: 'Performs reliably with low water and timely weeding.',
          te: 'తక్కువ నీటితో మరియు సమయానికి కలుపు తీస్తే మంచి దిగుబడి వస్తుంది.',
        },
      },
    ],
  },
  {
    id: 'clay',
    name: { en: 'Clayey Soil', te: 'బంక మట్టి' },
    characteristics: {
      en: 'Heavy and dense, high nutrient storage, drains slowly.',
      te: 'బరువైన మట్టి, పోషకాలను నిల్వ చేస్తుంది; నీరు నెమ్మదిగా ఇంకుతుంది.',
    },
    phRange: '6.5 – 8.0',
    moisture: { en: 'Very high retention', te: 'చాలా అధిక తేమ నిల్వ' },
    crops: [
      {
        name: { en: 'Paddy (Rice)', te: 'వరి' },
        season: { en: 'Kharif / Rabi', te: 'ఖరీఫ్ / రబీ' },
        water: 'canal',
        waterLabel: { en: 'High', te: 'అధికం' },
        tip: {
          en: 'Holds standing water well; add green manure to keep soil airy.',
          te: 'నీటిని బాగా నిలుపుతుంది; గాలి ఆడటానికి పచ్చిరొట్ట ఎరువు వేయండి.',
        },
      },
      {
        name: { en: 'Sugarcane', te: 'చెరకు' },
        season: { en: 'Annual', te: 'వార్షిక' },
        water: 'canal',
        waterLabel: { en: 'High', te: 'అధికం' },
        tip: {
          en: 'Deep ploughing before planting prevents hardpan compaction.',
          te: 'నాటే ముందు లోతు దుక్కి చేస్తే వేర్లు బాగా విస్తరిస్తాయి.',
        },
      },
      {
        name: { en: 'Gram (Chickpea)', te: 'శనగ' },
        season: { en: 'Rabi', te: 'రబీ' },
        water: 'rainfed',
        waterLabel: { en: 'Low', te: 'తక్కువ' },
        tip: {
          en: 'Avoid excess irrigation in heavy clay to stop wilt and root rot.',
          te: 'బంక మట్టిలో ఎక్కువ నీరు పెడితే వేరు కుళ్ళు మరియు ఎండు తెగులు వస్తాయి.',
        },
      },
    ],
  },
  {
    id: 'loamy',
    name: { en: 'Loamy Soil', te: 'గరప మట్టి (లోమీ నేల)' },
    characteristics: {
      en: 'Ideal balanced mix of sand, silt, and clay; drains well while holding nutrients.',
      te: 'ఇసుక, ఒండ్రు మరియు బంక మట్టి సమపాళ్లలో ఉండి నీరు & పోషకాలను బాగా నిలుపుతుంది.',
    },
    phRange: '6.0 – 7.5',
    moisture: { en: 'Optimal balanced retention', te: 'అత్యుత్తమ సమతుల్య తేమ' },
    crops: [
      {
        name: { en: 'Vegetables (Tomato, Brinjal, Okra)', te: 'కూరగాయలు (టమాటా, వంగ, బెండ)' },
        season: { en: 'Year-round', te: 'ఏడాది పొడవునా' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Raised beds with drip irrigation yield clean, high-grade produce.',
          te: 'ఎత్తైన బెడ్లు మరియు డ్రిప్ సేద్యంతో నాణ్యమైన కూరగాయల దిగుబడి వస్తుంది.',
        },
      },
      {
        name: { en: 'Banana', te: 'అరటి' },
        season: { en: 'Annual', te: 'వార్షిక' },
        water: 'borewell',
        waterLabel: { en: 'High', te: 'అధికం' },
        tip: {
          en: 'Provide windbreak borders and regular compost around suckers.',
          te: 'గాలి నిరోధక వరుసలు మరియు మొక్కల చుట్టూ కంపోస్ట్ వేయండి.',
        },
      },
      {
        name: { en: 'Maize / Sunflower', te: 'మొక్కజొన్న / పొద్దుతిరుగుడు' },
        season: { en: 'Kharif / Rabi', te: 'ఖరీఫ్ / రబీ' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Performs consistently well with timely weeding at 20–35 days.',
          te: '20–35 రోజుల మధ్య కలుపు తీస్తే స్థిరమైన దిగుబడి ఇస్తుంది.',
        },
      },
    ],
  },
  {
    id: 'laterite',
    name: { en: 'Laterite Soil', te: 'లాటరైట్ (మసక) మట్టి' },
    characteristics: {
      en: 'Iron-rich, acidic, porous; thrives with compost and lime management.',
      te: 'ఇనుము ఎక్కువగా ఉండి స్వల్ప ఆమ్లత్వం కలిగిన మట్టి; సేంద్రీయ ఎరువులు మేలు.',
    },
    phRange: '4.5 – 6.2',
    moisture: { en: 'Low – Moderate', te: 'తక్కువ – మోస్తరు' },
    crops: [
      {
        name: { en: 'Cashew', te: 'జీడిమామిడి' },
        season: { en: 'Perennial', te: 'బహువార్షిక' },
        water: 'rainfed',
        waterLabel: { en: 'Low', te: 'తక్కువ' },
        tip: {
          en: 'Ideal for sloping terrains with rainwater harvesting pits.',
          te: 'వాలు నేలల్లో వర్షపు నీటి గుంతలతో బాగా పెరుగుతుంది.',
        },
      },
      {
        name: { en: 'Ginger / Turmeric', te: 'అల్లం / పసుపు' },
        season: { en: 'Kharif', te: 'ఖరీఫ్' },
        water: 'borewell',
        waterLabel: { en: 'Moderate', te: 'మోస్తరు' },
        tip: {
          en: 'Apply green leaf mulch generously to reduce soil erosion.',
          te: 'మట్టి కోతను ఆపడానికి పచ్చి ఆకులతో మల్చింగ్ చేయండి.',
        },
      },
      {
        name: { en: 'Finger Millet (Ragi)', te: 'రాగి' },
        season: { en: 'Kharif', te: 'ఖరీఫ్' },
        water: 'rainfed',
        waterLabel: { en: 'Low', te: 'తక్కువ' },
        tip: {
          en: 'Tolerates mild acidity and boosts soil resilience.',
          te: 'స్వల్ప ఆమ్లత్వాన్ని తట్టుకొని ఆరోగ్యకరమైన దిగుబడి ఇస్తుంది.',
        },
      },
    ],
  },
]

export const FERTILIZER_CROPS = [
  { id: 'gram', name: { en: 'Gram (Chickpea)', te: 'శనగ' } },
  { id: 'paddy', name: { en: 'Paddy (Rice)', te: 'వరి' } },
  { id: 'cotton', name: { en: 'Cotton', te: 'పత్తి' } },
  { id: 'groundnut', name: { en: 'Groundnut', te: 'వేరుశనగ' } },
  { id: 'chilli', name: { en: 'Chilli', te: 'మిర్చి' } },
  { id: 'maize', name: { en: 'Maize', te: 'మొక్కజొన్న' } },
]

export const SOIL_CONDITIONS = [
  { id: 'balanced', name: { en: 'Normal / Unsure (Get Soil Test)', te: 'సాధారణం / పరీక్ష చేయించుకోలేదు' } },
  { id: 'low_n', name: { en: 'Low Nitrogen (Pale Yellow Leaves)', te: 'నత్రజని లోపం (ఆకులు పసుపుగా)' } },
  { id: 'low_p', name: { en: 'Low Phosphorus (Weak Roots)', te: 'భాస్వరం లోపం (వేర్లు బలహీనంగా)' } },
  { id: 'low_k', name: { en: 'Low Potassium (Brown Leaf Edges)', te: 'పొటాషియం లోపం (ఆకు అంచులు గోధుమ రంగులో)' } },
  { id: 'acidic', name: { en: 'Acidic Soil (Low pH)', te: 'ఆమ్ల నేల (తక్కువ pH)' } },
  { id: 'alkaline', name: { en: 'Alkaline / Hard Soil (High pH)', te: 'క్షార / గట్టి నేల (అధిక pH)' } },
]

/**
 * Returns safe, practical fertilizer guidance (name, purpose, timing, application).
 * Intentionally avoids exact kg/acre dosage guesses without a Soil Health Card.
 */
export function getFertilizerRecommendations(cropId, conditionId, lang = 'en') {
  const isTe = lang === 'te'
  const recs = []

  // Crop-specific base organic/bio foundation
  if (cropId === 'gram' || cropId === 'groundnut') {
    recs.push({
      type: isTe ? 'జీవ ఎరువు' : 'Bio-fertilizer',
      name: isTe ? 'రైజోబియం + PSB విత్తన శుద్ధి' : 'Rhizobium + PSB Seed Inoculant',
      purpose: isTe
        ? 'పప్పుధాన్యాల వేర్ల వద్ద గాలిలోని నత్రజనిని సహజంగా నిల్వ చేయడానికి మరియు భాస్వరం అందేందుకు.'
        : 'Helps pulse/legume roots fix natural nitrogen and unlocks soil phosphorus.',
      timing: isTe ? 'విత్తడానికి ముందు' : 'Before sowing (seed treatment)',
      guidance: isTe
        ? 'విత్తనాలకు నీడలో పూత పూసి, పూర్తిగా ఆరిన తర్వాతే విత్తండి. రసాయన శిలీంధ్రనాశనితో కలిపి వాడకండి.'
        : 'Shade-dry treated seeds before sowing. Do not mix directly with chemical fungicides.',
    })
  } else {
    recs.push({
      type: isTe ? 'సేంద్రీయ ఆధారం' : 'Organic Foundation',
      name: isTe ? 'బాగా చివికిన పశువుల ఎరువు (FYM) / వర్మీకంపోస్ట్' : 'Well-Decomposed FYM / Vermicompost',
      purpose: isTe
        ? 'మట్టి నిర్మాణం, తేమ నిల్వ మరియు సూక్ష్మజీవుల పెరుగుదలను మెరుగుపరుస్తుంది.'
        : 'Improves soil structure, moisture holding, and beneficial microbial activity.',
      timing: isTe ? 'చివరి దుక్కిలో' : 'During final land preparation',
      guidance: isTe
        ? 'విత్తడానికి లేదా నాటడానికి ముందే మట్టిలో సమానంగా కలిపి దున్నండి.'
        : 'Spread evenly and incorporate into the soil ahead of sowing or transplanting.',
    })
  }

  // Condition-specific nutrient guidance
  if (conditionId === 'low_n') {
    recs.push({
      type: isTe ? 'నత్రజని పోషకం' : 'Nitrogen Source',
      name: isTe ? 'వేప పూత యూరియా (Neem-Coated Urea) లేదా నానో యూరియా' : 'Neem-Coated Urea or Balanced N Source',
      purpose: isTe
        ? 'ఆకుల పచ్చదనం మరియు మొక్క పెరుగుదలను వేగవంతం చేస్తుంది.'
        : 'Restores leaf greenness and supports healthy vegetative growth.',
      timing: isTe ? 'విడతలవారీగా తేమ ఉన్నప్పుడు' : 'Split application on moist soil',
      guidance: isTe
        ? 'ఒకేసారి కాకుండా విడతలవారీగా వేయండి. అధికంగా వేస్తే చీడపీడలు పెరుగుతాయి. శనగ వంటి పప్పుధాన్యాలకు సాధారణంగా తక్కువ నత్రజని సరిపోతుంది.'
        : 'Apply in splits rather than all at once; excess nitrogen attracts sucking pests. Legumes like gram need only minimal starter nitrogen.',
    })
  } else if (conditionId === 'low_p') {
    recs.push({
      type: isTe ? 'భాస్వరం పోషకం' : 'Phosphorus Source',
      name: isTe ? 'సింగిల్ సూపర్ ఫాస్ఫేట్ (SSP) లేదా DAP + PSB' : 'Single Super Phosphate (SSP) or DAP + PSB',
      purpose: isTe
        ? 'వేర్ల బలమైన అభివృద్ధి, పూత మరియు కాయల ఏర్పాటుకు తోడ్పడుతుంది.'
        : 'Strengthens root systems, flowering, and healthy pod/grain formation.',
      timing: isTe ? 'విత్తే సమయంలో (బేసల్)' : 'Basal placement at sowing',
      guidance: isTe
        ? 'నేల ఉపరితలంపై చల్లకుండా విత్తనానికి పక్కన లోతులో (బేసల్ పద్ధతిలో) వేయండి. SSP వల్ల సల్ఫర్ మరియు కాల్షియం కూడా అందుతాయి.'
        : 'Place near the root zone at sowing rather than broadcasting on top. SSP also adds helpful sulphur and calcium.',
    })
  } else if (conditionId === 'low_k') {
    recs.push({
      type: isTe ? 'పొటాషియం పోషకం' : 'Potassium Source',
      name: isTe ? 'మ్యూరియేట్ ఆఫ్ పొటాష్ (MOP) లేదా పొటాష్-రిచ్ కంపోస్ట్' : 'Muriate of Potash (MOP) or Potash-Rich Compost',
      purpose: isTe
        ? 'కాండం బలం, కరువు తట్టుకునే శక్తి మరియు ధాన్యం/కాయ నాణ్యతను పెంచుతుంది.'
        : 'Improves stem strength, drought tolerance, and grain or fruit quality.',
      timing: isTe ? 'బేసల్ లేదా పూతకు ముందు' : 'Basal or pre-flowering stage',
      guidance: isTe
        ? 'తేమ ఉన్న మట్టిలో మాత్రమే వేయండి; చీడపీడల నిరోధక శక్తిని కూడా మెరుగుపరుస్తుంది.'
        : 'Apply in moist soil to support steady uptake and improve natural stress resistance.',
    })
  } else if (conditionId === 'acidic') {
    recs.push({
      type: isTe ? 'మట్టి దిద్దుబాటు' : 'Soil Amendment',
      name: isTe ? 'వ్యవసాయ సున్నం (Agricultural Lime) / డోలమైట్' : 'Agricultural Lime / Dolomite',
      purpose: isTe
        ? 'మట్టిలోని అధిక ఆమ్లత్వాన్ని తగ్గించి ఇతర ఎరువులు మొక్కలకు అందేలా చేస్తుంది.'
        : 'Gradually balances low soil pH so nutrients become easier for roots to absorb.',
      timing: isTe ? 'విత్తడానికి 2–3 వారాల ముందు' : '2–3 weeks before sowing',
      guidance: isTe
        ? 'తప్పనిసరిగా సాయిల్ టెస్ట్ రిపోర్ట్ ఆధారంగా మాత్రమే సున్నం వాడండి.'
        : 'Only apply after confirming pH with an official soil test report.',
    })
  } else if (conditionId === 'alkaline') {
    recs.push({
      type: isTe ? 'మట్టి దిద్దుబాటు' : 'Soil Amendment',
      name: isTe ? 'జిప్సమ్ (Gypsum) + పచ్చిరొట్ట ఎరువు' : 'Agricultural Gypsum + Green Manure',
      purpose: isTe
        ? 'గట్టి క్షార నేలను మృదువుగా చేసి నీటి ఇంకుడు మరియు వేర్ల పెరుగుదలను పెంచుతుంది.'
        : 'Improves drainage and softens compacted alkaline/sodic soil.',
      timing: isTe ? 'దుక్కి సమయంలో' : 'During land preparation',
      guidance: isTe
        ? 'మట్టి పరీక్ష ఆధారంగా వాడి, ఆ తర్వాత పచ్చిరొట్ట (జీలుగ / జనుము) సాగు చేయడం చాలా మంచిది.'
        : 'Apply based on a soil test and pair with green manure crops like dhaincha or sunn hemp.',
    })
  } else {
    recs.push({
      type: isTe ? 'సమతుల్య పోషణ' : 'Balanced Nutrition',
      name: isTe ? 'NPK సమతుల్య ఎరువు (సాయిల్ హెల్త్ కార్డ్ ఆధారంగా)' : 'Soil-Test-Guided NPK Complex',
      purpose: isTe
        ? 'నత్రజని, భాస్వరం మరియు పొటాషియంలను పంట దశకు అనుగుణంగా అందిస్తుంది.'
        : 'Supplies balanced Nitrogen, Phosphorus, and Potassium aligned to crop stage.',
      timing: isTe ? 'బేసల్ + పూతకు ముందు దశ' : 'Basal + critical growth stage',
      guidance: isTe
        ? 'మట్టి పరీక్ష లేకుండా ఎక్కువ రసాయన ఎరువులు వేయకండి. మీ సాయిల్ హెల్త్ కార్డ్ లేదా KVK సూచనలను పాటించండి.'
        : 'Avoid guessing heavy fertilizer quantities — check your Soil Health Card or nearest KVK for exact field rates.',
    })
  }

  // Crop-specific extra helpful note
  if (cropId === 'cotton' || cropId === 'chilli') {
    recs.push({
      type: isTe ? 'సూక్ష్మ పోషకాలు' : 'Micronutrient Watch',
      name: isTe ? 'జింక్ & బోరాన్ (లోపం ఉంటే మాత్రమే)' : 'Zinc / Boron (Only if Deficiency Confirmed)',
      purpose: isTe
        ? 'పూత రాలకుండా కాపాడటానికి మరియు నాణ్యమైన కాయల అభివృద్ధికి.'
        : 'Supports flowering retention and uniform boll/fruit development.',
      timing: isTe ? 'పూత ప్రారంభ దశ' : 'Early flowering stage',
      guidance: isTe
        ? 'లోపం నిర్ధారణ అయిన తర్వాతే వ్యవసాయ అధికారి సూచించిన విధంగా పిచికారీ చేయండి.'
        : 'Use only when deficiency is confirmed, following official label guidance or an agronomist.',
    })
  } else if (cropId === 'paddy' || cropId === 'maize') {
    recs.push({
      type: isTe ? 'ఆకుపచ్చ ఎరువు' : 'Green Manure Boost',
      name: isTe ? 'జీలుగ (Dhaincha) / జనుము' : 'Green Manure (Dhaincha / Sunn Hemp)',
      purpose: isTe
        ? 'సహజంగా నత్రజనిని పెంచి రసాయన ఎరువుల ఖర్చును తగ్గిస్తుంది.'
        : 'Naturally enriches soil nitrogen and reduces dependence on synthetic fertilizer.',
      timing: isTe ? 'నాటడానికి 4–6 వారాల ముందు' : '4–6 weeks prior to planting',
      guidance: isTe
        ? 'పూతకు ముందే మట్టిలో కలిపి దున్నండి; ఆ తర్వాత నీటిపారుదల ఇస్తే త్వరగా కుళ్ళుతుంది.'
        : 'Plough into moist soil before flowering so biomass decomposes smoothly.',
    })
  } else if (cropId === 'groundnut') {
    recs.push({
      type: isTe ? 'కాయ అభివృద్ధి' : 'Pod Development Support',
      name: isTe ? 'కాల్షియం & సల్ఫర్ (జిప్సమ్ రూపంలో)' : 'Calcium & Sulphur (via Gypsum)',
      purpose: isTe
        ? 'కాయలు గట్టిగా, నిండుగా తయారవడానికి మరియు నూనె శాతం పెరగడానికి సహాయపడుతుంది.'
        : 'Helps fill pods properly and supports healthy oil content.',
      timing: isTe ? 'పూత / ఊడలు దిగే దశ' : 'Flowering / pegging stage',
      guidance: isTe
        ? 'తేమ ఉన్న మట్టిలో మాత్రమే వేయండి; ఖచ్చితమైన మోతాదు కోసం స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి.'
        : 'Apply when soil is moist; consult your local agriculture officer for exact field rate.',
    })
  }

  return recs
}

export const PEST_LIST = [
  {
    id: 'bph',
    crop: 'paddy',
    cropLabel: { en: 'Paddy (Rice)', te: 'వరి' },
    name: { en: 'Brown Planthopper (BPH)', te: 'సుడిదోమ (బ్రౌన్ ప్లాంట్ హాపర్)' },
    symptoms: {
      en: 'Circular patches of yellowing and drying plants ("hopper burn") starting from the base of tillers.',
      te: 'వరి మొక్కల మొదళ్ల వద్ద గోధుమ రంగు పురుగులు కనిపించి, పొలం వృత్తాకారంలో ఎండిపోతుంది.',
    },
    treatment: {
      en: 'Drain standing water briefly, avoid excess nitrogen fertilizer, keep field alleys open for airflow, and consult your KVK before using any approved selective insecticide.',
      te: 'నీటిని తాత్కాలికంగా తీసివేయండి, అధిక నత్రజని వాడకం ఆపండి, గాలి ఆడేలా కాలిబాటలు తీయండి మరియు అవసరమైతే KVK సూచించిన మందులనే వాడండి.',
    },
    organic: {
      en: 'Encourage natural spiders and mirid bugs; avoid broad-spectrum sprays early in the season.',
      te: 'మిత్ర పురుగులను (సాలెపురుగులు) కాపాడుకోండి; ప్రారంభ దశలో అనవసర పిచికారీలు నివారించండి.',
    },
  },
  {
    id: 'bollworm',
    crop: 'cotton',
    cropLabel: { en: 'Cotton', te: 'పత్తి' },
    name: { en: 'Pink Bollworm', te: 'గులాబీ రంగు పురుగు' },
    symptoms: {
      en: 'Rosette-shaped flowers, tiny entry holes in bolls, and damaged cotton lint inside.',
      te: 'పూలు గులాబీ మొగ్గలా మూసుకుపోయి, కాయలపై చిన్న రంధ్రాలు ఏర్పడి పత్తి దెబ్బతింటుంది.',
    },
    treatment: {
      en: 'Install pheromone traps for monitoring, destroy infested fallen bolls, avoid extending the crop beyond season, and seek agriculture officer guidance for approved interventions.',
      te: 'పురుగుల ఉనికిని గుర్తించడానికి లింగాకర్షక బుట్టలు పెట్టండి, రాలిన కాయలను నాశనం చేయండి మరియు అధికారుల సూచన మేరకే చర్యలు తీసుకోండి.',
    },
    organic: {
      en: 'Neem-based preventive sprays during early flowering and strict crop rotation after harvest.',
      te: 'పూత దశలో వేప ఆధారిత నివారణ పిచికారీ మరియు కోత తర్వాత పంట మార్పిడి.',
    },
  },
  {
    id: 'thrips',
    crop: 'chilli',
    cropLabel: { en: 'Chilli', te: 'మిర్చి' },
    name: { en: 'Thrips (Leaf Curl)', te: 'తామర పురుగులు (ముడత తెగులు)' },
    symptoms: {
      en: 'Young leaves curl upward like boats, turn pale or silvery underneath, and plant growth slows.',
      te: 'లేత ఆకులు పడవలా పైకి ముడుచుకుని, ఆకుల అడుగు భాగం మెరుస్తూ మొక్క ఎదుగుదల ఆగిపోతుంది.',
    },
    treatment: {
      en: 'Use blue sticky traps to track thrips, maintain clean field bunds free of weeds, and consult KVK for approved management if infestation crosses threshold.',
      te: 'నీలం రంగు జిగురు అట్టలు పెట్టండి, గట్లపై కలుపు లేకుండా శుభ్రంగా ఉంచండి; పురుగుల సంఖ్య పెరిగితే KVK సలహా తీసుకోండి.',
    },
    organic: {
      en: 'Spray cold-pressed neem-based botanical formulations during calm evening hours.',
      te: 'చల్లని సాయంత్రం వేళ వేప నూనె ఆధారిత జీవ నివారణను వాడవచ్చు.',
    },
  },
  {
    id: 'tikka',
    crop: 'groundnut',
    cropLabel: { en: 'Groundnut', te: 'వేరుశనగ' },
    name: { en: 'Tikka Leaf Spot', te: 'టిక్కా ఆకు మచ్చ తెగులు' },
    symptoms: {
      en: 'Dark brown circular spots surrounded by yellow halos on older leaves, leading to premature leaf fall.',
      te: 'ముదురు ఆకులపై పసుపు వలయంతో కూడిన గోధుమ మచ్చలు వచ్చి ఆకులు త్వరగా రాలిపోతాయి.',
    },
    treatment: {
      en: 'Remove crop residue after harvest, rotate with non-legume crops, and apply government-recommended fungicides only after confirming severity with an agronomist.',
      te: 'కోత తర్వాత పంట అవశేషాలను తొలగించండి, పంట మార్పిడి చేయండి మరియు తీవ్రతను బట్టి అధికారుల సూచన మేరకే శిలీంధ్రనాశనిని వాడండి.',
    },
    organic: {
      en: 'Use tolerant seed varieties and Trichoderma-based soil/seed enrichment.',
      te: 'తెగులును తట్టుకునే విత్తనాలు మరియు ట్రైకోడెర్మా వాడండి.',
    },
  },
  {
    id: 'faw',
    crop: 'maize',
    cropLabel: { en: 'Maize', te: 'మొక్కజొన్న' },
    name: { en: 'Fall Armyworm (FAW)', te: 'కత్తెర పురుగు (ఫాల్ ఆర్మీవార్మ్)' },
    symptoms: {
      en: 'Window-pane chewed leaves, ragged holes in the central whorl, and sawdust-like frass.',
      te: 'సుడి ఆకులపై రంధ్రాలు ఏర్పడి, రంపపు పొట్టు లాంటి విసర్జన కనిపిస్తుంది.',
    },
    treatment: {
      en: 'Scout whorls early in the morning, handpick egg masses on small plots, install pheromone traps, and consult local agriculture extension officers for approved whorl treatment.',
      te: 'ఉదయం పూట సుడి ఆకులను పరిశీలించి గుడ్ల సముదాయాలను తొలగించండి; లింగాకర్షక బుట్టలు వాడి అధికారుల సలహా తీసుకోండి.',
    },
    organic: {
      en: 'Neem-based preventive spray and intercropping with pulses to support natural enemies.',
      te: 'వేప ఆధారిత నివారణ మరియు పప్పుధాన్యాలతో అంతర పంట సాగు.',
    },
  },
  {
    id: 'gram_borer',
    crop: 'gram',
    cropLabel: { en: 'Gram (Chickpea)', te: 'శనగ' },
    name: { en: 'Gram Pod Borer (Helicoverpa)', te: 'శనగ పచ్చ పురుగు' },
    symptoms: {
      en: 'Caterpillars chew young leaves, flower buds, and bore neat round holes into developing pods.',
      te: 'గొంగళి పురుగులు లేత ఆకులు, పూలను తిని కాయలపై గుండ్రని రంధ్రాలు చేస్తాయి.',
    },
    treatment: {
      en: 'Place T-shaped bird perches and pheromone traps to monitor moths; escalate to KVK-recommended biological or selective management only if larvae cross threshold.',
      te: 'పక్షుల స్థావరాలు మరియు లింగాకర్షక బుట్టలు ఏర్పాటు చేయండి; పురుగులు పెరిగితే KVK సూచించిన జీవ లేదా రక్షణ విధానాలను పాటించండి.',
    },
    organic: {
      en: 'HaNPV or neem-based preventive options are widely recommended under IPM guidelines.',
      te: 'HaNPV లేదా వేప ఆధారిత జీవ నియంత్రణ సురక్షితమైన IPM మార్గాలు.',
    },
  },
]

export const WEED_LIST = [
  {
    id: 'nutgrass',
    name: { en: 'Purple Nutsedge (Nutgrass)', te: 'తుంగ గడ్డి' },
    impact: {
      en: 'Competes aggressively for soil moisture and nitrogen via underground tubers; hard to pull by hand.',
      te: 'భూమిలో ఉండే దుంపల ద్వారా తేమ మరియు నత్రజనిని వేగంగా పీల్చుకుంటుంది.',
    },
    mechanical: {
      en: 'Deep summer ploughing exposes tubers to sun; use inter-row power/wheel hoeing early before flowering.',
      te: 'వేసవి లోతు దుక్కి వల్ల దుంపలు ఎండిపోతాయి; పూతకు ముందే యాంత్రిక కలుపు యంత్రంతో తీయండి.',
    },
    control: {
      en: 'Combine stale seedbed preparation, thick mulching, and crop rotation. Consult KVK for selective pre/post-emergence options.',
      te: 'మల్చింగ్ మరియు పంట మార్పిడి పాటించండి; అవసరమైతే KVK సూచించిన కలుపు మందులనే వాడండి.',
    },
  },
  {
    id: 'barnyard',
    name: { en: 'Barnyard Grass', te: 'ఊద గడ్డి' },
    impact: {
      en: 'Mimics young paddy seedlings and causes severe yield loss during the first 30–40 days.',
      te: 'లేత వరి మొక్కల్లాగే ఉండి మొదటి 30–40 రోజుల్లో పోషకాలను దోచుకుంటుంది.',
    },
    mechanical: {
      en: 'Use cono-weeder in line-transplanted / SRI paddy at 15 and 30 days after planting.',
      te: 'వరుసల్లో నాటిన వరిలో 15 మరియు 30 రోజులకు కోనో-వీడర్ నడపండి.',
    },
    control: {
      en: 'Maintain clean bunds, use weed-free certified seed, and consult local RSK before any paddy herbicide.',
      te: 'గట్లను శుభ్రంగా ఉంచి నాణ్యమైన విత్తనాలు వాడండి; మందుల కోసం RSK సలహా తీసుకోండి.',
    },
  },
  {
    id: 'parthenium',
    name: { en: 'Parthenium (Congress Grass)', te: 'వయ్యారి భామ (పార్థీనియం)' },
    impact: {
      en: 'Invades field borders and open plots; releases allergens harmful to farmers and livestock.',
      te: 'పొలం గట్లపై వేగంగా వ్యాపించి రైతులకు మరియు పశువులకు అలెర్జీ కలిగిస్తుంది.',
    },
    mechanical: {
      en: 'Uproot before flowering while wearing gloves and mask; never compost flowering plants.',
      te: 'పూత రాకముందే గ్లౌజులు & మాస్క్ ధరించి వేరుతో సహా పీకి నాశనం చేయండి.',
    },
    control: {
      en: 'Maintain competitive grass cover or marigold on bunds; biological Zygogramma beetles are used in community drives.',
      te: 'గట్లపై బంతి లేదా ఇతర పచ్చగడ్డి పెంచడం వల్ల దీని వ్యాప్తి తగ్గుతుంది.',
    },
  },
  {
    id: 'bermuda',
    name: { en: 'Bermuda Grass (Doob)', te: 'గరిక గడ్డి' },
    impact: {
      en: 'Spreading stolons form dense mats that choke dryland cotton, chilli, and vegetable beds.',
      te: 'తీగల్లా అల్లుకుని పత్తి, మిర్చి మరియు కూరగాయల మడులను ఉక్కిరిబిక్కిరి చేస్తుంది.',
    },
    mechanical: {
      en: 'Repeated dry-season harrowing and collecting uprooted runners off the field.',
      te: 'ఎండాకాలంలో దుక్కి చేసి పైకి వచ్చిన గరిక వేర్లను ఏరి పొలం నుండి తీసివేయండి.',
    },
    control: {
      en: 'Black polythene or thick straw mulching suppresses regrowth in chilli and orchards.',
      te: 'మిర్చి మరియు తోటల్లో మల్చింగ్ షీట్ లేదా గడ్డి కప్పడం వల్ల గరిక పెరగదు.',
    },
  },
]

export const SAFE_HANDLING_PRECAUTIONS = {
  en: [
    'Always read the official product label and verify the crop approval before use.',
    'Wear gloves, a face mask, long sleeves, and eye protection during mixing and spraying.',
    'Never spray during strong winds, rain forecast, or peak midday heat.',
    'Keep all agrochemicals locked away from children, food grains, livestock, and drinking water.',
    'Never guess dosages — confirm exact rates with your local Krishi Vigyan Kendra (KVK) or Agriculture Officer.',
  ],
  te: [
    'మందు వాడే ముందు తప్పనిసరిగా అధికారిక లేబుల్ మరియు ఆ పంటకు అనుమతి ఉందో లేదో చదవండి.',
    'మందు కలిపేటప్పుడు మరియు పిచికారీ చేసేటప్పుడు గ్లౌజులు, మాస్క్, పొడవు చేతుల చొక్కా ధరించండి.',
    'బలమైన గాలులు, వర్ష సూచన లేదా మధ్యాహ్నం తీవ్ర ఎండలో పిచికారీ చేయవద్దు.',
    'పురుగుమందులను పిల్లలకు, ఆహార ధాన్యాలకు, పశువులకు మరియు తాగునీటికి దూరంగా భద్రపరచండి.',
    'మోతాదులను ఎప్పుడూ ఊహించవద్దు — స్థానిక KVK లేదా వ్యవసాయ అధికారిని అడిగి నిర్ధారించుకోండి.',
  ],
}

export const GRAM_PROTECTION = {
  stages: [
    {
      stage: { en: '1. Before Sowing', te: '1. విత్తడానికి ముందు' },
      action: {
        en: 'Deep summer ploughing, select wilt-tolerant varieties, and treat seeds with Trichoderma / Rhizobium as advised.',
        te: 'వేసవిలో లోతు దుక్కి చేయండి, ఎండు తెగులును తట్టుకునే విత్తనాలను ఎంచుకుని విత్తన శుద్ధి చేయండి.',
      },
    },
    {
      stage: { en: '2. Vegetative Growth', te: '2. మొక్క పెరుగుదల దశ' },
      action: {
        en: 'Keep field weed-free and avoid excess irrigation or waterlogging in heavy black soils.',
        te: 'కలుపు లేకుండా చూసుకుంటూ, నల్లరేగడి నేలల్లో అధిక నీటిపారుదల లేకుండా జాగ్రత్త పడండి.',
      },
    },
    {
      stage: { en: '3. Flowering & Pods', te: '3. పూత & కాయ దశ' },
      action: {
        en: 'Install pheromone traps and bird perches early; scout undersides of leaves weekly for pod borer eggs.',
        te: 'లింగాకర్షక బుట్టలు, పక్షుల స్థావరాలు పెట్టి ప్రతి వారం ఆకులపై పచ్చ పురుగు గుడ్లను గమనించండి.',
      },
    },
    {
      stage: { en: '4. Harvest & Storage', te: '4. కోత & నిల్వ' },
      action: {
        en: 'Sun-dry harvested pods thoroughly before airtight storage to protect against bruchid storage beetles.',
        te: 'పురుగుల బారి నుండి కాపాడటానికి శనగలను బాగా ఎండబెట్టి గాలి చొరబడని సంచుల్లో నిల్వ చేయండి.',
      },
    },
  ],
  issues: [
    {
      id: 'pod-borer',
      kind: 'pest',
      kindLabel: { en: 'Major Pest', te: 'ప్రధాన పురుగు' },
      name: { en: 'Gram Pod Borer', te: 'శనగ పచ్చ పురుగు' },
      scientific: 'Helicoverpa armigera',
      symptoms: {
        en: 'Chewed leaves, stripped flower buds, and round boreholes in developing pods with caterpillar heads visible.',
        te: 'ఆకులు మరియు పూలు కొరికివేయబడి, కాయలపై గుండ్రని రంధ్రాలు కనిపిస్తాయి.',
      },
      prevention: {
        en: 'Intercrop border rows with marigold/coriander, erect bird perches, and set pheromone traps early.',
        te: 'పొలం చుట్టూ బంతి లేదా కొత్తిమీర అంతర పంట వేసి, పక్షుల స్థావరాలు & లింగాకర్షక బుట్టలు పెట్టండి.',
      },
      treatment: {
        en: 'Start with neem-based or HaNPV biological IPM options. Consult your local KVK for approved selective control if severe.',
        te: 'ముందుగా వేప ఆధారిత లేదా HaNPV జీవ నియంత్రణ వాడండి. తీవ్రత ఎక్కువైతే KVK సలహా తీసుకోండి.',
      },
    },
    {
      id: 'wilt',
      kind: 'disease',
      kindLabel: { en: 'Fungal Disease', te: 'ఫంగస్ తెగులు' },
      name: { en: 'Fusarium Wilt', te: 'ఎండు తెగులు (ఫ్యూజేరియం విల్ట్)' },
      symptoms: {
        en: 'Sudden drooping and yellowing of leaves while plants dry upright; dark brown discoloration inside split stems.',
        te: 'మొక్క ఆకులు పసుపు రంగులోకి మారి నిలువుగానే ఎండిపోతాయి; కాండం చీల్చి చూస్తే లోపల గోధుమ రంగు కనిపిస్తుంది.',
      },
      prevention: {
        en: 'Follow 3–4 year crop rotation, choose wilt-resistant varieties, and perform Trichoderma seed treatment.',
        te: '3–4 ఏళ్ల పంట మార్పిడి, నిరోధక విత్తనాల ఎంపిక మరియు ట్రైకోడెర్మా విత్తన శుద్ధి చేయండి.',
      },
      treatment: {
        en: 'Uproot and safely remove severely wilted plants so fungus does not spread to healthy patches.',
        te: 'తీవ్రంగా ఎండిన మొక్కలను వేరుతో సహా తొలగించి పొలానికి దూరంగా నాశనం చేయండి.',
      },
    },
    {
      id: 'collar-rot',
      kind: 'disease',
      kindLabel: { en: 'Seedling Disease', te: 'మొలక తెగులు' },
      name: { en: 'Collar Rot', te: 'మొదలు కుళ్ళు తెగులు' },
      symptoms: {
        en: 'White cottony fungal growth near the soil line and rotting stem collar in young seedlings during warm, wet weather.',
        te: 'చిన్న మొక్కల మొదళ్ల వద్ద మట్టి దగ్గర తెల్లని బూజు ఏర్పడి కాండం కుళ్ళిపోతుంది.',
      },
      prevention: {
        en: 'Ensure well-decomposed organic manure (avoid raw straw on top) and prevent standing moisture around stems.',
        te: 'పచ్చి గడ్డిని పైన వదలకుండా బాగా చివికిన ఎరువే వాడండి మరియు నీరు నిల్వ ఉండకుండా చూడండి.',
      },
      treatment: {
        en: 'Improve drainage around affected rows and ask an agriculture officer before any soil drench treatment.',
        te: 'ప్రభావిత వరుసల్లో నీరు నిల్వకుండా చూసి, అవసరమైతే వ్యవసాయ అధికారి సూచనతో మందు వాడండి.',
      },
    },
    {
      id: 'blight',
      kind: 'disease',
      kindLabel: { en: 'Fungal Disease', te: 'ఫంగస్ తెగులు' },
      name: { en: 'Ascochyta Blight', te: 'ఆకు మచ్చ / బ్లైట్ తెగులు' },
      symptoms: {
        en: 'Circular tan/brown spots with dark borders on leaves, stems, and pods, especially after cool cloudy rain.',
        te: 'చల్లని వర్షం తర్వాత ఆకులు, కాండం మరియు కాయలపై ముదురు అంచులతో గోధుమ మచ్చలు వస్తాయి.',
      },
      prevention: {
        en: 'Use certified disease-free seed, proper row spacing for airflow, and destroy infected crop debris.',
        te: 'తెగులు లేని ధృవీకరించిన విత్తనాలు, సరైన సాళ్ల దూరం మరియు పాత పంట అవశేషాల తొలగింపు.',
      },
      treatment: {
        en: 'Pause overhead irrigation during humid spells and verify approved foliar protection with local KVK.',
        te: 'తేమ ఎక్కువగా ఉన్నప్పుడు నీటిపారుదల తగ్గించి, KVK సూచించిన రక్షణ చర్యలను పాటించండి.',
      },
    },
    {
      id: 'cutworm',
      kind: 'pest',
      kindLabel: { en: 'Soil Pest', te: 'మట్టి పురుగు' },
      name: { en: 'Cutworm', te: 'కత్తెర పురుగు (కట్‌వార్మ్)' },
      symptoms: {
        en: 'Young seedlings neatly cut off near the soil surface overnight; dark caterpillars hide under soil clods.',
        te: 'రాత్రిపూట మొక్కలు నేల స్థాయి వద్ద కత్తిరించబడి పడిపోతాయి; మట్టి గడ్డల కింద పురుగులు దాక్కుంటాయి.',
      },
      prevention: {
        en: 'Deep summer ploughing exposes hiding larvae to birds and sunlight before rabi sowing.',
        te: 'వేసవి లోతు దుక్కి వల్ల మట్టిలో దాగిన పురుగులు ఎండకు మరియు పక్షులకు బలవుతాయి.',
      },
      treatment: {
        en: 'Handpick caterpillars around freshly cut seedlings at dusk and maintain clean field borders.',
        te: 'సాయంత్రం వేళ కత్తిరించబడిన మొక్కల వద్ద పురుగులను ఏరి నాశనం చేయండి.',
      },
    },
    {
      id: 'root-rot',
      kind: 'disease',
      kindLabel: { en: 'Soil Disease', te: 'వేరు తెగులు' },
      name: { en: 'Dry Root Rot', te: 'వేరు కుళ్ళు తెగులు' },
      symptoms: {
        en: 'Plants dry suddenly in patches during warm flowering stages; taproot looks dark, brittle, and lacks fine roots.',
        te: 'పూత దశలో వేడి ఎక్కువైతే మొక్కలు అక్కడక్కడా ఎండిపోతాయి; ప్రధాన వేరు నల్లబడి బలహీనపడుతుంది.',
      },
      prevention: {
        en: 'Timely sowing to avoid peak late-season heat stress, balanced soil moisture, and organic compost.',
        te: 'సరైన సమయానికి విత్తుకోవడం, సమతుల్య తేమ మరియు సేంద్రీయ ఎరువుల వాడకం.',
      },
      treatment: {
        en: 'Avoid severe drought stress at flowering and consult your agriculture officer for preventive seed care next season.',
        te: 'పూత దశలో పొలం మరీ ఎండిపోకుండా చూసుకోండి; తదుపరి సీజన్‌లో విత్తన శుద్ధి తప్పనిసరి చేయండి.',
      },
    },
  ],
}
