/**
 * Data for:
 * 1. Intelligent Irrigation Management (8 methods + smart selector)
 * 2. Drought & Water-Scarcity Management (crop & water-specific)
 * 3. Organic Farming Advisor
 * 4. Smart Plant Spacing Calculator (14 crops with variety/method options)
 */

export const IRRIGATION_METHODS = [
  {
    id: 'drip',
    name: { en: 'Drip Irrigation', te: 'డ్రిప్ (బిందు) సేద్యం' },
    bestFor: { en: 'Chilli, Cotton, Tomato, Brinjal, Banana, Sugarcane, Orchards', te: 'మిర్చి, పత్తి, టమాటా, వంగ, అరటి, చెరకు, తోటలు' },
    waterSaving: { en: 'Very High water efficiency — delivers drops straight to roots', te: 'చాలా అధిక నీటి పొదుపు — నేరుగా వేర్ల వద్దకు నీరు' },
    why: { en: 'Minimizes evaporation and weed growth between rows while supporting fertigation.', te: 'నీరు ఆవిరి కావడాన్ని మరియు వరుసల మధ్య కలుపును తగ్గిస్తుంది.' },
  },
  {
    id: 'sprinkler',
    name: { en: 'Sprinkler Irrigation', te: 'స్ప్రింక్లర్ (తుంపర) సేద్యం' },
    bestFor: { en: 'Groundnut, Gram, Wheat, Maize, Onion, Pulses', te: 'వేరుశనగ, శనగ, గోధుమ, మొక్కజొన్న, ఉల్లి, పప్పుధాన్యాలు' },
    waterSaving: { en: 'High efficiency on sandy & undulating fields', te: 'ఇసుక మరియు ఎగుడుదిగుడు నేలల్లో అధిక నీటి పొదుపు' },
    why: { en: 'Distributes gentle rain-like water evenly without needing laser-flat land.', te: 'సమతలంగా లేని పొలాల్లో కూడా వర్షంలా సమానంగా నీరు అందిస్తుంది.' },
  },
  {
    id: 'micro-sprinkler',
    name: { en: 'Micro-Sprinkler Irrigation', te: 'మైక్రో-స్ప్రింక్లర్ సేద్యం' },
    bestFor: { en: 'Nurseries, Leafy Vegetables, Orchards, Floriculture', te: 'నర్సరీలు, ఆకుకూరలు, పూలు, పండ్ల తోటలు' },
    waterSaving: { en: 'High efficiency with gentle canopy cooling', te: 'తక్కువ పీడనంతో మొక్కలకు చల్లదనం & నీటి పొదుపు' },
    why: { en: 'Maintains soft surface humidity for shallow roots and delicate seedlings.', te: 'లేత మొక్కలు మరియు తక్కువ లోతు వేర్లు గల పంటలకు తేమను కాపాడుతుంది.' },
  },
  {
    id: 'furrow',
    name: { en: 'Furrow Irrigation (Alternate Furrow)', te: 'కాలువ (బోదె) నీటిపారుదల' },
    bestFor: { en: 'Maize, Cotton, Sugarcane, Vegetables on raised ridges', te: 'మొక్కజొన్న, పత్తి, చెరకు, బోదెలపై కూరగాయలు' },
    waterSaving: { en: 'Moderate — improved when using alternate-furrow wetting', te: 'మోస్తరు — ఒక బోదె విడిచి ఒక బోదెకు నీరు పెడితే పొదుపు' },
    why: { en: 'Keeps plant stems dry above the ridge while wetting the root zone.', te: 'మొక్క కాండం తడవకుండా వేర్లకు మాత్రమే తేమను అందిస్తుంది.' },
  },
  {
    id: 'raingun',
    name: { en: 'Rain Gun Irrigation', te: 'రైన్ గన్ సేద్యం' },
    bestFor: { en: 'Sugarcane, Maize, Fodder crops, Large open fields', te: 'చెరకు, మొక్కజొన్న, పశుగ్రాసం, పెద్ద పొలాలు' },
    waterSaving: { en: 'Moderate — fast coverage for large plots', te: 'మోస్తరు — పెద్ద విస్తీర్ణంలో వేగంగా నీటి తడి' },
    why: { en: 'Covers wide circular radius quickly where drip lines are impractical.', te: 'పెద్ద పొలాల్లో తక్కువ సమయంలో ఎక్కువ విస్తీర్ణానికి నీరు పారుతుంది.' },
  },
  {
    id: 'subsurface-drip',
    name: { en: 'Subsurface Drip Irrigation', te: 'భూగర్భ డ్రిప్ సేద్యం' },
    bestFor: { en: 'Sugarcane, Banana, Long-duration row crops', te: 'చెరకు, అరటి, దీర్ఘకాలిక పంటలు' },
    waterSaving: { en: 'Highest — almost zero surface evaporation', te: 'గరిష్ట నీటి పొదుపు — ఆవిరి నష్టం దాదాపు సున్నా' },
    why: { en: 'Laterals buried below topsoil deliver water straight to deep roots.', te: 'మట్టి లోపల ఉన్న పైపుల ద్వారా నేరుగా వేర్లకు నీరు అందుతుంది.' },
  },
  {
    id: 'solar-irrigation',
    name: { en: 'Solar-Powered Irrigation', te: 'సోలార్ పంపు ఆధారిత సేద్యం' },
    bestFor: { en: 'Off-grid borewells, Farm ponds, Drip/Sprinkler setups', te: 'కరెంటు సమస్య ఉన్న బోర్లు, పంట కుంటలు, డ్రిప్ వ్యవస్థలు' },
    waterSaving: { en: 'Daytime steady pumping pairs naturally with drip', te: 'పగటిపూట స్థిరమైన నీటి సరఫరా — డ్రిప్‌కు చాలా అనుకూలం' },
    why: { en: 'Eliminates diesel cost and avoids midnight irrigation hazards.', te: 'డీజిల్ ఖర్చు లేకుండా రాత్రిపూట కరెంటు కోసం ఎదురుచూసే బాధ తప్పుతుంది.' },
  },
  {
    id: 'sensor-automated',
    name: { en: 'Automated Sensor-Based Irrigation', te: 'సెన్సార్ ఆధారిత ఆటోమేటిక్ సేద్యం' },
    bestFor: { en: 'Polyhouses, Commercial Orchards, Precision Drip farms', te: 'పాలీహౌస్‌లు, వాణిజ్య తోటలు, ఆధునిక డ్రిప్ పొలాలు' },
    waterSaving: { en: 'Precision — waters only when soil moisture drops below threshold', te: 'మట్టిలో తేమ తగ్గినప్పుడే వాల్వ్ తెరుచుకుని నీరు వృథాను ఆపుతుంది' },
    why: { en: 'Soil moisture sensors and timers stop both over-watering and drought stress.', te: 'అధిక నీరు మరియు నీటి కొరత రెండింటినీ నివారిస్తుంది.' },
  },
]

