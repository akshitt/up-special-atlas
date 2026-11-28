import type { LayerMeta, LayerFolioId, OdopCategory, OdocCategory, BilingualText } from '../types';

export const LAYER_FOLIOS: { id: LayerFolioId; title: BilingualText; numeral: string }[] = [
  { id: 'economy', title: { en: 'Economy, Craft & Infra', hi: 'उद्योग, शिल्प एवं अवसंरचना' }, numeral: 'I' },
  { id: 'culture_food', title: { en: 'Cuisine, Culture & History', hi: 'व्यंजन, संस्कृति एवं इतिहास' }, numeral: 'II' },
  { id: 'ecology_geo', title: { en: 'Ecology, Rivers & Minerals', hi: 'पर्यावरण, नदियाँ एवं खनिज' }, numeral: 'III' },
  { id: 'polity_mastery', title: { en: 'Borders, Census & Mastery', hi: 'सीमा, जनगणना एवं दक्षता' }, numeral: 'IV' },
];

export const LAYERS: LayerMeta[] = [
  {
    id: 'odop',
    folio: 'economy',
    label: { en: 'ODOP (75 Districts)', hi: 'एक जनपद एक उत्पाद (७५ ज़िले)' },
    shortLabel: { en: 'ODOP', hi: 'ओडीओपी' },
    description: {
      en: 'One District One Product craft, textile, agro & industry clusters across all 75 districts.',
      hi: 'सभी ७५ ज़िलों के आधिकारिक एक जनपद एक उत्पाद — हस्तशिल्प, वस्त्र, कृषि एवं औद्योगिक केंद्र।',
    },
    accent: '#9E2A2B',
    accentBg: 'rgba(158, 42, 43, 0.14)',
  },
  {
    id: 'industry',
    folio: 'economy',
    label: { en: 'Industry, Corridors & Infra', hi: 'उद्योग, गलियारे एवं अवसंरचना' },
    shortLabel: { en: 'Industry+', hi: 'उद्योग+' },
    description: {
      en: '6 UP Defence Corridor nodes, PM MITRA/Bulk Drug/Leather Parks, PSUs, Expressways & 5 Intl Airports.',
      hi: '६ रक्षा औद्योगिक गलियारा नोड, विशेष औद्योगिक पार्क, प्रमुख उपक्रम, एक्सप्रेसवे एवं ५ अंतरराष्ट्रीय हवाई अड्डे।',
    },
    accent: '#B08227',
    accentBg: 'rgba(176, 130, 39, 0.16)',
  },
  {
    id: 'gi',
    folio: 'economy',
    label: { en: 'GI Tags (#1 in India)', hi: 'जीआई टैग (भारत में प्रथम)' },
    shortLabel: { en: 'GI Tags', hi: 'जीआई टैग' },
    description: {
      en: 'UP leads India with 75+ GI-tagged heritage products — Varanasi cluster alone holds 30+ tags.',
      hi: 'उत्तर प्रदेश ७५+ जीआई-टैग उत्पादों के साथ देश में प्रथम स्थान पर है — अकेले काशी क्षेत्र में ३०+ टैग हैं।',
    },
    accent: '#9A3412',
    accentBg: 'rgba(154, 52, 18, 0.14)',
  },
  {
    id: 'odoc',
    folio: 'culture_food',
    label: { en: 'One District One Cuisine (ODOC 2026)', hi: 'एक जनपद एक व्यंजन (२०२६)' },
    shortLabel: { en: 'ODOC Food', hi: 'एक ज़िला व्यंजन' },
    description: {
      en: 'UP Day (Jan 24, 2026) scheme highlighting iconic vegetarian culinary clusters & GI sweets (up to ₹50L subsidy).',
      hi: '२४ जनवरी २०२६ को प्रारंभ योजना — ३४ प्रमुख शाकाहारी पाक केंद्र एवं जीआई मिठाइयाँ (₹५० लाख तक सहायता)।',
    },
    accent: '#C2410C',
    accentBg: 'rgba(194, 65, 12, 0.15)',
  },
  {
    id: 'culture',
    folio: 'culture_food',
    label: { en: 'Culture: Gharanas, Folk & Literature', hi: 'संस्कृति: घराने, लोककला एवं साहित्य' },
    shortLabel: { en: 'Culture', hi: 'संस्कृति' },
    description: {
      en: 'Classical Gharanas (Kirana, Lucknow, Banaras, Rampur), Folk Dances/Songs, Fairs, Dialects & Writers.',
      hi: 'शास्त्रीय संगीत घराने, लोकनृत्य/लोकगीत (चरकुला, कर्मा, कजरी, राई), मेले, बोलियाँ एवं साहित्यकार।',
    },
    accent: '#86198F',
    accentBg: 'rgba(134, 25, 143, 0.15)',
  },
  {
    id: 'heritage',
    folio: 'culture_food',
    label: { en: 'History: Mahajanapadas & 1857', hi: 'इतिहास: महाजनपद एवं १८५७ क्रांति' },
    shortLabel: { en: 'History/57', hi: 'इतिहास/५७' },
    description: {
      en: '8 Mahajanapadas, IVC/Mesolithic sites, Buddhist/Jain circuits, UNESCO monuments & 1857/Freedom centres.',
      hi: '८ महाजनपद, हड़प्पा/मध्यपाषाण स्थल, बौद्ध-जैन तीर्थ, यूनेस्को विरासत एवं १८५७ क्रांति के प्रमुख केंद्र।',
    },
    accent: '#7C2D12',
    accentBg: 'rgba(124, 45, 18, 0.15)',
  },
  {
    id: 'ramsar',
    folio: 'ecology_geo',
    label: { en: 'Ramsar Wetlands (14)', hi: 'रामसर आर्द्रभूमि (१४ स्थल)' },
    shortLabel: { en: 'Ramsar', hi: 'रामसर' },
    description: {
      en: 'All 14 wetlands of international importance (2005 Upper Ganga to 2025–26 Patna, Shekha, Suraha Tal & Sauj Jheel).',
      hi: 'उत्तर प्रदेश के सभी १४ रामसर स्थल — २००५ ऊपरी गंगा (प्रथम) से २०२५–२६ के नवीन स्थलों तक।',
    },
    accent: '#1D6F8A',
    accentBg: 'rgba(29, 111, 138, 0.15)',
  },
  {
    id: 'wildlife',
    folio: 'ecology_geo',
    label: { en: 'Wildlife, Birds & Tiger Reserves', hi: 'वन्यजीव, पक्षी विहार एवं बाघ अभयारण्य' },
    shortLabel: { en: 'Wildlife', hi: 'वन्यजीव' },
    description: {
      en: '1 National Park (Dudhwa), 4 Tiger Reserves, 11 Wildlife & 14 Bird Sanctuaries.',
      hi: '१ राष्ट्रीय उद्यान (दुधवा), ४ टाइगर रिज़र्व, ११ वन्यजीव विहार एवं १४ पक्षी विहार।',
    },
    accent: '#1F6F54',
    accentBg: 'rgba(31, 111, 84, 0.15)',
  },
  {
    id: 'rivers',
    folio: 'ecology_geo',
    label: { en: 'Rivers, Dams, Lakes & Canals', hi: 'नदियाँ, बाँध, झील एवं नहरें' },
    shortLabel: { en: 'Rivers', hi: 'नदियाँ' },
    description: {
      en: 'Ganga/Yamuna entry-exit, Sangam, Gomti origin (Fulhar Lake), Rihand, Matatila & Sharda projects.',
      hi: 'गंगा-यमुना प्रवेश व निकास, त्रिवेणी संगम, गोमती उद्गम (फुलहर झील), रिहंद, माताटीला एवं शारदा परियोजना।',
    },
    accent: '#0369A1',
    accentBg: 'rgba(3, 105, 161, 0.15)',
  },
  {
    id: 'minerals',
    folio: 'ecology_geo',
    label: { en: 'Minerals, Power & Institutes', hi: 'खनिज, विद्युत गृह एवं शोध संस्थान' },
    shortLabel: { en: 'Minerals+', hi: 'खनिज+' },
    description: {
      en: 'Sonbhadra coal/limestone, Lalitpur uranium/copper, Narora nuclear & national research institutes.',
      hi: 'सोनभद्र कोयला/चूना पत्थर, ललितपुर यूरेनियम/ताँबा, नरौरा परमाणु संयंत्र एवं प्रमुख शोध संस्थान।',
    },
    accent: '#B45309',
    accentBg: 'rgba(180, 83, 9, 0.15)',
  },
  {
    id: 'borders',
    folio: 'polity_mastery',
    label: { en: 'Bordering States, UT & Nepal', hi: 'सीमावर्ती राज्य, दिल्ली एवं नेपाल' },
    shortLabel: { en: 'Borders', hi: 'सीमाएँ' },
    description: {
      en: '8 States + 1 UT (Delhi) + Nepal (579 km). Sonbhadra touches 4 states; Saharanpur touches 3.',
      hi: '८ राज्य + दिल्ली केंद्र शासित प्रदेश + नेपाल सीमा। सोनभद्र ४ राज्यों को तथा सहारनपुर ३ राज्यों को स्पर्श करता है।',
    },
    accent: '#4338CA',
    accentBg: 'rgba(67, 56, 202, 0.14)',
  },
  {
    id: 'census',
    folio: 'polity_mastery',
    label: { en: 'Census 2011, Tribes & Divisions', hi: 'जनगणना २०११, जनजाति एवं मंडल' },
    shortLabel: { en: 'Census+', hi: 'जनगणना+' },
    description: {
      en: 'Literacy, sex ratio, density & area extremes, notified tribes (Tharu/Buksa/Saharia/Gond) & 18 Divisions.',
      hi: 'साक्षरता, लिंगानुपात, जनघनत्व के शीर्ष/न्यूनतम आंकड़े, थारू/बुक्सा/सहरिया जनजाति एवं १८ प्रशासनिक मंडल।',
    },
    accent: '#6D28D9',
    accentBg: 'rgba(109, 40, 217, 0.14)',
  },
  {
    id: 'mastery',
    folio: 'polity_mastery',
    label: { en: 'My Mastery Heatmap', hi: 'मेरा दक्षता मानचित्र' },
    shortLabel: { en: 'Mastery', hi: 'दक्षता' },
    description: {
      en: 'Visualizes your personal revision strength across all 75 districts (saved locally).',
      hi: 'सभी ७५ ज़िलों में आपकी व्यक्तिगत तैयारी का लाइव मानचित्र — सिद्ध, अध्ययनरत अथवा कमजोर।',
    },
    accent: '#059669',
    accentBg: 'rgba(5, 150, 105, 0.15)',
  },
];

