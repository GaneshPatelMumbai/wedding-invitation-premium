(() => {
  'use strict';

  const STORAGE_KEY = 'prathu_template5_sunlit_spiral_v1';

  // =========================================================================
  // 1. MARATHI DATE, DAY (वार) AUTO-FORMATTER & PRESET LIBRARY
  // =========================================================================
  const MARATHI_DAYS = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  const MARATHI_MONTHS = [
    'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
    'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर',
  ];
  const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  const toMarathiDigits = (str) => String(str).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)]);

  function getMarathiDay(isoDate) {
    if (!isoDate) return '';
    const p = isoDate.split('-').map(Number);
    if (p.length !== 3 || p.some(Number.isNaN)) return '';
    return MARATHI_DAYS[new Date(p[0], p[1] - 1, p[2]).getDay()] || '';
  }

  function formatMarathiDate(isoDate) {
    if (!isoDate) return '';
    const p = isoDate.split('-').map(Number);
    if (p.length !== 3 || p.some(Number.isNaN)) return isoDate;
    return `${toMarathiDigits(p[2])} ${MARATHI_MONTHS[p[1] - 1] || ''} ${toMarathiDigits(p[0])}`;
  }

  const PRESETS = {
    ganeshCaptions: ['॥ श्री गणेशाय नमः ॥', 'श्री गणेशाच्या कृपेने मंगलारंभ', 'गणपती बाप्पा मोरया!'],
    ganeshMantras: [
      'वक्रतुंड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
      'श्री गणेशाय नमः।\nमंगलमूर्ती मोरया, मंगलकार्यास शुभारंभ॥',
    ],
    familyTexts: [
      '[परिवाराचे नाव] परिवारातर्फे\nआपणांस सस्नेह निमंत्रण!',
      '[परिवाराचे नाव] परिवार\nआपणांस सस्नेह आमंत्रित करीत आहे.',
      'आनंदाच्या या मंगलप्रसंगी आपणांस सस्नेह निमंत्रण!',
    ],
    coupleTexts: [
      'आमची लाडकी कन्या\n[वधूचे नाव]\nआणि\nआमचे लाडके सुपुत्र\n[वराचे नाव]\nयांचा शुभविवाह सोहळा आयोजित केला आहे.',
      'दोन मनांचा, दोन कुटुंबांचा सुंदर मिलाफ…',
      '[वधूचे नाव] आणि [वराचे नाव] यांच्या शुभविवाहाचे सस्नेह निमंत्रण!',
    ],
    sakharpudaTexts: [
      'साखरेच्या गोडव्याने नात्याची गोड सुरुवात…\nसाखरपुडा समारंभास आपणांस सस्नेह निमंत्रण!',
      'दोन कुटुंबांच्या नात्याची गोड सुरुवात!',
    ],
    haladTexts: [
      'हळदीचा रंग, आनंदाचा संग…\nया मंगल सोहळ्यास आपली उपस्थिती प्रार्थनीय आहे.',
      'हळदीच्या शुभ रंगात रंगूया!',
    ],
    weddingTexts: [
      '[वधूचे नाव] आणि [वराचे नाव] यांच्या शुभविवाह सोहळ्यास आपणांस सस्नेह निमंत्रण!',
      'मंगलाष्टकांच्या मंगल स्वरात, नव्या आयुष्याची सुरुवात…',
    ],
    receptionTexts: [
      'नव्या नात्याचा आनंद, नव्या प्रवासाचा उत्सव…\nस्वागत समारंभास आपले सहर्ष स्वागत!',
      'आपल्या उपस्थितीने आमचा आनंद द्विगुणित करावा.',
    ],
    closingTexts: [
      'आपली उपस्थिती आणि शुभाशीर्वाद आमच्यासाठी अनमोल आहेत.\nमनःपूर्वक धन्यवाद!',
      'आपल्या सदिच्छा आणि आशीर्वादांनी आमचा आनंद द्विगुणित करावा.\nमनःपूर्वक आभार!',
    ],
    rsvpButtons: ['उपस्थिती कळवा', 'RSVP करा', 'आयोजकांशी संपर्क साधा'],
  };

  function getDefaultData() {
    return {
      ganesh: {
        caption: '॥ श्री गणेशाय नमः ॥',
        mantra: 'वक्रतुंड महाकाय सूर्यकोटि समप्रभ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
        customImage: '',
      },
      family: {
        heading: 'सस्नेह निमंत्रण',
        familyName: 'पटेल',
        useArtworkCalligraphy: true,
        text: '[परिवाराचे नाव] परिवारातर्फे\nआपणांस सस्नेह निमंत्रण!',
      },
      couple: {
        brideName: 'स्नेहल',
        brideScript: 'Snehal',
        brideParents: 'सौ. सुनिता व श्री. प्रदीप देशमुख यांची लाडकी कन्या',
        bridePhoto: '',
        groomName: 'विवेक',
        groomScript: 'Vivek',
        groomParents: 'सौ. मंगल व श्री. सुभाष पटेल यांचे लाडके सुपुत्र',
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
        message: 'आपली उपस्थिती आणि शुभाशीर्वाद आमच्यासाठी अनमोल आहेत.\nमनःपूर्वक धन्यवाद!',
        brideFamily: 'देशमुख परिवार',
        groomFamily: 'पटेल परिवार',
      },
      rsvp: {
        enabled: true,
        heading: 'उपस्थिती कळवा',
        message: 'आपल्या आगमनाची आम्ही आतुरतेने वाट पाहत आहोत!',
        contactName: 'श्री. प्रदीप देशमुख / श्री. सुभाष पटेल',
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
      return Object.assign(getDefaultData(), JSON.parse(raw));
    } catch (_) {
      return getDefaultData();
    }
  }

  function saveData(d) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch (_) {}
  }

  let data = loadData();

  const interpolateText = (tpl) =>
    String(tpl || '')
      .replace(/\[परिवाराचे नाव\]/g, data.family.familyName || '')
      .replace(/\[वधूचे नाव\]/g, data.couple.brideName || 'स्नेहल')
      .replace(/\[वराचे नाव\]/g, data.couple.groomName || 'विवेक');

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function buildGoogleCalendarUrl() {
    const wed = data.events.find((e) => e.kind === 'wedding') || data.events.find((e) => e.enabled) || data.events[0];
    const compact = ((wed && wed.date) || '2027-02-14').replace(/-/g, '');
    const location = wed ? [wed.venueName, wed.venueAddress].filter(Boolean).join(', ') : 'पुणे';
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${data.couple.brideName} आणि ${data.couple.groomName} — शुभविवाह सोहळा`,
      dates: `${compact}T063000Z/${compact}T103000Z`,
      details: wed ? `${interpolateText(wed.text)}\n\nमुहूर्त: ${wed.time || ''}\nस्थळ: ${location}` : 'शुभविवाह सोहळा',
      location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  const DEFAULT_GANESH_SVG = `
    <svg class="t5-ganesh-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="श्री गणेश">
      <defs>
        <linearGradient id="gBronze" x1="18" y1="12" x2="102" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e3b868"/>
          <stop offset="50%" stop-color="#a86a24"/>
          <stop offset="100%" stop-color="#6e3214"/>
        </linearGradient>
      </defs>
      <path d="M60 12 L71 26 H49 Z" fill="url(#gBronze)"/>
      <path d="M44 30 C49 23 71 23 76 30" stroke="url(#gBronze)" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M55 37 Q60 40 65 37" stroke="#b94e5c" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="41.5" r="2.2" fill="#b94e5c"/>
      <path d="M41 40 C26 39 20 53 26 65 C30 72 38 69 41 62" stroke="url(#gBronze)" stroke-width="3.5" stroke-linecap="round" fill="rgba(227,184,104,0.16)"/>
      <path d="M79 40 C94 39 100 53 94 65 C90 72 82 69 79 62" stroke="url(#gBronze)" stroke-width="3.5" stroke-linecap="round" fill="rgba(227,184,104,0.16)"/>
      <path d="M44 43 C44 33 76 33 76 43 C76 54 67 59 64 68 C62 75 68 81 74 78 C78 76 78 71 74 70" stroke="url(#gBronze)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M49 48 Q52 46 55 48" stroke="#5a2c16" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M65 48 Q68 46 71 48" stroke="#5a2c16" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M44 69 C35 76 35 93 48 99 C55 102 65 102 72 99 C85 93 85 76 76 69" stroke="url(#gBronze)" stroke-width="3.8" stroke-linecap="round" fill="rgba(227,184,104,0.12)"/>
      <path d="M32 104 Q60 112 88 104" stroke="#a86a24" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="60" cy="84" r="3" fill="#b94e5c" opacity="0.82"/>
    </svg>
  `;

  // =========================================================================
  // 2. SCENE LIST & EXTRACTED CARTOUCHE ASSIGNMENTS
  // =========================================================================
  const AMBIENT_TINTS = {
    hero:       'radial-gradient(circle at 50% 48%, rgba(255,248,234,0.20) 0%, rgba(214,178,144,0.18) 68%, rgba(164,122,88,0.30) 100%)',
    ganesh:     'radial-gradient(circle at 50% 46%, rgba(255,246,224,0.26) 0%, rgba(220,186,144,0.18) 68%, rgba(168,128,88,0.28) 100%)',
    bride:      'radial-gradient(circle at 50% 48%, rgba(255,242,240,0.26) 0%, rgba(226,182,178,0.20) 68%, rgba(175,124,118,0.28) 100%)',
    groom:      'radial-gradient(circle at 50% 48%, rgba(252,245,235,0.24) 0%, rgba(208,180,154,0.20) 68%, rgba(154,118,92,0.28) 100%)',
    couple:     'radial-gradient(circle at 50% 48%, rgba(255,246,236,0.26) 0%, rgba(224,186,158,0.18) 68%, rgba(170,128,98,0.28) 100%)',
    sakharpuda: 'radial-gradient(circle at 50% 48%, rgba(255,240,242,0.28) 0%, rgba(232,188,186,0.20) 68%, rgba(178,128,126,0.28) 100%)',
    halad:      'radial-gradient(circle at 50% 48%, rgba(255,246,204,0.36) 0%, rgba(240,206,138,0.24) 64%, rgba(188,144,82,0.30) 100%)',
    wedding:    'radial-gradient(circle at 50% 48%, rgba(255,246,226,0.30) 0%, rgba(226,186,142,0.22) 66%, rgba(168,120,78,0.30) 100%)',
    reception:  'radial-gradient(circle at 50% 48%, rgba(248,236,232,0.24) 0%, rgba(204,166,158,0.24) 68%, rgba(146,104,98,0.34) 100%)',
    closing:    'radial-gradient(circle at 50% 48%, rgba(255,248,236,0.26) 0%, rgba(222,188,162,0.20) 68%, rgba(168,128,100,0.30) 100%)',
    custom:     'radial-gradient(circle at 50% 48%, rgba(255,246,234,0.24) 0%, rgba(220,186,156,0.20) 68%, rgba(168,128,96,0.28) 100%)',
  };

  function buildSceneList() {
    const list = [
      { id: 'hero',   title: `${data.family.familyName || 'पटेल'} परिवार निमंत्रण`, tintKey: 'hero',   frame: 'open' },
      { id: 'ganesh', title: 'श्री गणेश वंदना',                                    tintKey: 'ganesh', frame: 'mandala' },
      { id: 'bride',  title: `वधू — ${data.couple.brideName}`,                     tintKey: 'bride',  frame: 'peony' },
      { id: 'groom',  title: `वर — ${data.couple.groomName}`,                      tintKey: 'groom',  frame: 'vintage' },
      { id: 'couple', title: 'वधू-वर परिचय',                                        tintKey: 'couple', frame: 'clean' },
    ];
    data.events.forEach((ev) => {
      if (!ev.enabled) return;
      const frame =
        ev.kind === 'sakharpuda' ? 'peony' :
        ev.kind === 'halad'      ? 'clean' :
        ev.kind === 'wedding'    ? 'mandala' :
        ev.kind === 'reception'  ? 'vintage' : 'clean';
      list.push({
        id: `ev-${ev.id}`,
        title: ev.heading || 'कार्यक्रम',
        tintKey: AMBIENT_TINTS[ev.kind] ? ev.kind : 'custom',
        frame,
        event: ev,
      });
    });
    list.push({
      id: 'closing',
      title: data.rsvp.enabled ? 'शुभाशीर्वाद व RSVP' : 'शुभाशीर्वाद व आभार',
      tintKey: 'closing',
      frame: 'peony',
    });
    return list;
  }

  const FRAME_ASSETS = {
    clean:   { src: 'assets/frame_clean.webp',         wreath: false },
    mandala: { src: 'assets/frame_mandala.webp',       wreath: false },
    vintage: { src: 'assets/frame_vintage_roses.webp', wreath: true },
    peony:   { src: 'assets/frame_peony_roses.webp',   wreath: true },
  };

  let scenes = buildSceneList();

  // DOM References
  const preloader = document.getElementById('t5-preloader');
  const preloaderBar = document.getElementById('t5-preloader-bar');
  const preloaderLabel = document.getElementById('t5-preloader-label');
  const progressRibbon = document.getElementById('t5-progress-ribbon');
  const scenePillText = document.getElementById('t5-scene-pill-text');
  const chapterRail = document.getElementById('t5-chapter-rail');
  const ambientTint = document.getElementById('t5-ambient-tint');
  const bgImg = document.getElementById('t5-bg-img');
  const scenesHost = document.getElementById('t5-scenes-host');
  const btnPrev = document.getElementById('t5-btn-prev');
  const btnNext = document.getElementById('t5-btn-next');
  const scrollHint = document.getElementById('t5-scroll-hint');
  const spiralBackHost = document.getElementById('t5-spiral-back');
  const spiralFrontHost = document.getElementById('t5-spiral-front');

  let sceneEls = [];
  let railDots = [];

  function wrapInCartouche(frameKey, innerHtml) {
    const f = FRAME_ASSETS[frameKey] || FRAME_ASSETS.clean;
    return `
      <div class="t5-cartouche-stage${f.wreath ? ' is-wreath' : ''}">
        <img class="t5-cartouche-img" src="${f.src}" alt="" draggable="false" />
        <div class="t5-cartouche-inner">${innerHtml}</div>
      </div>
    `;
  }

  function renderEventInner(ev) {
    const day = getMarathiDay(ev.date);
    const formattedDate = formatMarathiDate(ev.date);
    const isWedding = ev.kind === 'wedding';
    const timeLabel = isWedding ? 'मुहूर्त' : 'वेळ';

    return `
      <h2 class="t5-heading-main">${escapeHtml(ev.heading)}</h2>
      ${isWedding ? `<p class="t5-parents-text" style="font-weight:700;color:var(--bronze-mid)">${escapeHtml(data.couple.brideName)} <span style="color:var(--rose-deep)">♥</span> ${escapeHtml(data.couple.groomName)}</p>` : ''}
      ${isWedding && ev.mangalashtak ? `<p class="t5-mangalashtak">${escapeHtml(ev.mangalashtak)}</p>` : ''}
      ${ev.text ? `<p class="t5-body-text">${escapeHtml(interpolateText(ev.text))}</p>` : ''}
      <div class="t5-meta-box">
        ${formattedDate ? `<div class="t5-meta-row"><span class="t5-meta-label">दिनांक:</span><span>${escapeHtml(formattedDate)}${day ? ` (${escapeHtml(day)})` : ''}</span></div>` : ''}
        ${ev.time ? `<div class="t5-meta-row"><span class="t5-meta-label">${timeLabel}:</span><span>${escapeHtml(ev.time)}</span></div>` : ''}
        ${ev.venueName ? `<div class="t5-meta-row"><span class="t5-meta-label">स्थळ:</span><span>${escapeHtml(ev.venueName)}</span></div>` : ''}
        ${ev.venueAddress ? `<div class="t5-meta-row" style="font-size:0.68rem;color:var(--bronze-soft)"><span>${escapeHtml(ev.venueAddress)}</span></div>` : ''}
        ${ev.dressCode ? `<div><span class="t5-dress-badge">पोशाख: ${escapeHtml(ev.dressCode)}</span></div>` : ''}
      </div>
      <div class="t5-action-row">
        ${ev.mapsLink ? `<a class="t5-btn-outline" href="${escapeHtml(ev.mapsLink)}" target="_blank" rel="noopener">📍 Google Maps</a>` : ''}
        ${isWedding ? `<a class="t5-btn-cta" href="${escapeHtml(buildGoogleCalendarUrl())}" target="_blank" rel="noopener">📅 Save the Date</a>` : ''}
      </div>
    `;
  }

  function renderAllScenes() {
    scenes = buildSceneList();

    scenesHost.innerHTML = scenes
      .map((sc, idx) => {
        let content = '';
        if (sc.id === 'hero') {
          // Matches Uploaded Image 3: open golden calligraphy floating in morning sunlight!
          const useArt = data.family.useArtworkCalligraphy && (data.family.familyName || '').trim() === 'पटेल';
          content = `
            <div class="t5-hero-open">
              ${
                useArt
                  ? `<img class="t5-callig-img" src="assets/calligraphy_patel.webp" alt="पटेल परिवारातर्फे सस्नेह निमंत्रण" draggable="false" />`
                  : `<span class="t5-kicker">॥ श्री गणेशाय नमः ॥</span>
                     <h1 class="t5-heading-main" style="font-size:clamp(1.75rem,4.4vmin,2.9rem)">${escapeHtml(interpolateText(data.family.text))}</h1>
                     <div class="t5-divider"><span>🌸</span></div>`
              }
              <p class="t5-hero-sub">${escapeHtml(data.couple.groomName)} आणि ${escapeHtml(data.couple.brideName)} • शुभविवाह निमंत्रण</p>
            </div>
          `;
        } else if (sc.id === 'ganesh') {
          const ganeshMedia = data.ganesh.customImage
            ? `<img src="${escapeHtml(data.ganesh.customImage)}" alt="श्री गणेश" />`
            : DEFAULT_GANESH_SVG;
          content = wrapInCartouche(
            sc.frame,
            `
              <div class="t5-ganesh-wrap">${ganeshMedia}</div>
              <h1 class="t5-heading-main">${escapeHtml(data.ganesh.caption)}</h1>
              <div class="t5-divider"><span>🌸</span></div>
              <p class="t5-mantra-text">${escapeHtml(data.ganesh.mantra)}</p>
              <p class="t5-kicker" style="margin-top:0.2rem">${escapeHtml(data.family.familyName)} परिवार आपले सहर्ष स्वागत करीत आहे</p>
            `
          );
        } else if (sc.id === 'bride') {
          content = wrapInCartouche(
            sc.frame,
            `
              <span class="t5-kicker">॥ वधू परिचय ॥</span>
              ${data.couple.bridePhoto ? `<div class="t5-mini-portrait"><img src="${escapeHtml(data.couple.bridePhoto)}" alt="वधू" /></div>` : ''}
              ${data.couple.brideScript ? `<div class="t5-script-accent">${escapeHtml(data.couple.brideScript)}</div>` : ''}
              <h2 class="t5-spotlight-name-mr">चि. सौ. का. ${escapeHtml(data.couple.brideName)}</h2>
              <div class="t5-divider"><span>🌸</span></div>
              ${data.couple.brideParents ? `<p class="t5-parents-text">${escapeHtml(data.couple.brideParents)}</p>` : ''}
            `
          );
        } else if (sc.id === 'groom') {
          content = wrapInCartouche(
            sc.frame,
            `
              <span class="t5-kicker">॥ वर परिचय ॥</span>
              ${data.couple.groomPhoto ? `<div class="t5-mini-portrait"><img src="${escapeHtml(data.couple.groomPhoto)}" alt="वर" /></div>` : ''}
              ${data.couple.groomScript ? `<div class="t5-script-accent">${escapeHtml(data.couple.groomScript)}</div>` : ''}
              <h2 class="t5-spotlight-name-mr">चि. ${escapeHtml(data.couple.groomName)}</h2>
              <div class="t5-divider"><span>🌸</span></div>
              ${data.couple.groomParents ? `<p class="t5-parents-text">${escapeHtml(data.couple.groomParents)}</p>` : ''}
            `
          );
        } else if (sc.id === 'couple') {
          content = wrapInCartouche(
            sc.frame,
            `
              <span class="t5-kicker">॥ वधू-वर परिचय ॥</span>
              <h2 class="t5-heading-main">${escapeHtml(data.couple.brideName)} <span style="color:var(--rose-deep);-webkit-text-fill-color:var(--rose-deep)">व</span> ${escapeHtml(data.couple.groomName)}</h2>
              <div class="t5-divider"><span>🌸</span></div>
              <p class="t5-body-text">${escapeHtml(interpolateText(data.couple.announcementText))}</p>
            `
          );
        } else if (sc.event) {
          content = wrapInCartouche(sc.frame, renderEventInner(sc.event));
        } else if (sc.id === 'closing') {
          const signoff = [data.closing.brideFamily, data.closing.groomFamily].filter(Boolean).join(' व ');
          content = wrapInCartouche(
            sc.frame,
            `
              <h2 class="t5-heading-main">${escapeHtml(data.closing.heading)}</h2>
              <div class="t5-divider"><span>🌸</span></div>
              <p class="t5-body-text">${escapeHtml(data.closing.message)}</p>
              ${signoff ? `<p class="t5-signoff">आपले स्नेहांकित, ${escapeHtml(signoff)}</p>` : ''}
              <div class="t5-action-row">
                <a class="t5-btn-cta" href="${escapeHtml(buildGoogleCalendarUrl())}" target="_blank" rel="noopener">📅 Save the Date</a>
                ${data.rsvp.enabled ? `<button class="t5-btn-outline" type="button" data-open-rsvp="true">💌 ${escapeHtml(data.rsvp.buttonText || 'उपस्थिती कळवा')}</button>` : ''}
              </div>
              ${
                data.rsvp.enabled && (data.rsvp.contactName || data.rsvp.mobile)
                  ? `<p class="t5-rsvp-contact-pill">${escapeHtml(data.rsvp.contactName)}${data.rsvp.mobile ? ` • <a href="tel:${escapeHtml(data.rsvp.mobile)}" style="color:var(--bronze-mid);text-decoration:none;font-weight:700">${escapeHtml(data.rsvp.mobile)}</a>` : ''}</p>`
                  : ''
              }
            `
          );
        }
        return `<section class="t5-scene" data-scene-idx="${idx}">${content}</section>`;
      })
      .join('');

    sceneEls = Array.from(scenesHost.querySelectorAll('.t5-scene'));

    chapterRail.innerHTML = scenes
      .map((sc, idx) => `<button class="t5-rail-dot" data-jump="${idx}" type="button" aria-label="${escapeHtml(sc.title)}"><span>${escapeHtml(sc.title)}</span></button>`)
      .join('');
    railDots = Array.from(chapterRail.querySelectorAll('.t5-rail-dot'));
    railDots.forEach((dot) => dot.addEventListener('click', () => goToScene(Number(dot.dataset.jump))));

    scenesHost.querySelectorAll('[data-open-rsvp]').forEach((btn) => btn.addEventListener('click', openRsvpModal));

    const maxIdx = Math.max(0, scenes.length - 1);
    targetProgress = Math.min(targetProgress, maxIdx);
    smoothProgress = Math.min(smoothProgress, maxIdx);
  }

  // =========================================================================
  // 3. 3D OUTWARD SPIRAL VORTEX OF REAL EXTRACTED FLOWERS, PETALS & LEAVES
  //    Flows continuously in a golden spiral from inside-middle (50%, 50%)
  //    all the way out toward the 4 corners & off-screen, growing larger &
  //    progressively blurrier as it approaches the outer viewport for 3D depth!
  // =========================================================================
  const REAL_SPRITES = [
    { src: 'assets/sprite_flower_pink.webp',  size: 56 },
    { src: 'assets/sprite_petal_pink_1.webp', size: 46 },
    { src: 'assets/sprite_leaf_olive_1.webp', size: 52 },
    { src: 'assets/sprite_flower_white.webp', size: 54 },
    { src: 'assets/sprite_petal_pink_2.webp', size: 42 },
    { src: 'assets/sprite_leaf_olive_2.webp', size: 50 },
    { src: 'assets/sprite_flower_rose.webp',  size: 50 },
  ];

  // 24 interleaved floral particles distributed smoothly across 6 golden spiral arms
  const SPIRAL_PARTICLES = Array.from({ length: 24 }, (_, idx) => {
    const asset = REAL_SPRITES[idx % REAL_SPRITES.length];
    const arm = idx % 6;
    return {
      src: asset.src,
      basePx: asset.size * (0.85 + ((idx * 37) % 30) / 100),
      armAngle: (arm / 6) * Math.PI * 2 + (idx * 0.27),
      phase: (idx / 24),
      idleRate: 0.032 + (idx % 4) * 0.005, // Gentle hypnotic continuous spiral drift even when stopped!
      scrollMult: 0.30 + (idx % 3) * 0.04, // Accelerates along spiral when scrolling!
      turns: 1.95 + (idx % 3) * 0.22,      // Sweeps ~1 full spiral revolution from center to corners
      dir: idx % 5 === 0 ? -1 : 1,         // Mostly cohesive clockwise golden spiral with subtle counter-eddies
      spinRate: (idx % 2 === 0 ? 1 : -1) * (160 + (idx % 5) * 35),
      wobblePhase: idx * 1.13,
    };
  });

  const spiralNodes = [];
  function initSpiralVortex() {
    spiralBackHost.innerHTML = '';
    spiralFrontHost.innerHTML = '';
    spiralNodes.length = 0;

    SPIRAL_PARTICLES.forEach((sp) => {
      const node = document.createElement('div');
      node.className = 't5-spiral-node';
      const img = document.createElement('img');
      img.src = sp.src;
      img.alt = '';
      img.draggable = false;
      node.appendChild(img);
      spiralBackHost.appendChild(node);
      spiralNodes.push({ sp, el: node, inFront: false });
    });
  }

  // =========================================================================
  // 4. AMBIENT SUNLIT GOLDEN DUST MOTES CANVAS
  // =========================================================================
  const motesCanvas = document.getElementById('t5-motes-canvas');
  const mCtx = motesCanvas.getContext('2d');
  let motes = [];

  function initMotes() {
    const resize = () => {
      motesCanvas.width = window.innerWidth;
      motesCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });
    motes = Array.from({ length: 38 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.1 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -0.12 - Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function renderMotes(tSec) {
    const w = motesCanvas.width;
    const h = motesCanvas.height;
    mCtx.clearRect(0, 0, w, h);
    for (const m of motes) {
      m.x += m.vx + Math.sin(tSec * 0.65 + m.phase) * 0.18;
      m.y += m.vy;
      if (m.y < -8) { m.y = h + 8; m.x = Math.random() * w; }
      if (m.x < -8) m.x = w + 8;
      if (m.x > w + 8) m.x = -8;
      const a = 0.22 + 0.44 * (0.5 + 0.5 * Math.sin(tSec * 1.9 + m.phase));
      mCtx.beginPath();
      mCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      mCtx.fillStyle = `rgba(255, 245, 214, ${a.toFixed(3)})`;
      mCtx.fill();
    }
  }

  // =========================================================================
  // 5. SMOOTH VIRTUAL SCROLL + INTERACTIVE 3D POINTER TILT (PHONE + LAPTOP)
  // =========================================================================
  let targetProgress = 0;
  let smoothProgress = 0;
  let lastWheelTime = 0;
  let lastNearestScene = -1;
  let lastFrameTime = performance.now();
  let isDrawerOpen = false;
  let isModalOpen = false;

  // Entrance intro zoom from tiny distant center -> 1.0 on initial load!
  let loadTime = performance.now();
  let introRevealStarted = false;

  let pointerX = 0;
  let pointerY = 0;
  let smoothTiltX = 0;
  let smoothTiltY = 0;

  window.addEventListener(
    'pointermove',
    (e) => {
      if (isDrawerOpen || isModalOpen) return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  function goToScene(index) {
    targetProgress = Math.max(0, Math.min(scenes.length - 1, index));
    lastWheelTime = 0;
  }

  window.addEventListener(
    'wheel',
    (e) => {
      if (isDrawerOpen || isModalOpen) return;
      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;
      delta = Math.max(-220, Math.min(220, delta));
      targetProgress = Math.max(0, Math.min(scenes.length - 1, targetProgress + delta / 520));
      lastWheelTime = performance.now();
    },
    { passive: false }
  );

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
      targetProgress = Math.max(0, Math.min(scenes.length - 1, touchStartProgress + dy / 310));
      lastWheelTime = performance.now();
    },
    { passive: true }
  );

  window.addEventListener('touchend', () => {
    touching = false;
    lastWheelTime = performance.now();
  }, { passive: true });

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
  // 6. MAIN 60/120FPS ANIMATION LOOP:
  //    - 3D ASTEROID Z-TUNNEL ZOOM (Small -> Focus -> Huge Blur -> Thin Air!)
  //    - 3D LOGARITHMIC SPIRAL FLORAL VORTEX (Center -> Corners -> Bokeh Out!)
  // =========================================================================
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const smoothstep = (t) => t * t * (3 - 2 * t);

  function renderFrame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) * 0.001));
    lastFrameTime = now;
    const tSec = now * 0.001;

    renderMotes(tSec);

    // Gentle magnetic snap to scene center when scroll pauses
    if (!touching && lastWheelTime > 0 && now - lastWheelTime > 290) {
      const snapped = Math.round(targetProgress);
      const diff = snapped - targetProgress;
      if (Math.abs(diff) < 0.002) {
        targetProgress = snapped;
        lastWheelTime = 0;
      } else {
        targetProgress += diff * (1 - Math.exp(-5.4 * dt));
      }
    }

    smoothProgress += (targetProgress - smoothProgress) * (1 - Math.exp(-6.0 * dt));
    if (Math.abs(targetProgress - smoothProgress) < 0.0001) smoothProgress = targetProgress;

    const maxIdx = Math.max(1, scenes.length - 1);
    const nearestIdx = Math.round(smoothProgress);
    progressRibbon.style.width = `${((smoothProgress / maxIdx) * 100).toFixed(2)}%`;

    if (nearestIdx !== lastNearestScene && scenes[nearestIdx]) {
      lastNearestScene = nearestIdx;
      const sc = scenes[nearestIdx];
      scenePillText.textContent = sc.title;
      ambientTint.style.background = AMBIENT_TINTS[sc.tintKey] || AMBIENT_TINTS.custom;
      railDots.forEach((dot, i) => dot.classList.toggle('active', i === nearestIdx));
      btnPrev.disabled = nearestIdx <= 0;
      btnNext.disabled = nearestIdx >= scenes.length - 1;
      scrollHint.style.opacity = nearestIdx >= scenes.length - 1 ? '0.45' : '1';
    }

    // Subtle living parallax & slow breath on sunlit backdrop
    const tX = pointerX * 3.4 + Math.sin(tSec * 0.5) * 0.9;
    const tY = -pointerY * 2.8 + Math.cos(tSec * 0.45) * 0.7;
    smoothTiltX += (tY - smoothTiltX) * (1 - Math.exp(-4.5 * dt));
    smoothTiltY += (tX - smoothTiltY) * (1 - Math.exp(-4.5 * dt));

    const bgScale = 1.03 + 0.015 * Math.sin(tSec * 0.35 + smoothProgress * 0.6);
    bgImg.style.transform = `translate3d(${(-smoothTiltY * 1.6).toFixed(1)}px, ${(smoothTiltX * 1.4).toFixed(1)}px, 0) scale(${bgScale.toFixed(4)})`;

    // Opening Asteroid Entrance factor for Scene 0 right after preloader hides (small -> 1.0!)
    let introEase = 1;
    if (introRevealStarted) {
      const elap = clamp((now - loadTime) / 1450, 0, 1);
      introEase = 1 - Math.pow(1 - elap, 3);
    }

    // -----------------------------------------------------------------------
    // A) 3D ASTEROID Z-TUNNEL FLY-THROUGH FOR ALL SCENES (Text + Cartouches!)
    //    d = i - smoothProgress:
    //      d > 0 : upcoming scene — starts TINY deep in center, blooms toward viewer
    //      d = 0 : active scene — razor-sharp full focus with gentle 3D tilt & breath
    //      d < 0 : passing scene — zooms HUGE past the screen edges, blurs & vanishes into thin air!
    // -----------------------------------------------------------------------
    for (let i = 0; i < sceneEls.length; i++) {
      const el = sceneEls[i];
      let d = i - smoothProgress;

      // On first load of Scene 0, glide smoothly from tiny distant scale (d=+0.72 -> 0)
      if (i === 0 && introEase < 1 && smoothProgress < 0.05) {
        d += (1 - introEase) * 0.72;
      }

      if (d > 1.05 || d < -0.96) {
        el.style.opacity = '0';
        el.classList.remove('is-active');
        continue;
      }

      let scale = 1;
      let tz = 0;
      let tx = 0;
      let ty = 0;
      let blurPx = 0;
      let opacity = 1;
      let roll = 0;

      if (d >= 0) {
        // EMERGING FROM DEEP CENTER (Small -> Crisp Full Focus)
        const f = clamp(d, 0, 1);
        scale = 0.14 + 0.86 * Math.pow(1 - f, 1.45);
        tz = -Math.pow(f, 1.35) * 680;
        blurPx = Math.pow(f, 1.5) * 7.5;
        opacity = smoothstep(clamp(1 - f * 1.08, 0, 1));
        ty = f * 18;
      } else {
        // ASTEROID FLY-BY PAST CAMERA INTO THIN AIR (1.0 -> HUGE 5.2x -> Blur -> Thin Air!)
        const p = clamp(-d, 0, 1);
        const sideSign = i % 2 === 0 ? 1 : -1;
        scale = 1 + Math.pow(p, 1.55) * 4.2;
        tz = Math.pow(p, 1.35) * 660;
        tx = sideSign * Math.pow(p, 2.0) * 46;
        ty = -Math.pow(p, 1.8) * 28;
        roll = sideSign * Math.pow(p, 1.6) * 4.5;
        blurPx = Math.pow(p, 1.35) * 18.0;
        opacity = 1 - smoothstep(clamp((p - 0.14) / 0.68, 0, 1));
      }

      const idleBreath = 1 + 0.012 * Math.sin(tSec * 0.85 + i);
      const activeTilt = Math.max(0, 1 - Math.abs(d) * 1.8);
      const rx = smoothTiltX * activeTilt;
      const ry = smoothTiltY * activeTilt;

      el.style.opacity = opacity.toFixed(3);
      el.style.filter = blurPx > 0.25 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
      el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${roll.toFixed(2)}deg) scale(${(scale * idleBreath).toFixed(4)})`;
      el.classList.toggle('is-active', Math.abs(d) < 0.3);
    }

    // -----------------------------------------------------------------------
    // B) 3D LOGARITHMIC SPIRAL FLORAL VORTEX (Inside Middle -> Corners -> Outside!)
    //    Starts tiny in center, spirals outward toward all 4 corners & edges,
    //    grows large & progressively blurrier as it sweeps past the screen!
    // -----------------------------------------------------------------------
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cx = vw * 0.5;
    const cy = vh * 0.5;
    // Half-diagonal ensures every spiral arm sweeps past all 4 corners on both Phone & Laptop!
    const maxRadius = Math.hypot(vw * 0.58, vh * 0.58);
    const sizeScale = vw <= 768 ? 0.78 : 1.0;

    for (let i = 0; i < spiralNodes.length; i++) {
      const item = spiralNodes[i];
      const sp = item.sp;

      // Normalized spiral progress u in [0, 1): flows smoothly both idle & when scrolling!
      const raw = (sp.phase + tSec * sp.idleRate + smoothProgress * sp.scrollMult) % 1;
      const u = raw < 0 ? raw + 1 : raw;

      // Depth plane swap: newborn inner spiral stays behind cartouche (z:4),
      // outer large bokeh blooms sweep in front of corners (z:28)!
      const shouldBeFront = u >= 0.44;
      if (shouldBeFront !== item.inFront) {
        item.inFront = shouldBeFront;
        (shouldBeFront ? spiralFrontHost : spiralBackHost).appendChild(item.el);
      }

      // Logarithmic / super-linear spiral radius from inside middle -> corners -> outside
      const rNorm = 0.03 + 1.08 * Math.pow(u, 1.85);
      const radius = rNorm * maxRadius;
      const angle = sp.armAngle + sp.dir * (u * Math.PI * 2 * sp.turns);

      // Gentle organic air flutter perpendicular to spiral path
      const wobble = Math.sin(tSec * 1.4 + sp.wobblePhase + u * 6) * (6 + u * 16);
      const px = cx + Math.cos(angle) * radius + Math.cos(angle + 1.57) * wobble;
      const py = cy + Math.sin(angle) * radius + Math.sin(angle + 1.57) * wobble;

      // 3D size growth: tiny in middle (0.14x) -> crisp medium -> huge sweeping outer bokeh (3.2x!)
      const sc = (0.14 + Math.pow(u, 1.68) * 3.15) * sizeScale;

      // Progressive 3D depth-of-field blur:
      // - tiny center birth: subtle distance haze
      // - mid-ring (0.16..0.52): razor sharp
      // - approaching corners & outside (u > 0.52): grows blurry (up to 10.5px bokeh!)
      let blurPx = 0;
      if (u < 0.16) {
        blurPx = ((0.16 - u) / 0.16) * 1.5;
      } else if (u > 0.50) {
        blurPx = Math.pow((u - 0.50) / 0.50, 1.38) * 10.5;
      }

      // Smooth fade-in from glowing center & fade-out outside viewport corners
      const fadeIn = smoothstep(clamp(u / 0.16, 0, 1));
      const fadeOut = u > 0.86 ? 1 - smoothstep(clamp((u - 0.86) / 0.14, 0, 1)) : 1;
      const alpha = fadeIn * fadeOut * (0.42 + 0.56 * Math.min(1, u * 1.9));

      const rotDeg = sp.spinRate * u + (angle * 180) / Math.PI * 0.25;
      const tiltX = Math.sin(tSec * 1.1 + sp.wobblePhase + u * 5) * 24;
      const tiltY = Math.cos(tSec * 0.95 + sp.wobblePhase + u * 4) * 24;

      item.el.style.width = `${sp.basePx.toFixed(1)}px`;
      item.el.style.height = `${sp.basePx.toFixed(1)}px`;
      item.el.style.opacity = alpha.toFixed(3);
      item.el.style.filter = blurPx > 0.35 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
      item.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate3d(-50%, -50%, 0) rotate(${rotDeg.toFixed(1)}deg) rotateX(${tiltX.toFixed(1)}deg) rotateY(${tiltY.toFixed(1)}deg) scale(${sc.toFixed(4)})`;
    }

    requestAnimationFrame(renderFrame);
  }

  // =========================================================================
  // 7. MARATHI CUSTOMIZATION STUDIO DRAWER & RSVP MODAL
  // =========================================================================
  const editorDrawer = document.getElementById('t5-editor-drawer');
  const editorBackdrop = document.getElementById('t5-editor-backdrop');
  const editorBody = document.getElementById('t5-editor-body');
  const btnCustomize = document.getElementById('t5-btn-customize');
  const btnEditorClose = document.getElementById('t5-editor-close');
  const btnEditorDone = document.getElementById('t5-btn-done');
  const btnReset = document.getElementById('t5-btn-reset');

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

  const renderPresetChips = (list, targetAttr) =>
    `<div class="ed-presets">${list
      .map((txt, i) => `<button type="button" class="ed-preset-chip" data-preset-target="${targetAttr}" data-preset-val="${escapeHtml(txt)}">पर्याय ${toMarathiDigits(i + 1)}</button>`)
      .join('')}</div>`;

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
          ev.kind === 'sakharpuda' ? PRESETS.sakharpudaTexts :
          ev.kind === 'halad' ? PRESETS.haladTexts :
          ev.kind === 'wedding' ? PRESETS.weddingTexts :
          ev.kind === 'reception' ? PRESETS.receptionTexts : PRESETS.sakharpudaTexts;

        return `
          <div class="ed-card collapsed">
            <div class="ed-card-head">
              <span class="ed-card-title">🌸 ${escapeHtml(ev.heading || 'नवीन कार्यक्रम')}</span>
              <div class="ed-card-controls" onclick="event.stopPropagation()">
                ${idx > 0 ? `<button type="button" class="ed-mini-btn" data-move-ev="${idx}" data-dir="-1">↑</button>` : ''}
                ${idx < data.events.length - 1 ? `<button type="button" class="ed-mini-btn" data-move-ev="${idx}" data-dir="1">↓</button>` : ''}
                ${ev.optional ? `<label class="ed-toggle"><input type="checkbox" data-toggle-ev="${idx}" ${ev.enabled ? 'checked' : ''} /> चालू</label>` : `<span style="font-size:0.68rem;color:var(--gold-rich);font-weight:700">मुख्य</span>`}
                ${ev.kind === 'custom' ? `<button type="button" class="ed-mini-btn danger" data-del-ev="${idx}">✕</button>` : ''}
              </div>
            </div>
            <div class="ed-card-body">
              <div class="ed-field"><label>कार्यक्रमाचे नाव</label><input type="text" data-ev-idx="${idx}" data-ev-key="heading" value="${escapeHtml(ev.heading)}" /></div>
              <div class="ed-grid-2">
                <div class="ed-field"><label>दिनांक</label><input type="date" data-ev-idx="${idx}" data-ev-key="date" value="${escapeHtml(ev.date)}" /></div>
                <div class="ed-field"><label>वार (आपोआप)</label><input type="text" value="${escapeHtml(autoDay)}" readonly data-auto-day="${idx}" /></div>
              </div>
              <div class="ed-field"><label>${ev.kind === 'wedding' ? 'मुहूर्त / वेळ' : 'वेळ'}</label><input type="text" data-ev-idx="${idx}" data-ev-key="time" value="${escapeHtml(ev.time)}" /></div>
              <div class="ed-field"><label>स्थळाचे नाव</label><input type="text" data-ev-idx="${idx}" data-ev-key="venueName" value="${escapeHtml(ev.venueName)}" /></div>
              <div class="ed-field"><label>संपूर्ण पत्ता</label><input type="text" data-ev-idx="${idx}" data-ev-key="venueAddress" value="${escapeHtml(ev.venueAddress)}" /></div>
              ${ev.kind === 'halad' || ev.kind === 'custom' ? `<div class="ed-field"><label>पोशाख (ऐच्छिक)</label><input type="text" data-ev-idx="${idx}" data-ev-key="dressCode" value="${escapeHtml(ev.dressCode || '')}" /></div>` : ''}
              ${ev.kind === 'wedding' ? `<div class="ed-field"><label>मंगलाष्टक ओळ (ऐच्छिक)</label><input type="text" data-ev-idx="${idx}" data-ev-key="mangalashtak" value="${escapeHtml(ev.mangalashtak || '')}" /></div>` : ''}
              <div class="ed-field"><label>Google Maps Link (ऐच्छिक)</label><input type="url" data-ev-idx="${idx}" data-ev-key="mapsLink" value="${escapeHtml(ev.mapsLink || '')}" /></div>
              <div class="ed-field"><label>निमंत्रण संदेश</label><textarea rows="3" data-ev-idx="${idx}" data-ev-key="text">${escapeHtml(ev.text)}</textarea>${renderPresetChips(presetList, `ev:${idx}:text`)}</div>
            </div>
          </div>
        `;
      })
      .join('');

    editorBody.innerHTML = `
      <div class="ed-card">
        <div class="ed-card-head"><span class="ed-card-title">१. परिवार निमंत्रण व श्री गणेश वंदना</span></div>
        <div class="ed-card-body">
          <div class="ed-field"><label>परिवाराचे नाव (उदा. पटेल)</label><input type="text" data-bind="family.familyName" value="${escapeHtml(data.family.familyName)}" /></div>
          <div class="ed-field"><label>निमंत्रण ओळ</label><textarea rows="2" data-bind="family.text">${escapeHtml(data.family.text)}</textarea>${renderPresetChips(PRESETS.familyTexts, 'family.text')}</div>
          <div class="ed-field"><label>गणेश प्रतिमा अपलोड (ऐच्छिक)</label><input type="file" accept="image/*" data-upload="ganesh" /></div>
          <div class="ed-field"><label>गणेश शीर्षक</label><input type="text" data-bind="ganesh.caption" value="${escapeHtml(data.ganesh.caption)}" />${renderPresetChips(PRESETS.ganeshCaptions, 'ganesh.caption')}</div>
          <div class="ed-field"><label>श्लोक / मंत्र</label><textarea rows="3" data-bind="ganesh.mantra">${escapeHtml(data.ganesh.mantra)}</textarea>${renderPresetChips(PRESETS.ganeshMantras, 'ganesh.mantra')}</div>
        </div>
      </div>
      <div class="ed-card collapsed">
        <div class="ed-card-head"><span class="ed-card-title">२. वधू-वर परिचय</span></div>
        <div class="ed-card-body">
          <div class="ed-grid-2">
            <div class="ed-field"><label>वधूचे नाव</label><input type="text" data-bind="couple.brideName" value="${escapeHtml(data.couple.brideName)}" /></div>
            <div class="ed-field"><label>वराचे नाव</label><input type="text" data-bind="couple.groomName" value="${escapeHtml(data.couple.groomName)}" /></div>
          </div>
          <div class="ed-field"><label>वधूचे आई-वडील</label><input type="text" data-bind="couple.brideParents" value="${escapeHtml(data.couple.brideParents)}" /></div>
          <div class="ed-field"><label>वराचे आई-वडील</label><input type="text" data-bind="couple.groomParents" value="${escapeHtml(data.couple.groomParents)}" /></div>
          <div class="ed-grid-2">
            <div class="ed-field"><label>वधूचा फोटो (ऐच्छिक)</label><input type="file" accept="image/*" data-upload="bride" /></div>
            <div class="ed-field"><label>वराचा फोटो (ऐच्छिक)</label><input type="file" accept="image/*" data-upload="groom" /></div>
          </div>
          <div class="ed-field"><label>घोषणा मजकूर</label><textarea rows="4" data-bind="couple.announcementText">${escapeHtml(data.couple.announcementText)}</textarea>${renderPresetChips(PRESETS.coupleTexts, 'couple.announcementText')}</div>
        </div>
      </div>
      ${eventsHtml}
      <button type="button" id="ed-add-custom-ev" class="ed-add-event-btn">+ नवीन कार्यक्रम जोडा (Add Custom Event)</button>
      <div class="ed-card collapsed">
        <div class="ed-card-head">
          <span class="ed-card-title">शुभाशीर्वाद, आभार व RSVP</span>
          <div class="ed-card-controls" onclick="event.stopPropagation()">
            <label class="ed-toggle"><input type="checkbox" id="ed-toggle-rsvp" ${data.rsvp.enabled ? 'checked' : ''} /> RSVP</label>
          </div>
        </div>
        <div class="ed-card-body">
          <div class="ed-field"><label>आभार शीर्षक</label><input type="text" data-bind="closing.heading" value="${escapeHtml(data.closing.heading)}" /></div>
          <div class="ed-field"><label>आभार संदेश</label><textarea rows="3" data-bind="closing.message">${escapeHtml(data.closing.message)}</textarea>${renderPresetChips(PRESETS.closingTexts, 'closing.message')}</div>
          <div class="ed-grid-2">
            <div class="ed-field"><label>वधूचे परिवार</label><input type="text" data-bind="closing.brideFamily" value="${escapeHtml(data.closing.brideFamily)}" /></div>
            <div class="ed-field"><label>वराचे परिवार</label><input type="text" data-bind="closing.groomFamily" value="${escapeHtml(data.closing.groomFamily)}" /></div>
          </div>
          <div class="ed-field"><label>RSVP संपर्क व्यक्ती</label><input type="text" data-bind="rsvp.contactName" value="${escapeHtml(data.rsvp.contactName)}" /></div>
          <div class="ed-grid-2">
            <div class="ed-field"><label>मोबाईल</label><input type="text" data-bind="rsvp.mobile" value="${escapeHtml(data.rsvp.mobile)}" /></div>
            <div class="ed-field"><label>WhatsApp</label><input type="text" data-bind="rsvp.whatsapp" value="${escapeHtml(data.rsvp.whatsapp)}" /></div>
          </div>
          <div class="ed-field"><label>RSVP बटण</label><input type="text" data-bind="rsvp.buttonText" value="${escapeHtml(data.rsvp.buttonText)}" />${renderPresetChips(PRESETS.rsvpButtons, 'rsvp.buttonText')}</div>
        </div>
      </div>
    `;

    editorBody.querySelectorAll('.ed-card-head').forEach((h) => h.addEventListener('click', () => h.parentElement.classList.toggle('collapsed')));
    editorBody.querySelectorAll('[data-bind]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const [sec, key] = inp.dataset.bind.split('.');
        data[sec][key] = inp.value;
        saveData(data);
        renderAllScenes();
      });
    });
    editorBody.querySelectorAll('[data-ev-idx]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.evIdx);
        const key = inp.dataset.evKey;
        data.events[idx][key] = inp.value;
        if (key === 'date') {
          const df = editorBody.querySelector(`[data-auto-day="${idx}"]`);
          if (df) df.value = getMarathiDay(inp.value);
        }
        saveData(data);
        renderAllScenes();
      });
    });
    editorBody.querySelectorAll('.ed-preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const target = chip.dataset.presetTarget;
        const val = chip.dataset.presetVal;
        if (target.startsWith('ev:')) {
          const [, idxStr, key] = target.split(':');
          data.events[Number(idxStr)][key] = val;
          const inp = editorBody.querySelector(`[data-ev-idx="${idxStr}"][data-ev-key="${key}"]`);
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
    editorBody.querySelectorAll('[data-toggle-ev]').forEach((cb) => {
      cb.addEventListener('change', () => {
        data.events[Number(cb.dataset.toggleEv)].enabled = cb.checked;
        saveData(data);
        renderAllScenes();
      });
    });
    editorBody.querySelectorAll('[data-move-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.moveEv);
        const swap = idx + Number(btn.dataset.dir);
        if (swap < 0 || swap >= data.events.length) return;
        [data.events[idx], data.events[swap]] = [data.events[swap], data.events[idx]];
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    });
    editorBody.querySelectorAll('[data-del-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        data.events.splice(Number(btn.dataset.delEv), 1);
        saveData(data);
        renderAllScenes();
        renderEditor();
      });
    });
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
    const rsvpToggle = document.getElementById('ed-toggle-rsvp');
    if (rsvpToggle) {
      rsvpToggle.addEventListener('change', () => {
        data.rsvp.enabled = rsvpToggle.checked;
        saveData(data);
        renderAllScenes();
      });
    }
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

  // RSVP Modal
  const rsvpModal = document.getElementById('t5-rsvp-modal');
  const rsvpClose = document.getElementById('t5-rsvp-close');
  const rsvpForm = document.getElementById('t5-rsvp-form');
  const rsvpThanks = document.getElementById('t5-rsvp-thanks');
  const rsvpModalTitle = document.getElementById('t5-rsvp-modal-title');
  const rsvpModalMsg = document.getElementById('t5-rsvp-modal-msg');
  const rsvpWaLink = document.getElementById('t5-rsvp-whatsapp-link');

  function updateWhatsappHref() {
    const guest = document.getElementById('rsvp-guest-name').value.trim() || 'पाहुणे';
    const cnt = document.getElementById('rsvp-guest-count').value;
    const note = document.getElementById('rsvp-guest-note').value.trim();
    const num = (data.rsvp.whatsapp || '').replace(/\D/g, '');
    if (!num) { rsvpWaLink.style.display = 'none'; return; }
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
  rsvpModal.addEventListener('click', (e) => { if (e.target === rsvpModal) closeRsvpModal(); });
  ['rsvp-guest-name', 'rsvp-guest-count', 'rsvp-guest-note'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateWhatsappHref);
  });
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    rsvpForm.hidden = true;
    rsvpThanks.hidden = false;
  });

  // =========================================================================
  // 8. ASSET PRELOADER & BOOT
  // =========================================================================
  function preloadAll() {
    const imgs = Array.from(document.querySelectorAll('img'));
    let done = 0;
    const total = Math.max(1, imgs.length);
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      preloaderLabel.textContent = 'शुभमंगल स्वागतम्!';
      setTimeout(() => {
        preloader.classList.add('hidden');
        loadTime = performance.now();
        introRevealStarted = true;
      }, 220);
    };

    const bump = () => {
      done += 1;
      preloaderBar.style.width = `${Math.min(100, Math.round((done / total) * 100))}%`;
      if (done >= total) finish();
    };

    imgs.forEach((im) => {
      if (im.complete && im.naturalWidth > 0) bump();
      else {
        im.addEventListener('load', bump, { once: true });
        im.addEventListener('error', bump, { once: true });
      }
    });
    setTimeout(finish, 2200);
  }

  // Boot Template 5
  initSpiralVortex();
  initMotes();
  renderAllScenes();
  preloadAll();
  requestAnimationFrame(renderFrame);
})();