export function recommendIrrigation({ cropId, soilId, waterAvail, source, stage, language }) {
  const isTe = language === 'te'
  let methodId = 'drip'
  const reasons = []

  if (source === 'solar') {
    methodId = 'solar-irrigation'
    reasons.push(
      isTe
        ? 'మీరు సోలార్ పంపును ఎంచుకున్నందున, పగటిపూట డ్రిప్ లేదా స్ప్రింక్లర్‌తో అనుసంధానిస్తే ఇంధన ఖర్చు లేకుండా నీరు ఆదా అవుతుంది.'
        : 'Pairing your solar pump with micro-irrigation lets you irrigate steadily during daylight without diesel or grid outage delays.'
    )
  } else if (cropId === 'paddy') {
    methodId = waterAvail === 'low' ? 'sprinkler' : 'furrow'
    reasons.push(
      isTe
        ? 'వరిలో ఆల్టర్నేట్ వెట్టింగ్ అండ్ డ్రయింగ్ (AWD) పద్ధతి పాటించండి — నీరు తక్కువగా ఉంటే డైరెక్ట్-సీడెడ్ వరి లేదా తుంపర సేద్యం మేలు.'
        : 'For paddy, use Alternate Wetting & Drying (AWD) rather than continuous deep flooding; if water is scarce, consider aerobic/direct-seeded rice.'
    )
  } else if (cropId === 'gram' || cropId === 'groundnut' || cropId === 'wheat') {
    methodId = waterAvail === 'low' ? 'sprinkler' : 'sprinkler'
    reasons.push(
      isTe
        ? 'శనగ, వేరుశనగ మరియు గోధుమ పంటలకు స్ప్రింక్లర్ సేద్యం మట్టి గట్టిపడకుండా తేలికపాటి తడిని సమానంగా అందిస్తుంది.'
        : 'Sprinkler irrigation gives gentle, uniform moisture for close-spaced crops like gram, groundnut, and wheat without flooding roots.'
    )
  } else if (cropId === 'sugarcane' && waterAvail === 'low') {
    methodId = 'subsurface-drip'
    reasons.push(
      isTe
        ? 'చెరకులో నీరు తక్కువగా ఉంటే భూగర్భ డ్రిప్ లేదా సాధారణ డ్రిప్ వల్ల ఆవిరి నష్టం తగ్గి వేర్లకు నేరుగా తేమ అందుతుంది.'
        : 'Subsurface or surface drip drastically cuts evaporation in wide-spaced sugarcane while keeping ratoon roots moist.'
    )
  } else if (soilId === 'sandy' || waterAvail === 'low') {
    methodId = 'drip'
    reasons.push(
      isTe
        ? 'ఇసుక నేల లేదా తక్కువ నీటి వసతిలో డ్రిప్ సేద్యం ప్రతి చుక్క నీటిని నేరుగా వేర్ల వద్దే ఉంచుతుంది.'
        : 'In fast-draining sandy soil or scarce water conditions, drip irrigation delivers small, frequent doses right to the root zone.'
    )
  } else if (soilId === 'black' || soilId === 'clay') {
    methodId = cropId === 'maize' || cropId === 'cotton' ? 'drip' : 'furrow'
    reasons.push(
      isTe
        ? 'నల్లరేగడి / బంక మట్టి తేమను ఎక్కువసేపు నిలుపుతుంది కాబట్టి డ్రిప్ లేదా ఆల్టర్నేట్ బోదె పద్ధతితో వేరు కుళ్ళును ఆపవచ్చు.'
        : 'Heavy black/clay soils hold water tightly — drip or alternate-furrow irrigation prevents soggy root zones and wilt.'
    )
  } else {
    methodId = 'drip'
    reasons.push(
      isTe
        ? 'వరుస పంటలకు డ్రిప్ సేద్యం అత్యుత్తమ నీటి పొదుపును మరియు సమాన ఎదుగుదలను ఇస్తుంది.'
        : 'Drip irrigation provides uniform root-zone moisture and supports clean inter-row management.'
    )
  }

  if (stage === 'flowering') {
    reasons.push(
      isTe
        ? 'పూత మరియు కాయ దశలో నీటి కొరత రాకుండా తేలికపాటి సమతుల్య తడి చాలా ముఖ్యం.'
        : 'Flowering and pod/grain filling are moisture-sensitive stages — maintain steady, light soil moisture without flooding.'
    )
  } else if (stage === 'maturity') {
    reasons.push(
      isTe
        ? 'పక్వ దశలో నీటిపారుదలను క్రమంగా తగ్గించాలి — దీనివల్ల పంట త్వరగా, నాణ్యంగా కోతకు వస్తుంది.'
        : 'Reduce or stop irrigation as the crop nears harvest maturity to improve grain quality and field readiness.'
    )
  }

  const chosen = IRRIGATION_METHODS.find((m) => m.id === methodId) || IRRIGATION_METHODS[0]
  return { method: chosen, reasons }
}