export const ODOP_CATEGORIES: Record<
  OdopCategory,
  { label: BilingualText; color: string; darkColor: string }
> = {
  textile: {
    label: { en: 'Textiles, Zari & Carpets', hi: 'वस्त्र, ज़री एवं कालीन' },
    color: '#B84532',
    darkColor: '#D97257',
  },
  craft: {
    label: { en: 'Handicrafts & Toys', hi: 'हस्तशिल्प एवं खिलौने' },
    color: '#C98A1B',
    darkColor: '#E5B249',
  },
  agro: {
    label: { en: 'Agro & Food Processing', hi: 'कृषि एवं खाद्य प्रसंस्करण' },
    color: '#2F7D55',
    darkColor: '#4BA173',
  },
  metal_glass: {
    label: { en: 'Metal, Glass & Ceramics', hi: 'धातु, काँच एवं सिरेमिक' },
    color: '#25648A',
    darkColor: '#478BB5',
  },
  wood_paper: {
    label: { en: 'Wood, Furniture & Paper', hi: 'काष्ठ, फर्नीचर एवं कागज़' },
    color: '#845534',
    darkColor: '#AD7B55',
  },
  leather_stone: {
    label: { en: 'Leather & Stone Craft', hi: 'चर्म एवं पाषाण शिल्प' },
    color: '#734284',
    darkColor: '#9E6BAE',
  },
};

