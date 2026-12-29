/**
 * Bilingual content dictionary for Kissan Vox AI (English & Telugu).
 * All copy is honest about the current frontend prototype stage —
 * no fake AI outputs or fabricated live telemetry.
 */
export const translations = {
  en: {
    brandSubtext: false,
    tagline: 'Your Voice, Your Language, Your Farming Partner.',
    nav: {
      home: 'Home',
      features: 'Features',
      smartTools: 'Smart Tools',
      schemes: 'Schemes',
      howItWorks: 'How It Works',
      about: 'About',
      startTalking: 'Start Talking',
    },
    hero: {
      badge: 'Agriculture · Agentic AI · Voice-First',
      headingStart: 'Smart Farming Starts With ',
      headingAccent: 'Your Voice.',
      subtitle:
        'A voice-first AI farming companion built so farmers can ask questions and receive clear guidance naturally in Telugu or English — without complex apps or typing barriers.',
      primaryCta: 'Start Talking',
      secondaryCta: 'Explore Features',
      highlights: [
        'Telugu & English Support',
        'Voice-First Experience',
        'Agentic AI Architecture',
        'Built for Real Farmers',
      ],
      chipTopTitle: 'Voice Interface Concept',
      chipTopSubtitle: 'UI Preview Ready',
      chipBottomTitle: 'Bilingual Design',
      chipBottomSubtitle: 'తెలుగు · English',
      imageAlt:
        'South Indian farmer smiling in a lush green paddy field at sunrise while speaking into a smartphone',
    },
    features: {
      eyebrow: 'Core Capabilities',
      heading: 'Designed Around Every Farming Question',
      subtitle:
        'Six focused modules planned under one simple voice interface. Click any card to preview what each module will offer once the backend is connected.',
      statusPlanned: 'Planned Module',
      statusCore: 'Core Experience',
      previewPrompt: 'Preview details',
      openToolCta: 'Open Interactive Tool',
      exploreSchemesCta: 'View Schemes Section',
      modalNote:
        'Frontend Preview: This module is designed for the upcoming backend and Agentic AI integration. Live data and AI responses are not connected yet.',
      plannedCapabilitiesLabel: 'Planned Capabilities',
      items: [
        {
          id: 'crops',
          title: 'Crop Recommendations',
          shortDesc:
            'Guided suggestions for suitable crops based on soil type, season, water availability, and local region.',
          detailDesc:
            'Once connected to agronomy data and our Agentic AI workflow, farmers will describe their land and season by voice to receive structured crop options.',
          capabilities: [
            'Seasonal Kharif, Rabi & Zaid crop matching',
            'Soil and water-availability aware filtering',
            'Clear comparison explanations in spoken language',
          ],
          status: 'planned',
        },
        {
          id: 'weather',
          title: 'Weather Information',
          shortDesc:
            'Simple spoken updates on local forecasts, rainfall likelihood, humidity, and heat advisories.',
          detailDesc:
            'Planned integration with reliable meteorological APIs so farmers can ask “Will it rain tomorrow?” and hear concise, actionable weather summaries.',
          capabilities: [
            'Location-specific forecast summaries',
            'Rain and spray-window planning alerts',
            'Simple temperature and wind updates by voice',
          ],
          status: 'planned',
        },
        {
          id: 'market',
          title: 'Market Price Information',
          shortDesc:
            'Easy voice access to nearby mandi crop prices and regional market comparisons before selling.',
          detailDesc:
            'Designed to connect with public agricultural market feeds so farmers can compare rates without navigating dense price tables.',
          capabilities: [
            'Crop-wise mandi rate lookups',
            'Nearby market comparison support',
            'Clear unit explanations (per quintal / kg)',
          ],
          status: 'planned',
        },
        {
          id: 'guidance',
          title: 'Farming Guidance',
          shortDesc:
            'Step-by-step best practices covering sowing, irrigation scheduling, nutrient balance, and pest prevention.',
          detailDesc:
            'Structured agronomy knowledge retrieval planned to deliver calm, practical guidance tailored to the farmer’s crop stage.',
          capabilities: [
            'Crop-stage oriented best practices',
            'Water and nutrient management tips',
            'Early preventive pest awareness guidance',
          ],
          status: 'planned',
        },
        {
          id: 'schemes',
          title: 'Government Schemes',
          shortDesc:
            'Browse major Indian farmer welfare, insurance, credit, soil, and irrigation schemes with direct official portal links.',
          detailDesc:
            'Curated scheme summaries linked directly to official .gov.in portals. In the upcoming backend phase, voice search will help farmers discover relevant schemes based on their crop and region.',
          capabilities: [
            'Quick filtering by support category',
            'Direct links to verified official .gov.in portals',
            'Future voice-guided scheme discovery via Agentic AI',
          ],
          status: 'planned',
        },
        {
          id: 'voice',
          title: 'Voice-Based Assistance',
          shortDesc:
            'Speak naturally in Telugu or English and hear clear responses — removing typing and literacy barriers.',
          detailDesc:
            'The heart of Kissan Vox AI. Combines planned speech recognition, language understanding, agentic tool selection, and natural voice output.',
          capabilities: [
            'Low-friction single-tap microphone flow',
            'Regional Telugu and English language support',
            'Calm, easy-to-follow spoken responses',
          ],
          status: 'core',
          featured: true,
        },
      ],
    },
    schemes: {
      eyebrow: 'Official Welfare Resources',
      heading: 'Government Schemes for Farmers',
      subtitle:
        'Explore curated summaries of major central agricultural schemes in India, linked directly to official government portals for accurate, up-to-date rules.',
      filterAriaLabel: 'Filter schemes by category',
      searchPlaceholder: 'Search schemes (e.g. PM-KISAN, crop insurance)...',
      clearSearchLabel: 'Clear search',
      officialLinkLabel: 'Official Portal',
      askVoiceLabel: 'Ask by Voice',
      emptyTitle: 'No matching schemes found',
      emptySubtitle: 'Try clearing your search or switching to another category.',
      resetFiltersLabel: 'Show All Schemes',
      disclaimer:
        'Reference Only: These are curated high-level summaries linking to official .gov.in portals. Live eligibility checks, subsidies, and applications are not connected to a backend yet — always verify current guidelines on the official website.',
      categories: [
        { id: 'all', label: 'All Schemes' },
        { id: 'income', label: 'Income Support' },
        { id: 'insurance', label: 'Insurance' },
        { id: 'credit', label: 'Credit & Infra' },
        { id: 'soil', label: 'Soil & Organic' },
        { id: 'mech', label: 'Machinery & Market' },
        { id: 'irrigation', label: 'Irrigation & Horti' },
        { id: 'discovery', label: 'Discovery' },
      ],
      items: [
        {
          id: 'pm-kisan',
          category: 'income',
          categoryLabel: 'Income Support',
          scopeLabel: 'Central',
          shortName: 'PM-KISAN',
          fullName: 'Pradhan Mantri Kisan Samman Nidhi',
          summary:
            'Direct income support initiative helping eligible landholding farmer families meet agricultural and household input needs.',
          highlights: [
            'Supports eligible landholding farmer families across India',
            'Direct Benefit Transfer (DBT) to linked bank accounts',
            'Check e-KYC and beneficiary status on the official portal',
          ],
          url: 'https://pmkisan.gov.in',
        },
        {
          id: 'pmfby',
          category: 'insurance',
          categoryLabel: 'Insurance',
          scopeLabel: 'Central',
          shortName: 'PMFBY',
          fullName: 'Pradhan Mantri Fasal Bima Yojana',
          summary:
            'Crop insurance scheme protecting farmers against financial loss from unforeseen natural calamities, pests, and crop diseases.',
          highlights: [
            'Covers pre-sowing to post-harvest weather risks',
            'Available for both loanee and non-loanee farmers',
            'Calculate crop premiums and submit claims via portal',
          ],
          url: 'https://pmfby.gov.in',
        },
        {
          id: 'kcc',
          category: 'credit',
          categoryLabel: 'Credit & Infra',
          scopeLabel: 'Central',
          shortName: 'KCC / Kisan Rin',
          fullName: 'Kisan Credit Card & Interest Subvention',
          summary:
            'Affordable short-term credit framework enabling timely access to funds for seeds, fertilizers, and allied farming activities.',
          highlights: [
            'Supports crop cultivation and allied agricultural needs',
            'Subsidized interest subvention tracked via official portal',
            'Apply through participating banks and official channels',
          ],
          url: 'https://fasalrin.gov.in',
        },
        {
          id: 'aif',
          category: 'credit',
          categoryLabel: 'Credit & Infra',
          scopeLabel: 'Central',
          shortName: 'AIF',
          fullName: 'Agriculture Infrastructure Fund',
          summary:
            'Medium- to long-term financing facility supporting post-harvest management projects, cold storage, warehouses, and community farming assets.',
          highlights: [
            'Supports farm-gate storage, grading, and cold-chain setups',
            'Offers interest subvention and credit guarantee support',
            'Open to farmers, FPOs, cooperatives, and agri-entrepreneurs',
          ],
          url: 'https://agriinfra.dac.gov.in/',
        },
        {
          id: 'shc',
          category: 'soil',
          categoryLabel: 'Soil & Organic',
          scopeLabel: 'Central',
          shortName: 'Soil Health Card',
          fullName: 'Soil Health & Fertility Scheme',
          summary:
            'Provides crop-wise soil nutrient status and balanced fertilizer recommendations to help improve long-term soil fertility.',
          highlights: [
            'Tests soil nutrients and pH health indicators',
            'Recommends balanced fertilizer dosage by crop',
            'View soil testing centers and cards online',
          ],
          url: 'https://soilhealth.dac.gov.in',
        },
        {
          id: 'pkvy',
          category: 'soil',
          categoryLabel: 'Soil & Organic',
          scopeLabel: 'Central',
          shortName: 'PKVY',
          fullName: 'Paramparagat Krishi Vikas Yojana',
          summary:
            'Promotes cluster-based organic farming using traditional eco-friendly practices, reducing chemical inputs and improving soil health.',
          highlights: [
            'Encourages chemical-free organic crop clusters',
            'Supports Participatory Guarantee System (PGS) certification',
            'Tracks farmer groups and organic traceability via portal',
          ],
          url: 'https://pgsindia-ncof.gov.in',
        },
        {
          id: 'smam',
          category: 'mech',
          categoryLabel: 'Machinery & Market',
          scopeLabel: 'Central',
          shortName: 'SMAM',
          fullName: 'Sub-Mission on Agricultural Mechanization',
          summary:
            'Expands access to modern farm machinery for small and marginal farmers through subsidies and Custom Hiring Centres (CHCs).',
          highlights: [
            'Promotes affordable access to tractors and farm implements',
            'Supports Custom Hiring Centres and Farm Machinery Banks',
            'Check guidelines and state implementation on official site',
          ],
          url: 'https://farmech.dac.gov.in/',
        },
        {
          id: 'enam',
          category: 'mech',
          categoryLabel: 'Machinery & Market',
          scopeLabel: 'Central',
          shortName: 'e-NAM',
          fullName: 'Electronic National Agriculture Market',
          summary:
            'Pan-India online trading portal connecting existing APMC mandis to enable transparent price discovery and wider buyer reach.',
          highlights: [
            'Connects regulated mandis on one unified digital market',
            'Supports online bidding and transparent trade practices',
            'Explore participating mandis and live trade info on portal',
          ],
          url: 'https://www.enam.gov.in/',
        },
        {
          id: 'pmksy',
          category: 'irrigation',
          categoryLabel: 'Irrigation & Horti',
          scopeLabel: 'Central',
          shortName: 'PMKSY',
          fullName: 'Pradhan Mantri Krishi Sinchayee Yojana',
          summary:
            'Focuses on expanding irrigation reach and improving farm-level water efficiency through drip and sprinkler systems.',
          highlights: [
            'Promotes Per Drop More Crop micro-irrigation',
            'Encourages water-saving drip and sprinkler adoption',
            'State-implemented support guidelines on official site',
          ],
          url: 'https://pmksy.gov.in',
        },
        {
          id: 'midh',
          category: 'irrigation',
          categoryLabel: 'Irrigation & Horti',
          scopeLabel: 'Central',
          shortName: 'MIDH',
          fullName: 'Mission for Integrated Development of Horticulture',
          summary:
            'Supports holistic growth of horticulture including fruits, vegetables, flowers, spices, mushrooms, and protected cultivation.',
          highlights: [
            'Covers nurseries, orchards, greenhouses, and shade nets',
            'Supports post-harvest handling and cold-chain facilities',
            'Implemented via State Horticulture Missions and NHB',
          ],
          url: 'https://midh.gov.in/',
        },
        {
          id: 'myscheme',
          category: 'discovery',
          categoryLabel: 'Discovery',
          scopeLabel: 'National Portal',
          shortName: 'myScheme',
          fullName: 'National Platform for Government Schemes',
          summary:
            'Official one-stop Government of India platform to browse central and state welfare schemes across agriculture and rural needs.',
          highlights: [
            'Covers both central and state-level farmer schemes',
            'Organized search by state, occupation, and category',
            'Links directly to official application instructions',
          ],
          url: 'https://www.myscheme.gov.in',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'Agentic AI Workflow',
      heading: 'How Kissan Vox AI Works',
      subtitle:
        'A transparent four-stage pipeline engineered to turn a farmer’s spoken question into helpful, language-accurate farming guidance.',
      illustrationAlt:
        'Editorial illustration of lush green terraced Indian farmlands with gentle emerald and cream soundwave ribbons flowing across the sunrise sky',
      illustrationCaption: 'Concept Workflow · Voice-First Agricultural Architecture',
      steps: [
        {
          number: '01',
          key: 'listen',
          title: 'Listen',
          tag: 'Speech Capture',
          desc: 'The farmer speaks naturally in Telugu or English using a single tap—no typing or complicated menus required.',
        },
        {
          number: '02',
          key: 'understand',
          title: 'Understand',
          tag: 'Language & Intent',
          desc: 'Speech is transcribed and interpreted to recognize the farmer’s language, crop context, location, and exact question.',
        },
        {
          number: '03',
          key: 'think',
          title: 'Think',
          tag: 'Agentic Reasoning',
          desc: 'The AI agent selects the right planned tools—crop knowledge, weather feeds, or market prices—to build a grounded answer.',
        },
        {
          number: '04',
          key: 'respond',
          title: 'Respond',
          tag: 'Spoken Output',
          desc: 'A clear, concise answer is returned back in the farmer’s preferred language as easy-to-understand voice and text.',
        },
      ],
    },
    about: {
      eyebrow: 'About The Project',
      heading: 'Bridging Technology & Everyday Farming Through Voice',
      storyP1:
        'Most digital agriculture tools are text-heavy, English-first, and built like complex dashboards. Kissan Vox AI reimagines that experience around the most natural interface every farmer already uses: their voice.',
      storyP2:
        'Created as a national-level hackathon project, our focus starts with clean accessibility—putting Telugu and English side-by-side inside a calm, trustworthy design system ready for real Agentic AI integration.',
      imageAlt:
        'Morning dewdrops glistening on lush green rice stalks in rural India at sunrise',
      stageBadge: 'Hackathon Prototype · Live Voice & Backend Connected',
      pillars: [
        {
          title: 'Local Language First',
          desc: 'Built from day one to support Telugu and English cleanly without cramped layouts.',
        },
        {
          title: 'Zero Clutter UX',
          desc: 'High contrast, readable typography, and generous spacing for outdoor mobile screens.',
        },
        {
          title: 'Honest Architecture',
          desc: 'No mocked AI replies. This homepage presents the real UI foundation before backend wiring.',
        },
      ],
      roadmapTitle: 'Project Roadmap',
      roadmap: [
        {
          phase: 'Phase 1',
          label: 'Responsive Frontend Homepage & Bilingual UI',
          status: 'Completed',
          done: true,
        },
        {
          phase: 'Phase 2',
          label: 'Sarvam AI Voice Agent SDK, Live Speech & Secure Proxy',
          status: 'Completed',
          done: true,
        },
        {
          phase: 'Phase 3',
          label: 'Live Weather API, 12 Smart Farming Tools, AP Schemes & KCC Loans',
          status: 'Completed',
          done: true,
        },
        {
          phase: 'Phase 4',
          label: 'Market Prices Proxy, Official MSP, Field Validation Engine & Automated Tests',
          status: 'Completed',
          done: true,
        },
        {
          phase: 'Phase 5',
          label: 'MobileNetV2 ONNX Weights Verified (38 Classes), Live AGMARKNET Key & Field Validation',
          status: 'Completed',
          done: true,
        },
        {
          phase: 'Phase 6',
          label: 'AP 24-District Regional Dataset, Expert Validation Portal & Model Monitoring UI',
          status: 'Completed',
          done: true,
        },
        {
          phase: 'Phase 7',
          label: 'Real AP Field Image Collection, Hindi Support & Controlled Model Retraining',
          status: 'Next',
          done: false,
        },
      ],
    },
    cta: {
      eyebrow: 'Hackathon Prototype Preview',
      heading: 'Experience the Voice-First Interface',
      subtitle:
        'Explore the interactive UI preview for Kissan Vox AI in English or Telugu. Designed to scale seamlessly into a full voice-driven Agentic AI platform.',
      primary: 'Start Talking',
      secondary: 'See How It Works',
    },
    footer: {
      description:
        'Voice-first Agentic AI concept helping farmers explore crop guidance, weather, and market information in their own language.',
      navTitle: 'Navigation',
      projectTitle: 'Project Status',
      disclaimer:
        'Transparency Notice: This is the frontend homepage prototype for the Kissan Vox AI hackathon project. Backend services, live data APIs, and AI voice models are not connected yet.',
      copyright: '© 2026 Kissan Vox AI. Built for smart, accessible agriculture.',
    },
    voiceModal: {
      badge: 'UI Preview Mode · Backend Not Connected',
      title: 'Kissan Vox AI Voice Studio',
      subtitle:
        'This interactive modal previews the future voice experience. No audio is recorded, transmitted, or answered by an AI model yet.',
      idleLabel: 'Tap to preview listening animation',
      activeLabel: 'Visual animation active — tap to stop',
      disclaimerBox:
        'Honest Preview: Kissan Vox AI’s backend, speech recognition, and Agentic AI pipeline are currently planned for the next phase. Clicking the microphone button only toggles a visual soundwave animation.',
      examplesTitle: 'Example Questions This System Will Support',
      exampleSelectedNote:
        'Preview only — Once the backend and AI agent are connected, this question will flow through Listen → Understand → Think → Respond in your selected language.',
      examples: [
        'Which crop suits red soil with moderate rainfall this season?',
        'Which central government schemes support crop insurance?',
        'What is the latest paddy price in the nearby mandi?',
        'How does the Soil Health Card scheme help my farm?',
      ],
      closeLabel: 'Close Preview',
    },
  },

  te: {
    brandSubtext: true,
    tagline: 'మీ గొంతు, మీ భాష, మీ వ్యవసాయ సహచరుడు.',
    nav: {
      home: 'హోమ్',
      features: 'ఫీచర్లు',
      smartTools: 'స్మార్ట్ సాధనాలు',
      schemes: 'పథకాలు',
      howItWorks: 'ఎలా పనిచేస్తుంది',
      about: 'మా గురించి',
      startTalking: 'మాట్లాడండి',
    },
    hero: {
      badge: 'వ్యవసాయం · ఏజెంటిక్ AI · వాయిస్-ఫస్ట్',
      headingStart: 'స్మార్ట్ వ్యవసాయం ',
      headingAccent: 'మీ గొంతుతోనే మొదలవుతుంది.',
      subtitle:
        'టైప్ చేయాల్సిన అవసరం లేకుండా, క్లిష్టమైన యాప్‌లు నేర్చుకోవాల్సిన పని లేకుండా — రైతులు తమ సొంత తెలుగు లేదా ఇంగ్లీష్ భాషలో మాట్లాడి వ్యవసాయ మార్గదర్శకత్వం పొందేలా రూపొందించిన వాయిస్-ఫస్ట్ AI సహాయకుడు.',
      primaryCta: 'మాట్లాడటం ప్రారంభించండి',
      secondaryCta: 'ఫీచర్లు చూడండి',
      highlights: [
        'తెలుగు & ఇంగ్లీష్ మద్దతు',
        'వాయిస్-ఫస్ట్ అనుభవం',
        'ఏజెంటిక్ AI ఆర్కిటెక్చర్',
        'రైతుల కోసం రూపొందించబడింది',
      ],
      chipTopTitle: 'వాయిస్ ఇంటర్‌ఫేస్ కాన్సెప్ట్',
      chipTopSubtitle: 'UI ప్రివ్యూ సిద్ధంగా ఉంది',
      chipBottomTitle: 'ద్విభాషా రూపకల్పన',
      chipBottomSubtitle: 'తెలుగు · English',
      imageAlt:
        'సూర్యోదయం సమయంలో పచ్చని వరి పొలంలో స్మార్ట్‌ఫోన్‌తో మాట్లాడుతున్న రైతు',
    },
    features: {
      eyebrow: 'ప్రధాన సౌకర్యాలు',
      heading: 'ప్రతి వ్యవసాయ ప్రశ్నకు అనుగుణంగా రూపొందించబడింది',
      subtitle:
        'ఒకే సులభమైన వాయిస్ ఇంటర్‌ఫేస్‌లో ఆరు ప్రధాన విభాగాలు. బ్యాకెండ్ కనెక్ట్ అయ్యాక ప్రతి విభాగం ఏమి అందిస్తుందో చూడటానికి కార్డుపై క్లిక్ చేయండి.',
      statusPlanned: 'ప్లాన్ చేసిన విభాగం',
      statusCore: 'ప్రధాన అనుభవం',
      previewPrompt: 'వివరాలు చూడండి',
      openToolCta: 'టూల్ తెరవండి',
      exploreSchemesCta: 'పథకాల విభాగం చూడండి',
      modalNote:
        'ఫ్రంటెండ్ ప్రివ్యూ: ఈ విభాగం తదుపరి బ్యాకెండ్ మరియు ఏజెంటిక్ AI ఇంటిగ్రేషన్ కోసం రూపొందించబడింది. లైవ్ డేటా మరియు AI సమాధానాలు ఇంకా కనెక్ట్ చేయబడలేదు.',
      plannedCapabilitiesLabel: 'ప్లాన్ చేసిన సౌకర్యాలు',
      items: [
        {
          id: 'crops',
          title: 'పంటల సిఫార్సులు',
          shortDesc:
            'నేల రకం, సీజన్, నీటి లభ్యత మరియు ప్రాంతం ఆధారంగా అనువైన పంటల సూచనలు.',
          detailDesc:
            'వ్యవసాయ డేటా మరియు ఏజెంటిక్ AI కనెక్ట్ అయ్యాక, రైతులు తమ భూమి మరియు సీజన్ గురించి గొంతు ద్వారా చెప్పి పంట ఎంపికలను పొందగలరు.',
          capabilities: [
            'ఖరీఫ్, రబీ సీజన్లకు అనువైన పంట ఎంపికలు',
            'నేల మరియు నీటి లభ్యత ఆధారిత సూచనలు',
            'సులభంగా అర్థమయ్యే భాషలో వివరణ',
          ],
          status: 'planned',
        },
        {
          id: 'weather',
          title: 'వాతావరణ సమాచారం',
          shortDesc:
            'స్థానిక వాతావరణ సూచనలు, వర్ష సూచన, తేమ మరియు వేడి హెచ్చరికలపై సులభమైన వాయిస్ సమాచారం.',
          detailDesc:
            'విశ్వసనీయ వాతావరణ APIలతో అనుసంధానం చేయడం ద్వారా “రేపు వర్షం పడుతుందా?” అని అడిగి స్పష్టమైన సమాచారం వినవచ్చు.',
          capabilities: [
            'ప్రాంతీయ వాతావరణ అంచనాలు',
            'వర్షం మరియు పిచికారీ సమయ సూచనలు',
            'ఉష్ణోగ్రత మరియు గాలి వేగంపై సులభమైన అప్‌డేట్లు',
          ],
          status: 'planned',
        },
        {
          id: 'market',
          title: 'మార్కెట్ ధరల సమాచారం',
          shortDesc:
            'పంట అమ్మే ముందు సమీప మండీ ధరలు మరియు మార్కెట్ పోలికలను గొంతు ద్వారా తెలుసుకోండి.',
          detailDesc:
            'క్లిష్టమైన ధరల పట్టికలు చూడకుండానే సమీప మార్కెట్ ధరలను పోల్చుకోవడానికి వ్యవసాయ మార్కెట్ ఫీడ్‌లతో అనుసంధానించబడుతుంది.',
          capabilities: [
            'పంట వారీగా మండీ ధరల వివరాలు',
            'సమీప మార్కెట్ల ధరల పోలిక',
            'క్వింటాల్ / కిలో ప్రాతిపదికన స్పష్టమైన వివరణ',
          ],
          status: 'planned',
        },
        {
          id: 'guidance',
          title: 'వ్యవసాయ మార్గదర్శకత్వం',
          shortDesc:
            'విత్తడం, నీటిపారుదల సమయాలు, పోషకాల సమతుల్యత మరియు చీడపీడల నివారణపై దశలవారీ సూచనలు.',
          detailDesc:
            'పంట దశకు తగిన ప్రాక్టికల్ వ్యవసాయ సలహాలను సులభంగా అందించేలా రూపొందించబడింది.',
          capabilities: [
            'పంట దశను బట్టి మెరుగైన పద్ధతులు',
            'నీరు మరియు ఎరువుల యాజమాన్య చిట్కాలు',
            'చీడపీడల ముందస్తు నివారణ అవగాహన',
          ],
          status: 'planned',
        },
        {
          id: 'schemes',
          title: 'ప్రభుత్వ పథకాలు',
          shortDesc:
            'ప్రముఖ భారతీయ రైతు సంక్షేమ, బీమా, రుణ, మట్టి మరియు నీటిపారుదల పథకాల వివరాలను అధికారిక లింకులతో చూడండి.',
          detailDesc:
            'అధికారిక .gov.in పోర్టల్‌లకు అనుసంధానం చేసిన పథకాల సారాంశాలు. తదుపరి దశలో గొంతు ద్వారా అర్హత సమాచారం సులభంగా తెలుసుకోవచ్చు.',
          capabilities: [
            'విభాగాల వారీగా సులభమైన ఫిల్టర్లు',
            'ధృవీకరించిన అధికారిక .gov.in పోర్టల్ లింకులు',
            'తదుపరి దశలో వాయిస్ ఆధారిత పథకాల అన్వేషణ',
          ],
          status: 'planned',
        },
        {
          id: 'voice',
          title: 'గొంతు ఆధారిత సహాయం',
          shortDesc:
            'తెలుగు లేదా ఇంగ్లీష్‌లో సహజంగా మాట్లాడి స్పష్టమైన సమాధానాలు వినండి — టైపింగ్ అడ్డంకులు లేవు.',
          detailDesc:
            'కిసాన్ వాక్స్ AI ప్రధాన బలం. స్పీచ్ రికగ్నిషన్, భాషా అవగాహన, ఏజెంటిక్ AI మరియు సహజమైన వాయిస్ అవుట్‌పుట్‌లను ఒకే చోట చేర్చుతుంది.',
          capabilities: [
            'ఒక్క ట్యాప్‌తో సులభమైన మైక్రోఫోన్ ఫ్లో',
            'తెలుగు మరియు ఇంగ్లీష్ భాషల మద్దతు',
            'స్పష్టంగా, ప్రశాంతంగా అర్థమయ్యే వాయిస్ సమాధానాలు',
          ],
          status: 'core',
          featured: true,
        },
      ],
    },
    schemes: {
      eyebrow: 'అధికారిక సంక్షేమ వనరులు',
      heading: 'రైతుల కోసం ప్రభుత్వ పథకాలు',
      subtitle:
        'తాజా మరియు ఖచ్చితమైన నిబంధనల కోసం అధికారిక ప్రభుత్వ పోర్టల్‌లకు నేరుగా లింక్ చేయబడిన ప్రధాన కేంద్ర వ్యవసాయ పథకాల సారాంశాలను పరిశీలించండి.',
      filterAriaLabel: 'విభాగాల వారీగా పథకాలను ఫిల్టర్ చేయండి',
      searchPlaceholder: 'పథకం పేరు వెతకండి (ఉదా: PM-KISAN, బీమా)...',
      clearSearchLabel: 'సెర్చ్ తొలగించండి',
      officialLinkLabel: 'అధికారిక పోర్టల్',
      askVoiceLabel: 'వాయిస్ ద్వారా అడగండి',
      emptyTitle: 'సరిపోయే పథకాలు కనిపించలేదు',
      emptySubtitle: 'సెర్చ్ పదాన్ని తొలగించి లేదా వేరే విభాగాన్ని ఎంచుకుని మళ్లీ ప్రయత్నించండి.',
      resetFiltersLabel: 'అన్ని పథకాలు చూపండి',
      disclaimer:
        'సమాచార సూచన మాత్రమే: ఇవి అధికారిక .gov.in పోర్టల్‌లకు లింక్ చేయబడిన సంక్షిప్త సారాంశాలు మాత్రమే. లైవ్ అర్హత తనిఖీ లేదా దరఖాస్తులు ఇంకా బ్యాకెండ్‌కు కనెక్ట్ చేయబడలేదు — దయచేసి ఎప్పుడూ అధికారిక వెబ్‌సైట్‌లో తాజా నిబంధనలను నిర్ధారించుకోండి.',
      categories: [
        { id: 'all', label: 'అన్ని పథకాలు' },
        { id: 'income', label: 'ఆదాయ సహాయం' },
        { id: 'insurance', label: 'బీమా' },
        { id: 'credit', label: 'రుణం & మౌలిక సదుపాయాలు' },
        { id: 'soil', label: 'మట్టి & సేంద్రీయ' },
        { id: 'mech', label: 'యంత్రాలు & మార్కెట్' },
        { id: 'irrigation', label: 'నీటిపారుదల & ఉద్యానవనం' },
        { id: 'discovery', label: 'పథకాల అన్వేషణ' },
      ],
      items: [
        {
          id: 'pm-kisan',
          category: 'income',
          categoryLabel: 'ఆదాయ సహాయం',
          scopeLabel: 'కేంద్రం',
          shortName: 'PM-KISAN',
          fullName: 'ప్రధానమంత్రి కిసాన్ సమ్మాన్ నిధి',
          summary:
            'అర్హులైన భూమి కలిగిన రైతు కుటుంబాల వ్యవసాయ అవసరాలకు నేరుగా ఆదాయ సహాయం అందించే పథకం.',
          highlights: [
            'దేశవ్యాప్తంగా అర్హులైన రైతు కుటుంబాలకు మద్దతు',
            'నేరుగా బ్యాంక్ ఖాతాకు (DBT) బదిలీ',
            'అధికారిక పోర్టల్‌లో e-KYC మరియు స్థితిని చూడండి',
          ],
          url: 'https://pmkisan.gov.in',
        },
        {
          id: 'pmfby',
          category: 'insurance',
          categoryLabel: 'బీమా',
          scopeLabel: 'కేంద్రం',
          shortName: 'PMFBY',
          fullName: 'ప్రధానమంత్రి ఫసల్ బీమా యోజన',
          summary:
            'ప్రకృతి వైపరీత్యాలు, చీడపీడలు మరియు పంట వ్యాధుల వల్ల కలిగే నష్టాల నుండి రైతులకు రక్షణ కల్పించే పంట బీమా పథకం.',
          highlights: [
            'విత్తడానికి ముందు నుండి కోత తర్వాత వరకు రక్షణ',
            'రుణం ఉన్న మరియు లేని రైతులకు అందుబాటులో',
            'పోర్టల్‌లో ప్రీమియం లెక్కింపు మరియు క్లెయిమ్ వివరాలు',
          ],
          url: 'https://pmfby.gov.in',
        },
        {
          id: 'kcc',
          category: 'credit',
          categoryLabel: 'రుణం & మౌలిక సదుపాయాలు',
          scopeLabel: 'కేంద్రం',
          shortName: 'KCC / కిసాన్ రుణ పోర్టల్',
          fullName: 'కిసాన్ క్రెడిట్ కార్డ్ & వడ్డీ రాయితీ',
          summary:
            'విత్తనాలు, ఎరువులు మరియు వ్యవసాయ అనుబంధ అవసరాల కోసం తక్కువ వడ్డీతో స్వల్పకాలిక రుణ సదుపాయం.',
          highlights: [
            'పంట సాగు మరియు అనుబంధ పనులకు ఆర్థిక మద్దతు',
            'వడ్డీ రాయితీ వివరాల ట్రాకింగ్ సదుపాయం',
            'బ్యాంకులు మరియు అధికారిక మార్గాల ద్వారా దరఖాస్తు',
          ],
          url: 'https://fasalrin.gov.in',
        },
        {
          id: 'aif',
          category: 'credit',
          categoryLabel: 'రుణం & మౌలిక సదుపాయాలు',
          scopeLabel: 'కేంద్రం',
          shortName: 'AIF',
          fullName: 'అగ్రికల్చర్ ఇన్‌ఫ్రాస్ట్రక్చర్ ఫండ్',
          summary:
            'కోల్డ్ స్టోరేజ్, గోదాములు, గ్రేడింగ్ యూనిట్లు మరియు కోత తర్వాత నిర్వహణ ప్రాజెక్టులకు మధ్య-దీర్ఘకాలిక ఆర్థిక సహాయం.',
          highlights: [
            'గిడ్డంగులు, కోల్డ్-చైన్ మరియు ఫార్మ్-గేట్ మౌలిక సదుపాయాలకు మద్దతు',
            'వడ్డీ రాయితీ మరియు క్రెడిట్ గ్యారంటీ సదుపాయం',
            'రైతులు, FPOలు, సహకార సంఘాలు మరియు వ్యవసాయ పారిశ్రామికవేత్తలకు అవకాశం',
          ],
          url: 'https://agriinfra.dac.gov.in/',
        },
        {
          id: 'shc',
          category: 'soil',
          categoryLabel: 'మట్టి & సేంద్రీయ',
          scopeLabel: 'కేంద్రం',
          shortName: 'Soil Health Card',
          fullName: 'మట్టి ఆరోగ్య కార్డు పథకం',
          summary:
            'పంట వారీగా నేల పోషకాల స్థితిని తెలిపి, దీర్ఘకాలిక భూసారాన్ని పెంచేందుకు సమతుల్య ఎరువుల సూచనలు ఇస్తుంది.',
          highlights: [
            'నేల పోషకాలు మరియు pH పరీక్షలు',
            'పంటను బట్టి సమతుల్య ఎరువుల మోతాదు సూచన',
            'సమీప మట్టి పరీక్షా కేంద్రాల వివరాలు ఆన్‌లైన్‌లో',
          ],
          url: 'https://soilhealth.dac.gov.in',
        },
        {
          id: 'pkvy',
          category: 'soil',
          categoryLabel: 'మట్టి & సేంద్రీయ',
          scopeLabel: 'కేంద్రం',
          shortName: 'PKVY',
          fullName: 'పరంపరాగత కృషి వికాస్ యోజన',
          summary:
            'రసాయన ఎరువుల వాడకాన్ని తగ్గిస్తూ, క్లస్టర్ ఆధారిత సేంద్రీయ వ్యవసాయం మరియు నేల ఆరోగ్యాన్ని ప్రోత్సహించే పథకం.',
          highlights: [
            'రసాయన రహిత సేంద్రీయ సాగు క్లస్టర్లకు మద్దతు',
            'PGS-India సేంద్రీయ ధృవీకరణ సదుపాయం',
            'రైతు సంఘాలు మరియు పంట గుర్తింపు వివరాల ట్రాకింగ్',
          ],
          url: 'https://pgsindia-ncof.gov.in',
        },
        {
          id: 'smam',
          category: 'mech',
          categoryLabel: 'యంత్రాలు & మార్కెట్',
          scopeLabel: 'కేంద్రం',
          shortName: 'SMAM',
          fullName: 'వ్యవసాయ యాంత్రీకరణ ఉప-మిషన్',
          summary:
            'చిన్న మరియు సన్నకారు రైతులకు సబ్సిడీలు మరియు కస్టమ్ హైరింగ్ సెంటర్ల (CHC) ద్వారా ఆధునిక వ్యవసాయ యంత్రాలను అందుబాటులోకి తెస్తుంది.',
          highlights: [
            'ట్రాక్టర్లు మరియు ఆధునిక పనిముట్లకు సులభ అందుబాటు',
            'కస్టమ్ హైరింగ్ సెంటర్లు & ఫార్మ్ మెషీనరీ బ్యాంకులకు ప్రోత్సాహం',
            'రాష్ట్ర అమలు మరియు సబ్సిడీ నిబంధనలు అధికారిక పోర్టల్‌లో',
          ],
          url: 'https://farmech.dac.gov.in/',
        },
        {
          id: 'enam',
          category: 'mech',
          categoryLabel: 'యంత్రాలు & మార్కెట్',
          scopeLabel: 'కేంద్రం',
          shortName: 'e-NAM',
          fullName: 'జాతీయ వ్యవసాయ ఆన్‌లైన్ మార్కెట్',
          summary:
            'పారదర్శక ధరల నిర్ణయం మరియు విస్తృత కొనుగోలుదారుల చేరువ కోసం APMC మండీలను ఒకే డిజిటల్ వేదికపై కలిపే పోర్టల్.',
          highlights: [
            'దేశవ్యాప్తంగా అనుసంధానించబడిన నియంత్రిత మండీలు',
            'ఆన్‌లైన్ వేలం మరియు పారదర్శక వ్యాపార విధానాలు',
            'సమీప మండీల వివరాలు మరియు ధరలను పోర్టల్‌లో చూడండి',
          ],
          url: 'https://www.enam.gov.in/',
        },
        {
          id: 'pmksy',
          category: 'irrigation',
          categoryLabel: 'నీటిపారుదల & ఉద్యానవనం',
          scopeLabel: 'కేంద్రం',
          shortName: 'PMKSY',
          fullName: 'ప్రధానమంత్రి కృషి సించాయి యోజన',
          summary:
            'డ్రిప్ మరియు స్ప్రింక్లర్ విధానాల ద్వారా నీటిపారుదల విస్తరణ మరియు నీటి వినియోగ సామర్థ్యాన్ని పెంచే పథకం.',
          highlights: [
            'ప్రతి నీటి చుక్కకు అధిక పంట (Per Drop More Crop)',
            'నీటిని ఆదా చేసే బిందు మరియు తుంపర సేద్యం',
            'రాష్ట్రాల వారీగా అమలు వివరాలు అధికారిక సైట్‌లో',
          ],
          url: 'https://pmksy.gov.in',
        },
        {
          id: 'midh',
          category: 'irrigation',
          categoryLabel: 'నీటిపారుదల & ఉద్యానవనం',
          scopeLabel: 'కేంద్రం',
          shortName: 'MIDH',
          fullName: 'సమీకృత ఉద్యానవన అభివృద్ధి మిషన్',
          summary:
            'పండ్లు, కూరగాయలు, పూలు, సుగంధ ద్రవ్యాలు, పుట్టగొడుగులు మరియు గ్రీన్‌హౌస్ సాగుతో సహా ఉద్యానవన రంగ అభివృద్ధికి మద్దతు ఇస్తుంది.',
          highlights: [
            'నర్సరీలు, పండ్ల తోటలు, గ్రీన్‌హౌస్ మరియు షేడ్ నెట్‌లకు ప్రోత్సాహం',
            'కోత తర్వాత నిర్వహణ మరియు కోల్డ్-చైన్ సదుపాయాలు',
            'రాష్ట్ర ఉద్యానవన మిషన్లు మరియు NHB ద్వారా అమలు',
          ],
          url: 'https://midh.gov.in/',
        },
        {
          id: 'myscheme',
          category: 'discovery',
          categoryLabel: 'పథకాల అన్వేషణ',
          scopeLabel: 'జాతీయ పోర్టల్',
          shortName: 'myScheme',
          fullName: 'జాతీయ ప్రభుత్వ పథకాల వేదిక',
          summary:
            'వ్యవసాయం మరియు గ్రామీణ అవసరాలకు సంబంధించిన కేంద్ర, రాష్ట్ర పథకాలను ఒకే చోట వెతికే అధికారిక భారత ప్రభుత్వ పోర్టల్.',
          highlights: [
            'కేంద్ర మరియు రాష్ట్ర రైతు పథకాల వివరాలు ఒకే చోట',
            'రాష్ట్రం, వృత్తి మరియు విభాగం ఆధారంగా సులభ శోధన',
            'అధికారిక దరఖాస్తు సూచనలకు నేరుగా లింకులు',
          ],
          url: 'https://www.myscheme.gov.in',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'ఏజెంటిక్ AI విధానం',
      heading: 'కిసాన్ వాక్స్ AI ఎలా పనిచేస్తుంది',
      subtitle:
        'రైతు మాట్లాడిన ప్రశ్నను స్పష్టమైన, భాషకు తగిన వ్యవసాయ మార్గదర్శకంగా మార్చే నాలుగు దశల పారదర్శక ప్రక్రియ.',
      illustrationAlt:
        'ఉదయపు ఆకాశంలో పచ్చని శబ్ద తరంగాలతో పంట పొలాల ఆధునిక చిత్రం',
      illustrationCaption: 'కాన్సెప్ట్ వర్క్‌ఫ్లో · వాయిస్-ఫస్ట్ వ్యవసాయ ఆర్కిటెక్చర్',
      steps: [
        {
          number: '01',
          key: 'listen',
          title: 'వినండి (Listen)',
          tag: 'స్పీచ్ క్యాప్చర్',
          desc: 'రైతు ఒక్క ట్యాప్‌తో తెలుగు లేదా ఇంగ్లీష్‌లో సహజంగా మాట్లాడతారు — టైపింగ్ లేదా సంక్లిష్టమైన మెనూలు అవసరం లేదు.',
        },
        {
          number: '02',
          key: 'understand',
          title: 'అర్థం చేసుకోండి (Understand)',
          tag: 'భాష & ఉద్దేశ్యం',
          desc: 'మాటలను అర్థం చేసుకొని భాష, పంట సందర్భం, ప్రాంతం మరియు ఖచ్చితమైన ప్రశ్నను గుర్తిస్తుంది.',
        },
        {
          number: '03',
          key: 'think',
          title: 'ఆలోచించండి (Think)',
          tag: 'ఏజెంటిక్ విశ్లేషణ',
          desc: 'సరైన సమాధానం కోసం పంటల సమాచారం, వాతావరణం లేదా మార్కెట్ ధరల వంటి సరైన సాధనాలను AI ఏజెంట్ ఎంచుకుంటుంది.',
        },
        {
          number: '04',
          key: 'respond',
          title: 'స్పందించండి (Respond)',
          tag: 'వాయిస్ అవుట్‌పుట్',
          desc: 'రైతు ఎంచుకున్న భాషలోనే సులభంగా అర్థమయ్యే వాయిస్ మరియు టెక్స్ట్ రూపంలో స్పష్టమైన సమాధానం అందిస్తుంది.',
        },
      ],
    },
    about: {
      eyebrow: 'ప్రాజెక్ట్ గురించి',
      heading: 'గొంతు ద్వారా సాంకేతికతను, రోజువారీ వ్యవసాయాన్ని కలపడం',
      storyP1:
        'చాలా డిజిటల్ వ్యవసాయ యాప్‌లు ఎక్కువ టెక్స్ట్‌తో, ఇంగ్లీష్‌కు మాత్రమే పరిమితమై సంక్లిష్టంగా ఉంటాయి. కిసాన్ వాక్స్ AI ప్రతి రైతు సహజంగా ఉపయోగించే తమ గొంతునే ప్రధాన ఇంటర్‌ఫేస్‌గా మారుస్తుంది.',
      storyP2:
        'జాతీయ స్థాయి హ్యాకథాన్ ప్రాజెక్ట్‌గా రూపొందించబడిన ఈ హోమ్‌పేజీ, తెలుగు మరియు ఇంగ్లీష్ భాషలలో స్పష్టమైన, నమ్మకమైన, ఆధునిక ఫ్రంటెండ్ అనుభవాన్ని అందిస్తుంది.',
      imageAlt: 'గ్రామీణ భారతదేశంలో ఉదయం మంచు బిందువులతో పచ్చని వరి మొక్కలు',
      stageBadge: 'హ్యాకథాన్ ప్రోటోటైప్ · లైవ్ వాయిస్ & బ్యాకెండ్ కనెక్ట్ అయ్యాయి',
      pillars: [
        {
          title: 'స్థానిక భాషకు ప్రాధాన్యత',
          desc: 'తెలుగు మరియు ఇంగ్లీష్ రెండింటికీ చక్కటి డిజైన్ మరియు స్పష్టమైన టైపోగ్రఫీతో మద్దతు.',
        },
        {
          title: 'సులభమైన UX',
          desc: 'ఎండలో కూడా మొబైల్ స్క్రీన్‌పై సులభంగా చదవగలిగే కాంట్రాస్ట్ మరియు స్పష్టమైన లేఅవుట్.',
        },
        {
          title: 'పారదర్శక ఆర్కిటెక్చర్',
          desc: 'నకిలీ AI సమాధానాలు లేవు. బ్యాకెండ్ జతచేయడానికి ముందు ఇది నిజమైన UI పునాది.',
        },
      ],
      roadmapTitle: 'ప్రాజెక్ట్ రోడ్‌మ్యాప్',
      roadmap: [
        {
          phase: 'దశ 1',
          label: 'రెస్పాన్సివ్ ఫ్రంటెండ్ హోమ్‌పేజీ & ద్విభాషా UI',
          status: 'పూర్తయింది',
          done: true,
        },
        {
          phase: 'దశ 2',
          label: 'Sarvam AI వాయిస్ ఏజెంట్ SDK, లైవ్ స్పీచ్ & సెక్యూర్ ప్రాక్సీ',
          status: 'పూర్తయింది',
          done: true,
        },
        {
          phase: 'దశ 3',
          label: 'లైవ్ వాతావరణ API, 12 స్మార్ట్ సాధనాలు, ఏపీ పథకాలు & KCC రుణాలు',
          status: 'పూర్తయింది',
          done: true,
        },
        {
          phase: 'దశ 4',
          label: 'మార్కెట్ ధరల ప్రాక్సీ, అధికారిక MSP, ఫీల్డ్ వాలిడేషన్ ఇంజిన్ & ఆటోమేటెడ్ టెస్టులు',
          status: 'పూర్తయింది',
          done: true,
        },
        {
          phase: 'దశ 5',
          label: 'MobileNetV2 ONNX వెయిట్స్ ధృవీకరణ (38 తరగతులు), లైవ్ AGMARKNET & ఫీల్డ్ వాలిడేషన్',
          status: 'పూర్తయింది',
          done: true,
        },
        {
          phase: 'దశ 6',
          label: 'ఏపీ 24 జిల్లాల డేటాసెట్, నిపుణుల ధృవీకరణ పోర్టల్ & మోడల్ పర్యవేక్షణ డాష్‌బోర్డ్',
          status: 'పూర్తయింది',
          done: true,
        },
        {
          phase: 'దశ 7',
          label: 'నిజమైన AP ఫీల్డ్ ఫోటోల సేకరణ, హిందీ మద్దతు & మోడల్ రీట్రైనింగ్',
          status: 'తదుపరి',
          done: false,
        },
      ],
    },
    cta: {
      eyebrow: 'హ్యాకథాన్ ప్రోటోటైప్ ప్రివ్యూ',
      heading: 'వాయిస్-ఫస్ట్ ఇంటర్‌ఫేస్‌ను చూడండి',
      subtitle:
        'తెలుగు లేదా ఇంగ్లీష్‌లో కిసాన్ వాక్స్ AI ఇంటరాక్టివ్ UI ప్రివ్యూను పరిశీలించండి. పూర్తి స్థాయి వాయిస్-ఆధారిత ఏజెంటిక్ AI ప్లాట్‌ఫారమ్‌గా విస్తరించడానికి సిద్ధంగా ఉంది.',
      primary: 'మాట్లాడటం ప్రారంభించండి',
      secondary: 'ఎలా పనిచేస్తుందో చూడండి',
    },
    footer: {
      description:
        'రైతులు తమ సొంత భాషలో పంట సలహాలు, వాతావరణం మరియు మార్కెట్ సమాచారాన్ని సులభంగా తెలుసుకునే వాయిస్-ఫస్ట్ ఏజెంటిక్ AI కాన్సెప్ట్.',
      navTitle: 'నావిగేషన్',
      projectTitle: 'ప్రాజెక్ట్ స్థితి',
      disclaimer:
        'పారదర్శకత గమనిక: ఇది కిసాన్ వాక్స్ AI హ్యాకథాన్ ప్రాజెక్ట్ యొక్క ఫ్రంటెండ్ హోమ్‌పేజీ ప్రోటోటైప్ మాత్రమే. బ్యాకెండ్ సేవలు, లైవ్ APIలు మరియు AI వాయిస్ మోడల్స్ ఇంకా కనెక్ట్ చేయబడలేదు.',
      copyright: '© 2026 Kissan Vox AI. స్మార్ట్ మరియు సులభమైన వ్యవసాయం కోసం.',
    },
    voiceModal: {
      badge: 'UI ప్రివ్యూ మోడ్ · బ్యాకెండ్ కనెక్ట్ కాలేదు',
      title: 'కిసాన్ వాక్స్ AI వాయిస్ స్టూడియో',
      subtitle:
        'ఈ ఇంటరాక్టివ్ మోడల్ భవిష్యత్ వాయిస్ అనుభవాన్ని చూపుతుంది. ప్రస్తుతం ఎటువంటి ఆడియో రికార్డ్ చేయబడదు లేదా AIకి పంపబడదు.',
      idleLabel: 'యానిమేషన్ ప్రివ్యూ చూడటానికి ట్యాప్ చేయండి',
      activeLabel: 'విజువల్ యానిమేషన్ ఆన్‌లో ఉంది — ఆపడానికి ట్యాప్ చేయండి',
      disclaimerBox:
        'నిజాయితీ ప్రివ్యూ: బ్యాకెండ్, స్పీచ్ రికగ్నిషన్ మరియు ఏజెంటిక్ AI తదుపరి దశలో కనెక్ట్ చేయబడతాయి. మైక్రోఫోన్ బటన్ ప్రస్తుతం విజువల్ సౌండ్‌వేవ్ యానిమేషన్‌ను మాత్రమే చూపుతుంది.',
      examplesTitle: 'ఈ సిస్టమ్ భవిష్యత్తులో మద్దతు ఇచ్చే ఉదాహరణ ప్రశ్నలు',
      exampleSelectedNote:
        'ప్రివ్యూ మాత్రమే — బ్యాకెండ్ మరియు AI ఏజెంట్ కనెక్ట్ అయ్యాక, ఈ ప్రశ్న వినండి → అర్థం చేసుకోండి → ఆలోచించండి → స్పందించండి ప్రక్రియ ద్వారా మీ భాషలో సమాధానం ఇస్తుంది.',
      examples: [
        'ఈ సీజన్‌లో ఎర్ర నేలకు, తక్కువ వర్షపాతానికి ఏ పంట బాగుంటుంది?',
        'పంట బీమా కోసం ఏ కేంద్ర ప్రభుత్వ పథకం ఉపయోగపడుతుంది?',
        'సమీప మండీలో తాజా వరి ధర ఎంత ఉంది?',
        'మట్టి ఆరోగ్య కార్డు పథకం నా పొలానికి ఎలా సహాయపడుతుంది?',
      ],
      closeLabel: 'ప్రివ్యూ మూసివేయండి',
    },
  },
}