export function getDroughtRecommendations({ cropId, waterAvail, language }) {
  const isTe = language === 'te'
  const crops =
    waterAvail === 'critical'
      ? [
          { en: 'Millets (Jowar, Bajra, Ragi)', te: 'చిరుధాన్యాలు (జొన్న, సజ్జ, రాగి)' },
          { en: 'Red Gram (Pigeon Pea)', te: 'కంది' },
          { en: 'Green Gram / Black Gram', te: 'పెసర / మినుము' },
          { en: 'Gram (Chickpea on residual moisture)', te: 'శనగ (నిల్వ తేమపై)' },
        ]
      : [
          { en: 'Groundnut (Drought-tolerant varieties)', te: 'వేరుశనగ (కరువు తట్టుకునే రకాలు)' },
          { en: 'Cotton (with Drip + Mulching)', te: 'పత్తి (డ్రిప్ + మల్చింగ్‌తో)' },
          { en: 'Castor / Sesame', te: 'ఆముదం / నువ్వులు' },
        ]

  const scheduleNote =
    cropId === 'paddy'
      ? isTe
        ? 'వరిలో నీటి కొరత ఉంటే పొలంలో నిరంతరం నీరు నిల్వ ఉంచకుండా, మట్టి పగుళ్లు రాకముందే (AWD పద్ధతిలో) తేలికపాటి తడి ఇవ్వండి.'
        : 'For Paddy under water scarcity: switch to Alternate Wetting & Drying (AWD) — re-irrigate only when shallow water disappears, never flood continuously.'
      : cropId === 'gram'
        ? isTe
          ? 'శనగ పంటకు ఎక్కువ తడులు అవసరం లేదు; పూతకు ముందు మరియు కాయ ఏర్పడే దశలో ఒక్కో తేలికపాటి తడి (స్ప్రింక్లర్ ద్వారా) సరిపోతుంది.'
          : 'For Gram (Chickpea): avoid frequent watering; 1–2 light irrigations (at branching and pod formation via sprinkler) are usually enough.'
        : cropId === 'groundnut'
          ? isTe
            ? 'వేరుశనగలో పూత, ఊడలు దిగే దశ మరియు కాయ నిండే దశల్లో తేమ లోపించకుండా స్ప్రింక్లర్ తడి ఇవ్వండి.'
            : 'For Groundnut: prioritize moisture during flowering, pegging, and pod filling; skip unnecessary early vegetative watering.'
          : isTe
            ? 'పంట రకాన్ని బట్టి ఆకుల వాడును ఉదయం గమనిస్తూ డ్రిప్ ద్వారా తక్కువ వ్యవధిలో తేలికపాటి తడులు ఇవ్వండి.'
            : 'Irrigate in cooler morning/evening hours using drip or micro-irrigation, prioritizing flowering and grain-filling stages.'

  const techniques = [
    {
      title: { en: 'Farm Ponds & Rainwater Harvesting', te: 'పంట కుంటలు & వర్షపు నీటి సంరక్షణ' },
      desc: {
        en: 'Capture monsoon runoff in lined farm ponds to provide life-saving supplemental irrigation during dry spells.',
        te: 'వర్షపు నీటిని పంట కుంటల్లో నిల్వ చేసి, వర్షాభావ సమయంలో ప్రాణదాత తడిగా వాడుకోండి.',
      },
    },
    {
      title: { en: 'Organic Mulching', te: 'సేంద్రీయ మల్చింగ్ (ఆచ్ఛాదన)' },
      desc: {
        en: 'Spread crop residue, dry leaves, or straw between rows to cut soil moisture evaporation and keep roots cool.',
        te: 'వరుసల మధ్య గడ్డి లేదా ఎండు ఆకులు పరచడం వల్ల తేమ ఆవిరి కాకుండా వేర్లు చల్లగా ఉంటాయి.',
      },
    },
    {
      title: { en: 'Contour Bunding & Deep Ploughing', te: 'వాలు కట్టలు & వేసవి లోతు దుక్కి' },
      desc: {
        en: 'Slows rainwater runoff on sloped red soils so more water soaks deep into the root profile.',
        te: 'వాలు పొలాల్లో వర్షపు నీరు కొట్టుకుపోకుండా భూమిలోకి బాగా ఇంకేలా చేస్తుంది.',
      },
    },
    {
      title: { en: 'Micro-Irrigation (Drip / Sprinkler)', te: 'సూక్ష్మ నీటిపారుదల (డ్రిప్ / స్ప్రింక్లర్)' },
      desc: {
        en: 'Delivers water directly to roots or evenly across leaves, avoiding canal/flood losses.',
        te: 'కాలువల నష్టం లేకుండా నేరుగా మొక్కల వేర్ల వద్దే నీటిని పొదుపుగా అందిస్తుంది.',
      },
    },
  ]

  return { crops, scheduleNote, techniques }
}