export const ODOC_CATEGORIES: Record<
  OdocCategory,
  { label: BilingualText; color: string; darkColor: string }
> = {
  mithai: {
    label: { en: 'Heritage Sweets & Pedas', hi: 'पारंपरिक मिठाई एवं पेड़ा' },
    color: '#B84A27',
    darkColor: '#E07048',
  },
  chaat_snacks: {
    label: { en: 'Chaat, Kachori & Savoury', hi: 'चाट, कचौड़ी एवं नमकीन' },
    color: '#D97706',
    darkColor: '#F59E0B',
  },
  gur_winter: {
    label: { en: 'Jaggery, Gajak & Winter Eats', hi: 'गुड़, गजक एवं शीतकालीन व्यंजन' },
    color: '#9A3412',
    darkColor: '#EA580C',
  },
  staple_drink: {
    label: { en: 'Regional Staples, Rice & Paan', hi: 'क्षेत्रीय व्यंजन, चावल एवं पान' },
    color: '#15803D',
    darkColor: '#34D399',
  },
};

export const BORDER_TARGETS = [
  { id: 'Nepal', label: { en: 'Nepal (7 · Intl)', hi: 'नेपाल (७ · अंतरराष्ट्रीय)' }, color: '#DC2626' },
  { id: 'Madhya Pradesh', label: { en: 'Madhya Pradesh (11)', hi: 'मध्य प्रदेश (११)' }, color: '#D97706' },
  { id: 'Bihar', label: { en: 'Bihar (7)', hi: 'बिहार (७)' }, color: '#059669' },
  { id: 'Uttarakhand', label: { en: 'Uttarakhand (7)', hi: 'उत्तराखंड (७)' }, color: '#0284C7' },
  { id: 'Haryana', label: { en: 'Haryana (6)', hi: 'हरियाणा (६)' }, color: '#7C3AED' },
  { id: 'Delhi', label: { en: 'Delhi UT (2)', hi: 'दिल्ली (२)' }, color: '#DB2777' },
  { id: 'Rajasthan', label: { en: 'Rajasthan (2)', hi: 'राजस्थान (२)' }, color: '#EA580C' },
  { id: 'Himachal Pradesh', label: { en: 'Himachal Pradesh (1)', hi: 'हिमाचल प्रदेश (१)' }, color: '#0891B2' },
  { id: 'Chhattisgarh', label: { en: 'Chhattisgarh (1)', hi: 'छत्तीसगढ़ (१)' }, color: '#65A30D' },
  { id: 'Jharkhand', label: { en: 'Jharkhand (1)', hi: 'झारखंड (१)' }, color: '#4F46E5' },
] as const;

