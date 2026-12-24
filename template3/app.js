(() => {
  'use strict';

  const STORAGE_KEY = 'prathu_template3_marathi_v3';

  // =========================================================================
  // 1. MARATHI DATE & DAY (वार) AUTO-FORMATTER + PRESET LIBRARY
  // =========================================================================
  const MARATHI_DAYS = [
    'रविवार',
    'सोमवार',
    'मंगळवार',
    'बुधवार',
    'गुरुवार',
    'शुक्रवार',
    'शनिवार',
  ];

  const MARATHI_MONTHS = [
    'जानेवारी',
    'फेब्रुवारी',
    'मार्च',
    'एप्रिल',
    'मे',
    'जून',
    'जुलै',
    'ऑगस्ट',
    'सप्टेंबर',
    'ऑक्टोबर',
    'नोव्हेंबर',
    'डिसेंबर',
  ];

  const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

  function toMarathiDigits(str) {
    return String(str).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
  }

  function getMarathiDay(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return '';
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    return MARATHI_DAYS[dt.getDay()] || '';
  }

  function formatMarathiDate(isoDate) {
    if (!isoDate) return '';
    const parts = isoDate.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
    const [y, m, d] = parts;
    return `${toMarathiDigits(d)} ${MARATHI_MONTHS[m - 1] || ''} ${toMarathiDigits(y)}`;
  }

  // Wording presets directly from the Marathi Wedding Invitation Specification
  const PRESETS = {
    ganeshCaptions: [
      '॥ श्री गणेशाय नमः ॥',
      'श्री गणेशाच्या कृपेने मंगलारंभ',
      'गणपती बाप्पा मोरया!',
    ],
    ganeshMantras: [
      'वक्रतुंड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      'श्री गणेशाय नमः।\nमंगलमूर्ती मोरया, मंगलकार्यास शुभारंभ॥',
    ],
    familyTexts: [
      '[परिवाराचे नाव] परिवार\nआपणांस सस्नेह आमंत्रित करीत आहे.',
      '[परिवाराचे नाव] परिवाराचे आपणांस सहर्ष निमंत्रण!',
      'आनंदाच्या या मंगलप्रसंगी आपणांस सस्नेह निमंत्रण!',
      '[परिवाराचे नाव] परिवार आपल्या स्वागतास उत्सुक आहे.',
    ],
    coupleTexts: [
      'आमची लाडकी कन्या\n[वधूचे नाव]\nआणि\nआमचे लाडके सुपुत्र\n[वराचे नाव]\nयांचा शुभविवाह सोहळा आयोजित केला आहे.',
      'दोन मनांचा, दोन कुटुंबांचा सुंदर मिलाफ…',
      '[वधूचे नाव] आणि [वराचे नाव] यांच्या शुभविवाहाचे सस्नेह निमंत्रण!',
      'एका नव्या आयुष्याची मंगल सुरुवात…',
    ],
    sakharpudaTexts: [
      'साखरेच्या गोडव्याने\nनात्याची गोड सुरुवात…\n\nसाखरपुडा समारंभास\nआपणांस सस्नेह निमंत्रण!',
      'दोन कुटुंबांच्या नात्याची गोड सुरुवात!',
    ],
    haladTexts: [
      'हळदीचा रंग, आनंदाचा संग…\nया मंगल सोहळ्यास आपली उपस्थिती प्रार्थनीय आहे.',
      'हळदीच्या शुभ रंगात रंगूया!',
      'हळद लागली, आनंदाची चाहूल झाली!',
      'आनंदाचे क्षण एकत्र साजरे करूया!',
    ],
    weddingTexts: [
      '॥ शुभमंगल सावधान ॥\n\n[वधूचे नाव] आणि [वराचे नाव]\nयांच्या शुभविवाह सोहळ्यास\nआपणांस सस्नेह निमंत्रण!',
      'मंगलाष्टकांच्या मंगल स्वरात, नव्या आयुष्याची सुरुवात…',
      'दोन जीवांचा सुंदर मिलाफ, एका नव्या प्रवासाची सुरुवात…',
      'या मंगल क्षणी आपली उपस्थिती आणि शुभाशीर्वाद अपेक्षित आहेत.',
    ],
    receptionTexts: [
      'नव्या नात्याचा आनंद,\nनव्या प्रवासाचा उत्सव…\n\nस्वागत समारंभास आपले सहर्ष स्वागत!',
      'आपल्या उपस्थितीने आमचा आनंद द्विगुणित करावा.',
      'नवदांपत्याच्या स्वागत समारंभास सस्नेह निमंत्रण!',
      'आपली उपस्थिती, आमच्या आनंदाची खरी शोभा!',
    ],
    closingTexts: [
      'आपली उपस्थिती आणि शुभाशीर्वाद\nआमच्यासाठी अनमोल आहेत.\n\nमनःपूर्वक धन्यवाद!',
      'आपल्या सदिच्छा आणि आशीर्वादांनी आमचा आनंद द्विगुणित करावा.\nमनःपूर्वक आभार!',
    ],
    rsvpButtons: ['उपस्थिती कळवा', 'RSVP करा', 'आयोजकांशी संपर्क साधा'],
  };

  function getDefaultData() {
    return {
      ganesh: {
        caption: '॥ श्री गणेशाय नमः ॥',
        mantra:
          'वक्रतुंड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
        customImage: '',
      },
      family: {
        heading: 'सस्नेह निमंत्रण',
        familyName: 'कुलकर्णी व देशमुख',
        text: '[परिवाराचे नाव] परिवार\nआपणांस सस्नेह आमंत्रित करीत आहे.',
      },
      couple: {
        brideName: 'अदिती',
        brideScript: 'Aditi',
        brideParents: 'सौ. सुनिता व श्री. प्रदीप देशमुख यांची लाडकी कन्या',
        bridePhoto: '',
        groomName: 'विवेक',
        groomScript: 'Vivek',
        groomParents: 'सौ. मंगल व श्री. सुभाष कुलकर्णी यांचे लाडके सुपुत्र',
        groomPhoto: '',
        announcementText:
          'आमची लाडकी कन्या\n[वधूचे नाव]\nआणि\nआमचे लाडके सुपुत्र\n[वराचे नाव]\nयांचा शुभविवाह सोहळा आयोजित केला आहे.',
      },
      events: [
        {
          id: 'sakharpuda',
          kind: 'sakharpuda',
          optional: true,
          enabled: true,
          heading: 'साखरपुडा समारंभ',
          date: '2027-02-12',
          time: 'संध्याकाळी ५:३० वाजता',
          venueName: 'मंगलमूर्ती लॉन्स व सभागृह',
          venueAddress: 'प्रभात रोड, डेक्कन जिमखाना, पुणे – ४११००४',
          dressCode: '',
          mangalashtak: '',
          mapsLink: 'https://maps.google.com/?q=Prabhat+Road+Pune',
          text: 'साखरेच्या गोडव्याने नात्याची गोड सुरुवात…\nसाखरपुडा समारंभास आपणास सस्नेह निमंत्रण!',
        },
        {
          id: 'halad',
          kind: 'halad',
          optional: true,
          enabled: true,
          heading: 'हळदी समारंभ',
          date: '2027-02-13',
          time: 'सकाळी १०:३० वाजता',
          venueName: 'सूर्यवंशी हेरिटेज वाडा अंगण',
          venueAddress: 'कोथरूड, पौड रोड, पुणे – ४११०३८',
          dressCode: 'पिवळा / पारंपरिक पोशाख',
          mangalashtak: '',
          mapsLink: 'https://maps.google.com/?q=Kothrud+Pune',
          text: 'हळदीचा रंग, आनंदाचा संग…\nया मंगल सोहळ्यास आपली उपस्थिती प्रार्थनीय आहे.',
        },
        {
          id: 'wedding',
          kind: 'wedding',
          optional: false,
          enabled: true,
          heading: 'शुभविवाह',
          date: '2027-02-14',
          time: 'दुपारी १२:२८ वाजता',
          venueName: 'श्री सिद्धिविनायक मंगल कार्यालय',
          venueAddress: 'लक्ष्मी रोड, सदाशिव पेठ, पुणे – ४११०३०',
          dressCode: '',
          mangalashtak: '॥ शुभमंगल सावधान ॥',
          mapsLink: 'https://maps.google.com/?q=Sadashiv+Peth+Pune',
          text: '[वधूचे नाव] आणि [वराचे नाव] यांच्या शुभविवाह सोहळ्यास आपणांस सस्नेह निमंत्रण!',
        },
        {
          id: 'reception',
          kind: 'reception',
          optional: true,
          enabled: true,
          heading: 'स्वागत समारंभ',
          date: '2027-02-14',
          time: 'संध्याकाळी ७:०० वाजता',
          venueName: 'रॉयल पॅलेस बॅन्क्वेट्स',
          venueAddress: 'कोरेगाव पार्क, पुणे – ४११००१',
          dressCode: '',
          mangalashtak: '',
          mapsLink: 'https://maps.google.com/?q=Koregaon+Park+Pune',
          text: 'नव्या नात्याचा आनंद, नव्या प्रवासाचा उत्सव…\nस्वागत समारंभास आपले सहर्ष स्वागत!',
        },
      ],
      closing: {
        heading: 'शुभाशीर्वाद व मनःपूर्वक धन्यवाद',
        message:
          'आपली उपस्थिती आणि शुभाशीर्वाद आमच्यासाठी अनमोल आहेत.\nमनःपूर्वक धन्यवाद!',
        brideFamily: 'देशमुख परिवार',
        groomFamily: 'कुलकर्णी परिवार',
      },
      rsvp: {
        enabled: true,
        heading: 'उपस्थिती कळवा',
        message: 'आपल्या आगमनाची आम्ही आतुरतेने वाट पाहत आहोत!',
        contactName: 'श्री. प्रदीप देशमुख / श्री. सुभाष कुलकर्णी',
        mobile: '+91 98220 12345',
        whatsapp: '919822012345',
        buttonText: 'उपस्थिती कळवा',
      },
    };
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultData();
      const parsed = JSON.parse(raw);
      return Object.assign(getDefaultData(), parsed);
    } catch (_) {
      return getDefaultData();
    }
  }

  function saveData(d) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch (_) {
      // Ignore quota errors on large custom image uploads
    }
  }

  let data = loadData();

  function interpolateText(template) {
    return String(template || '')
      .replace(/\[परिवाराचे नाव\]/g, data.family.familyName || '')
      .replace(/\[वधूचे नाव\]/g, data.couple.brideName || 'अदिती')
      .replace(/\[वराचे नाव\]/g, data.couple.groomName || 'विवेक');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 2. GOOGLE CALENDAR "SAVE THE DATE" BUILDER
  // =========================================================================
  function buildGoogleCalendarUrl() {
    const wed =
      data.events.find((e) => e.kind === 'wedding') ||
      data.events.find((e) => e.enabled) ||
      data.events[0];

    const rawDate = (wed && wed.date) || '2027-02-14';
    const compact = rawDate.replace(/-/g, '');
    // Default 12:00 PM to 4:00 PM IST (0630Z to 1030Z)
    const dates = `${compact}T063000Z/${compact}T103000Z`;
    const title = `${data.couple.brideName} आणि ${data.couple.groomName} — शुभविवाह सोहळा`;
    const location = wed
      ? [wed.venueName, wed.venueAddress].filter(Boolean).join(', ')
      : 'पुणे';
    const details = wed
      ? `${interpolateText(wed.text)}\n\nमुहूर्त / वेळ: ${wed.time || ''}\nस्थळ: ${location}`
      : 'शुभविवाह सोहळ्यास सस्नेह निमंत्रण!';

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates,
      details,
      location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  // =========================================================================
  // 3. ORNATE BUILT-IN GOLDEN SHREE GANESH SVG
  // =========================================================================
  const DEFAULT_GANESH_SVG = `
    <svg class="t3-ganesh-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="श्री गणेश">
      <defs>
        <linearGradient id="gGold" x1="20" y1="10" x2="100" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e3b85b"/>
          <stop offset="50%" stop-color="#b87e28"/>
          <stop offset="100%" stop-color="#7c4796"/>
        </linearGradient>
      </defs>
      <!-- Crown (Mukut) -->
      <path d="M60 12 L71 26 H49 Z" fill="url(#gGold)"/>
      <path d="M44 30 C49 23 71 23 76 30" stroke="url(#gGold)" stroke-width="3.4" stroke-linecap="round"/>
      <!-- Tilak -->
      <path d="M55 37 Q60 40 65 37" stroke="#c75978" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="41.5" r="2.1" fill="#c75978"/>
      <!-- Ears -->
      <path d="M41 40 C26 39 20 53 26 65 C30 72 38 69 41 62" stroke="url(#gGold)" stroke-width="3.5" stroke-linecap="round" fill="rgba(227,184,91,0.16)"/>
      <path d="M79 40 C94 39 100 53 94 65 C90 72 82 69 79 62" stroke="url(#gGold)" stroke-width="3.5" stroke-linecap="round" fill="rgba(227,184,91,0.16)"/>
      <!-- Head & Trunk -->
      <path d="M44 43 C44 33 76 33 76 43 C76 54 67 59 64 68 C62 75 68 81 74 78 C78 76 78 71 74 70" stroke="url(#gGold)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Eyes -->
      <path d="M49 48 Q52 46 55 48" stroke="#4a236b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M65 48 Q68 46 71 48" stroke="#4a236b" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Lotus Seat & Body -->
      <path d="M44 69 C35 76 35 93 48 99 C55 102 65 102 72 99 C85 93 85 76 76 69" stroke="url(#gGold)" stroke-width="3.8" stroke-linecap="round" fill="rgba(227,184,91,0.12)"/>
      <path d="M32 104 Q60 112 88 104" stroke="#b87e28" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="84" r="3" fill="#c75978" opacity="0.8"/>
    </svg>
  `;

  // =========================================================================
  // 4. DYNAMIC SCENES LIST & CURATED PER-SCENE ASSET CHOREOGRAPHY
  // =========================================================================
  const AMBIENT_TINTS = {
    ganesh:
      'radial-gradient(circle at 50% 48%, rgba(255,250,255,0.62) 0%, rgba(232,211,250,0.42) 64%, rgba(204,173,238,0.48) 100%)',
    family:
      'radial-gradient(circle at 50% 46%, rgba(255,248,254,0.6) 0%, rgba(238,214,248,0.42) 65%, rgba(210,175,235,0.46) 100%)',
    bride:
      'radial-gradient(circle at 65% 48%, rgba(255,246,253,0.68) 0%, rgba(234,209,250,0.44) 62%, rgba(206,170,236,0.5) 100%)',
    groom:
      'radial-gradient(circle at 35% 48%, rgba(255,248,255,0.68) 0%, rgba(228,210,252,0.44) 62%, rgba(196,172,240,0.5) 100%)',
    couple:
      'radial-gradient(circle at 50% 50%, rgba(255,246,252,0.66) 0%, rgba(239,210,247,0.45) 62%, rgba(208,168,234,0.5) 100%)',
    sakharpuda:
      'radial-gradient(circle at 50% 48%, rgba(255,245,250,0.68) 0%, rgba(246,210,234,0.46) 64%, rgba(219,174,218,0.5) 100%)',
    halad:
      'radial-gradient(circle at 50% 46%, rgba(255,251,234,0.72) 0%, rgba(249,228,196,0.42) 55%, rgba(222,194,242,0.48) 100%)',
    wedding:
      'radial-gradient(circle at 50% 48%, rgba(255,249,240,0.68) 0%, rgba(239,213,248,0.48) 60%, rgba(200,162,232,0.54) 100%)',
    reception:
      'radial-gradient(circle at 50% 48%, rgba(251,244,255,0.6) 0%, rgba(222,198,248,0.48) 62%, rgba(186,154,230,0.54) 100%)',
    closing:
      'radial-gradient(circle at 50% 48%, rgba(255,250,255,0.66) 0%, rgba(236,214,250,0.45) 64%, rgba(206,174,238,0.5) 100%)',
    custom:
      'radial-gradient(circle at 50% 48%, rgba(255,249,255,0.64) 0%, rgba(236,212,248,0.44) 64%, rgba(206,174,236,0.48) 100%)',
  };

  // Curated visual choreography presets for each scene archetype
  // Section 1 (Ganesh): ONLY Image 3 (mandala_lineart, clockwise)
  // Section 2 (Family / Cordial Invitation): ONLY Image 4 (mandala_outer + mandala_inner, anticlockwise)
  // Section 3 (Bride & Groom Introduction): Image 3 (clockwise) + Image 2 (lotus_frame)
  // Rest of sections (Sakharpuda, Halad, Wedding, Reception, Closing, Custom): unchanged!
  const CHOREO = {
    ganesh: {
      chakraX: 0, chakraY: 0, chakraScale: 1.3, chakraSpin: 0,
      lineartOp: 0.98, outerOp: 0.0, innerOp: 0.0, porcelainOp: 0.92,
      frameScale: 0.86, frameOp: 0.0, frameX: 0, frameY: 3,
      cornerOp: 0.0, cornerScale: 1.03,
      portrait: 'none', flowerSpread: 0.0, flowerRot: 0,
    },
    family: {
      chakraX: 0, chakraY: 0, chakraScale: 1.38, chakraSpin: 56,
      lineartOp: 0.0, outerOp: 0.98, innerOp: 0.96, porcelainOp: 0.94,
      frameScale: 0.86, frameOp: 0.0, frameX: 0, frameY: -3,
      cornerOp: 0.0, cornerScale: 1.03,
      portrait: 'none', flowerSpread: 0.28, flowerRot: 8,
    },
    bride: {
      // Bride Spotlight: Pastel Lotus Mandala + Circular Portrait (matches reference layout!)
      chakraX: 20, chakraY: 0, chakraScale: 1.06, chakraSpin: 125,
      lineartOp: 0.0, outerOp: 0.98, innerOp: 0.98, porcelainOp: 0.0,
      frameScale: 0.82, frameOp: 0.0, frameX: 0, frameY: 3,
      cornerOp: 0.0, cornerScale: 1.04,
      portrait: 'bride', flowerSpread: -0.22, flowerRot: -10,
    },
    groom: {
      // Groom Spotlight: Pastel Lotus Mandala + Circular Portrait (matches reference layout!)
      chakraX: -20, chakraY: 0, chakraScale: 1.06, chakraSpin: 215,
      lineartOp: 0.0, outerOp: 0.98, innerOp: 0.98, porcelainOp: 0.0,
      frameScale: 0.82, frameOp: 0.0, frameX: 0, frameY: -3,
      cornerOp: 0.0, cornerScale: 1.04,
      portrait: 'groom', flowerSpread: 0.22, flowerRot: 12,
    },
    couple: {
      // Bride & Groom Introduction Union: Image 3 (clockwise) + Image 2 (lotus frame) united at CENTER
      chakraX: 0, chakraY: 0, chakraScale: 1.32, chakraSpin: 295,
      lineartOp: 0.96, outerOp: 0.0, innerOp: 0.0, porcelainOp: 0.0,
      frameScale: 1.0, frameOp: 0.99, frameX: 0, frameY: 0,
      cornerOp: 0.0, cornerScale: 1.0,
      portrait: 'none', flowerSpread: 0.1, flowerRot: -5,
    },
    sakharpuda: {
      chakraX: 0, chakraY: 0, chakraScale: 1.28, chakraSpin: 355,
      lineartOp: 0.45, outerOp: 0.78, innerOp: 0.35, porcelainOp: 0.0,
      frameScale: 1.0, frameOp: 1.0, frameX: 0, frameY: 0,
      cornerOp: 0.0, cornerScale: 0.99,
      portrait: 'none', flowerSpread: 0.45, flowerRot: 14,
    },
    halad: {
      // Asymmetric Lavender & Gold 4-Corner Design Box ONLY (replaces mandala lineart & lotus box!)
      chakraX: 0, chakraY: 0, chakraScale: 1.24, chakraSpin: 430,
      lineartOp: 0.0, outerOp: 0.0, innerOp: 0.0, porcelainOp: 0.0,
      frameScale: 0.9, frameOp: 0.0, frameX: 0, frameY: 2,
      cornerOp: 1.0, cornerScale: 1.0,
      portrait: 'none', flowerSpread: -0.15, flowerRot: -12,
    },
    wedding: {
      // Peak Royal Grandeur: all 3 mandala rings + lotus frame in harmony!
      chakraX: 0, chakraY: 0, chakraScale: 1.32, chakraSpin: 515,
      lineartOp: 0.95, outerOp: 0.95, innerOp: 0.65, porcelainOp: 0.0,
      frameScale: 1.0, frameOp: 1.0, frameX: 0, frameY: 0,
      cornerOp: 0.0, cornerScale: 0.98,
      portrait: 'none', flowerSpread: 0.3, flowerRot: 8,
    },
    reception: {
      chakraX: 0, chakraY: 0, chakraScale: 1.22, chakraSpin: 590,
      lineartOp: 0.68, outerOp: 0.82, innerOp: 0.4, porcelainOp: 0.0,
      frameScale: 1.0, frameOp: 1.0, frameX: 0, frameY: 0,
      cornerOp: 0.0, cornerScale: 1.01,
      portrait: 'none', flowerSpread: -0.2, flowerRot: -8,
    },
    closing: {
      chakraX: 0, chakraY: 0, chakraScale: 1.28, chakraSpin: 675,
      lineartOp: 0.92, outerOp: 0.58, innerOp: 0.38, porcelainOp: 0.0,
      frameScale: 1.0, frameOp: 1.0, frameX: 0, frameY: 0,
      cornerOp: 0.0, cornerScale: 0.99,
      portrait: 'none', flowerSpread: 0.2, flowerRot: 5,
    },
    custom: {
      chakraX: 0, chakraY: 0, chakraScale: 1.24, chakraSpin: 470,
      lineartOp: 0.72, outerOp: 0.76, innerOp: 0.42, porcelainOp: 0.0,
      frameScale: 1.0, frameOp: 1.0, frameX: 0, frameY: 0,
      cornerOp: 0.0, cornerScale: 1.0,
      portrait: 'none', flowerSpread: 0.15, flowerRot: 6,
    },
  };

  function buildSceneList() {
    const list = [
      { id: 'ganesh', title: 'श्री गणेश वंदना', choreoKey: 'ganesh' },
      { id: 'family', title: data.family.heading || 'सप्रेम निमंत्रण', choreoKey: 'family' },
      { id: 'bride', title: `वधू — ${data.couple.brideName}`, choreoKey: 'bride' },
      { id: 'groom', title: `वर — ${data.couple.groomName}`, choreoKey: 'groom' },
      { id: 'couple', title: 'वधू-वर परिचय', choreoKey: 'couple' },
    ];

    data.events.forEach((ev) => {
      if (!ev.enabled) return;
      list.push({
        id: `ev-${ev.id}`,
        title: ev.heading || 'कार्यक्रम',
        choreoKey: CHOREO[ev.kind] ? ev.kind : 'custom',
        event: ev,
      });
    });

    list.push({
      id: 'closing',
      title: data.rsvp.enabled ? 'शुभाशीर्वाद व RSVP' : 'शुभाशीर्वाद व आभार',
      choreoKey: 'closing',
    });

    return list;
  }

  let scenes = buildSceneList();

  // =========================================================================
  // 5. DOM REFERENCES & SCENE CONTENT RENDERER
  // =========================================================================
  const preloader = document.getElementById('t3-preloader');
  const preloaderBar = document.getElementById('t3-preloader-bar');
  const preloaderLabel = document.getElementById('t3-preloader-label');

  const progressRibbon = document.getElementById('t3-progress-ribbon');
  const scenePillText = document.getElementById('t3-scene-pill-text');
  const chapterRail = document.getElementById('t3-chapter-rail');
  const ambientTint = document.getElementById('t3-ambient-tint');
  const scenesHost = document.getElementById('t3-scenes-host');
  const btnPrev = document.getElementById('t3-btn-prev');
  const btnNext = document.getElementById('t3-btn-next');
  const scrollHint = document.getElementById('t3-scroll-hint');

  const assetCorner = document.getElementById('asset-corner-frame');
  const cfTl = document.getElementById('cf-tl');
  const cfTr = document.getElementById('cf-tr');
  const cfBl = document.getElementById('cf-bl');
  const cfBr = document.getElementById('cf-br');
  const chakraHub = document.getElementById('chakra-hub');
  const chakraPorcelain = document.getElementById('chakra-porcelain');
  const revealHalo = document.getElementById('t3-reveal-halo');
  const ringLineart = document.getElementById('asset-mandala-lineart');
  const ringOuter = document.getElementById('asset-mandala-outer');
  const ringInner = document.getElementById('asset-mandala-inner');
  const portraitWrap = document.getElementById('chakra-portrait-wrap');
  const portraitBride = document.getElementById('portrait-bride');
  const portraitGroom = document.getElementById('portrait-groom');
  const frameHub = document.getElementById('frame-hub');
  const depthBackHost = document.getElementById('t3-depth-back');
  const depthFrontHost = document.getElementById('t3-depth-front');

  let sceneEls = [];
  let railDots = [];

  function renderEventHtml(ev) {
    const day = getMarathiDay(ev.date);
    const formattedDate = formatMarathiDate(ev.date);
    const isWedding = ev.kind === 'wedding';
    const isHaldi = ev.kind === 'halad';
    const timeLabel = isWedding ? 'मुहूर्त' : 'वेळ';

    return `
      <div class="t3-framed-content${isHaldi ? ' t3-haldi-content' : ''}">
        <h2 class="t3-heading-main">${escapeHtml(ev.heading)}</h2>
        ${
          isWedding
            ? `<p class="t3-parents-text" style="font-weight:700;color:var(--plum-mid);margin-top:0">${escapeHtml(data.couple.brideName)} <span style="color:var(--blush)">♥</span> ${escapeHtml(data.couple.groomName)}</p>`
            : ''
        }
        ${
          isWedding && ev.mangalashtak
            ? `<p class="t3-mangalashtak">${escapeHtml(ev.mangalashtak)}</p>`
            : ''
        }
        ${ev.text ? `<p class="t3-body-text">${escapeHtml(interpolateText(ev.text))}</p>` : ''}
        <div class="t3-meta-box">
          ${
            formattedDate
              ? `<div class="t3-meta-row"><span class="t3-meta-label">दिनांक:</span><span>${escapeHtml(formattedDate)}${day ? ` (${escapeHtml(day)})` : ''}</span></div>`
              : ''
          }
          ${
            ev.time
              ? `<div class="t3-meta-row"><span class="t3-meta-label">${timeLabel}:</span><span>${escapeHtml(ev.time)}</span></div>`
              : ''
          }
          ${
            ev.venueName
              ? `<div class="t3-meta-row"><span class="t3-meta-label">स्थळ:</span><span>${escapeHtml(ev.venueName)}</span></div>`
              : ''
          }
          ${
            ev.venueAddress
              ? `<div class="t3-meta-row" style="font-size:0.72rem;color:var(--plum-soft)"><span>${escapeHtml(ev.venueAddress)}</span></div>`
              : ''
          }
          ${
            ev.dressCode
              ? `<div><span class="t3-dress-badge">पोशाख: ${escapeHtml(ev.dressCode)}</span></div>`
              : ''
          }
        </div>
        <div class="t3-action-row">
          ${
            ev.mapsLink
              ? `<a class="t3-btn-outline" href="${escapeHtml(ev.mapsLink)}" target="_blank" rel="noopener">📍 Google Maps</a>`
              : ''
          }
          ${
            isWedding
              ? `<a class="t3-btn-cta" href="${escapeHtml(buildGoogleCalendarUrl())}" target="_blank" rel="noopener">📅 Save the Date</a>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderAllScenes() {
    scenes = buildSceneList();

    // Update portrait images if user uploaded custom photos
    portraitBride.src = data.couple.bridePhoto || 'assets/sprites/bride_portrait.webp';
    portraitGroom.src = data.couple.groomPhoto || 'assets/sprites/groom_portrait.webp';

    scenesHost.innerHTML = scenes
      .map((sc, idx) => {
        let inner = '';
        if (sc.id === 'ganesh') {
          const ganeshMedia = data.ganesh.customImage
            ? `<img src="${escapeHtml(data.ganesh.customImage)}" alt="श्री गणेश" />`
            : DEFAULT_GANESH_SVG;
          inner = `
            <div class="t3-circular-content">
              <div class="t3-ganesh-wrap">${ganeshMedia}</div>
              <h1 class="t3-heading-main">${escapeHtml(data.ganesh.caption)}</h1>
              <p class="t3-mantra-text">${escapeHtml(data.ganesh.mantra)}</p>
              <p class="t3-kicker" style="margin-top:0.2rem">${escapeHtml(data.couple.groomName)} आणि ${escapeHtml(data.couple.brideName)} शुभविवाह सोहळा</p>
            </div>
          `;
        } else if (sc.id === 'family') {
          inner = `
            <div class="t3-circular-content">
              <span class="t3-kicker">॥ श्री गणेशाय नमः ॥</span>
              <h2 class="t3-heading-main">${escapeHtml(data.family.heading)}</h2>
              <p class="t3-body-text">${escapeHtml(interpolateText(data.family.text))}</p>
              <p class="t3-parents-text">शुभविवाह सोहळ्यास आपली सपरिवार उपस्थिती प्रार्थनीय आहे.</p>
            </div>
          `;
        } else if (sc.id === 'bride') {
          const brideDisplay = data.couple.brideScript || data.couple.brideName;
          inner = `
            <div class="t3-split-content align-left">
              <div class="t3-spotlight-box">
                <span class="t3-spotlight-kicker">॥ वधू परिचय ॥</span>
                <h2 class="t3-luxury-name" translate="no">${escapeHtml(brideDisplay)}</h2>
                <div class="t3-gold-lotus-divider" aria-hidden="true">
                  <span class="t3-gold-dot"></span>
                  <svg class="t3-gold-lotus-svg" viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M32 4 C37 13 38 23 32 32 C26 23 27 13 32 4 Z" stroke="#b88735" stroke-width="1.9" fill="rgba(255,248,236,0.8)"/>
                    <path d="M32 31 C22 25 18 17 20 9 C26 12 30 20 32 31 Z" stroke="#b88735" stroke-width="1.7" fill="rgba(255,248,236,0.7)"/>
                    <path d="M32 31 C42 25 46 17 44 9 C38 12 34 20 32 31 Z" stroke="#b88735" stroke-width="1.7" fill="rgba(255,248,236,0.7)"/>
                    <path d="M32 32 C19 31 11 25 8 18 C16 18 24 23 32 32 Z" stroke="#b88735" stroke-width="1.5" fill="rgba(255,248,236,0.55)"/>
                    <path d="M32 32 C45 31 53 25 56 18 C48 18 40 23 32 32 Z" stroke="#b88735" stroke-width="1.5" fill="rgba(255,248,236,0.55)"/>
                  </svg>
                  <span class="t3-gold-dot"></span>
                </div>
              </div>
            </div>
          `;
        } else if (sc.id === 'groom') {
          const groomDisplay = data.couple.groomScript || data.couple.groomName;
          inner = `
            <div class="t3-split-content align-right">
              <div class="t3-spotlight-box">
                <span class="t3-spotlight-kicker">॥ वर परिचय ॥</span>
                <h2 class="t3-luxury-name" translate="no">${escapeHtml(groomDisplay)}</h2>
                <div class="t3-gold-lotus-divider" aria-hidden="true">
                  <span class="t3-gold-dot"></span>
                  <svg class="t3-gold-lotus-svg" viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M32 4 C37 13 38 23 32 32 C26 23 27 13 32 4 Z" stroke="#b88735" stroke-width="1.9" fill="rgba(255,248,236,0.8)"/>
                    <path d="M32 31 C22 25 18 17 20 9 C26 12 30 20 32 31 Z" stroke="#b88735" stroke-width="1.7" fill="rgba(255,248,236,0.7)"/>
                    <path d="M32 31 C42 25 46 17 44 9 C38 12 34 20 32 31 Z" stroke="#b88735" stroke-width="1.7" fill="rgba(255,248,236,0.7)"/>
                    <path d="M32 32 C19 31 11 25 8 18 C16 18 24 23 32 32 Z" stroke="#b88735" stroke-width="1.5" fill="rgba(255,248,236,0.55)"/>
                    <path d="M32 32 C45 31 53 25 56 18 C48 18 40 23 32 32 Z" stroke="#b88735" stroke-width="1.5" fill="rgba(255,248,236,0.55)"/>
                  </svg>
                  <span class="t3-gold-dot"></span>
                </div>
              </div>
            </div>
          `;
        } else if (sc.id === 'couple') {
          inner = `
            <div class="t3-framed-content">
              <span class="t3-kicker">॥ वधू-वर परिचय ॥</span>
              <h2 class="t3-heading-main">${escapeHtml(data.couple.brideName)} <span style="color:var(--blush)">व</span> ${escapeHtml(data.couple.groomName)}</h2>
              <p class="t3-body-text">${escapeHtml(interpolateText(data.couple.announcementText))}</p>
            </div>
          `;
        } else if (sc.event) {
          inner = renderEventHtml(sc.event);
        } else if (sc.id === 'closing') {
          const familySignoff = [data.closing.brideFamily, data.closing.groomFamily]
            .filter(Boolean)
            .join(' व ');
          inner = `
            <div class="t3-framed-content">
              <h2 class="t3-heading-main">${escapeHtml(data.closing.heading)}</h2>
              <p class="t3-body-text">${escapeHtml(data.closing.message)}</p>
              ${
                familySignoff
                  ? `<p class="t3-signoff">आपले स्नेहांकित, ${escapeHtml(familySignoff)}</p>`
                  : ''
              }
              <div class="t3-action-row">
                <a class="t3-btn-cta" href="${escapeHtml(buildGoogleCalendarUrl())}" target="_blank" rel="noopener">
                  📅 Save the Date
                </a>
                ${
                  data.rsvp.enabled
                    ? `<button class="t3-btn-outline" type="button" data-open-rsvp="true">💌 ${escapeHtml(data.rsvp.buttonText || 'उपस्थिती कळवा')}</button>`
                    : ''
                }
              </div>
              ${
                data.rsvp.enabled && (data.rsvp.contactName || data.rsvp.mobile)
                  ? `<p class="t3-rsvp-contact-pill">${escapeHtml(data.rsvp.contactName)}${data.rsvp.mobile ? ` • <a href="tel:${escapeHtml(data.rsvp.mobile)}" style="color:var(--plum-mid);text-decoration:none;font-weight:700">${escapeHtml(data.rsvp.mobile)}</a>` : ''}</p>`
                  : ''
              }
            </div>
          `;
        }

        return `<section class="t3-scene" data-scene-idx="${idx}">${inner}</section>`;
      })
      .join('');

    sceneEls = Array.from(scenesHost.querySelectorAll('.t3-scene'));

    // Render Right Chapter Rail Dots
    chapterRail.innerHTML = scenes
      .map(
        (sc, idx) =>
          `<button class="t3-rail-dot" data-jump="${idx}" type="button" aria-label="${escapeHtml(sc.title)}"><span>${escapeHtml(sc.title)}</span></button>`
      )
      .join('');
    railDots = Array.from(chapterRail.querySelectorAll('.t3-rail-dot'));
    railDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToScene(Number(dot.dataset.jump));
      });
    });

    // Wire RSVP open button inside closing scene
    scenesHost.querySelectorAll('[data-open-rsvp]').forEach((btn) => {
      btn.addEventListener('click', openRsvpModal);
    });

    // Clamp progress if scene count shrunk after toggling sections off
    const maxIdx = Math.max(0, scenes.length - 1);
    targetProgress = Math.min(targetProgress, maxIdx);
    smoothProgress = Math.min(smoothProgress, maxIdx);
  }

  // =========================================================================
  // 6. INDEPENDENT FLORAL SPRITE & BOTANICAL LEAF MOTION CONFIGURATIONS
  //    Each sprite has its own base corner anchor, parallax vector during scroll,
  //    and distinct slow cinematic idle motion (circular, pendulum, L-R, breeze)!
  // =========================================================================
  const SPRITE_SPECS = [
    // Botanical Stems & Leaves (gentle natural breeze sway)
    { id: 'stem-tl-1', x: 7, y: 12, w: 12, rot: -22, px: -5, py: -4, idle: 'breeze', amp: 5.5, speed: 0.72, phase: 0.2 },
    { id: 'stem-tl-2', x: 20, y: 5, w: 11, rot: 14, px: -3, py: -6, idle: 'breeze', amp: 4.5, speed: 0.85, phase: 1.4 },
    { id: 'stem-tr-1', x: 80, y: 8, w: 11, rot: -18, px: 4, py: -5, idle: 'breeze', amp: 5.0, speed: 0.78, phase: 2.1 },
    { id: 'stem-tr-2', x: 94, y: 20, w: 12, rot: 25, px: 6, py: -3, idle: 'breeze', amp: 6.0, speed: 0.68, phase: 0.9 },
    { id: 'stem-bl-1', x: 5, y: 74, w: 11, rot: -12, px: -6, py: 4, idle: 'breeze', amp: 5.2, speed: 0.74, phase: 3.1 },
    { id: 'stem-bl-2', x: 22, y: 92, w: 12, rot: 16, px: -4, py: 5, idle: 'breeze', amp: 4.8, speed: 0.82, phase: 4.0 },
    { id: 'stem-br-1', x: 78, y: 90, w: 12, rot: -24, px: 4, py: 5, idle: 'breeze', amp: 5.4, speed: 0.7, phase: 2.6 },
    { id: 'stem-br-2', x: 95, y: 66, w: 11, rot: 18, px: 6, py: 3, idle: 'breeze', amp: 5.0, speed: 0.76, phase: 1.8 },

    // Top-Left Flowers (Pendulum + Circular + Left-Right)
    { id: 'bloom-tl-pink', x: 9, y: 11, w: 18, rot: -8, px: -6, py: -5, idle: 'pendulum', amp: 5.5, speed: 0.58, phase: 0.0 },
    { id: 'bloom-tl-deep', x: 23, y: 5, w: 11.5, rot: 12, px: -4, py: -6, idle: 'circular', amp: 9.0, speed: 0.45, phase: 1.1 },
    { id: 'bloom-tl-pea', x: 3, y: 31, w: 10.5, rot: -14, px: -7, py: -2, idle: 'horizontal', amp: 10.0, speed: 0.52, phase: 2.2 },

    // Top-Right Flowers (Circular + Pendulum)
    { id: 'bloom-tr-cosmos', x: 82, y: 11, w: 18, rot: 14, px: 6, py: -5, idle: 'circular', amp: 11.0, speed: 0.42, phase: 0.7 },
    { id: 'bloom-tr-pea', x: 95, y: 16, w: 15, rot: -10, px: 7, py: -4, idle: 'pendulum', amp: 6.2, speed: 0.54, phase: 2.8 },

    // Bottom-Left Hero Cluster (Circular Orbit + Back-and-Forth + L-R)
    { id: 'bloom-bl-hero', x: 11, y: 82, w: 21, rot: -6, px: -6, py: 5, idle: 'circular', amp: 10.5, speed: 0.38, phase: 1.9 },
    { id: 'bloom-bl-pink', x: 26, y: 94, w: 13.5, rot: 12, px: -4, py: 6, idle: 'pendulum', amp: 5.8, speed: 0.62, phase: 3.4 },
    { id: 'bloom-bl-sweet', x: 2, y: 92, w: 11, rot: -18, px: -7, py: 4, idle: 'vertical', amp: 8.5, speed: 0.55, phase: 0.5 },

    // Bottom-Right Cluster + Foreground Bokeh Purple Cosmos (Horizontal + Vertical + Circular!)
    { id: 'bloom-br-pink', x: 75, y: 92, w: 13, rot: -10, px: 4, py: 6, idle: 'pendulum', amp: 5.6, speed: 0.6, phase: 1.3 },
    { id: 'bloom-br-lilac', x: 88, y: 63, w: 10.5, rot: 16, px: 7, py: 2, idle: 'horizontal', amp: 11.5, speed: 0.48, phase: 3.9 },
    { id: 'bloom-br-bokeh', x: 93, y: 88, w: 24, rot: 8, px: 8, py: 6, idle: 'horizontal', amp: 13.0, speed: 0.36, phase: 2.4 },
  ];

  const spriteNodes = SPRITE_SPECS.map((spec) => ({
    spec,
    el: document.querySelector(`[data-sprite="${spec.id}"]`),
  })).filter((item) => item.el);

  // Floating Petals (10 independent drifting petals)
  const PETAL_SPECS = [
    { x: 18, y: 24, w: 4.2, vx: 6, vy: 5, speed: 0.42, phase: 0.2, spin: 9 },
    { x: 64, y: 12, w: 3.8, vx: -5, vy: 6, speed: 0.36, phase: 1.4, spin: -11 },
    { x: 86, y: 46, w: 3.6, vx: -7, vy: -4, speed: 0.48, phase: 2.6, spin: 8 },
    { x: 12, y: 52, w: 4.4, vx: 8, vy: -3, speed: 0.4, phase: 3.5, spin: -9 },
    { x: 34, y: 88, w: 3.5, vx: 5, vy: -6, speed: 0.44, phase: 4.1, spin: 12 },
    { x: 74, y: 74, w: 4.0, vx: -6, vy: -5, speed: 0.38, phase: 5.0, spin: -10 },
    { x: 42, y: 8, w: 3.4, vx: 7, vy: 4, speed: 0.5, phase: 0.9, spin: 10 },
    { x: 91, y: 33, w: 3.5, vx: -6, vy: 5, speed: 0.45, phase: 2.1, spin: -8 },
    { x: 24, y: 67, w: 3.8, vx: 5, vy: 5, speed: 0.39, phase: 3.1, spin: 11 },
    { x: 68, y: 86, w: 3.6, vx: -5, vy: -4, speed: 0.43, phase: 4.7, spin: -12 },
  ];

  const petalNodes = PETAL_SPECS.map((spec, idx) => ({
    spec,
    el: document.querySelector(`[data-petal="${idx}"]`),
  })).filter((item) => item.el);

  // =========================================================================
  // 6B. 3D TELESCOPE / ASTEROID FLY-BY FLORAL DEPTH SYSTEM
  //     Uses BOTH crisp normal flowers & real pre-blurred bokeh flowers:
  //     Small in deep space behind the mandala -> sharp in mid-focus ->
  //     accelerating radially outward, growing huge & increasingly bokeh-blurred
  //     as they streak off the left/right front edge of the screen on scroll!
  // =========================================================================
  const FLYBY_SPECS = [
    // Paired Crisp -> Pre-Blurred Bokeh Hero Cosmos (true optical lens transition!)
    { sharp: 'assets/sprites/bloom_a_6.webp', blur: 'assets/sprites/bloom_a_1.webp', dirX: -0.92, dirY: -0.34, rx: 32, ry: 28, arcY: -6, baseW: 16.5, cycle: 2.8, offset: 0.22, spin: 48, idleSpd: 0.55, phase: 0.4 },
    { sharp: 'assets/sprites/bloom_b_2.webp', blur: 'assets/sprites/bloom_a_2.webp', dirX: 0.94, dirY: -0.42, rx: 33, ry: 29, arcY: 5, baseW: 17.5, cycle: 3.1, offset: 0.78, spin: -44, idleSpd: 0.48, phase: 1.7 },
    { sharp: 'assets/sprites/bloom_b_4.webp', blur: 'assets/sprites/bloom_a_3.webp', dirX: -0.88, dirY: 0.44, rx: 31, ry: 30, arcY: 7, baseW: 16.0, cycle: 2.6, offset: 1.35, spin: 52, idleSpd: 0.52, phase: 2.9 },
    { sharp: 'assets/sprites/bloom_a_6.webp', blur: 'assets/sprites/bloom_a_1.webp', dirX: 0.90, dirY: 0.48, rx: 32, ry: 31, arcY: -7, baseW: 18.5, cycle: 3.3, offset: 2.05, spin: -56, idleSpd: 0.44, phase: 4.1 },

    // Crisp Cosmos, Sweet Peas & Sprigs with dynamic optical Z-depth blur ramp
    { sharp: 'assets/sprites/bloom_b_1.webp', blur: 'assets/sprites/bloom_a_2.webp', dirX: -0.98, dirY: 0.06, rx: 30, ry: 24, arcY: -5, baseW: 15.5, cycle: 2.9, offset: 0.52, spin: -38, idleSpd: 0.58, phase: 0.9 },
    { sharp: 'assets/sprites/bloom_b_5.webp', blur: 'assets/sprites/bloom_a_3.webp', dirX: 0.96, dirY: 0.10, rx: 31, ry: 24, arcY: 6, baseW: 15.0, cycle: 2.7, offset: 1.08, spin: 42, idleSpd: 0.62, phase: 2.2 },
    { sharp: 'assets/sprites/bloom_b_3.webp', blur: null, dirX: -0.78, dirY: -0.68, rx: 28, ry: 29, arcY: -4, baseW: 13.0, cycle: 3.0, offset: 1.68, spin: 64, idleSpd: 0.50, phase: 3.4 },
    { sharp: 'assets/sprites/bloom_b_6.webp', blur: null, dirX: 0.80, dirY: -0.66, rx: 29, ry: 28, arcY: 5, baseW: 13.5, cycle: 2.5, offset: 2.38, spin: -60, idleSpd: 0.54, phase: 4.8 },
    { sharp: 'assets/sprites/sprig_1.webp', blur: 'assets/sprites/bloom_a_2.webp', dirX: -0.82, dirY: 0.66, rx: 29, ry: 30, arcY: 6, baseW: 14.5, cycle: 3.4, offset: 0.92, spin: 34, idleSpd: 0.46, phase: 5.5 },
    { sharp: 'assets/sprites/sprig_4.webp', blur: 'assets/sprites/bloom_a_3.webp', dirX: 0.84, dirY: 0.64, rx: 30, ry: 29, arcY: -5, baseW: 14.0, cycle: 2.8, offset: 1.88, spin: -36, idleSpd: 0.49, phase: 1.1 },

    // High-Parallax 3D Sweeping Petals (fast foreground asteroid streaks along the sides!)
    { sharp: 'assets/sprites/petal_4.webp', blur: null, dirX: -0.95, dirY: -0.18, rx: 27, ry: 24, arcY: -8, baseW: 6.2, cycle: 2.0, offset: 0.15, spin: 120, idleSpd: 0.72, phase: 0.3 },
    { sharp: 'assets/sprites/petal_11.webp', blur: null, dirX: 0.95, dirY: 0.22, rx: 27, ry: 25, arcY: 8, baseW: 6.0, cycle: 2.1, offset: 0.65, spin: -115, idleSpd: 0.68, phase: 1.9 },
    { sharp: 'assets/sprites/petal_1.webp', blur: null, dirX: -0.86, dirY: 0.34, rx: 26, ry: 26, arcY: 5, baseW: 5.6, cycle: 1.9, offset: 1.18, spin: 105, idleSpd: 0.75, phase: 3.2 },
    { sharp: 'assets/sprites/petal_9.webp', blur: null, dirX: 0.88, dirY: -0.28, rx: 26, ry: 25, arcY: -6, baseW: 5.8, cycle: 2.2, offset: 1.62, spin: -110, idleSpd: 0.70, phase: 4.4 },
    { sharp: 'assets/sprites/petal_6.webp', blur: null, dirX: -0.74, dirY: -0.58, rx: 25, ry: 27, arcY: -5, baseW: 5.4, cycle: 2.3, offset: 0.42, spin: 96, idleSpd: 0.66, phase: 2.5 },
    { sharp: 'assets/sprites/petal_12.webp', blur: null, dirX: 0.76, dirY: 0.56, rx: 25, ry: 27, arcY: 6, baseW: 5.5, cycle: 2.0, offset: 1.44, spin: -102, idleSpd: 0.74, phase: 5.1 },
  ];

  const flybyNodes = [];

  function initDepthFlybyField() {
    if (!depthBackHost || !depthFrontHost) return;
    depthBackHost.innerHTML = '';
    depthFrontHost.innerHTML = '';
    flybyNodes.length = 0;

    FLYBY_SPECS.forEach((spec) => {
      const node = document.createElement('div');
      node.className = 't3-flyby-node';

      const imgSharp = document.createElement('img');
      imgSharp.className = 't3-flyby-img t3-flyby-sharp';
      imgSharp.src = spec.sharp;
      imgSharp.alt = '';
      imgSharp.draggable = false;
      node.appendChild(imgSharp);

      let imgBlur = null;
      if (spec.blur) {
        imgBlur = document.createElement('img');
        imgBlur.className = 't3-flyby-img t3-flyby-blur';
        imgBlur.src = spec.blur;
        imgBlur.alt = '';
        imgBlur.draggable = false;
        node.appendChild(imgBlur);
      }

      depthBackHost.appendChild(node);
      flybyNodes.push({ spec, el: node, imgSharp, imgBlur, inFront: false });
    });
  }

  // =========================================================================
  // 7. SMOOTH VIRTUAL SCROLL ENGINE (NO SCROLLBAR JUMP — SILKY PINNED STAGE!)
  // =========================================================================
  let targetProgress = 0;
  let smoothProgress = 0;
  let scrollVelocity = 0;
  let lastWheelTime = 0;
  let lastNearestScene = -1;
  let lastFrameTime = performance.now();
  let isDrawerOpen = false;
  let isModalOpen = false;

  function goToScene(index) {
    const clamped = Math.max(0, Math.min(scenes.length - 1, index));
    targetProgress = clamped;
    lastWheelTime = 0; // immediately settle smoothly without extra wait
  }

  // Smooth Wheel Input
  window.addEventListener(
    'wheel',
    (e) => {
      if (isDrawerOpen || isModalOpen) return;
      e.preventDefault();

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;
      delta = Math.max(-220, Math.min(220, delta));

      const maxIdx = Math.max(0, scenes.length - 1);
      // ~520px of cumulative smooth scroll per scene transition
      targetProgress = Math.max(0, Math.min(maxIdx, targetProgress + delta / 520));
      lastWheelTime = performance.now();
    },
    { passive: false }
  );

  // Touch Swipe Input (Mobile / Tablet)
  let touchStartY = 0;
  let touchStartProgress = 0;
  let touching = false;

  window.addEventListener(
    'touchstart',
    (e) => {
      if (isDrawerOpen || isModalOpen || e.touches.length !== 1) return;
      touching = true;
      touchStartY = e.touches[0].clientY;
      touchStartProgress = targetProgress;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (!touching || isDrawerOpen || isModalOpen) return;
      const dy = touchStartY - e.touches[0].clientY;
      const maxIdx = Math.max(0, scenes.length - 1);
      targetProgress = Math.max(0, Math.min(maxIdx, touchStartProgress + dy / 340));
      lastWheelTime = performance.now();
    },
    { passive: true }
  );

  window.addEventListener(
    'touchend',
    () => {
      touching = false;
      lastWheelTime = performance.now();
    },
    { passive: true }
  );

  // Keyboard Arrow / PageDown / Space Navigation
  window.addEventListener('keydown', (e) => {
    if (isDrawerOpen || isModalOpen) return;
    if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) {
      e.preventDefault();
      goToScene(Math.round(targetProgress) + 1);
    } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
      e.preventDefault();
      goToScene(Math.round(targetProgress) - 1);
    }
  });

  btnPrev.addEventListener('click', () => goToScene(Math.round(targetProgress) - 1));
  btnNext.addEventListener('click', () => goToScene(Math.round(targetProgress) + 1));

  // =========================================================================
  // 8. MAIN 60/120FPS CHOREOGRAPHY + RADIAL LINE-ART REVEAL + IDLE MOTION LOOP
  //    On load: pure serene frame -> soft outward-expanding radial fade-in mask
  //    reveals the circular floral line art simultaneously in all 360° directions
  //    from the innermost golden ring out to the outer petals & detailing ->
  //    once reveal completes, all motion graphics smoothly wake up!
  // =========================================================================
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (t) => t * t * (3 - 2 * t);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

  let revealStarted = false;
  let revealStartMs = 0;
  let revealCleared = false;
  let animTime = 0; // Integrated idle motion clock: stays 0 during reveal, then ramps smoothly!

  const REVEAL_DELAY_S = 0.42;
  const REVEAL_DUR_S = 2.45;
  const MOTION_RAMP_S = 1.15;

  function getChoreoAt(p) {
    const maxIdx = Math.max(0, scenes.length - 1);
    const clamped = Math.max(0, Math.min(maxIdx, p));
    const i0 = Math.floor(clamped);
    const i1 = Math.min(maxIdx, i0 + 1);
    const t = smoothstep(clamped - i0);

    const c0 = CHOREO[scenes[i0].choreoKey] || CHOREO.custom;
    const c1 = CHOREO[scenes[i1].choreoKey] || CHOREO.custom;

    const brideOp =
      (c0.portrait === 'bride' ? 1 - t : 0) + (c1.portrait === 'bride' ? t : 0);
    const groomOp =
      (c0.portrait === 'groom' ? 1 - t : 0) + (c1.portrait === 'groom' ? t : 0);

    return {
      chakraX: lerp(c0.chakraX, c1.chakraX, t),
      chakraY: lerp(c0.chakraY, c1.chakraY, t),
      chakraScale: lerp(c0.chakraScale, c1.chakraScale, t),
      chakraSpin: lerp(c0.chakraSpin, c1.chakraSpin, t),
      lineartOp: lerp(c0.lineartOp, c1.lineartOp, t),
      outerOp: lerp(c0.outerOp, c1.outerOp, t),
      innerOp: lerp(c0.innerOp, c1.innerOp, t),
      porcelainOp: lerp(c0.porcelainOp || 0, c1.porcelainOp || 0, t),
      frameScale: lerp(c0.frameScale, c1.frameScale, t),
      frameOp: lerp(c0.frameOp, c1.frameOp, t),
      frameX: lerp(c0.frameX || 0, c1.frameX || 0, t),
      frameY: lerp(c0.frameY, c1.frameY, t),
      cornerOp: lerp(c0.cornerOp, c1.cornerOp, t),
      cornerScale: lerp(c0.cornerScale, c1.cornerScale, t),
      flowerSpread: lerp(c0.flowerSpread, c1.flowerSpread, t),
      flowerRot: lerp(c0.flowerRot, c1.flowerRot, t),
      brideOp,
      groomOp,
    };
  }

  function renderFrame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) * 0.001));
    lastFrameTime = now;

    // Gentle magnetic settle to nearest scene when user pauses scrolling (~280ms)
    if (!touching && lastWheelTime > 0 && now - lastWheelTime > 280) {
      const snapped = Math.round(targetProgress);
      const diffSnap = snapped - targetProgress;
      if (Math.abs(diffSnap) < 0.002) {
        targetProgress = snapped;
        lastWheelTime = 0;
      } else {
        targetProgress += diffSnap * (1 - Math.exp(-5.5 * dt));
      }
    }

    // Frame-rate-independent cinema damping
    const prevSmooth = smoothProgress;
    const easeFactor = 1 - Math.exp(-6.2 * dt);
    smoothProgress += (targetProgress - smoothProgress) * easeFactor;
    if (Math.abs(targetProgress - smoothProgress) < 0.0001) {
      smoothProgress = targetProgress;
    }

    // Opening Outward Radial Mask Reveal Timeline
    // If user scrolls early, gracefully complete the reveal so navigation is never blocked
    if (revealStarted && targetProgress > 0.03 && !revealCleared) {
      revealStartMs = Math.min(revealStartMs, now - (REVEAL_DELAY_S + REVEAL_DUR_S + MOTION_RAMP_S) * 1000);
    }

    const revealElapsed = revealStarted ? Math.max(0, (now - revealStartMs) * 0.001) : 0;
    const rawReveal = revealStarted ? clamp01((revealElapsed - REVEAL_DELAY_S) / REVEAL_DUR_S) : 0;
    const revealEase = easeInOutSine(rawReveal);

    // Motion graphics stay still during line-art reveal, then wake up smoothly once reveal ends!
    const motionRamp = revealStarted
      ? smoothstep(clamp01((revealElapsed - (REVEAL_DELAY_S + REVEAL_DUR_S)) / MOTION_RAMP_S))
      : 0;
    animTime += dt * motionRamp;
    const tSec = animTime;

    // Inner Ganesh text & porcelain glow softly fade in as the outward reveal finishes
    const introContentVis = revealStarted
      ? smoothstep(clamp01((revealElapsed - (REVEAL_DELAY_S + REVEAL_DUR_S - 0.35)) / 0.85))
      : 0;

    // Apply soft outward-expanding radial fade-in mask to #asset-mandala-lineart
    if (!revealCleared) {
      if (rawReveal >= 1) {
        revealCleared = true;
        ringLineart.style.webkitMaskImage = 'none';
        ringLineart.style.maskImage = 'none';
        if (revealHalo) revealHalo.style.opacity = '0';
      } else {
        // Expands simultaneously in all 360° directions from innermost circular ring (~20%)
        // out across petals, branches, curves, and outer golden detailing (~56%+)
        const innerR = -10 + revealEase * 76;     // -10% -> 66%
        const feather = 15 + revealEase * 11;     // soft feathered radial edge (15%..26%)
        const midR = Math.max(0, innerR + feather * 0.48);
        const outerR = Math.max(0.1, innerR + feather);
        const solidR = Math.max(0, innerR);
        const maskStr = `radial-gradient(circle at 50% 50%, rgba(0,0,0,1) ${solidR.toFixed(2)}%, rgba(0,0,0,0.52) ${midR.toFixed(2)}%, rgba(0,0,0,0) ${outerR.toFixed(2)}%)`;
        ringLineart.style.webkitMaskImage = maskStr;
        ringLineart.style.maskImage = maskStr;

        if (revealHalo) {
          const haloScale = 0.32 + revealEase * 0.86;
          const haloOp = Math.sin(rawReveal * Math.PI) * 0.48;
          revealHalo.style.opacity = haloOp.toFixed(3);
          revealHalo.style.transform = `translate3d(-50%, -50%, 0) scale(${haloScale.toFixed(4)})`;
        }
      }
    }

    scrollVelocity = (smoothProgress - prevSmooth) / dt;
    const motionEnergy = Math.min(1.8, Math.abs(scrollVelocity));

    const maxIdx = Math.max(1, scenes.length - 1);
    const nearestIdx = Math.round(smoothProgress);

    // Update top pill, ribbon, chapter rail & ambient tint when active scene shifts
    progressRibbon.style.width = `${((smoothProgress / maxIdx) * 100).toFixed(2)}%`;

    if (nearestIdx !== lastNearestScene && scenes[nearestIdx]) {
      lastNearestScene = nearestIdx;
      const sc = scenes[nearestIdx];
      scenePillText.textContent = sc.title;
      ambientTint.style.background = AMBIENT_TINTS[sc.choreoKey] || AMBIENT_TINTS.custom;
      railDots.forEach((dot, i) => dot.classList.toggle('active', i === nearestIdx));
      btnPrev.disabled = nearestIdx <= 0;
      btnNext.disabled = nearestIdx >= scenes.length - 1;
      scrollHint.style.opacity = nearestIdx >= scenes.length - 1 ? '0.45' : '1';
    }

    // Interpolate current scene choreography
    const ch = getChoreoAt(smoothProgress);
    const isNarrow = window.innerWidth <= 820;

    // 1) 3-LAYER CONCENTRIC CHAKRA + PORTRAIT HUB
    //    Image 3 (mandala_lineart) = strictly CLOCKWISE (+)
    //    Image 4 (mandala_outer + mandala_inner) = strictly ANTICLOCKWISE (-)
    const isSplitPortrait = ch.brideOp > 0.05 || ch.groomOp > 0.05;
    const isCircularOnly = ch.porcelainOp > 0.15;
    const hubX = isNarrow ? 0 : ch.chakraX;
    // Phone Aditi/Vivek layout: Big pastel mandala + circular portrait sits centered below the top calligraphy name (+8.5vh)!
    const hubY = isNarrow && isSplitPortrait ? 8.5 : ch.chakraY;
    const idleBreath = 1 + 0.018 * Math.sin(tSec * 0.7) * motionRamp;
    // On mobile portrait, give mandala full width for both circular scenes AND Aditi/Vivek portrait spotlights!
    const narrowHubMult = isNarrow ? (isSplitPortrait ? 1.05 : isCircularOnly ? 1.04 : 0.92) : 1;
    const hubScale = ch.chakraScale * narrowHubMult * idleBreath;

    chakraHub.style.transform = `translate3d(calc(-50% + ${hubX.toFixed(2)}vw), calc(-50% + ${hubY.toFixed(2)}vh), 0) scale(${hubScale.toFixed(4)})`;

    if (chakraPorcelain) {
      const porcVis = smoothProgress < 0.5 ? ch.porcelainOp * introContentVis : ch.porcelainOp;
      chakraPorcelain.style.opacity = porcVis.toFixed(3);
    }

    // Image 3 rotates CLOCKWISE (+); Image 4 rotates ANTICLOCKWISE (-)
    const lineartDeg = tSec * 3.8 + ch.chakraSpin * 0.42;
    const outerDeg = -(tSec * 4.2 + ch.chakraSpin * 0.48);
    const innerDeg = -(tSec * 5.6 + ch.chakraSpin * 0.58);

    ringLineart.style.opacity = ch.lineartOp.toFixed(3);
    ringLineart.style.transform = `translate3d(-50%, -50%, 0) rotate(${lineartDeg.toFixed(2)}deg)`;

    ringOuter.style.opacity = ch.outerOp.toFixed(3);
    ringOuter.style.transform = `translate3d(-50%, -50%, 0) rotate(${outerDeg.toFixed(2)}deg)`;

    ringInner.style.opacity = ch.innerOp.toFixed(3);
    ringInner.style.transform = `translate3d(-50%, -50%, 0) rotate(${innerDeg.toFixed(2)}deg)`;

    // Circular Portraits inside the Golden Lotus Ring
    const portraitOp = Math.max(ch.brideOp, ch.groomOp);
    portraitWrap.style.opacity = portraitOp.toFixed(3);
    portraitWrap.style.transform = `translate3d(-50%, -50%, 0) scale(${(0.88 + 0.12 * portraitOp).toFixed(4)})`;
    portraitBride.style.opacity = ch.brideOp.toFixed(3);
    portraitGroom.style.opacity = ch.groomOp.toFixed(3);

    // 2) ORNATE VERTICAL LOTUS FRAME (Image 2 — glides smoothly to side for Bride/Groom & center for Couple/Events)
    const frameBreath = 1 + 0.008 * Math.sin(tSec * 0.65 + 1.0);
    const fX = isNarrow ? 0 : ch.frameX;
    const fY = isNarrow && isSplitPortrait ? 21 : ch.frameY;
    const fScale = (isNarrow && isSplitPortrait ? 0.64 : ch.frameScale) * frameBreath;
    frameHub.style.opacity = ch.frameOp.toFixed(3);
    frameHub.style.transform = `translate3d(calc(-50% + ${fX.toFixed(2)}vw), calc(-50% + ${fY.toFixed(2)}vh), 0) scale(${fScale.toFixed(4)})`;

    // 3) ASYMMETRIC 4-CORNER FILIGREE DESIGN BOX (Haldi Ceremony — smooth diagonal unfurl + gentle idle sway!)
    assetCorner.style.opacity = ch.cornerOp.toFixed(3);
    const cornerBreath = ch.cornerScale + 0.008 * Math.sin(tSec * 0.55) * motionRamp;
    assetCorner.style.transform = `translate3d(-50%, -50%, 0) scale(${cornerBreath.toFixed(4)})`;
    if (ch.cornerOp > 0.005) {
      const unfurl = (1 - ch.cornerOp) * 28;
      const sway1 = Math.sin(tSec * 0.72) * 1.15 * motionRamp;
      const sway2 = Math.cos(tSec * 0.64 + 1.2) * 1.35 * motionRamp;
      const float1 = Math.sin(tSec * 0.58 + 0.5) * 3.0 * motionRamp;
      const float2 = Math.cos(tSec * 0.52 + 1.8) * 3.2 * motionRamp;
      if (cfTl) cfTl.style.transform = `translate3d(${(-unfurl - float1).toFixed(2)}px, ${(-unfurl - float1 * 0.7).toFixed(2)}px, 0) rotate(${sway1.toFixed(2)}deg)`;
      if (cfTr) cfTr.style.transform = `translate3d(${(unfurl + float2).toFixed(2)}px, ${(-unfurl - float2 * 0.7).toFixed(2)}px, 0) rotate(${(-sway2).toFixed(2)}deg)`;
      if (cfBl) cfBl.style.transform = `translate3d(${(-unfurl - float2).toFixed(2)}px, ${(unfurl + float2 * 0.7).toFixed(2)}px, 0) rotate(${sway2.toFixed(2)}deg)`;
      if (cfBr) cfBr.style.transform = `translate3d(${(unfurl + float1).toFixed(2)}px, ${(unfurl + float1 * 0.7).toFixed(2)}px, 0) rotate(${(-sway1 * 0.85).toFixed(2)}deg)`;
    }

    // 4) INDEPENDENT FLORAL BLOOMS & BOTANICAL LEAVES
    //    Each sprite blends its scroll-transition offset + its unique slow idle dance!
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sizeScale = isNarrow ? 0.72 : 1;

    for (let i = 0; i < spriteNodes.length; i++) {
      const { spec, el } = spriteNodes[i];
      let idleX = 0;
      let idleY = 0;
      let idleRot = 0;
      let idleS = 1;

      const ang = tSec * spec.speed + spec.phase;
      if (spec.idle === 'circular') {
        idleX = Math.cos(ang) * spec.amp;
        idleY = Math.sin(ang) * spec.amp;
        idleRot = Math.sin(ang * 0.65) * 6.5;
        idleS = 1 + 0.025 * Math.sin(ang * 0.8);
      } else if (spec.idle === 'pendulum') {
        idleRot = Math.sin(ang) * spec.amp;
        idleX = Math.sin(ang) * 4.5;
        idleY = Math.cos(ang * 2) * 2.2;
      } else if (spec.idle === 'horizontal') {
        idleX = Math.sin(ang) * spec.amp;
        idleY = Math.cos(ang * 0.7) * 3.5;
        idleRot = Math.sin(ang * 0.8) * 3.5;
      } else if (spec.idle === 'vertical') {
        idleY = Math.sin(ang) * spec.amp;
        idleX = Math.cos(ang * 0.6) * 3.0;
        idleRot = Math.sin(ang * 0.7) * 4.0;
      } else if (spec.idle === 'breeze') {
        // Multi-harmonic organic wind sway on botanical stems & leaves
        idleRot = (Math.sin(ang) + 0.36 * Math.sin(ang * 2.15 + 0.7)) * spec.amp;
        idleX = Math.sin(ang * 0.9) * 3.5;
        idleY = Math.cos(ang * 0.8) * 2.2;
      }

      // Smooth curated per-scene transition motion (never snaps or vanishes!)
      const transX = spec.px * ch.flowerSpread * (vw / 100) + Math.sin(smoothProgress * 1.15 + spec.phase) * 10;
      const transY = spec.py * ch.flowerSpread * (vh / 100) + Math.cos(smoothProgress * 1.15 + spec.phase) * 8;
      const transRot = ch.flowerRot * (spec.px >= 0 ? 0.65 : -0.65);

      // On portrait phones, keep side/corner blooms strictly in the extreme top/bottom corners
      // so zero static flowers ever sit behind the text or Bride/Groom name!
      let anchorY = spec.y;
      let anchorX = spec.x;
      if (isNarrow) {
        if (anchorY > 18 && anchorY < 50) anchorY = 10;
        else if (anchorY >= 50 && anchorY < 86) anchorY = isSplitPortrait ? 92 : 89;
        if (anchorX > 16 && anchorX < 50) anchorX = 8;
        else if (anchorX >= 50 && anchorX < 84) anchorX = 92;
      }

      const finalX = (anchorX / 100) * vw + transX * (isNarrow ? 0.55 : 1) + idleX * (isNarrow ? 0.7 : 1);
      const finalY = (anchorY / 100) * vh + transY * (isNarrow ? 0.55 : 1) + idleY * (isNarrow ? 0.7 : 1);
      const finalRot = spec.rot + transRot + idleRot;
      const finalW = (spec.w / 100) * Math.min(vw, vh * 1.55) * (isNarrow ? 0.85 : sizeScale);

      el.style.width = `${finalW.toFixed(1)}px`;
      el.style.transform = `translate3d(${finalX.toFixed(1)}px, ${finalY.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) rotate(${finalRot.toFixed(2)}deg) scale(${idleS.toFixed(4)})`;
    }

    // 5) FLOATING PETALS (Dreamy slow drift when idle + romantic swirl on scroll!)
    for (let i = 0; i < petalNodes.length; i++) {
      const { spec, el } = petalNodes[i];
      const ang = tSec * spec.speed + spec.phase;
      const driftX = Math.sin(ang) * (isNarrow ? 14 : 26) + Math.cos(smoothProgress * 1.5 + spec.phase) * (isNarrow ? 18 : 34);
      const driftY = Math.cos(ang * 0.85) * (isNarrow ? 12 : 20) + Math.sin(smoothProgress * 1.5 + spec.phase) * (isNarrow ? 16 : 26);
      const rot = tSec * spec.spin + smoothProgress * 55 * (i % 2 === 0 ? 1 : -1);
      // Keep floating petals in upper/lower sky bands on portrait phones so center text stays spotless
      let basePy = spec.y;
      if (isNarrow && basePy > 24 && basePy < 76) {
        basePy = basePy < 50 ? 14 + (i % 3) * 4 : 84 + (i % 3) * 4;
      }
      const px = (spec.x / 100) * vw + driftX;
      const py = (basePy / 100) * vh + driftY;
      const pw = (spec.w / 100) * Math.min(vw, vh * 1.5) * sizeScale;
      const op = 0.58 + 0.25 * Math.sin(ang * 1.2) + motionEnergy * 0.08;

      el.style.width = `${pw.toFixed(1)}px`;
      el.style.opacity = Math.min(0.95, op).toFixed(3);
      el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) rotate(${rot.toFixed(1)}deg)`;
    }

    // 5B) 3D TELESCOPE / ASTEROID FLY-BY FLORAL DEPTH FIELD
    //     As smoothProgress advances, small flowers in deep background accelerate
    //     toward the lens along curved radial side-trajectories, growing large +
    //     progressively bokeh-blurred and streaking off the side-front of the screen!
    //     Portrait Phone Mode: routes fly-by trajectories cleanly around the central text
    //     safe-zone toward the 4 outer corners & top/bottom edges so NO flower collides with text!
    const isPortraitPhone = isNarrow || vh > vw * 1.05;
    const minDim = Math.min(vw, vh * 1.48) * (isNarrow ? 0.68 : 1);
    for (let i = 0; i < flybyNodes.length; i++) {
      const item = flybyNodes[i];
      const sp = item.spec;

      // Normalized cyclic depth progress u in [0, 1): advances as user scrolls down
      const raw = (smoothProgress + sp.offset) % sp.cycle;
      const u = ((raw + sp.cycle) % sp.cycle) / sp.cycle;

      // True perspective projection: z shrinks from 1.75 (far space) -> 0.16 (lens edge)
      const z = lerp(1.75, 0.16, Math.pow(u, 1.18));
      const persp = 0.44 / z; // ~0.25 far -> ~0.62 mid-focus -> ~2.75 foreground streak

      // Radial slingshot trajectory curving past the side-front / outer corners of the viewport
      const radialBoost = 1 + 0.58 * u * u;
      const idleAng = tSec * sp.idleSpd + sp.phase;
      const idleX = Math.cos(idleAng) * (6 + 8 * persp * 0.4) * (isPortraitPhone ? 0.65 : 1);
      const idleY = Math.sin(idleAng * 0.85) * (5 + 6 * persp * 0.4) * (isPortraitPhone ? 0.65 : 1);
      const arcCurve = Math.sin(u * Math.PI) * sp.arcY;

      let offXPct = sp.dirX * sp.rx * persp * radialBoost;
      let offYPct = sp.dirY * sp.ry * persp * radialBoost + arcCurve;

      if (isPortraitPhone) {
        // Steer vertical phone trajectories away from the text safe zone toward the 4 outer corners
        const ySign = sp.dirY >= 0 ? 1 : -1;
        const xSign = sp.dirX >= 0 ? 1 : -1;
        const portraitDirY = ySign * Math.max(0.68, Math.abs(sp.dirY) * 1.48);
        const portraitDirX = xSign * Math.max(0.76, Math.abs(sp.dirX));
        offXPct = portraitDirX * (34 + sp.rx * 0.85 * persp * radialBoost);
        offYPct = portraitDirY * (28 + sp.ry * 0.96 * persp * radialBoost) + arcCurve * 0.4;
      }

      // Smooth Gravitational Safe-Zone Exclusion around active text (prevents ANY flower
      // from sitting behind SNEHAL / VIVEK or center Marathi copy on both Desktop & Phone!)
      let safeX = 0;
      let safeY = 0;
      let safeRx = isPortraitPhone ? 40 : 25;
      let safeRy = isPortraitPhone ? 28 : 24;
      if (isSplitPortrait) {
        if (isPortraitPhone) {
          // Phone split: Aditi/Vivek calligraphy name lives at top (0, -29%)
          safeX = 0;
          safeY = -29;
          safeRx = 44;
          safeRy = 18;
        } else {
          // Desktop split: Bride name at (-20%, 0), Groom name at (+20%, 0)
          safeX = ch.groomOp >= ch.brideOp ? 20 : -20;
          safeY = 0;
          safeRx = 26;
          safeRy = 22;
        }
      }

      const dxS = (offXPct - safeX) / safeRx;
      const dyS = (offYPct - safeY) / safeRy;
      const dSafe = Math.hypot(dxS, dyS);
      let safeFade = 1;
      if (dSafe < 1.38) {
        // Gently slingshot flower radially outside the text safe ellipse
        const push = smoothstep(1 - dSafe / 1.38);
        const ux = dSafe > 0.001 ? dxS / dSafe : (sp.dirX >= 0 ? 1 : -1);
        const uy = dSafe > 0.001 ? dyS / dSafe : (sp.dirY >= 0 ? 1 : -1);
        const targetR = 1.38;
        const pushedX = safeX + ux * safeRx * targetR;
        const pushedY = safeY + uy * safeRy * targetR;
        offXPct = lerp(offXPct, pushedX, push * 0.92);
        offYPct = lerp(offYPct, pushedY, push * 0.92);
        if (dSafe < 0.95) {
          safeFade = smoothstep(Math.max(0, (dSafe - 0.45) / 0.50));
        }
      }

      const screenX = (0.5 + offXPct / 100) * vw + idleX;
      const screenY = (0.5 + offYPct / 100) * vh + idleY;

      // Only promote from back depth plane (z:5, behind mandala & text) to foreground bokeh plane (z:22)
      // AFTER the flower has cleared the active text safe zone!
      const clearOfCenter = isPortraitPhone
        ? (Math.abs(offXPct) > 42 || Math.abs(offYPct - safeY) > safeRy + 8) && u >= 0.62
        : dSafe >= 1.15 && u >= 0.50;
      if (clearOfCenter !== item.inFront) {
        item.inFront = clearOfCenter;
        (clearOfCenter ? depthFrontHost : depthBackHost).appendChild(item.el);
      }

      // Size scales organically with perspective (small far away -> huge near lens)
      const basePx = (sp.baseW / 100) * minDim;
      const scale = Math.max(0.18, Math.min(isPortraitPhone ? 2.5 : 3.15, persp * (isPortraitPhone ? 0.78 : 0.92)));

      // Optical depth-of-field:
      // - u < 0.18: subtle far-distance atmospheric softness
      // - 0.18..0.52: crystal-sharp focal zone (normal crisp flower)
      // - u > 0.52: progressive close-lens bokeh blur + crossfade to real blurred flower asset!
      let blurPx = 0;
      let bokehMix = 0;
      if (u < 0.18) {
        blurPx = ((0.18 - u) / 0.18) * 1.8;
      } else if (u > 0.52) {
        const nearT = (u - 0.52) / 0.48;
        bokehMix = smoothstep(Math.min(1, nearT * 1.25));
        // If paired with real pre-blurred asset, add gentler extra CSS bokeh; else full optical ramp
        blurPx = Math.pow(nearT, 1.45) * (item.imgBlur ? 6.5 : 11.5);
      }

      // Smooth fade-in from distant depth & smooth fade-out past viewport side edge
      const fadeIn = smoothstep(Math.min(1, u / 0.16));
      const fadeOut = u > 0.88 ? 1 - smoothstep((u - 0.88) / 0.12) : 1;
      const depthAlpha = Math.max(0, Math.min(0.96, fadeIn * fadeOut * safeFade * (0.46 + 0.52 * Math.min(1, u * 1.8))));

      const rotDeg = sp.spin * u + Math.sin(idleAng * 0.65) * 9 + sp.phase * 18;
      const tiltX = Math.sin(idleAng * 0.5 + u * 3.1) * 14;
      const tiltY = Math.cos(idleAng * 0.45 + u * 2.6) * 16;

      item.el.style.width = `${basePx.toFixed(1)}px`;
      item.el.style.height = `${basePx.toFixed(1)}px`;
      item.el.style.opacity = depthAlpha.toFixed(3);
      item.el.style.filter = blurPx > 0.35 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
      item.el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) rotate(${rotDeg.toFixed(1)}deg) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg) scale(${scale.toFixed(4)})`;

      if (item.imgBlur) {
        item.imgBlur.style.opacity = bokehMix.toFixed(3);
        item.imgSharp.style.opacity = (1 - bokehMix * 0.85).toFixed(3);
      }
    }

    // 6) SCENE TEXT CROSS-CHOREOGRAPHY (Smooth blur + depth dissolve — feels stationary!)
    for (let i = 0; i < sceneEls.length; i++) {
      const el = sceneEls[i];
      const dist = i - smoothProgress; // 0 when active, +1 ahead, -1 behind
      const absDist = Math.abs(dist);

      if (absDist >= 0.98) {
        el.style.opacity = '0';
        el.classList.remove('is-active');
        continue;
      }

      const vis = Math.max(0, 1 - absDist * 1.28);
      const easedVis = smoothstep(vis) * (i === 0 ? introContentVis : 1);
      const introScale = i === 0 ? 0.94 + 0.06 * introContentVis : 1;
      const scale = (1 - absDist * 0.055) * introScale;
      const blur = absDist * 4.5 + (i === 0 ? (1 - introContentVis) * 3.0 : 0);
      const shiftY = dist * 16; // ultra-subtle breath, NOT a scrolling page!

      el.style.opacity = easedVis.toFixed(3);
      el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
      el.style.filter = blur > 0.25 ? `blur(${blur.toFixed(2)}px)` : 'none';
      el.classList.toggle('is-active', absDist < 0.35 && (i !== 0 || introContentVis > 0.5));
    }

    requestAnimationFrame(renderFrame);
  }

  // =========================================================================
  // 9. AMBIENT SOFT GOLDEN SHIMMER SPARKLE CANVAS
  // =========================================================================
  function initSparkles() {
    const canvas = document.getElementById('t3-sparkle-canvas');
    if (!canvas) return;
    const sctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const motes = Array.from({ length: 32 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.1 - Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
    }));

    function tick(t) {
      sctx.clearRect(0, 0, canvas.width, canvas.height);
      const sec = t * 0.001;
      for (const m of motes) {
        m.x += m.vx + Math.sin(sec * 0.6 + m.phase) * 0.16;
        m.y += m.vy;
        if (m.y < -8) {
          m.y = canvas.height + 8;
          m.x = Math.random() * canvas.width;
        }
        if (m.x < -8) m.x = canvas.width + 8;
        if (m.x > canvas.width + 8) m.x = -8;
        const a = 0.2 + 0.38 * (0.5 + 0.5 * Math.sin(sec * 1.8 + m.phase));
        sctx.beginPath();
        sctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        sctx.fillStyle = `rgba(217, 172, 86, ${a.toFixed(3)})`;
        sctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // 10. MARATHI TEMPLATE CUSTOMIZATION STUDIO (FULL EDITOR DRAWER)
  // =========================================================================
  const editorDrawer = document.getElementById('t3-editor-drawer');
  const editorBackdrop = document.getElementById('t3-editor-backdrop');
  const editorBody = document.getElementById('t3-editor-body');
  const btnCustomize = document.getElementById('t3-btn-customize');
  const btnEditorClose = document.getElementById('t3-editor-close');
  const btnEditorDone = document.getElementById('t3-btn-done');
  const btnReset = document.getElementById('t3-btn-reset');

  function openEditor() {
    isDrawerOpen = true;
    renderEditor();
    editorDrawer.classList.add('open');
    editorBackdrop.classList.add('open');
    editorDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeEditor() {
    isDrawerOpen = false;
    editorDrawer.classList.remove('open');
    editorBackdrop.classList.remove('open');
    editorDrawer.setAttribute('aria-hidden', 'true');
  }

  btnCustomize.addEventListener('click', openEditor);
  btnEditorClose.addEventListener('click', closeEditor);
  btnEditorDone.addEventListener('click', closeEditor);
  editorBackdrop.addEventListener('click', closeEditor);

  btnReset.addEventListener('click', () => {
    data = getDefaultData();
    saveData(data);
    renderAllScenes();
    renderEditor();
  });

  function renderPresetChips(presetList, targetAttr) {
    return `<div class="ed-presets">${presetList
      .map(
        (txt, i) =>
          `<button type="button" class="ed-preset-chip" data-preset-target="${targetAttr}" data-preset-val="${escapeHtml(txt)}">पर्याय ${toMarathiDigits(i + 1)}</button>`
      )
      .join('')}</div>`;
  }

  function readFileAsDataUrl(file, cb) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => cb(reader.result);
    reader.readAsDataURL(file);
  }

  function renderEditor() {
    const eventsHtml = data.events
      .map((ev, idx) => {
        const autoDay = getMarathiDay(ev.date);
        const presetList =
          ev.kind === 'sakharpuda'
            ? PRESETS.sakharpudaTexts
            : ev.kind === 'halad'
            ? PRESETS.haladTexts
            : ev.kind === 'wedding'
            ? PRESETS.weddingTexts
            : ev.kind === 'reception'
            ? PRESETS.receptionTexts
            : PRESETS.sakharpudaTexts;

        return `
          <div class="ed-card collapsed" data-ed-card="ev-${idx}">
            <div class="ed-card-head">
              <span class="ed-card-title">🪷 ${escapeHtml(ev.heading || 'नवीन कार्यक्रम')}</span>
              <div class="ed-card-controls" onclick="event.stopPropagation()">
                ${idx > 0 ? `<button type="button" class="ed-mini-btn" data-move-ev="${idx}" data-dir="-1" title="वर न्या">↑</button>` : ''}
                ${idx < data.events.length - 1 ? `<button type="button" class="ed-mini-btn" data-move-ev="${idx}" data-dir="1" title="खाली न्या">↓</button>` : ''}
                ${
                  ev.optional
                    ? `<label class="ed-toggle"><input type="checkbox" data-toggle-ev="${idx}" ${ev.enabled ? 'checked' : ''} /> चालू</label>`
                    : `<span style="font-size:0.68rem;color:var(--gold);font-weight:700">मुख्य</span>`
                }
                ${ev.kind === 'custom' ? `<button type="button" class="ed-mini-btn danger" data-del-ev="${idx}" title="काढा">✕</button>` : ''}
              </div>
            </div>
            <div class="ed-card-body">
              <div class="ed-field">
                <label>कार्यक्रमाचे नाव</label>
                <input type="text" data-ev-idx="${idx}" data-ev-key="heading" value="${escapeHtml(ev.heading)}" />
              </div>
              <div class="ed-grid-2">
                <div class="ed-field">
                  <label>दिनांक</label>
                  <input type="date" data-ev-idx="${idx}" data-ev-key="date" value="${escapeHtml(ev.date)}" />
                </div>
                <div class="ed-field">
                  <label>वार (आपोआप)</label>
                  <input type="text" value="${escapeHtml(autoDay)}" readonly data-auto-day="${idx}" />
                </div>
              </div>
              <div class="ed-field">
                <label>${ev.kind === 'wedding' ? 'मुहूर्त / वेळ' : 'वेळ'}</label>
                <input type="text" data-ev-idx="${idx}" data-ev-key="time" value="${escapeHtml(ev.time)}" />
              </div>
              <div class="ed-field">
                <label>स्थळाचे नाव</label>
                <input type="text" data-ev-idx="${idx}" data-ev-key="venueName" value="${escapeHtml(ev.venueName)}" />
              </div>
              <div class="ed-field">
                <label>संपूर्ण पत्ता</label>
                <input type="text" data-ev-idx="${idx}" data-ev-key="venueAddress" value="${escapeHtml(ev.venueAddress)}" />
              </div>
              ${
                ev.kind === 'halad' || ev.kind === 'custom'
                  ? `<div class="ed-field"><label>पोशाख / Dress Code (ऐच्छिक)</label><input type="text" data-ev-idx="${idx}" data-ev-key="dressCode" value="${escapeHtml(ev.dressCode || '')}" placeholder="उदा. पिवळा पारंपरिक पोशाख" /></div>`
                  : ''
              }
              ${
                ev.kind === 'wedding'
                  ? `<div class="ed-field"><label>मंगलाष्टक ओळ (ऐच्छिक)</label><input type="text" data-ev-idx="${idx}" data-ev-key="mangalashtak" value="${escapeHtml(ev.mangalashtak || '')}" /></div>`
                  : ''
              }
              <div class="ed-field">
                <label>Google Maps Link (ऐच्छिक)</label>
                <input type="url" data-ev-idx="${idx}" data-ev-key="mapsLink" value="${escapeHtml(ev.mapsLink || '')}" placeholder="https://maps.google.com/..." />
              </div>
              <div class="ed-field">
                <label>निमंत्रण संदेश</label>
                <textarea rows="3" data-ev-idx="${idx}" data-ev-key="text">${escapeHtml(ev.text)}</textarea>
                ${renderPresetChips(presetList, `ev:${idx}:text`)}
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    editorBody.innerHTML = `
      <!-- 1. Ganesh Invocation -->
      <div class="ed-card">
        <div class="ed-card-head">
          <span class="ed-card-title">१. श्री गणेश वंदना</span>
        </div>
        <div class="ed-card-body">
          <div class="ed-field">
            <label>गणेश प्रतिमा अपलोड (ऐच्छिक)</label>
            <input type="file" accept="image/*" data-upload="ganesh" />
          </div>
          <div class="ed-field">
            <label>मुख्य शीर्षक</label>
            <input type="text" data-bind="ganesh.caption" value="${escapeHtml(data.ganesh.caption)}" />
            ${renderPresetChips(PRESETS.ganeshCaptions, 'ganesh.caption')}
          </div>
          <div class="ed-field">
            <label>श्लोक / मंत्र</label>
            <textarea rows="3" data-bind="ganesh.mantra">${escapeHtml(data.ganesh.mantra)}</textarea>
            ${renderPresetChips(PRESETS.ganeshMantras, 'ganesh.mantra')}
          </div>
        </div>
      </div>

      <!-- 2. Family Greetings -->
      <div class="ed-card collapsed">
        <div class="ed-card-head">
          <span class="ed-card-title">२. सप्रेम निमंत्रण</span>
        </div>
        <div class="ed-card-body">
          <div class="ed-field">
            <label>शीर्षक</label>
            <input type="text" data-bind="family.heading" value="${escapeHtml(data.family.heading)}" />
          </div>
          <div class="ed-field">
            <label>परिवाराचे नाव</label>
            <input type="text" data-bind="family.familyName" value="${escapeHtml(data.family.familyName)}" />
          </div>
          <div class="ed-field">
            <label>निमंत्रण मजकूर</label>
            <textarea rows="3" data-bind="family.text">${escapeHtml(data.family.text)}</textarea>
            ${renderPresetChips(PRESETS.familyTexts, 'family.text')}
          </div>
        </div>
      </div>

      <!-- 3. Bride & Groom -->
      <div class="ed-card collapsed">
        <div class="ed-card-head">
          <span class="ed-card-title">३. वधू-वर परिचय (अदिती व विवेक)</span>
        </div>
        <div class="ed-card-body">
          <div class="ed-grid-2">
            <div class="ed-field">
              <label>वधूचे नाव</label>
              <input type="text" data-bind="couple.brideName" value="${escapeHtml(data.couple.brideName)}" />
            </div>
            <div class="ed-field">
              <label>वराचे नाव</label>
              <input type="text" data-bind="couple.groomName" value="${escapeHtml(data.couple.groomName)}" />
            </div>
          </div>
          <div class="ed-field">
            <label>वधूच्या आई-वडिलांची नावे (ऐच्छिक)</label>
            <input type="text" data-bind="couple.brideParents" value="${escapeHtml(data.couple.brideParents)}" />
          </div>
          <div class="ed-field">
            <label>वराच्या आई-वडिलांची नावे (ऐच्छिक)</label>
            <input type="text" data-bind="couple.groomParents" value="${escapeHtml(data.couple.groomParents)}" />
          </div>
          <div class="ed-grid-2">
            <div class="ed-field">
              <label>वधूचा फोटो बदला</label>
              <input type="file" accept="image/*" data-upload="bride" />
            </div>
            <div class="ed-field">
              <label>वराचा फोटो बदला</label>
              <input type="file" accept="image/*" data-upload="groom" />
            </div>
          </div>
          <div class="ed-field">
            <label>घोषणा मजकूर</label>
            <textarea rows="4" data-bind="couple.announcementText">${escapeHtml(data.couple.announcementText)}</textarea>
            ${renderPresetChips(PRESETS.coupleTexts, 'couple.announcementText')}
          </div>
        </div>
      </div>

      <!-- 4-7. Dynamic Ceremonies (Reorder / Toggle / Add Custom) -->
      ${eventsHtml}

      <button type="button" id="ed-add-custom-ev" class="ed-add-event-btn">+ नवीन कार्यक्रम जोडा (Add Custom Event)</button>

      <!-- 8. Closing & RSVP -->
      <div class="ed-card collapsed">
        <div class="ed-card-head">
          <span class="ed-card-title">शुभाशीर्वाद, आभार व RSVP</span>
          <div class="ed-card-controls" onclick="event.stopPropagation()">
            <label class="ed-toggle"><input type="checkbox" id="ed-toggle-rsvp" ${data.rsvp.enabled ? 'checked' : ''} /> RSVP</label>
          </div>
        </div>
        <div class="ed-card-body">
          <div class="ed-field">
            <label>आभार शीर्षक</label>
            <input type="text" data-bind="closing.heading" value="${escapeHtml(data.closing.heading)}" />
          </div>
          <div class="ed-field">
            <label>आभार संदेश</label>
            <textarea rows="3" data-bind="closing.message">${escapeHtml(data.closing.message)}</textarea>
            ${renderPresetChips(PRESETS.closingTexts, 'closing.message')}
          </div>
          <div class="ed-grid-2">
            <div class="ed-field">
              <label>वधूचे परिवार</label>
              <input type="text" data-bind="closing.brideFamily" value="${escapeHtml(data.closing.brideFamily)}" />
            </div>
            <div class="ed-field">
              <label>वराचे परिवार</label>
              <input type="text" data-bind="closing.groomFamily" value="${escapeHtml(data.closing.groomFamily)}" />
            </div>
          </div>
          <div class="ed-field">
            <label>RSVP संपर्क व्यक्ती</label>
            <input type="text" data-bind="rsvp.contactName" value="${escapeHtml(data.rsvp.contactName)}" />
          </div>
          <div class="ed-grid-2">
            <div class="ed-field">
              <label>मोबाईल क्रमांक</label>
              <input type="text" data-bind="rsvp.mobile" value="${escapeHtml(data.rsvp.mobile)}" />
            </div>
            <div class="ed-field">
              <label>WhatsApp (ऐच्छिक)</label>
              <input type="text" data-bind="rsvp.whatsapp" value="${escapeHtml(data.rsvp.whatsapp)}" placeholder="919822012345" />
            </div>
          </div>
          <div class="ed-field">
            <label>RSVP बटण मजकूर</label>
            <input type="text" data-bind="rsvp.buttonText" value="${escapeHtml(data.rsvp.buttonText)}" />
            ${renderPresetChips(PRESETS.rsvpButtons, 'rsvp.buttonText')}
          </div>
        </div>
      </div>
    `;

    // Accordion expand/collapse
    editorBody.querySelectorAll('.ed-card-head').forEach((head) => {
      head.addEventListener('click', () => {
        head.parentElement.classList.toggle('collapsed');
      });
    });

    // Simple nested data-bind inputs
    editorBody.querySelectorAll('[data-bind]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const [sec, key] = inp.dataset.bind.split('.');
        data[sec][key] = inp.value;
        saveData(data);
        renderAllScenes();
      });
    });

    // Event field inputs + auto Marathi Day (वार)
    editorBody.querySelectorAll('[data-ev-idx]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.evIdx);
        const key = inp.dataset.evKey;
        data.events[idx][key] = inp.value;
        if (key === 'date') {
          const dayField = editorBody.querySelector(`[data-auto-day="${idx}"]`);
          if (dayField) dayField.value = getMarathiDay(inp.value);
        }
        saveData(data);
        renderAllScenes();
      });
    });

    // Preset wording chips
    editorBody.querySelectorAll('.ed-preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const target = chip.dataset.presetTarget;
        const val = chip.dataset.presetVal;
        if (target.startsWith('ev:')) {
          const [, idxStr, key] = target.split(':');
          const idx = Number(idxStr);
          data.events[idx][key] = val;
          const inp = editorBody.querySelector(`[data-ev-idx="${idx}"][data-ev-key="${key}"]`);
          if (inp) inp.value = val;
        } else {
          const [sec, key] = target.split('.');
          data[sec][key] = val;
          const inp = editorBody.querySelector(`[data-bind="${target}"]`);
          if (inp) inp.value = val;
        }
        saveData(data);
        renderAllScenes();
      });
    });

    // Toggle optional events
    editorBody.querySelectorAll('[data-toggle-ev]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const idx = Number(cb.dataset.toggleEv);
        data.events[idx].enabled = cb.checked;
        saveData(data);
        renderAllScenes();
      });
    });

    // Move events up / down
    editorBody.querySelectorAll('[data-move-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.moveEv);
        const dir = Number(btn.dataset.dir);
        const swap = idx + dir;
        if (swap < 0 || swap >= data.events.length) return;
        const tmp = data.events[idx];
        data.events[idx] = data.events[swap];
        data.events[swap] = tmp;
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    });

    // Delete custom event
    editorBody.querySelectorAll('[data-del-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.delEv);
        data.events.splice(idx, 1);
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    });

    // Add custom event
    const addBtn = document.getElementById('ed-add-custom-ev');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        data.events.push({
          id: `custom-${Date.now()}`,
          kind: 'custom',
          optional: true,
          enabled: true,
          heading: 'संगीत व मेहंदी सोहळा',
          date: '2027-02-13',
          time: 'संध्याकाळी ६:३० वाजता',
          venueName: 'मंगल लॉन्स',
          venueAddress: 'पुणे',
          dressCode: '',
          mangalashtak: '',
          mapsLink: '',
          text: 'आनंदाचे क्षण एकत्र साजरे करूया!',
        });
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    }

    // RSVP Toggle
    const rsvpToggle = document.getElementById('ed-toggle-rsvp');
    if (rsvpToggle) {
      rsvpToggle.addEventListener('change', () => {
        data.rsvp.enabled = rsvpToggle.checked;
        saveData(data);
        renderAllScenes();
      });
    }

    // Image uploads (Ganesh / Bride / Groom)
    editorBody.querySelectorAll('[data-upload]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const kind = inp.dataset.upload;
        const file = inp.files && inp.files[0];
        readFileAsDataUrl(file, (url) => {
          if (kind === 'ganesh') data.ganesh.customImage = url;
          else if (kind === 'bride') data.couple.bridePhoto = url;
          else if (kind === 'groom') data.couple.groomPhoto = url;
          saveData(data);
          renderAllScenes();
        });
      });
    });
  }

  // =========================================================================
  // 11. RSVP MODAL
  // =========================================================================
  const rsvpModal = document.getElementById('t3-rsvp-modal');
  const rsvpClose = document.getElementById('t3-rsvp-close');
  const rsvpForm = document.getElementById('t3-rsvp-form');
  const rsvpThanks = document.getElementById('t3-rsvp-thanks');
  const rsvpModalTitle = document.getElementById('t3-rsvp-modal-title');
  const rsvpModalMsg = document.getElementById('t3-rsvp-modal-msg');
  const rsvpWaLink = document.getElementById('t3-rsvp-whatsapp-link');

  function updateWhatsappHref() {
    const guest = document.getElementById('rsvp-guest-name').value.trim() || 'पाहुणे';
    const cnt = document.getElementById('rsvp-guest-count').value;
    const note = document.getElementById('rsvp-guest-note').value.trim();
    const num = (data.rsvp.whatsapp || '').replace(/\D/g, '');
    if (!num) {
      rsvpWaLink.style.display = 'none';
      return;
    }
    rsvpWaLink.style.display = 'inline-flex';
    const msg = `नमस्कार! मी ${guest} (${cnt} व्यक्ती), ${data.couple.brideName} आणि ${data.couple.groomName} यांच्या शुभविवाह सोहळ्यास सस्नेह उपस्थित राहणार आहे.${note ? `\nशुभेच्छा: ${note}` : ''}`;
    rsvpWaLink.href = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  }

  function openRsvpModal() {
    isModalOpen = true;
    rsvpModalTitle.textContent = data.rsvp.heading || 'उपस्थिती कळवा';
    rsvpModalMsg.textContent = data.rsvp.message || '';
    rsvpForm.hidden = false;
    rsvpThanks.hidden = true;
    updateWhatsappHref();
    rsvpModal.classList.add('open');
    rsvpModal.setAttribute('aria-hidden', 'false');
  }

  function closeRsvpModal() {
    isModalOpen = false;
    rsvpModal.classList.remove('open');
    rsvpModal.setAttribute('aria-hidden', 'true');
  }

  rsvpClose.addEventListener('click', closeRsvpModal);
  rsvpModal.addEventListener('click', (e) => {
    if (e.target === rsvpModal) closeRsvpModal();
  });

  ['rsvp-guest-name', 'rsvp-guest-count', 'rsvp-guest-note'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateWhatsappHref);
  });

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    rsvpForm.hidden = true;
    rsvpThanks.hidden = false;
  });

  // =========================================================================
  // 12. ASSET PRELOADER & BOOT
  // =========================================================================
  function preloadAllSprites() {
    const imgs = Array.from(document.querySelectorAll('#t3-stage img'));
    let done = 0;
    const total = Math.max(1, imgs.length);
    let dismissed = false;

    const dismissPreloader = () => {
      if (dismissed) return;
      dismissed = true;
      preloaderLabel.textContent = 'शुभमंगल स्वागतम्!';
      setTimeout(() => {
        preloader.classList.add('hidden');
        // Begin the soft outward-expanding radial line-art reveal right after preloader clears
        revealStarted = true;
        revealStartMs = performance.now();
      }, 240);
    };

    const bump = () => {
      done += 1;
      const pct = Math.min(100, Math.round((done / total) * 100));
      preloaderBar.style.width = `${pct}%`;
      if (done >= total) dismissPreloader();
    };

    imgs.forEach((im) => {
      if (im.complete && im.naturalWidth > 0) bump();
      else {
        im.addEventListener('load', bump, { once: true });
        im.addEventListener('error', bump, { once: true });
      }
    });

    // Safety timeout so preloader never stalls
    setTimeout(dismissPreloader, 2400);
  }

  // Boot Template 3
  initDepthFlybyField();
  renderAllScenes();
  initSparkles();
  preloadAllSprites();
  requestAnimationFrame(renderFrame);
})();