export const ORGANIC_DATA = {
  fertilizers: [
    { name: { en: 'Vermicompost', te: 'వర్మీకంపోస్ట్ (వానపాముల ఎరువు)' }, desc: { en: 'Rich in humus and gentle nutrients; improves soil aeration and microbial life.', te: 'మట్టిలో గుల్లతనం మరియు ఉపయోగకర సూక్ష్మజీవులను పెంచుతుంది.' } },
    { name: { en: 'Farmyard Manure (FYM)', te: 'పశువుల ఎరువు (FYM)' }, desc: { en: 'Well-decomposed cow/buffalo dung builds long-term soil organic carbon and moisture retention.', te: 'బాగా చివికిన పశువుల ఎరువు భూసారాన్ని మరియు తేమ నిల్వను పెంచుతుంది.' } },
    { name: { en: 'Compost (NADEP / Pit)', te: 'కంపోస్ట్ ఎరువు' }, desc: { en: 'Converts farm crop waste and kitchen biomass into safe, weed-free plant nutrition.', te: 'పొలం వ్యర్థాలను పోషకవంతమైన ఎరువుగా మారుస్తుంది.' } },
    { name: { en: 'Green Manure (Dhaincha / Sunn Hemp)', te: 'పచ్చిరొట్ట ఎరువు (జీలుగ / జనుము)' }, desc: { en: 'Grown and ploughed in before flowering to add natural nitrogen and soften hard soils.', te: 'పూతకు ముందే మట్టిలో కలిపి దున్నడం వల్ల సహజ నత్రజని పెరుగుతుంది.' } },
    { name: { en: 'Neem Cake', te: 'వేప పిండి' }, desc: { en: 'Slow-release organic nitrogen source that also helps deter soil nematodes and grubs.', te: 'నెమ్మదిగా పోషకాలను అందిస్తూ మట్టిలోని పురుగులను నివారిస్తుంది.' } },
    { name: { en: 'Biofertilizers (Rhizobium, Azotobacter, PSB)', te: 'జీవ ఎరువులు (రైజోబియం, PSB)' }, desc: { en: 'Beneficial microbes applied to seeds or compost to fix atmospheric nitrogen and unlock phosphorus.', te: 'విత్తన శుద్ధి ద్వారా గాలిలోని నత్రజనిని మరియు మట్టిలోని భాస్వరాన్ని మొక్కలకు అందిస్తాయి.' } },
  ],
  pestMethods: [
    { name: { en: 'Neem-Based Products (NSKE / Neem Oil)', te: 'వేప కషాయం / వేప నూనె' }, desc: { en: 'Repels sucking pests and deters caterpillars from laying eggs without harming soil health.', te: 'రసం పీల్చే పురుగులు మరియు గొంగళి పురుగుల గుడ్లను సహజంగా నివారిస్తుంది.' } },
    { name: { en: 'Biological Control (Trichoderma / HaNPV / Bt)', te: 'జీవ నియంత్రణ (ట్రైకోడెర్మా / HaNPV)' }, desc: { en: 'Targets specific fungal wilt or pod borers naturally while keeping produce residue-free.', te: 'ఎండు తెగులు మరియు పచ్చ పురుగులను సురక్షితంగా అరికడుతుంది.' } },
    { name: { en: 'Beneficial Insects', te: 'మిత్ర పురుగుల సంరక్షణ' }, desc: { en: 'Ladybird beetles, lacewings, and spiders feed naturally on aphids and hoppers.', te: 'లేడీబర్డ్ బీటిల్స్ మరియు సాలెపురుగులు హానికర పురుగులను తింటాయి.' } },
    { name: { en: 'Crop Rotation', te: 'పంట మార్పిడి' }, desc: { en: 'Rotating cereals with pulses breaks pest and soil-disease lifecycles naturally.', te: 'వరి/మొక్కజొన్న తర్వాత పప్పుధాన్యాలు వేస్తే తెగుళ్ల చక్రం ఆగుతుంది.' } },
    { name: { en: 'Companion & Trap Planting', te: 'అంతర & ఆకర్షక పంటలు' }, desc: { en: 'Marigold, coriander, or castor border rows attract pests away or invite pollinators.', te: 'బంతి, కొత్తిమీర లేదా ఆముదం వరుసలు పురుగులను ఆకర్షించి ప్రధాన పంటను కాపాడతాయి.' } },
  ],
  practices: [
    { name: { en: 'Mulching', te: 'మల్చింగ్' }, desc: { en: 'Covers bare soil with straw to block weeds and conserve water.', te: 'కలుపును ఆపి తేమను కాపాడుతుంది.' } },
    { name: { en: 'Intercropping', te: 'అంతర పంటలు' }, desc: { en: 'Growing compatible crops together (e.g. Red Gram + Groundnut) maximizes land and reduces risk.', te: 'రెండు పంటలను కలిపి సాగు చేయడం వల్ల నష్టభయం తగ్గుతుంది.' } },
    { name: { en: 'Green Manuring', te: 'పచ్చిరొట్ట సాగు' }, desc: { en: 'Rebuilds organic matter in depleted red and sandy soils.', te: 'ఎర్ర మరియు ఇసుక నేలల్లో సేంద్రీయ పదార్థాన్ని పెంచుతుంది.' } },
    { name: { en: 'Soil Health & Resource Conservation', te: 'భూసార & వనరుల సంరక్షణ' }, desc: { en: 'Zero burning of crop residue; recycles nutrients back into the farm.', te: 'పంట వ్యర్థాలను కాల్చకుండా తిరిగి భూమిలోకి చేర్చడం.' } },
  ],
  comparison: [
    { aspect: { en: 'Soil Health', te: 'భూసారం' }, organic: { en: 'Builds living microbes, earthworms & long-term humus.', te: 'వానపాములు, సూక్ష్మజీవులు మరియు సహజ సారం పెరుగుతుంది.' }, conventional: { en: 'Fast nutrient boost, but excess use can harden soil over time.', te: 'త్వరిత ఫలితం ఉన్నా, అధిక వాడకం వల్ల మట్టి గట్టిపడవచ్చు.' } },
    { aspect: { en: 'Pest Control', te: 'పురుగు నివారణ' }, organic: { en: 'Preventive IPM, neem & beneficial insects; residue-free.', te: 'వేప, జీవ నియంత్రణ & మిత్ర పురుగులతో అవశేష రహిత పంట.' }, conventional: { en: 'Quick knockdown during outbreaks; needs strict safety & pre-harvest intervals.', te: 'తీవ్ర దశలో త్వరగా పనిచేసినా భద్రతా జాగ్రత్తలు చాలా అవసరం.' } },
    { aspect: { en: 'Input Cost & Transition', te: 'ఖర్చు & మార్పు దశ' }, organic: { en: 'Uses on-farm biomass; transition takes 2–3 seasons to stabilize yields.', te: 'పొలంలోని వ్యర్థాలే ఎరువులు; దిగుబడి స్థిరపడటానికి 2–3 సీజన్లు పడుతుంది.' }, conventional: { en: 'Higher purchased input cost per season.', te: 'ప్రతి సీజన్‌లో కొనుగోలు ఎరువులు & మందుల ఖర్చు ఎక్కువ.' } },
  ],
}