export const UP_EXTREMES_CHEATSHEET: {
  category: BilingualText;
  items: { metric: BilingualText; value: BilingualText; districtId?: string }[];
}[] = [
  {
    category: { en: 'One District One Cuisine (ODOC 2026) & GI Foods', hi: 'एक जनपद एक व्यंजन (२०२६) एवं जीआई खाद्य' },
    items: [
      {
        metric: { en: 'Scheme Launch & Subsidy Cap', hi: 'योजना प्रारंभ एवं अनुदान सीमा' },
        value: { en: 'UP Day Jan 24, 2026 · Up to ₹50 Lakh Margin Money · 100% Veg', hi: '२४ जनवरी २०२६ (उ.प्र. दिवस) · ₹५० लाख तक सहायता · १००% शाकाहारी' },
      },
      {
        metric: { en: 'Agra / Mathura / Meerut', hi: 'आगरा / मथुरा / मेरठ' },
        value: { en: 'Petha (GI) / Peda / Gajak (GI)', hi: 'पेठा (जीआई) / पेड़ा / गजक (जीआई)' },
        districtId: 'Agra',
      },
      {
        metric: { en: 'Varanasi / Jaunpur / Ayodhya', hi: 'वाराणसी / जौनपुर / अयोध्या' },
        value: { en: 'Tirangi Barfi & Lal Peda (GI) / Imarti (GI) / Hanumangarhi Laddu', hi: 'तिरंगी बर्फी (जीआई) / जौनपुर इमरती (जीआई) / हनुमानगढ़ी लड्डू' },
        districtId: 'Varanasi',
      },
      {
        metric: { en: 'Lucknow / Hardoi / Barabanki', hi: 'लखनऊ / हरदोई / बाराबंकी' },
        value: { en: 'Makhan Malai & Tokri Chaat / Sandila Laddu / Chandrakala', hi: 'मक्खन मलाई / संडीला लड्डू / चंद्रकला' },
        districtId: 'Lucknow',
      },
      {
        metric: { en: 'Banda / Lalitpur / Baghpat', hi: 'बाँदा / ललितपुर / बागपत' },
        value: { en: 'Sohan Halwa / Doodh ka Halwa / Baghpat Ghewar', hi: 'सोहन हलवा / दूध का हलवा / बागपत घेवर' },
        districtId: 'Banda',
      },
      {
        metric: { en: 'Ballia / Azamgarh / Kushinagar', hi: 'बलिया / आज़मगढ़ / कुशीनगर' },
        value: { en: 'Thekua & Baati-Chokha / Gulgula / Lal Khurma', hi: 'ठेकुआ एवं बाटी-चोखा / गुलगुला / लाल खुरमा' },
        districtId: 'Ballia',
      },
    ],
  },
  {
    category: { en: 'Industry, 6 Defence Nodes, Parks & 5 Intl Airports', hi: 'उद्योग, ६ रक्षा नोड, पार्क एवं ५ अंतरराष्ट्रीय हवाई अड्डे' },
    items: [
      {
        metric: { en: '6 UP Defence Corridor Nodes (UPEIDA)', hi: '६ उ.प्र. रक्षा गलियारा नोड (यूपीडा)' },
        value: { en: 'Aligarh, Agra, Jhansi, Chitrakoot, Kanpur, Lucknow', hi: 'अलीगढ़, आगरा, झाँसी, चित्रकूट, कानपुर, लखनऊ' },
        districtId: 'Lucknow',
      },
      {
        metric: { en: '5 International Airports', hi: '५ अंतरराष्ट्रीय हवाई अड्डे' },
        value: { en: 'Lucknow, Varanasi, Kushinagar, Ayodhya, Jewar (GB Nagar)', hi: 'लखनऊ, वाराणसी, कुशीनगर, अयोध्या, जेवर (गौतम बुद्ध नगर)' },
        districtId: 'Gautam Buddha Nagar',
      },
      {
        metric: { en: 'PM MITRA Textile Park / Bulk Drug Park', hi: 'पीएम मित्र वस्त्र पार्क / बल्क ड्रग पार्क' },
        value: { en: 'Lucknow–Hardoi (Atari) / Lalitpur', hi: 'लखनऊ–हरदोई सीमा (अटारी) / ललितपुर' },
        districtId: 'Lalitpur',
      },
      {
        metric: { en: 'Medical Device / Toy / Plastic / Perfume Parks', hi: 'चिकित्सा उपकरण / खिलौना / प्लास्टिक / इत्र पार्क' },
        value: { en: 'Jewar (GB Nagar) / Dibiyapur (Auraiya) / Kannauj', hi: 'जेवर (गौ.बु. नगर) / दिबियापुर (औरैया) / कन्नौज' },
        districtId: 'Auraiya',
      },
      {
        metric: { en: 'Mega Leather / Banthar Leather Park', hi: 'मेगा लेदर पार्क / बंथर चर्म पार्क' },
        value: { en: 'Kanpur Nagar (Ramaipur) / Unnao (Banthar)', hi: 'कानपुर नगर (रमईपुर) / उन्नाव (बंथर)' },
        districtId: 'Unnao',
      },
      {
        metric: { en: 'Key PSUs: BLW / MCF / AK-203 / Refinery', hi: 'प्रमुख उपक्रम: बीएलडब्ल्यू / एमसीएफ / एके-२०३ / रिफाइनरी' },
        value: { en: 'Varanasi / Raebareli / Korwa (Amethi) / Mathura (Only Oil Refinery)', hi: 'वाराणसी / रायबरेली / कोरवा (अमेठी) / मथुरा (एकमात्र तेल रिफाइनरी)' },
        districtId: 'Amethi',
      },
    ],
  },
  {
    category: { en: 'Culture: Gharanas, Folk Dances, Literature & 1857', hi: 'संस्कृति: घराने, लोकनृत्य, साहित्य एवं १८५७' },
    items: [
      {
        metric: { en: 'Classical Music & Dance Gharanas', hi: 'शास्त्रीय संगीत एवं नृत्य घराने' },
        value: { en: 'Kirana (Shamli), Lucknow, Banaras, Agra, Rampur-Sahaswan, Etawah (Sitar)', hi: 'किराना (शामली), लखनऊ, बनारस, आगरा, रामपुर-सहसवान, इटावा (सितार)' },
        districtId: 'Shamli',
      },
      {
        metric: { en: 'Folk Dances (Super-Repeated PYQ)', hi: 'प्रमुख लोकनृत्य (विगत प्रश्न)' },
        value: { en: 'Charkula (Braj), Karma (Sonbhadra), Rai & Pai Danda (Bundelkhand), Dhobia (Purvanchal)', hi: 'चरकुला (ब्रज), कर्मा (सोनभद्र), राई एवं पाई डंडा (बुंदेलखंड), धोबिया (पूर्वांचल)' },
        districtId: 'Mathura',
      },
      {
        metric: { en: 'Folk Songs & Theatre', hi: 'लोकगीत एवं लोकनाट्य' },
        value: { en: 'Kajri (Mirzapur), Alha (Mahoba), Birha (Purvanchal), Nautanki (Hathras & Kanpur)', hi: 'कजरी (मिर्ज़ापुर), आल्हा (महोबा), बिरहा (पूर्वांचल), नौटंकी (हाथरस व कानपुर)' },
        districtId: 'Mirzapur',
      },
      {
        metric: { en: 'Fairs Extremes (Max / Min)', hi: 'सर्वाधिक एवं न्यूनतम मेले' },
        value: { en: 'Mathura (86/yr Max) · Pilibhit (Min)', hi: 'मथुरा (८६/वर्ष सर्वाधिक) · पीलीभीत (न्यूनतम)' },
        districtId: 'Mathura',
      },
      {
        metric: { en: '1857 Leaders (Prayagraj / Ayodhya / Bareilly)', hi: '१८५७ क्रांति के नायक (प्रयागराज / अयोध्या / बरेली)' },
        value: { en: 'Liyaqat Ali / Ahmadullah Shah / Khan Bahadur Khan', hi: 'लियाक़त अली / अहमदुल्लाह शाह / ख़ान बहादुर ख़ान' },
        districtId: 'Ayodhya',
      },
      {
        metric: { en: 'Famous Authors (Patiyali / Rajapur / Lamhi)', hi: 'प्रसिद्ध साहित्यकार जन्मस्थान' },
        value: { en: 'Amir Khusrau (Kasganj) / Tulsidas (Chitrakoot) / Premchand (Varanasi)', hi: 'अमीर ख़ुसरो (कासगंज) / तुलसीदास (चित्रकूट) / प्रेमचंद (वाराणसी)' },
        districtId: 'Kasganj',
      },
    ],
  },
  {
    category: { en: 'Geography & Borders (Extreme Points)', hi: 'भूगोल एवं सीमाएँ (अंतिम बिंदु)' },
    items: [
      {
        metric: { en: 'Northernmost District', hi: 'सबसे उत्तरी ज़िला' },
        value: { en: 'Saharanpur (touches HP, HR, UK)', hi: 'सहारनपुर (हिमाचल, हरियाणा व उत्तराखंड से संलग्न)' },
        districtId: 'Saharanpur',
      },
      {
        metric: { en: 'Southernmost District', hi: 'सबसे दक्षिणी ज़िला' },
        value: { en: 'Sonbhadra (touches MP, CG, JH, BR)', hi: 'सोनभद्र (४ राज्य: मध्य प्रदेश, छत्तीसगढ़, झारखंड, बिहार)' },
        districtId: 'Sonbhadra',
      },
      {
        metric: { en: 'Easternmost District', hi: 'सबसे पूर्वी ज़िला' },
        value: { en: 'Ballia (Ganga exits UP here)', hi: 'बलिया (गंगा यहीं से बिहार में प्रवेश करती है)' },
        districtId: 'Ballia',
      },
      {
        metric: { en: 'Westernmost District', hi: 'सबसे पश्चिमी ज़िला' },
        value: { en: 'Shamli (8th & newest UP NCR district)', hi: 'शामली (राष्ट्रीय राजधानी क्षेत्र में शामिल ८वाँ ज़िला)' },
        districtId: 'Shamli',
      },
      {
        metric: { en: 'Largest / Smallest District (Area)', hi: 'क्षेत्रफल में सबसे बड़ा / छोटा ज़िला' },
        value: { en: 'Lakhimpur Kheri (7,680 sq km) / Hapur (660 sq km)', hi: 'लखीमपुर खीरी (७,६८० वर्ग किमी) / हापुड़ (६६० वर्ग किमी)' },
        districtId: 'Lakhimpur Kheri',
      },
      {
        metric: { en: 'Surrounded on 3 sides by MP', hi: 'तीन ओर से मध्य प्रदेश से घिरा ज़िला' },
        value: { en: 'Lalitpur (touches only Jhansi in UP)', hi: 'ललितपुर (उ.प्र. में केवल झाँसी को स्पर्श करता है)' },
        districtId: 'Lalitpur',
      },
      {
        metric: { en: 'Longest / Shortest State Border', hi: 'सबसे लंबी / छोटी अंतर्राज्यीय सीमा' },
        value: { en: 'Madhya Pradesh (11 dist.) / Himachal Pradesh (1 dist.)', hi: 'मध्य प्रदेश (११ ज़िले) / हिमाचल प्रदेश (केवल सहारनपुर)' },
        districtId: 'Saharanpur',
      },
    ],
  },
  {
    category: { en: 'Census 2011 Superlatives (UPPSC Favorite)', hi: 'जनगणना २०११ के प्रमुख आंकड़े (उ.प्र. लो.से.आ.)' },
    items: [
      {
        metric: { en: 'Highest / Lowest Population', hi: 'सर्वाधिक / न्यूनतम जनसंख्या' },
        value: { en: 'Prayagraj / Mahoba', hi: 'प्रयागराज (सर्वाधिक) / महोबा (न्यूनतम)' },
        districtId: 'Prayagraj',
      },
      {
        metric: { en: 'Highest / Lowest Literacy', hi: 'सर्वाधिक / न्यूनतम साक्षरता' },
        value: { en: 'Gautam Buddha Nagar (80.1%) / Shrawasti (46.7%)', hi: 'गौतम बुद्ध नगर (८०.१%) / श्रावस्ती (४६.७%)' },
        districtId: 'Gautam Buddha Nagar',
      },
      {
        metric: { en: 'Highest / Lowest Sex Ratio', hi: 'सर्वाधिक / न्यूनतम लिंगानुपात' },
        value: { en: 'Jaunpur (1024) / Gautam Buddha Nagar (851)', hi: 'जौनपुर (१०२४) / गौतम बुद्ध नगर (८५१)' },
        districtId: 'Jaunpur',
      },
      {
        metric: { en: 'Highest / Lowest Density', hi: 'सर्वाधिक / न्यूनतम जनघनत्व' },
        value: { en: 'Ghaziabad (3971) / Lalitpur (242)', hi: 'गाज़ियाबाद (३९७१) / ललितपुर (२४२)' },
        districtId: 'Ghaziabad',
      },
      {
        metric: { en: 'Highest / Lowest ST %', hi: 'सर्वाधिक / न्यूनतम अनुसूचित जनजाति %' },
        value: { en: 'Sonbhadra (20.7%) / Baghpat (0.001%)', hi: 'सोनभद्र (सर्वाधिक) / बागपत (न्यूनतम)' },
        districtId: 'Sonbhadra',
      },
      {
        metric: { en: 'Highest / Lowest SC %', hi: 'सर्वाधिक / न्यूनतम अनुसूचित जाति %' },
        value: { en: 'Kaushambi (34.7%) / Baghpat (11.4%)', hi: 'कौशाम्बी (सर्वाधिक %) / सीतापुर (सर्वाधिक संख्या) / बागपत (न्यूनतम)' },
        districtId: 'Kaushambi',
      },
      {
        metric: { en: 'UP State Averages (2011)', hi: 'उत्तर प्रदेश राज्य औसत (२०११)' },
        value: { en: 'Literacy 67.7% · Sex Ratio 912 · Density 829', hi: 'साक्षरता ६७.७% · लिंगानुपात ९१२ · जनघनत्व ८२९' },
      },
    ],
  },
  {
    category: { en: 'Ecology: Ramsar (14), Tiger Reserves & Wildlife', hi: 'पर्यावरण: रामसर (१४), टाइगर रिज़र्व एवं वन्यजीव' },
    items: [
      {
        metric: { en: 'Only National Park in UP', hi: 'उ.प्र. का एकमात्र राष्ट्रीय उद्यान' },
        value: { en: 'Dudhwa NP (Lakhimpur Kheri, 1977)', hi: 'दुधवा राष्ट्रीय उद्यान (लखीमपुर खीरी, १९७७)' },
        districtId: 'Lakhimpur Kheri',
      },
      {
        metric: { en: '4 Tiger Reserves of UP', hi: 'उ.प्र. के ४ टाइगर रिज़र्व' },
        value: { en: 'Dudhwa, Amangarh (Bijnor), Pilibhit, Ranipur (Chitrakoot — 4th/Newest)', hi: 'दुधवा, अमानगढ़ (बिजनौर), पीलीभीत, रानीपुर (चित्रकूट — चौथा व नवीनतम)' },
        districtId: 'Chitrakoot',
      },
      {
        metric: { en: 'Oldest Wildlife Sanctuary', hi: 'सबसे पुराना वन्यजीव विहार' },
        value: { en: 'Chandra Prabha WLS (Chandauli, 1957)', hi: 'चंद्रप्रभा वन्यजीव विहार (चंदौली, १९५७)' },
        districtId: 'Chandauli',
      },
      {
        metric: { en: 'Largest / Smallest Wildlife Sanctuary', hi: 'सबसे बड़ा / छोटा वन्यजीव विहार' },
        value: { en: 'Hastinapur (2073 sq km) / Mahavir Swami (Lalitpur, 5.4 sq km)', hi: 'हस्तिनापुर (२०७३ वर्ग किमी) / महावीर स्वामी (ललितपुर, ५.४ वर्ग किमी)' },
        districtId: 'Meerut',
      },
      {
        metric: { en: 'First & Largest Bird Sanctuary', hi: 'प्रथम एवं सबसे बड़ा पक्षी विहार' },
        value: { en: 'Nawabganj (1st, Unnao) · Lakh Bahosi (Largest, Kannauj)', hi: 'नवाबगंज (प्रथम, उन्नाव) · लाख बहोसी (सबसे बड़ा, कन्नौज)' },
        districtId: 'Kannauj',
      },
      {
        metric: { en: 'Smallest Bird Sanctuary', hi: 'सबसे छोटा पक्षी विहार' },
        value: { en: 'Shekha Lake (Aligarh) / Patna (Etah)', hi: 'शेखा झील (अलीगढ़) / पटना पक्षी विहार (एटा)' },
        districtId: 'Aligarh',
      },
      {
        metric: { en: 'Total Ramsar Sites (14 as of 2026)', hi: 'कुल रामसर स्थल (१४, २०२६ तक)' },
        value: { en: '1st: Upper Ganga (2005) · 2019 (6 sites incl. Sarsai Nawar) · 2025–26: Patna, Shekha, Suraha Tal, Sauj Jheel', hi: 'प्रथम: ऊपरी गंगा (२००५) · २०१९ (६ स्थल) · २०२५–२६: पटना, शेखा, सुरहा ताल, सौज झील' },
        districtId: 'Mainpuri',
      },
    ],
  },
  {
    category: { en: 'Districts with Different Headquarters (Classic PYQ)', hi: 'भिन्न मुख्यालय वाले ज़िले (प्रमुख प्रश्न)' },
    items: [
      {
        metric: { en: 'Ambedkar Nagar / Kanpur Dehat', hi: 'अम्बेडकर नगर / कानपुर देहात' },
        value: { en: 'Akbarpur / Akbarpur Mati', hi: 'अकबरपुर / अकबरपुर माती' },
        districtId: 'Ambedkar Nagar',
      },
      {
        metric: { en: 'Jalaun / Kushinagar', hi: 'जालौन / कुशीनगर' },
        value: { en: 'Orai / Padrauna', hi: 'उरई / पडरौना' },
        districtId: 'Jalaun',
      },
      {
        metric: { en: 'Siddharthnagar / Sant Kabir Nagar', hi: 'सिद्धार्थनगर / संत कबीर नगर' },
        value: { en: 'Naugarh / Khalilabad', hi: 'नौगढ़ / खलीलाबाद' },
        districtId: 'Siddharthnagar',
      },
      {
        metric: { en: 'Sonbhadra / Bhadohi', hi: 'सोनभद्र / भदोही' },
        value: { en: 'Robertsganj / Gyanpur', hi: 'रॉबर्ट्सगंज / ज्ञानपुर' },
        districtId: 'Sonbhadra',
      },
      {
        metric: { en: 'Amethi / Kaushambi', hi: 'अमेठी / कौशाम्बी' },
        value: { en: 'Gauriganj / Manjhanpur', hi: 'गौरीगंज / मंझनपुर' },
        districtId: 'Amethi',
      },
      {
        metric: { en: 'Farrukhabad / Gautam Buddha Nagar', hi: 'फ़र्रुख़ाबाद / गौतम बुद्ध नगर' },
        value: { en: 'Fatehgarh / Noida', hi: 'फ़तेहगढ़ / नोएडा' },
        districtId: 'Farrukhabad',
      },
      {
        metric: { en: 'Sambhal / Shrawasti / Chitrakoot', hi: 'संभल / श्रावस्ती / चित्रकूट' },
        value: { en: 'Pawansa (Bahjoi) / Bhinga / Karwi', hi: 'पवांसा (बहजोई) / भिनगा / कर्वी' },
        districtId: 'Sambhal',
      },
    ],
  },
];

export const ALL_DIVISIONS = [
  'Agra',
  'Aligarh',
  'Ayodhya',
  'Azamgarh',
  'Bareilly',
  'Basti',
  'Chitrakoot',
  'Devipatan',
  'Gorakhpur',
  'Jhansi',
  'Kanpur',
  'Lucknow',
  'Meerut',
  'Mirzapur',
  'Moradabad',
  'Prayagraj',
  'Saharanpur',
  'Varanasi',
] as const;