/**
 * Verified crop-specific spacing configurations (in cm).
 * Always highlights that spacing varies by variety & cultivation method.
 */
export const SPACING_CROPS = [
  {
    id: 'paddy',
    name: { en: 'Paddy (Rice)', te: 'వరి' },
    methods: [
      { id: 'normal', label: { en: 'Normal Transplanting (20 × 15 cm)', te: 'సాధారణ నాట్లు (20 × 15 సెం.మీ)' }, rowCm: 20, plantCm: 15, arrangement: { en: 'Rectangular rows', te: 'వరుసల పద్ధతి' } },
      { id: 'sri', label: { en: 'SRI Method (25 × 25 cm)', te: 'శ్రీ (SRI) పద్ధతి (25 × 25 సెం.మీ)' }, rowCm: 25, plantCm: 25, arrangement: { en: 'Square grid for cono-weeder', te: 'చదరపు గ్రిడ్ (కోనో-వీడర్ కోసం)' } },
    ],
  },
  {
    id: 'maize',
    name: { en: 'Maize', te: 'మొక్కజొన్న' },
    methods: [
      { id: 'kharif', label: { en: 'Standard Ridge & Furrow (60 × 20 cm)', te: 'సాధారణ బోదె పద్ధతి (60 × 20 సెం.మీ)' }, rowCm: 60, plantCm: 20, arrangement: { en: 'Ridge & furrow rows', te: 'బోదె మరియు కాలువ' } },
      { id: 'wide', label: { en: 'Hybrid / Irrigated Wide (75 × 20 cm)', te: 'హైబ్రిడ్ / నీటిపారుదల (75 × 20 సెం.మీ)' }, rowCm: 75, plantCm: 20, arrangement: { en: 'Wide ridges', te: 'వెడల్పు బోదెలు' } },
    ],
  },
  {
    id: 'groundnut',
    name: { en: 'Groundnut', te: 'వేరుశనగ' },
    methods: [
      { id: 'bunch', label: { en: 'Bunch Type (30 × 10 cm)', te: 'గుత్తి రకం (30 × 10 సెం.మీ)' }, rowCm: 30, plantCm: 10, arrangement: { en: 'Close flat/broadbed rows', te: 'దగ్గరి వరుసలు' } },
      { id: 'spreading', label: { en: 'Semi-Spreading / Spreading (45 × 15 cm)', te: 'తీగ రకం (45 × 15 సెం.మీ)' }, rowCm: 45, plantCm: 15, arrangement: { en: 'Wider rows for pegging', te: 'ఊడలు దిగేందుకు వెడల్పు వరుసలు' } },
    ],
  },
  {
    id: 'cotton',
    name: { en: 'Cotton', te: 'పత్తి' },
    methods: [
      { id: 'irrigated', label: { en: 'Bt Hybrid Irrigated (90 × 60 cm)', te: 'Bt హైబ్రిడ్ నీటిపారుదల (90 × 60 సెం.మీ)' }, rowCm: 90, plantCm: 60, arrangement: { en: 'Wide rows', te: 'వెడల్పు వరుసలు' } },
      { id: 'rainfed', label: { en: 'Rainfed / Medium (90 × 45 cm)', te: 'వర్షాధార సాగు (90 × 45 సెం.మీ)' }, rowCm: 90, plantCm: 45, arrangement: { en: 'Standard rows', te: 'సాధారణ వరుసలు' } },
      { id: 'hdps', label: { en: 'High Density (HDPS) (60 × 15 cm)', te: 'అధిక సాంద్రత (HDPS) (60 × 15 సెం.మీ)' }, rowCm: 60, plantCm: 15, arrangement: { en: 'Compact high-density rows', te: 'దగ్గరి హై-డెన్సిటీ వరుసలు' } },
    ],
  },
  {
    id: 'chilli',
    name: { en: 'Chilli', te: 'మిర్చి' },
    methods: [
      { id: 'standard', label: { en: 'Irrigated Ridge / Drip (60 × 45 cm)', te: 'డ్రిప్ / బోదె పద్ధతి (60 × 45 సెం.మీ)' }, rowCm: 60, plantCm: 45, arrangement: { en: 'Raised bed / ridge rows', te: 'ఎత్తైన బెడ్ వరుసలు' } },
      { id: 'wide', label: { en: 'Vigorous Hybrid (75 × 45 cm)', te: 'హైబ్రిడ్ రకం (75 × 45 సెం.మీ)' }, rowCm: 75, plantCm: 45, arrangement: { en: 'Wide raised beds', te: 'వెడల్పు బెడ్ వరుసలు' } },
    ],
  },
  {
    id: 'tomato',
    name: { en: 'Tomato', te: 'టమాటా' },
    methods: [
      { id: 'determinate', label: { en: 'Bush / Determinate (60 × 45 cm)', te: 'సాధారణ రకం (60 × 45 సెం.మీ)' }, rowCm: 60, plantCm: 45, arrangement: { en: 'Raised bed rows', te: 'ఎత్తైన బెడ్లు' } },
      { id: 'indeterminate', label: { en: 'Staked Hybrid (90 × 45 cm)', te: 'పందిరి / కర్రల పద్ధతి (90 × 45 సెం.మీ)' }, rowCm: 90, plantCm: 45, arrangement: { en: 'Trellis rows', te: 'పందిరి వరుసలు' } },
    ],
  },
  {
    id: 'brinjal',
    name: { en: 'Brinjal', te: 'వంగ' },
    methods: [
      { id: 'standard', label: { en: 'Standard Variety (60 × 60 cm)', te: 'సాధారణ రకం (60 × 60 సెం.మీ)' }, rowCm: 60, plantCm: 60, arrangement: { en: 'Square grid', te: 'చదరపు గ్రిడ్' } },
      { id: 'hybrid', label: { en: 'Long-Duration Hybrid (75 × 60 cm)', te: 'హైబ్రిడ్ రకం (75 × 60 సెం.మీ)' }, rowCm: 75, plantCm: 60, arrangement: { en: 'Wide rows', te: 'వెడల్పు వరుసలు' } },
    ],
  },
  {
    id: 'onion',
    name: { en: 'Onion', te: 'ఉల్లి' },
    methods: [
      { id: 'standard', label: { en: 'Flat / Broad Bed (15 × 10 cm)', te: 'బెడ్ పద్ధతి (15 × 10 సెం.మీ)' }, rowCm: 15, plantCm: 10, arrangement: { en: 'Dense nursery-transplanted rows', te: 'దగ్గరి బెడ్ వరుసలు' } },
    ],
  },
  {
    id: 'gram',
    name: { en: 'Gram (Chickpea)', te: 'శనగ' },
    methods: [
      { id: 'desi', label: { en: 'Desi Chickpea (30 × 10 cm)', te: 'దేశీ శనగ (30 × 10 సెం.మీ)' }, rowCm: 30, plantCm: 10, arrangement: { en: 'Drilled rows', te: 'సీడ్ డ్రిల్ వరుసలు' } },
      { id: 'kabuli', label: { en: 'Kabuli / Irrigated (45 × 10 cm)', te: 'కాబూలీ శనగ (45 × 10 సెం.మీ)' }, rowCm: 45, plantCm: 10, arrangement: { en: 'Wider drilled rows', te: 'వెడల్పు వరుసలు' } },
    ],
  },
  {
    id: 'greengram',
    name: { en: 'Green Gram (Moong)', te: 'పెసర' },
    methods: [
      { id: 'standard', label: { en: 'Kharif / Rabi Row Sowing (30 × 10 cm)', te: 'వరుస సాగు (30 × 10 సెం.మీ)' }, rowCm: 30, plantCm: 10, arrangement: { en: 'Drilled rows', te: 'వరుసల పద్ధతి' } },
    ],
  },
  {
    id: 'blackgram',
    name: { en: 'Black Gram (Urad)', te: 'మినుము' },
    methods: [
      { id: 'standard', label: { en: 'Row Sowing (30 × 10 cm)', te: 'వరుస సాగు (30 × 10 సెం.మీ)' }, rowCm: 30, plantCm: 10, arrangement: { en: 'Drilled rows', te: 'వరుసల పద్ధతి' } },
    ],
  },
  {
    id: 'sugarcane',
    name: { en: 'Sugarcane', te: 'చెరకు' },
    methods: [
      { id: 'normal', label: { en: 'Standard Furrow (90 × 30 cm)', te: 'సాధారణ సాళ్లు (90 × 30 సెం.మీ)' }, rowCm: 90, plantCm: 30, arrangement: { en: 'Deep furrow rows', te: 'లోతు సాళ్లు' } },
      { id: 'wide', label: { en: 'Wide Row / Mechanical Harvest (120 × 45 cm)', te: 'వెడల్పు సాళ్లు (120 × 45 సెం.మీ)' }, rowCm: 120, plantCm: 45, arrangement: { en: 'Wide paired/single rows', te: 'వెడల్పు సాళ్లు' } },
    ],
  },
  {
    id: 'sunflower',
    name: { en: 'Sunflower', te: 'పొద్దుతిరుగుడు' },
    methods: [
      { id: 'hybrid', label: { en: 'Hybrid Variety (60 × 30 cm)', te: 'హైబ్రిడ్ రకం (60 × 30 సెం.మీ)' }, rowCm: 60, plantCm: 30, arrangement: { en: 'Ridge rows', te: 'వరుసల పద్ధతి' } },
    ],
  },
  {
    id: 'banana',
    name: { en: 'Banana', te: 'అరటి' },
    methods: [
      { id: 'grandnaine', label: { en: 'Tissue Culture (Grand Naine) (180 × 180 cm)', te: 'టిష్యూ కల్చర్ (180 × 180 సెం.మీ)' }, rowCm: 180, plantCm: 180, arrangement: { en: 'Square pit grid', te: 'చదరపు గుంతల పద్ధతి' } },
    ],
  },
]
