import type { PyqQuestion, MatchQuestion, MapDrillPrompt, DistrictData, LayerId } from '../types';
import { HI_TERMS } from './hiTermsDict';

export const PYQ_QUESTIONS: PyqQuestion[] = [
  // ODOP & GI TAGS
  {
    id: 'pyq-1',
    year: 'UPPSC 2023',
    layer: 'odop',
    districtIds: ['Amroha', 'Sambhal', 'Jalaun', 'Mainpuri'],
    question: {
      en: 'Which of the following UP District – ODOP / GI Craft pairs is NOT correctly matched?',
      hi: 'निम्नलिखित में से कौन-सा उत्तर प्रदेश जिला – ओडीओपी / जीआई शिल्प युग्म सही सुमेलित नहीं है?',
    },
    options: [
      { en: 'Amroha — Dholak (Musical Instruments)', hi: 'अमरोहा — ढोलक (वाद्य यंत्र)' },
      { en: 'Sambhal — Horn & Bone Craft', hi: 'संभल — सींग एवं हड्डी शिल्प' },
      { en: 'Jalaun (Kalpi) — Handmade Paper', hi: 'जालौन (कालपी) — हस्तनिर्मित कागज' },
      { en: 'Mainpuri — Black Clay Pottery', hi: 'मैनपुरी — काली मिट्टी के बर्तन' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Mainpuri is famous for Tarkashi Art (brass-wire inlay on wood, GI 2023). Black Clay Pottery belongs to Nizamabad (Azamgarh)!',
      hi: 'मैनपुरी तारकशी कला (लकड़ी पर पीतल के तार की जड़ाई, जीआई 2023) के लिए प्रसिद्ध है। काली मिट्टी के बर्तन (ब्लैक पॉटरी) निजामाबाद (आजमगढ़) का ओडीओपी एवं जीआई उत्पाद है।',
    },
  },
  {
    id: 'pyq-2',
    year: 'UPPSC 2022',
    layer: 'odop',
    districtIds: ['Auraiya', 'Hathras', 'Siddharthnagar', 'Etah'],
    question: {
      en: 'Under UP’s ODOP scheme, "Food Processing (Desi Ghee)" is the designated product of which district?',
      hi: 'उत्तर प्रदेश की ओडीओपी योजना के अंतर्गत "खाद्य प्रसंस्करण (देसी घी)" किस जिले का आधिकारिक उत्पाद है?',
    },
    options: [
      { en: 'Mathura', hi: 'मथुरा' },
      { en: 'Auraiya', hi: 'औरैया' },
      { en: 'Hathras', hi: 'हाथरस' },
      { en: 'Etawah', hi: 'इटावा' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Auraiya = Desi Ghee (ODOP). Classic trap: Mathura’s official ODOP is Sanitary Fittings (though famous for Peda), and Hathras is Asafoetida (Hing)!',
      hi: 'औरैया = देसी घी (ओडीओपी)। ध्यान दें: मथुरा का आधिकारिक ओडीओपी सैनिटरी फिटिंग्स है (यद्यपि वह पेड़े के लिए प्रसिद्ध है), और हाथरस का हींग है।',
    },
  },
  {
    id: 'pyq-3',
    year: 'UPPSC 2024',
    layer: 'gi',
    districtIds: ['Prayagraj', 'Varanasi'],
    question: {
      en: 'Which product became the VERY FIRST Geographical Indication (GI) tagged item from Uttar Pradesh (2006)?',
      hi: 'उत्तर प्रदेश से भौगोलिक संकेतक (जीआई) टैग प्राप्त करने वाला सर्वप्रथम उत्पाद (2006) कौन-सा था?',
    },
    options: [
      { en: 'Banarasi Silk Saree', hi: 'बनारसी रेशमी साड़ी' },
      { en: 'Lucknow Chikankari', hi: 'लखनऊ चिकनकारी' },
      { en: 'Allahabad Surkha Guava', hi: 'इलाहाबाद सुर्खा अमरूद' },
      { en: 'Malihabadi Dusseheri Mango', hi: 'मलीहाबादी दशहरी आम' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Allahabad Surkha Guava (Prayagraj) was UP’s first GI-tagged product (2006). Today UP ranks #1 in India with 75+ GI tags (30+ in Varanasi region alone).',
      hi: 'इलाहाबाद सुर्खा अमरूद (प्रयागराज) उत्तर प्रदेश का पहला जीआई टैग उत्पाद (2006) था। वर्तमान में उत्तर प्रदेश 75+ जीआई टैग के साथ देश में प्रथम स्थान पर है (केवल वाराणसी क्षेत्र में ही 30+ हैं)।',
    },
  },
  {
    id: 'pyq-4',
    year: 'RO/ARO 2023',
    layer: 'gi',
    districtIds: ['Banda', 'Mahoba', 'Siddharthnagar', 'Etah'],
    question: {
      en: 'Shajar Stone Craft (naturally occurring agate found in the Ken riverbed) holds GI & ODOP status for which district?',
      hi: 'केन नदी के तल में पाए जाने वाले शजर पत्थर शिल्प को किस जिले का जीआई और ओडीओपी दर्जा प्राप्त है?',
    },
    options: [
      { en: 'Mahoba', hi: 'महोबा' },
      { en: 'Banda', hi: 'बांदा' },
      { en: 'Lalitpur', hi: 'ललितपुर' },
      { en: 'Chitrakoot', hi: 'चित्रकूट' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Banda = Shajar Stone Craft (Ken river). Distinguish from Mahoba = Gaura Stone Craft (soft soapstone) & Chitrakoot = Wooden Toys!',
      hi: 'बांदा = शजर पत्थर शिल्प (केन नदी)। अंतर याद रखें: महोबा = गौरा पत्थर शिल्प और चित्रकूट = लकड़ी के खिलौने।',
    },
  },
  {
    id: 'pyq-5',
    year: 'UPPSC 2023',
    layer: 'odop',
    districtIds: ['Pilibhit', 'Bahraich', 'Kushinagar', 'Ballia'],
    question: {
      en: 'Match correctly: Pilibhit (Flute), Kushinagar (Banana Fibre), Ballia (Bindi). Which district is designated for "Wheat-Stalk Handicraft"?',
      hi: 'ओडीओपी के तहत "गेहूँ के डंठल की हस्तकला" किस जिले का नामित उत्पाद है?',
    },
    options: [
      { en: 'Bahraich', hi: 'बहराइच' },
      { en: 'Shrawasti', hi: 'श्रावस्ती' },
      { en: 'Balrampur', hi: 'बलरामपुर' },
      { en: 'Lakhimpur Kheri', hi: 'लखीमपुर खीरी' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Bahraich = Wheat-Stalk Handicraft. Shrawasti = Tribal Craft, Balrampur = Pulses (Food Processing), Lakhimpur Kheri = Tharu Tribal Craft.',
      hi: 'बहराइच = गेहूँ के डंठल की हस्तकला। श्रावस्ती = जनजातीय शिल्प, बलरामपुर = दालें (खाद्य प्रसंस्करण), लखीमपुर खीरी = थारू जनजातीय शिल्प।',
    },
  },
  // RAMSAR WETLANDS
  {
    id: 'pyq-6',
    year: 'UPPSC 2021',
    layer: 'ramsar',
    districtIds: ['Bulandshahr', 'Hapur'],
    question: {
      en: 'Which was the FIRST wetland in Uttar Pradesh to be designated as a Ramsar Site (2005)?',
      hi: 'उत्तर प्रदेश में रामसर स्थल (2005) के रूप में घोषित होने वाली पहली आर्द्रभूमि कौन-सी थी?',
    },
    options: [
      { en: 'Nawabganj Bird Sanctuary', hi: 'नवाबगंज पक्षी विहार' },
      { en: 'Upper Ganga River (Brijghat to Narora)', hi: 'ऊपरी गंगा नदी (बृजघाट से नरौरा)' },
      { en: 'Sur Sarovar (Keetham Lake)', hi: 'सूर सरोवर (कीठम झील)' },
      { en: 'Bakhira Wildlife Sanctuary', hi: 'बखीरा वन्यजीव अभयारण्य' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Upper Ganga River (Brijghat in Hapur to Narora in Bulandshahr) was designated in 2005 — it is both the FIRST and LARGEST Ramsar site in UP (~26,590 ha).',
      hi: 'ऊपरी गंगा नदी (हापुड़ के बृजघाट से बुलंदशहर के नरौरा तक) को 2005 में नामित किया गया था — यह उत्तर प्रदेश का पहला और सबसे बड़ा (लगभग 26,590 हेक्टेयर) रामसर स्थल है।',
    },
  },
  {
    id: 'pyq-7',
    year: 'UPPSC 2022',
    layer: 'ramsar',
    districtIds: ['Unnao', 'Gonda', 'Mainpuri', 'Rae Bareli', 'Hardoi'],
    question: {
      en: 'Which of the following Ramsar Wetland – District pairs is INCORRECTLY matched?',
      hi: 'निम्नलिखित में से कौन-सा रामसर आर्द्रभूमि – जिला युग्म गलत सुमेलित है?',
    },
    options: [
      { en: 'Parvati Arga — Gonda', hi: 'पार्वती अरगा — गोंडा' },
      { en: 'Saman Bird Sanctuary — Mainpuri', hi: 'समन पक्षी विहार — मैनपुरी' },
      { en: 'Samaspur Bird Sanctuary — Hardoi', hi: 'समसपुर पक्षी विहार — हरदोई' },
      { en: 'Sarsai Nawar Jheel — Etawah', hi: 'सरसई नावर झील — इटावा' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Samaspur Bird Sanctuary is in RAE BARELI! Hardoi has SANDI Bird Sanctuary. Mnemonic: "Sandi = Hardoi, Samaspur = Rae Bareli, Saman = Mainpuri"!',
      hi: 'समसपुर पक्षी विहार रायबरेली में है! हरदोई में सांडी पक्षी विहार स्थित है। सूत्र: समसपुर-रायबरेली, सांडी-हरदोई, समन-मैनपुरी।',
    },
  },
  {
    id: 'pyq-8',
    year: 'UPPSC 2023',
    layer: 'ramsar',
    districtIds: ['Bijnor', 'Muzaffarnagar'],
    question: {
      en: 'Haiderpur Wetland (a man-made Ramsar site formed by Madhya Ganga Barrage) is located on the border of which two districts?',
      hi: 'हैदरपुर आर्द्रभूमि (मध्य गंगा बैराज से निर्मित रामसर स्थल) किन दो जिलों की सीमा पर स्थित है?',
    },
    options: [
      { en: 'Meerut & Hapur', hi: 'मेरठ और हापुड़' },
      { en: 'Muzaffarnagar & Bijnor', hi: 'मुजफ्फरनगर और बिजनौर' },
      { en: 'Saharanpur & Shamli', hi: 'सहारनपुर और शामली' },
      { en: 'Bulandshahr & Aligarh', hi: 'बुलंदशहर और अलीगढ़' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Haiderpur Wetland (Ramsar 2021) lies inside Hastinapur WLS on the Muzaffarnagar–Bijnor border, formed after construction of Madhya Ganga Barrage (1984).',
      hi: 'हैदरपुर आर्द्रभूमि (रामसर 2021) मुजफ्फरनगर–बिजनौर सीमा पर हस्तिनापुर वन्यजीव अभयारण्य के भीतर स्थित है, जिसका निर्माण मध्य गंगा बैराज (1984) के बाद हुआ।',
    },
  },
  {
    id: 'pyq-9',
    year: '2026 Update',
    layer: 'ramsar',
    districtIds: ['Mainpuri', 'Aligarh', 'Etah', 'Ballia'],
    question: {
      en: 'With UP reaching 14 Ramsar sites in 2026, which district now hosts TWO dedicated Ramsar lakes (Saman Bird Sanctuary & Sauj Jheel)?',
      hi: '2026 में उत्तर प्रदेश के 14 रामसर स्थल होने के बाद, किस जिले में दो समर्पित रामसर झीलें (समन पक्षी विहार एवं सौज झील) स्थित हैं?',
    },
    options: [
      { en: 'Etah', hi: 'एटा' },
      { en: 'Aligarh', hi: 'अलीगढ़' },
      { en: 'Mainpuri', hi: 'मैनपुरी' },
      { en: 'Ballia', hi: 'बलिया' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Mainpuri hosts both Saman Bird Sanctuary (2019) and Sauj Jheel (14th UP Ramsar site, 2026). Other recent additions: Patna BS (Etah), Shekha Jheel (Aligarh — smallest), Suraha Tal (Ballia).',
      hi: 'मैनपुरी में समन पक्षी विहार (2019) और सौज झील (14वाँ रामसर स्थल, 2026) दोनों स्थित हैं। अन्य नवीन स्थल: पटना पक्षी विहार (एटा), शेखा झील (अलीगढ़ — सबसे छोटा) और सुरहा ताल (बलिया)।',
    },
  },
  // WILDLIFE, BIRD SANCTUARIES & TIGER RESERVES
  {
    id: 'pyq-10',
    year: 'UPPSC 2023',
    layer: 'wildlife',
    districtIds: ['Chitrakoot', 'Bijnor', 'Pilibhit', 'Lakhimpur Kheri'],
    question: {
      en: 'Which of the following is the 4th and NEWEST Tiger Reserve of Uttar Pradesh (53rd Tiger Reserve of India)?',
      hi: 'निम्नलिखित में से उत्तर प्रदेश का चौथा और नवीनतम टाइगर रिजर्व (भारत का 53वाँ टाइगर रिजर्व) कौन-सा है?',
    },
    options: [
      { en: 'Amangarh Tiger Reserve (Bijnor)', hi: 'अमानगढ़ टाइगर रिजर्व (बिजनौर)' },
      { en: 'Pilibhit Tiger Reserve (Pilibhit)', hi: 'पीलीभीत टाइगर रिजर्व (पीलीभीत)' },
      { en: 'Ranipur Tiger Reserve (Chitrakoot)', hi: 'रानीपुर टाइगर रिजर्व (चित्रकूट)' },
      { en: 'Sohagi Barwa Tiger Reserve (Maharajganj)', hi: 'सोहगी बरवा (महराजगंज)' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'UP’s 4 Tiger Reserves in chronological order: 1) Dudhwa (1987, Lakhimpur Kheri), 2) Amangarh (2012, Bijnor), 3) Pilibhit (2014, TX2 award), 4) Ranipur (2022, Chitrakoot — Bundelkhand’s 1st TR)!',
      hi: 'उत्तर प्रदेश के 4 टाइगर रिजर्व क्रमशः: 1. दुधवा (1987, लखीमपुर खीरी), 2. अमानगढ़ (2012, बिजनौर), 3. पीलीभीत (2014, टीएक्स2 पुरस्कार), 4. रानीपुर (2022, चित्रकूट — बुंदेलखंड का प्रथम टाइगर रिजर्व)।',
    },
  },
  {
    id: 'pyq-11',
    year: 'UPPSC 2020',
    layer: 'wildlife',
    districtIds: ['Chandauli', 'Meerut', 'Lalitpur', 'Kannauj'],
    question: {
      en: 'Consider the wildlife superlatives of UP: Which of the following pairs is INCORRECT?',
      hi: 'उत्तर प्रदेश के वन्यजीव विशिष्टताओं के संदर्भ में निम्नलिखित में से कौन-सा युग्म गलत है?',
    },
    options: [
      { en: 'Oldest Wildlife Sanctuary — Chandra Prabha (Chandauli, 1957)', hi: 'सबसे पुराना वन्यजीव अभयारण्य — चंद्रप्रभा (चंदौली, 1957)' },
      { en: 'Largest Wildlife Sanctuary — Hastinapur (2073 sq km)', hi: 'सबसे बड़ा वन्यजीव अभयारण्य — हस्तिनापुर (2,073 वर्ग किमी)' },
      { en: 'Smallest Wildlife Sanctuary — Mahavir Swami (Lalitpur)', hi: 'सबसे छोटा वन्यजीव अभयारण्य — महावीर स्वामी (ललितपुर)' },
      { en: 'Largest Bird Sanctuary — Nawabganj (Unnao)', hi: 'सबसे बड़ा पक्षी विहार — नवाबगंज (उन्नाव)' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Nawabganj (Unnao, 1984) is UP’s FIRST Bird Sanctuary, NOT the largest! The LARGEST Bird Sanctuary is Lakh Bahosi (Kannauj, 80.24 sq km)!',
      hi: 'नवाबगंज (उन्नाव, 1984) उत्तर प्रदेश का प्रथम पक्षी विहार है, सबसे बड़ा नहीं। सबसे बड़ा पक्षी विहार लाख बहोसी (कन्नौज, 80.24 वर्ग किमी) है।',
    },
  },
  {
    id: 'pyq-12',
    year: 'UPPSC 2022',
    layer: 'wildlife',
    districtIds: ['Etah', 'Mahoba', 'Pratapgarh', 'Gautam Buddha Nagar'],
    question: {
      en: 'Patna Bird Sanctuary is located in which district of Uttar Pradesh?',
      hi: 'पटना पक्षी विहार उत्तर प्रदेश के किस जिले में स्थित है?',
    },
    options: [
      { en: 'Etah', hi: 'एटा' },
      { en: 'Etawah', hi: 'इटावा' },
      { en: 'Ballia', hi: 'बलिया' },
      { en: 'Varanasi', hi: 'वाराणसी' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Patna Bird Sanctuary (also a newly notified Ramsar wetland) is in Jalesar tehsil of Etah district — a classic name-trap question!',
      hi: 'पटना पक्षी विहार (नव-अधिसूचित रामसर स्थल) एटा जिले की जलेसर तहसील में स्थित है — इसके नाम से अक्सर बिहार या बलिया का भ्रम होता है।',
    },
  },
  {
    id: 'pyq-13',
    year: 'UPPSC 2024',
    layer: 'wildlife',
    districtIds: ['Maharajganj'],
    question: {
      en: 'Where was the world’s first Asian King Vulture (Jatayu) Conservation & Breeding Centre established in Uttar Pradesh?',
      hi: 'उत्तर प्रदेश में विश्व का पहला एशियाई राजगिद्ध (जटायु) संरक्षण एवं प्रजनन केंद्र कहाँ स्थापित किया गया है?',
    },
    options: [
      { en: 'Lakhimpur Kheri', hi: 'लखीमपुर खीरी' },
      { en: 'Maharajganj', hi: 'महराजगंज' },
      { en: 'Chitrakoot', hi: 'चित्रकूट' },
      { en: 'Gorakhpur', hi: 'गोरखपुर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The Jatayu Conservation & Breeding Centre was established at Bhari Baisi in Maharajganj district (near Sohagi Barwa WLS).',
      hi: 'जटायु संरक्षण एवं प्रजनन केंद्र महराजगंज जिले के भारी बैसी (सोहगी बरवा वन्यजीव अभयारण्य के निकट) में स्थापित किया गया है।',
    },
  },
  // BORDERS & GEOGRAPHY
  {
    id: 'pyq-14',
    year: 'UPPSC 2021',
    layer: 'borders',
    districtIds: ['Sonbhadra', 'Saharanpur', 'Lalitpur'],
    question: {
      en: 'Sonbhadra is the only district in India that shares boundaries with FOUR states. Which of the following is NOT one of those four states?',
      hi: 'सोनभद्र भारत का एकमात्र जिला है जो चार राज्यों की सीमा को स्पर्श करता है। इनमें से कौन-सा राज्य सोनभद्र से नहीं लगता?',
    },
    options: [
      { en: 'Madhya Pradesh', hi: 'मध्य प्रदेश' },
      { en: 'Chhattisgarh', hi: 'छत्तीसगढ़' },
      { en: 'Jharkhand', hi: 'झारखंड' },
      { en: 'Odisha', hi: 'ओडिशा' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Sonbhadra borders Madhya Pradesh, Chhattisgarh, Jharkhand, and Bihar (NOT Odisha). Also remember: Saharanpur touches 3 states (HP, UK, HR)!',
      hi: 'सोनभद्र मध्य प्रदेश, छत्तीसगढ़, झारखंड और बिहार को स्पर्श करता है (ओडिशा को नहीं)। साथ ही सहारनपुर 3 राज्यों (हिमाचल प्रदेश, उत्तराखंड, हरियाणा) से लगता है।',
    },
  },
  {
    id: 'pyq-15',
    year: 'UPPSC 2022',
    layer: 'borders',
    districtIds: ['Pilibhit', 'Lakhimpur Kheri', 'Bahraich', 'Shrawasti', 'Balrampur', 'Siddharthnagar', 'Maharajganj'],
    question: {
      en: 'Which of the following districts of Uttar Pradesh does NOT share an international border with Nepal?',
      hi: 'निम्नलिखित में से उत्तर प्रदेश का कौन-सा जिला नेपाल के साथ अंतरराष्ट्रीय सीमा साझा नहीं करता है?',
    },
    options: [
      { en: 'Pilibhit', hi: 'पीलीभीत' },
      { en: 'Shrawasti', hi: 'श्रावस्ती' },
      { en: 'Kushinagar', hi: 'कुशीनगर' },
      { en: 'Maharajganj', hi: 'महराजगंज' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Kushinagar borders Bihar, NOT Nepal! The 7 Nepal-bordering UP districts (West to East): Pilibhit, Lakhimpur Kheri, Bahraich, Shrawasti, Balrampur, Siddharthnagar, Maharajganj.',
      hi: 'कुशीनगर बिहार से लगता है, नेपाल से नहीं। नेपाल सीमावर्ती 7 जिले (पश्चिम से पूर्व): पीलीभीत, लखीमपुर खीरी, बहराइच, श्रावस्ती, बलरामपुर, सिद्धार्थनगर, महराजगंज।',
    },
  },
  {
    id: 'pyq-16',
    year: 'UPPSC 2019',
    layer: 'borders',
    districtIds: ['Saharanpur', 'Sonbhadra', 'Ballia', 'Shamli'],
    question: {
      en: 'Which pair correctly represents the Easternmost and Westernmost districts of Uttar Pradesh respectively?',
      hi: 'उत्तर प्रदेश के सबसे पूर्वी और सबसे पश्चिमी जिलों का सही युग्म क्रमशः कौन-सा है?',
    },
    options: [
      { en: 'Ballia & Shamli', hi: 'बलिया और शामली' },
      { en: 'Deoria & Baghpat', hi: 'देवरिया और बागपत' },
      { en: 'Kushinagar & Saharanpur', hi: 'कुशीनगर और सहारनपुर' },
      { en: 'Ballia & Saharanpur', hi: 'बलिया और सहारनपुर' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'UP Extreme Points: North = Saharanpur, South = Sonbhadra, East = Ballia, West = Shamli! Easy mnemonic: N-S-E-W = Saharanpur–Sonbhadra–Ballia–Shamli.',
      hi: 'उत्तर प्रदेश के चार अंतिम बिंदु: उत्तर = सहारनपुर, दक्षिण = सोनभद्र, पूर्व = बलिया, पश्चिम = शामली।',
    },
  },
  {
    id: 'pyq-17',
    year: 'RO/ARO 2021',
    layer: 'borders',
    districtIds: ['Lalitpur', 'Jhansi', 'Pilibhit', 'Maharajganj'],
    question: {
      en: 'Which district of Uttar Pradesh is surrounded on three sides by Madhya Pradesh and touches only ONE district (Jhansi) within UP?',
      hi: 'उत्तर प्रदेश का कौन-सा जिला तीन ओर से मध्य प्रदेश से घिरा है और प्रदेश के भीतर केवल एक जिले (झांसी) को स्पर्श करता है?',
    },
    options: [
      { en: 'Mahoba', hi: 'महोबा' },
      { en: 'Lalitpur', hi: 'ललितपुर' },
      { en: 'Chitrakoot', hi: 'चित्रकूट' },
      { en: 'Sonbhadra', hi: 'सोनभद्र' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Lalitpur juts deep into MP on 3 sides and connects to UP only via Jhansi! Bonus: Pilibhit touches Nepal+UK, and Maharajganj touches Nepal+Bihar.',
      hi: 'ललितपुर तीन तरफ से मध्य प्रदेश से घिरा है और उत्तर प्रदेश में केवल झांसी को स्पर्श करता है। पीलीभीत नेपाल+उत्तराखंड और महराजगंज नेपाल+बिहार को छूता है।',
    },
  },
  // RIVERS, DAMS & LAKES
  {
    id: 'pyq-18',
    year: 'UPPSC 2021',
    layer: 'rivers',
    districtIds: ['Bijnor', 'Ballia'],
    question: {
      en: 'Through which districts does the River Ganga ENTER and EXIT Uttar Pradesh respectively?',
      hi: 'गंगा नदी उत्तर प्रदेश में क्रमशः किस जिले से प्रवेश करती है और किस जिले से बाहर (बिहार) निकलती है?',
    },
    options: [
      { en: 'Saharanpur & Ghazipur', hi: 'सहारनपुर और गाजीपुर' },
      { en: 'Bijnor & Ballia', hi: 'बिजनौर और बलिया' },
      { en: 'Muzaffarnagar & Chandauli', hi: 'मुजफ्फरनगर और चंदौली' },
      { en: 'Bijnor & Varanasi', hi: 'बिजनौर और वाराणसी' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Ganga enters UP through Bijnor (flowing through 28 UP districts) and exits via Ballia into Bihar! Meanwhile, Yamuna enters UP via Saharanpur.',
      hi: 'गंगा बिजनौर से उत्तर प्रदेश में प्रवेश करती है (28 जिलों से गुजरती है) और बलिया से बिहार में निकलती है। यमुना सहारनपुर से प्रदेश में प्रवेश करती है।',
    },
  },
  {
    id: 'pyq-19',
    year: 'UPPSC 2018',
    layer: 'rivers',
    districtIds: ['Pilibhit', 'Lucknow', 'Jaunpur', 'Ghazipur'],
    question: {
      en: 'Fulhar Jheel (Gomat Tal), the origin of the Gomti river, is situated in which district of Uttar Pradesh?',
      hi: 'गोमती नदी का उद्गम स्थल "फुलहर झील" (गोमत ताल) उत्तर प्रदेश के किस जिले में स्थित है?',
    },
    options: [
      { en: 'Lakhimpur Kheri', hi: 'लखीमपुर खीरी' },
      { en: 'Pilibhit', hi: 'पीलीभीत' },
      { en: 'Sitapur', hi: 'सीतापुर' },
      { en: 'Bareilly', hi: 'बरेली' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Gomti is the only major Himalayan-plain river of UP originating from a lake (Fulhar Jheel, Madhotanda, Pilibhit) rather than a glacier. It meets Ganga at Kaithi (Ghazipur).',
      hi: 'गोमती पीलीभीत की फुलहर झील (माधोटांडा) से निकलती है (ग्लेशियर से नहीं, बल्कि मैदानी झील से) और कैथी (गाजीपुर) में गंगा से मिलती है।',
    },
  },
  {
    id: 'pyq-20',
    year: 'UPPSC 2022',
    layer: 'rivers',
    districtIds: ['Lalitpur', 'Jhansi', 'Sonbhadra', 'Mahoba'],
    question: {
      en: 'Matatila Dam (Rani Lakshmibai Sagar) and Rajghat Dam are built on which river?',
      hi: 'माताटीला बांध (रानी लक्ष्मीबाई सागर) और राजघाट बांध किस नदी पर निर्मित हैं?',
    },
    options: [
      { en: 'Ken', hi: 'केन' },
      { en: 'Betwa', hi: 'बेतवा' },
      { en: 'Rihand', hi: 'रिहंद' },
      { en: 'Chambal', hi: 'चंबल' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Both Matatila and Rajghat (joint UP–MP project) plus Parichha & Sukma-Dukma dams are built on the Betwa river in Lalitpur/Jhansi!',
      hi: 'माताटीला, राजघाट (उत्तर प्रदेश–मध्य प्रदेश संयुक्त परियोजना), परीक्षा और सुकमा-डुकमा — ये सभी बांध बेतवा नदी (ललितपुर/झांसी) पर स्थित हैं।',
    },
  },
  {
    id: 'pyq-21',
    year: 'UPPSC 2020',
    layer: 'rivers',
    districtIds: ['Etawah'],
    question: {
      en: 'Which district of Uttar Pradesh is the MOST severely affected by gully / ravine erosion (Avnalika Apardan)?',
      hi: 'उत्तर प्रदेश का कौन-सा जिला अवनालिका अपरदन (बीहड़ कटाव) से सर्वाधिक प्रभावित है?',
    },
    options: [
      { en: 'Etawah', hi: 'इटावा' },
      { en: 'Lalitpur', hi: 'ललितपुर' },
      { en: 'Mirzapur', hi: 'मिर्जापुर' },
      { en: 'Banda', hi: 'बांदा' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Etawah (along the Chambal & Yamuna rivers) is the most ravine-eroded district in UP — a classic UPPSC Physical Geography PYQ!',
      hi: 'चंबल एवं यमुना नदियों के कारण इटावा जिला अवनालिका अपरदन (बीहड़) से सर्वाधिक प्रभावित है।',
    },
  },
  // MINERALS, POWER PLANTS & INSTITUTES
  {
    id: 'pyq-22',
    year: 'UPPSC 2023',
    layer: 'minerals',
    districtIds: ['Lalitpur', 'Sonbhadra', 'Prayagraj', 'Mirzapur'],
    question: {
      en: 'In Uttar Pradesh, Uranium reserves are found exclusively in which district?',
      hi: 'उत्तर प्रदेश में यूरेनियम के भंडार केवल किस जिले में पाए जाते हैं?',
    },
    options: [
      { en: 'Sonbhadra', hi: 'सोनभद्र' },
      { en: 'Lalitpur', hi: 'ललितपुर' },
      { en: 'Banda', hi: 'बांदा' },
      { en: 'Mirzapur', hi: 'मिर्जापुर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Lalitpur is the ONLY district in UP with Uranium (and Copper in Sonrai belt + Rock Phosphate). Sonbhadra has Coal (Singrauli), Limestone, Gold & HINDALCO Aluminium!',
      hi: 'उत्तर प्रदेश में यूरेनियम और मुख्य तांबा (सोनराई क्षेत्र) केवल ललितपुर में मिलता है। सोनभद्र में कोयला (सिंगरौली), चूना पत्थर, सोना और हिंडाल्को एल्युमिनियम है।',
    },
  },
  {
    id: 'pyq-23',
    year: 'UPPSC 2022',
    layer: 'minerals',
    districtIds: ['Kanpur Nagar', 'Varanasi', 'Jhansi', 'Bareilly'],
    question: {
      en: 'Which of the following Research Institute – District pairs is INCORRECTLY matched?',
      hi: 'निम्नलिखित में से कौन-सा अनुसंधान संस्थान – जिला युग्म गलत सुमेलित है?',
    },
    options: [
      { en: 'Indian Institute of Pulses Research (IIPR) — Kanpur', hi: 'भारतीय दलहन अनुसंधान संस्थान (आईआईपीआर) — कानपुर' },
      { en: 'Indian Institute of Vegetable Research (IIVR) — Varanasi', hi: 'भारतीय सब्जी अनुसंधान संस्थान (आईआईवीआर) — वाराणसी' },
      { en: 'Indian Grassland & Fodder Research Institute (IGFRI) — Jhansi', hi: 'भारतीय चरागाह एवं चारा अनुसंधान संस्थान (आईजीएफआरआई) — झांसी' },
      { en: 'Central Institute for Research on Goats (CIRG) — Bareilly', hi: 'केंद्रीय बकरी अनुसंधान संस्थान (सीआईआरजी) — बरेली' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'CIRG (Central Institute for Research on Goats) is at Makhdoom, MATHURA! Bareilly (Izatnagar) houses IVRI (Veterinary) & CARI (Avian Research)!',
      hi: 'सीआईआरजी (केंद्रीय बकरी अनुसंधान संस्थान) मखदूम, मथुरा में स्थित है! बरेली (इज्जतनगर) में भारतीय पशु चिकित्सा अनुसंधान संस्थान (आईवीआरआई) एवं केंद्रीय पक्षी अनुसंधान संस्थान (सीएआरआई) हैं।',
    },
  },
  {
    id: 'pyq-24',
    year: 'UPPSC 2020',
    layer: 'minerals',
    districtIds: ['Bulandshahr', 'Sonbhadra', 'Mathura', 'Ghazipur'],
    question: {
      en: 'Narora — the ONLY Nuclear Power Station of Uttar Pradesh — is situated in which district?',
      hi: 'उत्तर प्रदेश का एकमात्र परमाणु विद्युत केंद्र नरौरा किस जिले में स्थित है?',
    },
    options: [
      { en: 'Aligarh', hi: 'अलीगढ़' },
      { en: 'Bulandshahr', hi: 'बुलंदशहर' },
      { en: 'Gautam Buddha Nagar', hi: 'गौतम बुद्ध नगर' },
      { en: 'Bijnor', hi: 'बिजनौर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Narora Atomic Power Station (commissioned 1991) is on the banks of the Ganga in Bulandshahr district (also where Lower Ganga Canal starts & Upper Ganga Ramsar ends).',
      hi: 'नरौरा परमाणु विद्युत संयंत्र (1991) बुलंदशहर जिले में गंगा तट पर स्थित है (यहीं से निचली गंगा नहर निकलती है और ऊपरी गंगा रामसर समाप्त होता है)।',
    },
  },
  {
    id: 'pyq-25',
    year: 'RO/ARO 2023',
    layer: 'minerals',
    districtIds: ['Ghazipur', 'Barabanki', 'Rae Bareli', 'Deoria'],
    question: {
      en: 'While Barabanki is the largest producer of Opium in UP, where is the State’s ONLY Government Opium Factory located?',
      hi: 'यद्यपि बाराबंकी उत्तर प्रदेश में सर्वाधिक अफीम उत्पादक जिला है, किंतु राज्य का एकमात्र सरकारी अफीम कारखाना कहाँ स्थित है?',
    },
    options: [
      { en: 'Barabanki', hi: 'बाराबंकी' },
      { en: 'Ghazipur', hi: 'गाजीपुर' },
      { en: 'Varanasi', hi: 'वाराणसी' },
      { en: 'Kanpur', hi: 'कानपुर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Government Opium & Alkaloid Works (est. 1820) is located in Ghazipur — also famous for Lord Cornwallis’s Tomb!',
      hi: 'उत्तर प्रदेश का एकमात्र सरकारी अफीम कारखाना (स्थापित 1820) गाजीपुर में स्थित है (यहीं लॉर्ड कॉर्नवालिस का मकबरा भी है)।',
    },
  },
  // CULTURE: FAIRS, FOLK DANCES & GHARANAS
  {
    id: 'pyq-26',
    year: 'UPPSC 2023',
    layer: 'culture',
    districtIds: ['Meerut', 'Barabanki', 'Bahraich', 'Agra', 'Ballia'],
    question: {
      en: 'Which of the following Famous Fairs (Melas) of UP is INCORRECTLY matched with its district?',
      hi: 'निम्नलिखित में से उत्तर प्रदेश का कौन-सा प्रसिद्ध मेला अपने जिले से गलत सुमेलित है?',
    },
    options: [
      { en: 'Dewa Sharif Mela — Barabanki', hi: 'देवा शरीफ मेला — बाराबंकी' },
      { en: 'Syed Salar Mela — Bahraich', hi: 'सैयद सालार मेला — बहराइच' },
      { en: 'Nauchandi Mela — Meerut', hi: 'नौचंदी मेला — मेरठ' },
      { en: 'Bateshwar Mela — Ballia', hi: 'बटेश्वर मेला — बलिया' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Bateshwar Cattle/Camel Fair is in AGRA! Ballia hosts the famous DADRI Cattle Fair (2nd largest in India after Sonepur)!',
      hi: 'बटेश्वर पशु/ऊँट मेला आगरा में लगता है! बलिया में प्रसिद्ध ददरी पशु मेला (सोनपुर के बाद भारत का दूसरा सबसे बड़ा पशु मेला) आयोजित होता है।',
    },
  },
  {
    id: 'pyq-27',
    year: 'UPPSC 2021',
    layer: 'culture',
    districtIds: ['Sonbhadra', 'Mirzapur', 'Mathura'],
    question: {
      en: '"Karma" is the famous traditional folk dance of which region/district of Uttar Pradesh?',
      hi: '"करमा" उत्तर प्रदेश के किस क्षेत्र या जिले का प्रसिद्ध पारंपरिक लोकनृत्य है?',
    },
    options: [
      { en: 'Braj (Mathura)', hi: 'ब्रज (मथुरा)' },
      { en: 'Sonbhadra & Mirzapur', hi: 'सोनभद्र और मिर्जापुर' },
      { en: 'Bundelkhand (Jhansi)', hi: 'बुंदेलखंड (झांसी)' },
      { en: 'Awadh (Lucknow)', hi: 'अवध (लखनऊ)' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Karma dance = Kharwar tribe of Sonbhadra & Mirzapur! Meanwhile Charkula = Braj (Mathura), Kajri = Mirzapur, Alha = Bundelkhand (Mahoba).',
      hi: 'करमा नृत्य = सोनभद्र और मिर्जापुर की खरवार जनजाति! वहीं चरकुला = ब्रज (मथुरा), कजरी = मिर्जापुर, आल्हा = बुंदेलखंड (महोबा)।',
    },
  },
  {
    id: 'pyq-28',
    year: 'UPPSC 2020',
    layer: 'heritage',
    districtIds: ['Kaushambi', 'Shrawasti', 'Kushinagar', 'Varanasi'],
    question: {
      en: 'Which ancient site in Uttar Pradesh is revered as a famous pilgrimage centre for BOTH Buddhists and Jains (and was capital of Vatsa Mahajanapada)?',
      hi: 'उत्तर प्रदेश का कौन-सा प्राचीन स्थल बौद्ध और जैन दोनों धर्मों का प्रसिद्ध तीर्थ केंद्र (तथा वत्स महाजनपद की राजधानी) था?',
    },
    options: [
      { en: 'Sarnath', hi: 'सारनाथ' },
      { en: 'Kaushambi', hi: 'कौशाम्बी' },
      { en: 'Kushinagar', hi: 'कुशीनगर' },
      { en: 'Sankissa', hi: 'संकिसा' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Kaushambi (Vatsa capital) has Ghoshitarama Monastery (Buddhist) & Prabhasagiri (6th Jain Tirthankar Padmaprabha) — a classic UPPSC History PYQ!',
      hi: 'कौशाम्बी (वत्स राजधानी) में घोषिताराम विहार (बौद्ध) और प्रभासगिरि (6वें जैन तीर्थंकर पद्मप्रभ) दोनों स्थित हैं।',
    },
  },
  {
    id: 'pyq-29',
    year: 'UPPSC 2022',
    layer: 'heritage',
    districtIds: ['Pratapgarh', 'Kanpur Nagar', 'Lalitpur', 'Meerut'],
    question: {
      en: 'From which Mesolithic site in Uttar Pradesh have THREE human skeletons been discovered in a single grave?',
      hi: 'उत्तर प्रदेश के किस मध्यपाषाणकालीन स्थल से एक ही कब्र में तीन मानव कंकाल प्राप्त हुए हैं?',
    },
    options: [
      { en: 'Damdama (Pratapgarh)', hi: 'दमदमा (प्रतापगढ़)' },
      { en: 'Alamgirpur (Meerut)', hi: 'आलमगीरपुर (मेरठ)' },
      { en: 'Koldihwa (Prayagraj)', hi: 'कोल्डीहवा (प्रयागराज)' },
      { en: 'Atranjikhera (Etah)', hi: 'अतरंजीखेड़ा (एटा)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Damdama (Pratapgarh) yielded 3 skeletons in one grave! Mahadaha & Sarai Nahar Rai are also in Pratapgarh. Koldihwa (Prayagraj) = early rice; Alamgirpur (Meerut) = Easternmost IVC.',
      hi: 'दमदमा (प्रतापगढ़) से एक ही कब्र में 3 मानव कंकाल मिले हैं! महदहा और सराय नाहर राय भी प्रतापगढ़ में हैं। कोल्डीहवा = प्रारंभिक धान; आलमगीरपुर = सबसे पूर्वी हड़प्पा स्थल।',
    },
  },
  {
    id: 'pyq-30',
    year: 'UPPSC 2023',
    layer: 'heritage',
    districtIds: ['Sitapur', 'Jaunpur', 'Kasganj', 'Baghpat'],
    question: {
      en: 'Naimisharanya — the sacred forest where 88,000 rishis performed penance and Puranas were recited — is in which district?',
      hi: 'पवित्र तीर्थ "नैमिषारण्य" (88,000 ऋषियों की तपोभूमि एवं पुराण वाचन स्थल) उत्तर प्रदेश के किस जिले में स्थित है?',
    },
    options: [
      { en: 'Ayodhya', hi: 'अयोध्या' },
      { en: 'Sitapur', hi: 'सीतापुर' },
      { en: 'Hardoi', hi: 'हरदोई' },
      { en: 'Barabanki', hi: 'बाराबंकी' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Naimisharanya (Chakratirth & Misrikh) is on the Gomti bank in Sitapur district — also famous as Raja Todar Mal’s birthplace & highest SC population in UP.',
      hi: 'नैमिषारण्य (चक्रतीर्थ व मिश्रिख) सीतापुर जिले में गोमती तट पर स्थित है — यह राजा टोडरमल की जन्मस्थली और सर्वाधिक अनुसूचित जाति जनसंख्या वाला जिला भी है।',
    },
  },
  // CENSUS 2011, TRIBES & ADMINISTRATIVE HQs
  {
    id: 'pyq-31',
    year: 'UPPSC 2023',
    layer: 'census',
    districtIds: ['Gautam Buddha Nagar', 'Shrawasti', 'Kanpur Nagar', 'Jaunpur'],
    question: {
      en: 'According to Census 2011, which districts of UP recorded the HIGHEST and LOWEST overall literacy rates respectively?',
      hi: 'जनगणना 2011 के अनुसार उत्तर प्रदेश में सर्वाधिक और न्यूनतम समग्र साक्षरता दर वाले जिले क्रमशः कौन-से हैं?',
    },
    options: [
      { en: 'Kanpur Nagar & Bahraich', hi: 'कानपुर नगर और बहराइच' },
      { en: 'Gautam Buddha Nagar & Shrawasti', hi: 'गौतम बुद्ध नगर और श्रावस्ती' },
      { en: 'Lucknow & Shrawasti', hi: 'लखनऊ और श्रावस्ती' },
      { en: 'Gautam Buddha Nagar & Balrampur', hi: 'गौतम बुद्ध नगर और बलरामपुर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Highest Overall Literacy = Gautam Buddha Nagar (80.12%), Lowest = Shrawasti (46.74%). Note: Highest FEMALE literacy = Kanpur Nagar (75.05%)!',
      hi: 'सर्वाधिक समग्र साक्षरता = गौतम बुद्ध नगर (80.12%), न्यूनतम = श्रावस्ती (46.74%)। ध्यान दें: सर्वाधिक महिला साक्षरता = कानपुर नगर (75.05%)।',
    },
  },
  {
    id: 'pyq-32',
    year: 'UPPSC 2021',
    layer: 'census',
    districtIds: ['Jaunpur', 'Azamgarh', 'Deoria', 'Gautam Buddha Nagar'],
    question: {
      en: 'Which district of Uttar Pradesh recorded the HIGHEST Sex Ratio (1,024) in Census 2011?',
      hi: 'जनगणना 2011 के अनुसार उत्तर प्रदेश के किस जिले का लिंगानुपात सर्वाधिक (1,024) दर्ज किया गया?',
    },
    options: [
      { en: 'Azamgarh', hi: 'आजमगढ़' },
      { en: 'Deoria', hi: 'देवरिया' },
      { en: 'Jaunpur', hi: 'जौनपुर' },
      { en: 'Pratapgarh', hi: 'प्रतापगढ़' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Top 3 Sex Ratio districts (2011): 1) Jaunpur (1024), 2) Azamgarh (1019), 3) Deoria (1017). Lowest: Gautam Buddha Nagar (851). State average: 912.',
      hi: 'शीर्ष 3 लिंगानुपात जिले (2011): 1. जौनपुर (1,024), 2. आजमगढ़ (1,019), 3. देवरिया (1,017)। न्यूनतम: गौतम बुद्ध नगर (851)। राज्य औसत: 912।',
    },
  },
  {
    id: 'pyq-33',
    year: 'UPPSC 2022',
    layer: 'census',
    districtIds: ['Bijnor', 'Lalitpur', 'Sonbhadra', 'Lakhimpur Kheri'],
    question: {
      en: 'Which of the following Scheduled Tribe – Primary District pairs in Uttar Pradesh is INCORRECTLY matched?',
      hi: 'उत्तर प्रदेश की अनुसूचित जनजाति और उनके प्रमुख जिले का कौन-सा युग्म गलत सुमेलित है?',
    },
    options: [
      { en: 'Buksa (Bhoksa) — Bijnor', hi: 'बुक्सा (भोक्सा) — बिजनौर' },
      { en: 'Saharia — Lalitpur', hi: 'सहरिया — ललितपुर' },
      { en: 'Tharu — Terai (Lakhimpur Kheri / Bahraich)', hi: 'थारू — तराई क्षेत्र (लखीमपुर खीरी / बहराइच)' },
      { en: 'Mahigir — Sonbhadra', hi: 'माहीगीर — सोनभद्र' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Mahigir (a Muslim fishing community notified in UP tribe lists) resides mainly in BIJNOR (Najibabad), NOT Sonbhadra! Sonbhadra has Gond, Kharwar, Baiga, Agariya, Paharia, Chero.',
      hi: 'माहीगीर समुदाय मुख्यतः बिजनौर (नजीबाबाद) में निवास करता है, सोनभद्र में नहीं! सोनभद्र में गोंड, खरवार, बैगा, अगरिया, पहरिया और चेरो जनजातियाँ हैं।',
    },
  },
  {
    id: 'pyq-34',
    year: 'UPPSC 2019',
    layer: 'census',
    districtIds: ['Jalaun', 'Ambedkar Nagar', 'Sant Kabir Nagar', 'Siddharthnagar', 'Kushinagar'],
    question: {
      en: 'Which of the following District – Headquarters pairs is INCORRECTLY matched?',
      hi: 'निम्नलिखित में से कौन-सा जिला – मुख्यालय युग्म गलत सुमेलित है?',
    },
    options: [
      { en: 'Jalaun — Orai', hi: 'जालौन — उरई' },
      { en: 'Sant Kabir Nagar — Khalilabad', hi: 'संत कबीर नगर — खलीलाबाद' },
      { en: 'Siddharthnagar — Padrauna', hi: 'सिद्धार्थनगर — पडरौना' },
      { en: 'Ambedkar Nagar — Akbarpur', hi: 'अंबेडकर नगर — अकबरपुर' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Siddharthnagar’s HQ is NAUGARH! Padrauna is the headquarters of KUSHINAGAR! Classic UPPSC favorite mismatch.',
      hi: 'सिद्धार्थनगर का मुख्यालय नौगढ़ है! पडरौना कुशीनगर जिले का मुख्यालय है।',
    },
  },
  {
    id: 'pyq-35',
    year: 'UPPSC 2024',
    layer: 'census',
    districtIds: ['Sonbhadra', 'Bhadohi', 'Chandauli', 'Pilibhit'],
    question: {
      en: 'As per India State of Forest Report (ISFR), which districts of UP have the HIGHEST and LOWEST Forest Cover percentage respectively?',
      hi: 'भारतीय वन स्थिति रिपोर्ट (आईएसएफआर) के अनुसार उत्तर प्रदेश में सर्वाधिक और न्यूनतम वनावरण प्रतिशत वाले जिले क्रमशः कौन-से हैं?',
    },
    options: [
      { en: 'Lakhimpur Kheri & Hapur', hi: 'लखीमपुर खीरी और हापुड़' },
      { en: 'Sonbhadra & Bhadohi', hi: 'सोनभद्र और भदोही' },
      { en: 'Chandauli & Ghaziabad', hi: 'चंदौली और गाजियाबाद' },
      { en: 'Pilibhit & Baghpat', hi: 'पीलीभीत और बागपत' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Highest Forest Cover (both Area & %): Sonbhadra (~36.8%), followed by Chandauli & Pilibhit. Lowest Forest Cover (both Area & %): Bhadohi (~0.37%)!',
      hi: 'सर्वाधिक वनावरण (क्षेत्रफल एवं प्रतिशत दोनों में): सोनभद्र (लगभग 36.8%), फिर चंदौली व पीलीभीत। न्यूनतम वनावरण: भदोही (लगभग 0.37%)।',
    },
  },
  {
    id: 'pyq-36',
    year: 'UPPSC 2022',
    layer: 'census',
    districtIds: ['Ghaziabad', 'Lalitpur', 'Prayagraj', 'Mahoba', 'Lakhimpur Kheri', 'Hapur'],
    question: {
      en: 'Which pair correctly shows the Highest and Lowest Population Density districts of Uttar Pradesh (Census 2011)?',
      hi: 'जनगणना 2011 के अनुसार उत्तर प्रदेश में सर्वाधिक और न्यूनतम जनसंख्या घनत्व वाले जिलों का सही युग्म कौन-सा है?',
    },
    options: [
      { en: 'Varanasi & Sonbhadra', hi: 'वाराणसी और सोनभद्र' },
      { en: 'Ghaziabad & Lalitpur', hi: 'गाजियाबाद और ललितपुर' },
      { en: 'Prayagraj & Mahoba', hi: 'प्रयागराज और महोबा' },
      { en: 'Lucknow & Chitrakoot', hi: 'लखनऊ और चित्रकूट' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Population Density: Highest = Ghaziabad (3,971), 2nd = Varanasi (2,395), Lowest = Lalitpur (242)! (Prayagraj & Mahoba are Population extremes, NOT density).',
      hi: 'जनसंख्या घनत्व: सर्वाधिक = गाजियाबाद (3,971), दूसरा = वाराणसी (2,395), न्यूनतम = ललितपुर (242)। (प्रयागराज एवं महोबा कुल जनसंख्या के चरम जिले हैं)।',
    },
  },
  // === NEW LAYER: INDUSTRY, CORRIDORS & INFRA ===
  {
    id: 'pyq-37',
    year: 'UPPSC 2023',
    layer: 'industry',
    districtIds: ['Aligarh', 'Agra', 'Jhansi', 'Chitrakoot', 'Kanpur Nagar', 'Lucknow'],
    question: {
      en: 'The Uttar Pradesh Defence Industrial Corridor (UPDIC) comprises 6 nodes. Which of the following districts is NOT one of those 6 nodes?',
      hi: 'उत्तर प्रदेश रक्षा औद्योगिक गलियारा (यूपीडीआईसी) में 6 नोड शामिल हैं। इनमें से कौन-सा जिला इसका नोड नहीं है?',
    },
    options: [
      { en: 'Aligarh', hi: 'अलीगढ़' },
      { en: 'Chitrakoot', hi: 'चित्रकूट' },
      { en: 'Varanasi', hi: 'वाराणसी' },
      { en: 'Jhansi', hi: 'झांसी' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The 6 UPDIC nodes (implemented by UPEIDA) are: Aligarh, Agra, Jhansi, Chitrakoot, Kanpur Nagar, and Lucknow. Varanasi is NOT a Defence Corridor node.',
      hi: 'यूपीडा द्वारा विकसित यूपीडीआईसी के 6 नोड हैं: अलीगढ़, आगरा, झांसी, चित्रकूट, कानपुर नगर और लखनऊ। वाराणसी रक्षा गलियारे का नोड नहीं है।',
    },
  },
  {
    id: 'pyq-38',
    year: 'UPPSC 2024',
    layer: 'industry',
    districtIds: ['Lucknow', 'Hardoi'],
    question: {
      en: 'Where has the Central Government approved UP’s 1,000-acre "PM MITRA" Mega Textile & Apparel Park?',
      hi: 'केंद्र सरकार ने उत्तर प्रदेश के 1,000 एकड़ क्षेत्रफल वाले "पीएम मित्र" मेगा टेक्सटाइल एवं परिधान पार्क की स्थापना कहाँ स्वीकृत की है?',
    },
    options: [
      { en: 'Kanpur Nagar – Unnao border', hi: 'कानपुर नगर – उन्नाव सीमा' },
      { en: 'Lucknow – Hardoi border (Atari)', hi: 'लखनऊ – हरदोई सीमा (अटारी)' },
      { en: 'Varanasi – Bhadohi border', hi: 'वाराणसी – भदोही सीमा' },
      { en: 'Meerut – Baghpat border', hi: 'मेरठ – बागपत सीमा' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'UP’s PM MITRA Mega Textile Park is located at Atari on the Lucknow–Hardoi border (connecting Farm to Fibre, Factory, Fashion & Foreign).',
      hi: 'उत्तर प्रदेश का पीएम मित्र मेगा टेक्सटाइल पार्क लखनऊ–हरदोई सीमा पर अटारी में स्थित है।',
    },
  },
  {
    id: 'pyq-39',
    year: 'RO/ARO 2023',
    layer: 'industry',
    districtIds: ['Lalitpur', 'Gautam Buddha Nagar', 'Unnao', 'Auraiya'],
    question: {
      en: 'Which Industrial Park – District pair in Uttar Pradesh is INCORRECTLY matched?',
      hi: 'उत्तर प्रदेश में निम्नलिखित औद्योगिक पार्क – जिला युग्मों में से कौन-सा गलत सुमेलित है?',
    },
    options: [
      { en: 'Bulk Drug Pharma Park — Lalitpur', hi: 'बल्क ड्रग फार्मा पार्क — ललितपुर' },
      { en: 'Medical Device & Toy Park — Gautam Buddha Nagar', hi: 'मेडिकल डिवाइस एवं टॉय पार्क — गौतम बुद्ध नगर' },
      { en: 'Banthar Leather Technology Park — Unnao', hi: 'बंथर चर्म प्रौद्योगिकी पार्क — उन्नाव' },
      { en: 'Plastic City — Varanasi', hi: 'प्लास्टिक सिटी — वाराणसी' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Plastic City is at Dibiyapur (AURAIYA) & Gorakhpur (GIDA Plastic Park) — NOT Varanasi! Lalitpur = Bulk Drug Park; Unnao = Banthar Leather Park; Jewar (GB Nagar) = Medical Device & Toy Park.',
      hi: 'प्लास्टिक सिटी दिबियापुर (औरैया) और गोरखपुर (गीडा प्लास्टिक पार्क) में है, वाराणसी में नहीं! ललितपुर = बल्क ड्रग पार्क; उन्नाव = बंथर लेदर पार्क; जेवर = मेडिकल एवं टॉय पार्क।',
    },
  },
  {
    id: 'pyq-40',
    year: 'UPPSC 2022',
    layer: 'industry',
    districtIds: ['Amethi', 'Rae Bareli', 'Varanasi', 'Mathura'],
    question: {
      en: 'Match the major PSU / Factory: Where is the Indo-Russian AK-203 Assault Rifle manufacturing facility located in UP?',
      hi: 'उत्तर प्रदेश में भारत–रूस संयुक्त एके-203 असॉल्ट राइफल निर्माण संयंत्र किस जिले में स्थित है?',
    },
    options: [
      { en: 'Korwa (Amethi)', hi: 'कोरवा (अमेठी)' },
      { en: 'Lalganj (Rae Bareli)', hi: 'लालगंज (रायबरेली)' },
      { en: 'Maruadih (Varanasi)', hi: 'मड़ुआडीह (वाराणसी)' },
      { en: 'Naini (Prayagraj)', hi: 'नैनी (प्रयागराज)' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'AK-203 rifles are manufactured at Korwa (Amethi). Lalganj (Rae Bareli) = Modern Coach Factory; Maruadih (Varanasi) = Banaras Locomotive Works (BLW).',
      hi: 'एके-203 राइफलों का निर्माण कोरवा (अमेठी) में होता है। लालगंज (रायबरेली) = मॉडर्न कोच फैक्ट्री; मड़ुआडीह (वाराणसी) = बनारस लोकोमोटिव वर्क्स (बीएलडब्ल्यू)।',
    },
  },
  {
    id: 'pyq-41',
    year: 'UPPSC 2024',
    layer: 'industry',
    districtIds: ['Meerut', 'Prayagraj', 'Shahjahanpur'],
    question: {
      en: 'The 594-km Ganga Expressway (passing through 12 UP districts, with a 3.5-km fighter airstrip in Shahjahanpur) connects which two terminals?',
      hi: '594 किमी लंबा गंगा एक्सप्रेसवे (12 जिलों से गुजरता हुआ, शाहजहांपुर में 3.5 किमी हवाई पट्टी सहित) किन दो नगरों को जोड़ता है?',
    },
    options: [
      { en: 'Ghaziabad to Varanasi', hi: 'गाजियाबाद से वाराणसी' },
      { en: 'Meerut to Prayagraj', hi: 'मेरठ से प्रयागराज' },
      { en: 'Saharanpur to Ballia', hi: 'सहारनपुर से बलिया' },
      { en: 'Noida to Kanpur', hi: 'नोएडा से कानपुर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Ganga Expressway runs 594 km from Bijoli (Meerut) to Judapur Dandu (Prayagraj) across 12 districts (with an emergency airstrip in Shahjahanpur).',
      hi: 'गंगा एक्सप्रेसवे मेरठ (बिजौली) से प्रयागराज (जूड़ापुर दांदू) तक 12 जिलों से होकर 594 किमी लंबा है (शाहजहांपुर में आपातकालीन हवाई पट्टी)।',
    },
  },
  {
    id: 'pyq-42',
    year: 'UPPSC 2024',
    layer: 'industry',
    districtIds: ['Lucknow', 'Varanasi', 'Kushinagar', 'Ayodhya', 'Gautam Buddha Nagar'],
    question: {
      en: 'Uttar Pradesh leads India with 5 International Airports. Which of the following cities does NOT host one of UP’s 5 International Airports?',
      hi: 'उत्तर प्रदेश 5 अंतरराष्ट्रीय हवाई अड्डों के साथ देश में अग्रणी राज्य है। निम्नलिखित में से किस शहर में अंतरराष्ट्रीय हवाई अड्डा नहीं है?',
    },
    options: [
      { en: 'Ayodhya (Maharishi Valmiki)', hi: 'अयोध्या (महर्षि वाल्मीकि)' },
      { en: 'Kushinagar', hi: 'कुशीनगर' },
      { en: 'Jewar (Gautam Buddha Nagar)', hi: 'जेवर (गौतम बुद्ध नगर)' },
      { en: 'Gorakhpur', hi: 'गोरखपुर' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'UP’s 5 International Airports are: Lucknow (CCS), Varanasi (LBS), Kushinagar, Ayodhya (Maharishi Valmiki), and Noida Intl Airport (Jewar). Gorakhpur is a domestic civil enclave.',
      hi: 'उत्तर प्रदेश के 5 अंतरराष्ट्रीय हवाई अड्डे: लखनऊ (चौधरी चरण सिंह), वाराणसी (लाल बहादुर शास्त्री), कुशीनगर, अयोध्या (महर्षि वाल्मीकि) और नोएडा (जेवर)। गोरखपुर घरेलू हवाई अड्डा है।',
    },
  },
  // === NEW LAYER: ODO CUISINE (ODOC 2026) ===
  {
    id: 'pyq-43',
    year: 'ODOC 2026',
    layer: 'odoc',
    districtIds: ['Lucknow', 'Agra', 'Varanasi'],
    question: {
      en: 'Which statements about UP’s "One District, One Cuisine" (ODOC / Ek Janpad Ek Vyanjan) scheme are correct? (1) Launched on UP Day (Jan 24, 2026) (2) Covers strictly vegetarian traditional foods (3) Provides up to ₹50 lakh margin-money financing assistance.',
      hi: 'उत्तर प्रदेश की "एक जनपद एक व्यंजन" (ओडीओसी) योजना के बारे में कौन-से कथन सही हैं? (1) 24 जनवरी 2026 उत्तर प्रदेश दिवस पर प्रारंभ (2) केवल पारंपरिक शाकाहारी व्यंजन शामिल (3) ₹50 लाख तक मार्जिन-मनी वित्तीय सहायता।',
    },
    options: [
      { en: '1 and 2 only', hi: 'केवल 1 और 2' },
      { en: '2 and 3 only', hi: 'केवल 2 और 3' },
      { en: '1 and 3 only', hi: 'केवल 1 और 3' },
      { en: '1, 2 and 3 all', hi: '1, 2 और 3 सभी' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'All 3 statements are correct! Launched on UP Day (24 Jan 2026), ODOC maps 200+ strictly vegetarian regional dishes across 75 districts with financing assistance up to ₹50 lakh.',
      hi: 'तीनों कथन सही हैं! 24 जनवरी 2026 (उत्तर प्रदेश दिवस) को प्रारंभ ओडीओसी में सभी 75 जिलों के 200+ पारंपरिक शाकाहारी व्यंजन और ₹50 लाख तक की वित्तीय सहायता शामिल है।',
    },
  },
  {
    id: 'pyq-44',
    year: 'ODOC 2026',
    layer: 'odoc',
    districtIds: ['Varanasi', 'Jaunpur', 'Meerut', 'Barabanki'],
    question: {
      en: 'Which GI-tagged tricolor sweet of Varanasi — linked symbolically to the 1942 Quit India Movement — is a flagship highlight under ODOC 2026?',
      hi: 'वाराणसी की कौन-सी जीआई-टैग प्राप्त तिरंगी मिठाई (जो 1942 के भारत छोड़ो आंदोलन से प्रतीकात्मक रूप से जुड़ी थी) ओडीओसी 2026 का प्रमुख आकर्षण है?',
    },
    options: [
      { en: 'Chandrakala', hi: 'चंद्रकला' },
      { en: 'Banarasi Tirangi Barfi', hi: 'बनारसी तिरंगी बर्फी' },
      { en: 'Jaunpur Imarti', hi: 'जौनपुर इमरती' },
      { en: 'Sandila Laddu', hi: 'संडीला लड्डू' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Banarasi Tirangi Barfi (GI-tagged, Varanasi) used saffron, khoya & pistachio layers as a patriotic symbol during the freedom movement. Barabanki = Chandrakala; Jaunpur = Imarti (GI); Hardoi = Sandila Laddu.',
      hi: 'बनारसी तिरंगी बर्फी (जीआई, वाराणसी) स्वतंत्रता आंदोलन के दौरान केसर, खोया और पिस्ता की परतों के साथ देशभक्ति का प्रतीक थी। बाराबंकी = चंद्रकला; जौनपुर = इमरती (जीआई); हरदोई = संडीला लड्डू।',
    },
  },
  {
    id: 'pyq-45',
    year: 'ODOC 2026',
    layer: 'odoc',
    districtIds: ['Banda', 'Barabanki', 'Lalitpur', 'Baghpat'],
    question: {
      en: 'Which of the following ODOC 2026 Signature Sweet – District pairs is INCORRECTLY matched?',
      hi: 'ओडीओसी 2026 के अंतर्गत निम्नलिखित मिठाई – जिला युग्मों में से कौन-सा गलत सुमेलित है?',
    },
    options: [
      { en: 'Sohan Halwa — Banda', hi: 'सोहन हलवा — बांदा' },
      { en: 'Chandrakala — Barabanki', hi: 'चंद्रकला — बाराबंकी' },
      { en: 'Doodh ka Halwa — Lalitpur', hi: 'दूध का हलवा — ललितपुर' },
      { en: 'Ghewar — Ballia', hi: 'घेवर — बलिया' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Ghewar is the signature ODOC sweet of BAGHPAT (western UP)! Ballia is designated for THEKUA & Baati-Chokha under ODOC 2026.',
      hi: 'घेवर बागपत (पश्चिमी उत्तर प्रदेश) का प्रमुख ओडीओसी व्यंजन है! बलिया को ओडीओसी 2026 के तहत ठेकुआ और बाटी-चोखा के लिए चुना गया है।',
    },
  },
  {
    id: 'pyq-46',
    year: 'ODOC 2026',
    layer: 'odoc',
    districtIds: ['Jaunpur', 'Meerut', 'Azamgarh', 'Kushinagar'],
    question: {
      en: 'Match the official ODOC / GI culinary specialty: Which district is famous for GI-tagged "Imarti" made from fermented urad dal batter in desi ghee?',
      hi: 'देसी घी में उड़द दाल के घोल से बनने वाली जीआई-टैग प्राप्त "इमरती" किस जिले की विशिष्ट पहचान है?',
    },
    options: [
      { en: 'Azamgarh', hi: 'आजमगढ़' },
      { en: 'Jaunpur', hi: 'जौनपुर' },
      { en: 'Kushinagar', hi: 'कुशीनगर' },
      { en: 'Shrawasti', hi: 'श्रावस्ती' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Jaunpur Imarti holds an official GI tag and ODOC status! Meanwhile Azamgarh = Gulgula & Launglata, Kushinagar = Lal Khurma.',
      hi: 'जौनपुर इमरती को आधिकारिक जीआई टैग और ओडीओसी दर्जा प्राप्त है! आजमगढ़ = गुलगुला एवं लौंगलता, कुशीनगर = लाल खुरमा।',
    },
  },
  {
    id: 'pyq-47',
    year: 'ODOC 2026',
    layer: 'odoc',
    districtIds: ['Lucknow', 'Hardoi', 'Hathras', 'Meerut'],
    question: {
      en: 'Which winter morning delicacy of Lucknow — whipped airy saffron milk foam topped with silver warq — features alongside Tokri Chaat under ODOC?',
      hi: 'लखनऊ का कौन-सा शीतकालीन पारंपरिक व्यंजन (केसर-दूध का झाग और चांदी का वर्क) ओडीओसी के तहत टोकरी चाट के साथ शामिल है?',
    },
    options: [
      { en: 'Makhan Malai (Nimish)', hi: 'मक्खन मलाई (निमिष)' },
      { en: 'Gajak', hi: 'गजक' },
      { en: 'Petha', hi: 'पेठा' },
      { en: 'Lal Khurma', hi: 'लाल खुरमा' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Makhan Malai (known as Nimish in Kanpur/Lucknow and Malaiyo in Varanasi) is Lucknow’s signature winter ODOC sweet. Meerut = Gajak (GI); Agra = Petha (GI).',
      hi: 'मक्खन मलाई (लखनऊ/कानपुर में निमिष तथा वाराणसी में मलइयो) लखनऊ का प्रमुख शीतकालीन ओडीओसी व्यंजन है। मेरठ = गजक (जीआई); आगरा = पेठा (जीआई)।',
    },
  },
  {
    id: 'pyq-48',
    year: 'ODOC 2026',
    layer: 'odoc',
    districtIds: ['Prayagraj', 'Hardoi', 'Ballia', 'Muzaffarnagar'],
    question: {
      en: 'Under ODOC & GI heritage, "Sandila Laddu" (famous clay-pot besan laddu) and "Dehati Rasgulla" belong respectively to which districts?',
      hi: 'ओडीओसी और जीआई विरासत के अंतर्गत "संडीला लड्डू" और "देहाती रसगुल्ला" क्रमशः किन जिलों की प्रमुख खाद्य पहचान हैं?',
    },
    options: [
      { en: 'Hardoi & Prayagraj', hi: 'हरदोई और प्रयागराज' },
      { en: 'Unnao & Varanasi', hi: 'उन्नाव और वाराणसी' },
      { en: 'Sitapur & Kanpur Nagar', hi: 'सीतापुर और कानपुर नगर' },
      { en: 'Barabanki & Ayodhya', hi: 'बाराबंकी और अयोध्या' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Sandila (Hardoi) is famous for Sandila Laddu, and Prayagraj is celebrated for hot syrupy Dehati Rasgulla & Surkha Guava (UP’s 1st GI)!',
      hi: 'संडीला लड्डू हरदोई से तथा देहाती रसगुल्ला और सुर्खा अमरूद (उत्तर प्रदेश का प्रथम जीआई) प्रयागराज से संबंधित हैं।',
    },
  },
  // === NEW LAYER: CULTURE (GHARANAS, FOLK ARTS, MELAS & SAHITYA) ===
  {
    id: 'pyq-49',
    year: 'UPPSC 2022',
    layer: 'culture',
    districtIds: ['Shamli', 'Lucknow', 'Varanasi', 'Rampur'],
    question: {
      en: 'The illustrious "Kirana Gharana" of Hindustani classical vocal music (Ustad Abdul Karim Khan, Pt. Bhimsen Joshi, Gangubai Hangal) originates from Kairana in which district?',
      hi: 'हिंदुस्तानी शास्त्रीय गायन का प्रसिद्ध "किराना घराना" (उस्ताद अब्दुल करीम खां, पं. भीमसेन जोशी, गंगूबाई हंगल) किस जिले के कैराना से संबंधित है?',
    },
    options: [
      { en: 'Muzaffarnagar', hi: 'मुजफ्फरनगर' },
      { en: 'Shamli', hi: 'शामली' },
      { en: 'Saharanpur', hi: 'सहारनपुर' },
      { en: 'Rampur', hi: 'रामपुर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Kairana (formerly in Muzaffarnagar, since 2011 in SHAMLI district) is the birthplace of the Kirana Gharana! Shamli is also UP’s westernmost district.',
      hi: 'कैराना (पूर्व में मुजफ्फरनगर, वर्ष 2011 से शामली जिले में) किराना घराने का उद्गम स्थल है। शामली उत्तर प्रदेश का सबसे पश्चिमी जिला भी है।',
    },
  },
  {
    id: 'pyq-50',
    year: 'UPPSC 2023',
    layer: 'culture',
    districtIds: ['Mathura', 'Jhansi', 'Azamgarh', 'Ayodhya'],
    question: {
      en: 'Which of the following Folk Dance – Cultural Region pairs of Uttar Pradesh is INCORRECTLY matched?',
      hi: 'उत्तर प्रदेश के लोकनृत्य – सांस्कृतिक क्षेत्र युग्मों में से कौन-सा गलत सुमेलित है?',
    },
    options: [
      { en: 'Charkula (108-lamp wheel dance) — Braj (Mathura)', hi: 'चरकुला (108 दीपों का नृत्य) — ब्रज (मथुरा)' },
      { en: 'Rai & Pai Danda — Bundelkhand', hi: 'राई एवं पाई डंडा — बुंदेलखंड' },
      { en: 'Dhobia & Natwari — Purvanchal', hi: 'धोबिया एवं नटवरी — पूर्वांचल' },
      { en: 'Jogini — Western Rohilkhand', hi: 'जोगिनी — पश्चिमी रुहेलखंड' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Jogini is a traditional folk dance of AWADH (especially Ayodhya during Ram Navami)! Charkula = Braj; Rai/Pai Danda = Bundelkhand; Dhobia/Natwari = Purvanchal.',
      hi: 'जोगिनी अवध क्षेत्र (विशेषतः अयोध्या में रामनवमी पर) का लोकनृत्य है, रुहेलखंड का नहीं! चरकुला = ब्रज; राई/पाई डंडा = बुंदेलखंड; धोबिया/नटवरी = पूर्वांचल।',
    },
  },
  {
    id: 'pyq-51',
    year: 'UPPSC 2021',
    layer: 'culture',
    districtIds: ['Kasganj', 'Farrukhabad', 'Jhansi', 'Basti'],
    question: {
      en: 'Which of the following Literary Giant – Birthplace District pairs is INCORRECTLY matched?',
      hi: 'निम्नलिखित साहित्यकार – जन्मस्थान जिला युग्मों में से कौन-सा गलत सुमेलित है?',
    },
    options: [
      { en: 'Amir Khusrau — Patiyali (Kasganj)', hi: 'अमीर खुसरो — पटियाली (कासगंज)' },
      { en: 'Maithili Sharan Gupt — Chirgaon (Jhansi)', hi: 'मैथिलीशरण गुप्त — चिरगांव (झांसी)' },
      { en: 'Acharya Ramchandra Shukla — Agona (Basti)', hi: 'आचार्य रामचंद्र शुक्ल — अगोना (बस्ती)' },
      { en: 'Mahadevi Verma — Varanasi', hi: 'महादेवी वर्मा — वाराणसी' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Mahadevi Verma ("Modern Meera") was born in FARRUKHABAD (1907)! Varanasi is the birthplace of Munshi Premchand (Lamhi), Jaishankar Prasad & Bhartendu Harishchandra.',
      hi: 'महादेवी वर्मा ("आधुनिक मीरा") का जन्म फर्रुखाबाद (1907) में हुआ था! वाराणसी मुंशी प्रेमचंद (लमही), जयशंकर प्रसाद और भारतेंदु हरिश्चंद्र की जन्मस्थली है।',
    },
  },
  {
    id: 'pyq-52',
    year: 'RO/ARO 2023',
    layer: 'culture',
    districtIds: ['Mathura', 'Pilibhit', 'Hapur', 'Budaun'],
    question: {
      en: 'In Uttar Pradesh, which two districts record the MAXIMUM and MINIMUM number of fairs (Melas) annually respectively?',
      hi: 'उत्तर प्रदेश में प्रतिवर्ष सर्वाधिक और न्यूनतम मेले क्रमशः किन जिलों में आयोजित होते हैं?',
    },
    options: [
      { en: 'Prayagraj & Shrawasti', hi: 'प्रयागराज और श्रावस्ती' },
      { en: 'Mathura & Pilibhit', hi: 'मथुरा और पीलीभीत' },
      { en: 'Varanasi & Mahoba', hi: 'वाराणसी और महोबा' },
      { en: 'Agra & Lalitpur', hi: 'आगरा और ललितपुर' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Mathura hosts the maximum fairs in UP (~86/year), followed by Kanpur & Hamirpur; Pilibhit records the minimum fairs!',
      hi: 'उत्तर प्रदेश में सर्वाधिक मेले मथुरा (लगभग 86/वर्ष) में तथा न्यूनतम मेले पीलीभीत में लगते हैं।',
    },
  },
  {
    id: 'pyq-53',
    year: 'UPPSC 2020',
    layer: 'culture',
    districtIds: ['Hathras', 'Kanpur Nagar', 'Etawah', 'Mirzapur'],
    question: {
      en: 'In UP’s traditional folk theatre, "Nautanki" has two celebrated regional gharanas/styles. Which pair represents those two styles?',
      hi: 'उत्तर प्रदेश के पारंपरिक लोकनाट्य "नौटंकी" की दो प्रसिद्ध क्षेत्रीय शैलियाँ या घराने किन नगरों से जुड़े हैं?',
    },
    options: [
      { en: 'Agra & Mathura', hi: 'आगरा और मथुरा' },
      { en: 'Hathras & Kanpur', hi: 'हाथरस और कानपुर' },
      { en: 'Lucknow & Varanasi', hi: 'लखनऊ और वाराणसी' },
      { en: 'Jhansi & Banda', hi: 'झांसी और बांदा' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Hathras Style (Natharam Sharma Gaur) and Kanpur Style (Sri Krishna Pahalwan) are the two classic schools of UP Nautanki!',
      hi: 'हाथरस शैली (नथाराम शर्मा गौड़) और कानपुर शैली (श्रीकृष्ण पहलवान) उत्तर प्रदेश की नौटंकी के दो प्रमुख घराने हैं।',
    },
  },
  {
    id: 'pyq-54',
    year: 'UPPSC 2022',
    layer: 'culture',
    districtIds: ['Etawah', 'Varanasi', 'Lucknow', 'Azamgarh'],
    question: {
      en: 'The Imdadkhani Gharana — celebrated globally for Sitar and Surbahar (Ustad Vilayat Khan) — is associated with which district of UP?',
      hi: 'सितार एवं सुरबहार के लिए विश्व प्रसिद्ध "इमदादखानी घराना" (उस्ताद विलायत खां) उत्तर प्रदेश के किस जिले से संबंधित है?',
    },
    options: [
      { en: 'Etawah', hi: 'इटावा' },
      { en: 'Rampur', hi: 'रामपुर' },
      { en: 'Shahjahanpur', hi: 'शाहजहांपुर' },
      { en: 'Lucknow', hi: 'लखनऊ' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Imdadkhani Gharana is also known as the ETAWAH Gharana (founded by Ustad Imdad Khan in Etawah)!',
      hi: 'इमदादखानी घराने को इटावा घराना भी कहा जाता है (संस्थापक उस्ताद इमदाद खां, इटावा)।',
    },
  },
  // === NEW HERITAGE: 1857 REVOLT, FREEDOM STRUGGLE & MAHAJANAPADAS ===
  {
    id: 'pyq-55',
    year: 'UPPSC 2023',
    layer: 'heritage',
    districtIds: ['Prayagraj', 'Ayodhya', 'Bareilly', 'Lucknow'],
    question: {
      en: 'Which of the following 1857 Revolt Leaders – Centre pairs is INCORRECTLY matched?',
      hi: '1857 के विद्रोह के नायक – केंद्र युग्मों में से कौन-सा गलत सुमेलित है?',
    },
    options: [
      { en: 'Maulvi Liyaqat Ali — Allahabad (Prayagraj)', hi: 'मौलवी लियाकत अली — प्रयागराज' },
      { en: 'Khan Bahadur Khan — Bareilly', hi: 'खान बहादुर खान — बरेली' },
      { en: 'Maulvi Ahmadullah Shah — Faizabad (Ayodhya)', hi: 'मौलवी अहमदुल्ला शाह — फैजाबाद (अयोध्या)' },
      { en: 'Begum Hazrat Mahal — Kanpur', hi: 'बेगम हजरत महल — कानपुर' },
    ],
    correctIndex: 3,
    explanation: {
      en: 'Begum Hazrat Mahal led the 1857 uprising in LUCKNOW (with son Birjis Qadr)! Kanpur was led by Nana Saheb, Tatya Tope & Azimullah Khan.',
      hi: 'बेगम हजरत महल ने लखनऊ में 1857 की क्रांति का नेतृत्व किया था! कानपुर में नाना साहेब, तात्या टोपे और अजीमुल्ला खां ने नेतृत्व किया।',
    },
  },
  {
    id: 'pyq-56',
    year: 'UPPSC 2022',
    layer: 'heritage',
    districtIds: ['Ballia', 'Gorakhpur', 'Shahjahanpur', 'Meerut'],
    question: {
      en: 'During the 1942 Quit India Movement, who established the FIRST Parallel Government (Pratiya Sarkar) in Uttar Pradesh at Ballia?',
      hi: '1942 के भारत छोड़ो आंदोलन के दौरान बलिया में उत्तर प्रदेश की पहली समानांतर सरकार की स्थापना किसने की थी?',
    },
    options: [
      { en: 'Chittu Pandey', hi: 'चित्तू पांडे' },
      { en: 'Ram Prasad Bismil', hi: 'राम प्रसाद बिस्मिल' },
      { en: 'Raja Mahendra Pratap', hi: 'राजा महेंद्र प्रताप' },
      { en: 'Govind Ballabh Pant', hi: 'गोविंद बल्लभ पंत' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Sher-e-Ballia Chittu Pandey led the August 1942 parallel government in Ballia — earning it the title "Baghi Ballia"!',
      hi: '"शेर-ए-बलिया" चित्तू पांडे ने अगस्त 1942 में बलिया में पहली समानांतर सरकार स्थापित की थी — जिससे इसे "बागी बलिया" की उपाधि मिली।',
    },
  },
  {
    id: 'pyq-57',
    year: 'UPPSC 2021',
    layer: 'heritage',
    districtIds: ['Bareilly', 'Farrukhabad', 'Mathura', 'Kushinagar'],
    question: {
      en: 'Out of the 16 Mahajanapadas of ancient India, EIGHT lay in modern UP. Match the Northern and Southern capitals of Panchala Mahajanapada:',
      hi: 'प्राचीन भारत के 16 महाजनपदों में से 8 आधुनिक उत्तर प्रदेश में थे। उत्तरी और दक्षिणी पांचाल की राजधानियाँ क्रमशः थीं:',
    },
    options: [
      { en: 'Ahichchhatra (Bareilly) & Kampilya (Farrukhabad)', hi: 'अहिच्छत्र (बरेली) और कांपिल्य (फर्रुखाबाद)' },
      { en: 'Shravasti & Kushinara', hi: 'श्रावस्ती और कुशीनारा' },
      { en: 'Kaushambi & Suktimati', hi: 'कौशाम्बी और सुक्तिमती' },
      { en: 'Indraprastha & Mathura', hi: 'इंद्रप्रस्थ और मथुरा' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'North Panchala = Ahichchhatra (Aonla, Bareilly); South Panchala = Kampilya / Kampil (Farrukhabad)! Both are classic UPPSC Ancient History PYQs.',
      hi: 'उत्तरी पांचाल = अहिच्छत्र (आंवला, बरेली) तथा दक्षिणी पांचाल = कांपिल्य/कंपिल (फर्रुखाबाद)।',
    },
  },
  {
    id: 'pyq-58',
    year: 'UPPSC 2023',
    layer: 'heritage',
    districtIds: ['Lucknow', 'Shahjahanpur', 'Gorakhpur', 'Prayagraj'],
    question: {
      en: 'Arrange the following UP Revolutionary Freedom Struggle events in chronological order: (1) Chauri Chaura (2) HRA founded in Kanpur (3) Kakori Train Action (4) Azad martyrdom at Alfred Park.',
      hi: 'उत्तर प्रदेश के क्रांतिकारी स्वतंत्रता संग्राम की निम्नलिखित घटनाओं को सही कालक्रम में व्यवस्थित करें: (1) चौरी-चौरा (2) कानपुर में एचआरए की स्थापना (3) काकोरी ट्रेन एक्शन (4) अल्फ्रेड पार्क में आजाद की शहादत।',
    },
    options: [
      { en: '1 — 2 — 3 — 4', hi: '1 — 2 — 3 — 4' },
      { en: '2 — 1 — 3 — 4', hi: '2 — 1 — 3 — 4' },
      { en: '1 — 3 — 2 — 4', hi: '1 — 3 — 2 — 4' },
      { en: '2 — 3 — 1 — 4', hi: '2 — 3 — 1 — 4' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Exact dates: Chauri Chaura (4 Feb 1922, Gorakhpur) → HRA founded (Oct 1924, Kanpur) → Kakori Train Action (9 Aug 1925, Lucknow) → Chandra Shekhar Azad (27 Feb 1931, Prayagraj).',
      hi: 'सही तिथियाँ: चौरी-चौरा (4 फरवरी 1922, गोरखपुर) → एचआरए स्थापना (अक्टूबर 1924, कानपुर) → काकोरी ट्रेन एक्शन (9 अगस्त 1925, लखनऊ) → चंद्रशेखर आजाद शहादत (27 फरवरी 1931, प्रयागराज)।',
    },
  },
  {
    id: 'pyq-59',
    year: 'RO/ARO 2023',
    layer: 'heritage',
    districtIds: ['Lalitpur', 'Kanpur Nagar', 'Ghazipur', 'Varanasi'],
    question: {
      en: 'Which Gupta-era architectural landmark in UP is recognized as the earliest surviving "Panchayatan" style stone temple with a Shikhara in North India?',
      hi: 'उत्तर भारत में शिखर युक्त "पंचायतन" शैली का प्राचीनतम गुप्तकालीन पाषाण मंदिर उत्तर प्रदेश में कहाँ स्थित है?',
    },
    options: [
      { en: 'Bhitargaon Brick Temple (Kanpur Nagar)', hi: 'भीतरगांव ईंट मंदिर (कानपुर नगर)' },
      { en: 'Dashavatara Temple, Deogarh (Lalitpur)', hi: 'दशावतार मंदिर, देवगढ़ (ललितपुर)' },
      { en: 'Bhitari Temple (Ghazipur)', hi: 'भीतरी मंदिर (गाजीपुर)' },
      { en: 'Dhamek Stupa (Varanasi)', hi: 'धमेख स्तूप (वाराणसी)' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Dashavatara Temple at Deogarh (Lalitpur, Betwa bank) is the classic stone Panchayatan temple; Bhitargaon (Kanpur Nagar) is the oldest surviving Gupta BRICK temple!',
      hi: 'देवगढ़ (ललितपुर) का दशावतार मंदिर पंचायतन शैली का पाषाण मंदिर है, जबकि भीतरगांव (कानपुर नगर) गुप्तकाल का प्राचीनतम ईंट निर्मित मंदिर है।',
    },
  },
  {
    id: 'pyq-60',
    year: 'UPPSC 2024',
    layer: 'minerals',
    districtIds: ['Mirzapur', 'Prayagraj', 'Sonbhadra'],
    question: {
      en: 'India’s Standard Time Meridian (82°30′E) passes through which region of Uttar Pradesh?',
      hi: 'भारत की मानक समय रेखा (82°30′ पूर्वी देशांतर) उत्तर प्रदेश के किस क्षेत्र से होकर गुजरती है?',
    },
    options: [
      { en: 'Mirzapur / Naini (Prayagraj)', hi: 'मिर्जापुर / नैनी (प्रयागराज)' },
      { en: 'Lucknow / Barabanki', hi: 'लखनऊ / बाराबंकी' },
      { en: 'Varanasi / Ghazipur', hi: 'वाराणसी / गाजीपुर' },
      { en: 'Jhansi / Lalitpur', hi: 'झांसी / ललितपुर' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The 82°30′E IST longitude passes geometrically right through Mirzapur (Vindhyachal Amravati Chauraha) and is officially referenced at Naini (Prayagraj)!',
      hi: '82°30′ पूर्वी देशांतर रेखा मिर्जापुर (विंध्याचल अमरावती चौराहा) से होकर गुजरती है और इसका आधिकारिक संदर्भ नैनी (प्रयागराज) से लिया जाता है।',
    },
  },
];

// === 15 SIGNATURE UPPSC 4x4 MATCH LIST-I & LIST-II ARENA SETS ===
export const MATCH_QUESTIONS: MatchQuestion[] = [
  {
    id: 'match-odoc-1',
    year: 'ODOC 2026 Special',
    layer: 'odoc',
    title: { en: 'Match List-I (ODOC Signature Cuisine) with List-II (District)', hi: 'सूची-1 (ओडीओसी प्रमुख व्यंजन) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Cuisine)', hi: 'सूची-1 (व्यंजन)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Tirangi Barfi (GI)', hi: 'तिरंगी बर्फी (जीआई)' }, right: { en: 'Varanasi', hi: 'वाराणसी' }, districtId: 'Varanasi' },
      { left: { en: 'Jaunpur Imarti (GI)', hi: 'जौनपुर इमरती (जीआई)' }, right: { en: 'Jaunpur', hi: 'जौनपुर' }, districtId: 'Jaunpur' },
      { left: { en: 'Chandrakala', hi: 'चंद्रकला' }, right: { en: 'Barabanki', hi: 'बाराबंकी' }, districtId: 'Barabanki' },
      { left: { en: 'Sohan Halwa', hi: 'सोहन हलवा' }, right: { en: 'Banda', hi: 'बांदा' }, districtId: 'Banda' },
    ],
    explanation: {
      en: 'All four are headline entries under UP’s Jan 24, 2026 ODOC scheme: Varanasi (Tirangi Barfi GI), Jaunpur (Imarti GI), Barabanki (Chandrakala), Banda (Sohan Halwa).',
      hi: '24 जनवरी 2026 की ओडीओसी योजना के प्रमुख व्यंजन: वाराणसी (तिरंगी बर्फी जीआई), जौनपुर (इमरती जीआई), बाराबंकी (चंद्रकला), बांदा (सोहन हलवा)।',
    },
  },
  {
    id: 'match-odoc-2',
    year: 'ODOC 2026 Special',
    layer: 'odoc',
    title: { en: 'Match List-I (Culinary Specialty) with List-II (District)', hi: 'सूची-1 (विशिष्ट खाद्य व्यंजन) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Dish)', hi: 'सूची-1 (व्यंजन)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Gajak & Rewari (GI)', hi: 'गजक एवं रेवड़ी (जीआई)' }, right: { en: 'Meerut', hi: 'मेरठ' }, districtId: 'Meerut' },
      { left: { en: 'Makhan Malai & Tokri Chaat', hi: 'मक्खन मलाई एवं टोकरी चाट' }, right: { en: 'Lucknow', hi: 'लखनऊ' }, districtId: 'Lucknow' },
      { left: { en: 'Gulgula & Launglata', hi: 'गुलगुला एवं लौंगलता' }, right: { en: 'Azamgarh', hi: 'आजमगढ़' }, districtId: 'Azamgarh' },
      { left: { en: 'Thekua & Baati-Chokha', hi: 'ठेकुआ एवं बाटी-चोखा' }, right: { en: 'Ballia', hi: 'बलिया' }, districtId: 'Ballia' },
    ],
    explanation: {
      en: 'Meerut (GI Gajak), Lucknow (Makhan Malai), Azamgarh (Gulgula), and Ballia (Thekua & Baati-Chokha) represent UP’s West-to-East ODOC food trail.',
      hi: 'मेरठ (गजक जीआई), लखनऊ (मक्खन मलाई), आजमगढ़ (गुलगुला) और बलिया (ठेकुआ एवं बाटी-चोखा) ओडीओसी 2026 के प्रमुख स्तंभ हैं।',
    },
  },
  {
    id: 'match-industry-1',
    year: 'UPPSC Prelims Pattern',
    layer: 'industry',
    title: { en: 'Match List-I (Special Industrial Park / Facility) with List-II (District)', hi: 'सूची-1 (विशेष औद्योगिक पार्क / केंद्र) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Park / Facility)', hi: 'सूची-1 (पार्क / केंद्र)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Bulk Drug Pharma Park', hi: 'बल्क ड्रग फार्मा पार्क' }, right: { en: 'Lalitpur', hi: 'ललितपुर' }, districtId: 'Lalitpur' },
      { left: { en: 'Banthar Leather Tech Park', hi: 'बंथर चर्म प्रौद्योगिकी पार्क' }, right: { en: 'Unnao', hi: 'उन्नाव' }, districtId: 'Unnao' },
      { left: { en: 'Plastic City (Dibiyapur)', hi: 'प्लास्टिक सिटी (दिबियापुर)' }, right: { en: 'Auraiya', hi: 'औरैया' }, districtId: 'Auraiya' },
      { left: { en: 'Perfume Park & FFDC', hi: 'परफ्यूम पार्क एवं एफएफडीसी' }, right: { en: 'Kannauj', hi: 'कन्नौज' }, districtId: 'Kannauj' },
    ],
    explanation: {
      en: 'Lalitpur (Bulk Drug Park), Unnao (Banthar Leather Park), Auraiya (Dibiyapur Plastic City + GAIL Pata), Kannauj (Perfume Park).',
      hi: 'ललितपुर (बल्क ड्रग पार्क), उन्नाव (बंथर लेदर पार्क), औरैया (दिबियापुर प्लास्टिक सिटी + गेल पाता) और कन्नौज (परफ्यूम पार्क)।',
    },
  },
  {
    id: 'match-industry-2',
    year: 'UPPSC PSU Match',
    layer: 'industry',
    title: { en: 'Match List-I (Major PSU / Factory) with List-II (Location District)', hi: 'सूची-1 (प्रमुख उपक्रम / कारखाना) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (PSU / Plant)', hi: 'सूची-1 (उपक्रम / संयंत्र)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Modern Coach Factory (Lalganj)', hi: 'मॉडर्न कोच फैक्ट्री (लालगंज)' }, right: { en: 'Rae Bareli', hi: 'रायबरेली' }, districtId: 'Rae Bareli' },
      { left: { en: 'Banaras Locomotive Works (BLW)', hi: 'बनारस लोकोमोटिव वर्क्स (बीएलडब्ल्यू)' }, right: { en: 'Varanasi', hi: 'वाराणसी' }, districtId: 'Varanasi' },
      { left: { en: 'AK-203 Rifles (Korwa)', hi: 'एके-203 राइफल संयंत्र (कोरवा)' }, right: { en: 'Amethi', hi: 'अमेठी' }, districtId: 'Amethi' },
      { left: { en: 'HINDALCO Aluminium (Renukoot)', hi: 'हिंडाल्को एल्युमिनियम (रेणुकूट)' }, right: { en: 'Sonbhadra', hi: 'सोनभद्र' }, districtId: 'Sonbhadra' },
    ],
    explanation: {
      en: 'Rae Bareli = MCF Lalganj; Varanasi = BLW (formerly DLW); Amethi = Korwa AK-203 & HAL; Sonbhadra = HINDALCO Renukoot.',
      hi: 'रायबरेली (एमसीएफ लालगंज), वाराणसी (बीएलडब्ल्यू), अमेठी (कोरवा एके-203) और सोनभद्र (हिंडाल्को रेणुकूट)।',
    },
  },
  {
    id: 'match-culture-1',
    year: 'UPPSC Art & Culture',
    layer: 'culture',
    title: { en: 'Match List-I (Classical Music Gharana) with List-II (District)', hi: 'सूची-1 (शास्त्रीय संगीत घराना) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Gharana)', hi: 'सूची-1 (घराना)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Kirana Gharana (Kairana)', hi: 'किराना घराना (कैराना)' }, right: { en: 'Shamli', hi: 'शामली' }, districtId: 'Shamli' },
      { left: { en: 'Imdadkhani (Sitar) Gharana', hi: 'इमदादखानी (सितार) घराना' }, right: { en: 'Etawah', hi: 'इटावा' }, districtId: 'Etawah' },
      { left: { en: 'Atrauli Gharana', hi: 'अतरौली घराना' }, right: { en: 'Aligarh', hi: 'अलीगढ़' }, districtId: 'Aligarh' },
      { left: { en: 'Hariharpur Gharana', hi: 'हरिहरपुर घराना' }, right: { en: 'Azamgarh', hi: 'आजमगढ़' }, districtId: 'Azamgarh' },
    ],
    explanation: {
      en: 'Kirana = Shamli (Kairana); Imdadkhani = Etawah; Atrauli = Aligarh; Hariharpur = Azamgarh!',
      hi: 'किराना (शामली), इमदादखानी (इटावा), अतरौली (अलीगढ़) और हरिहरपुर (आजमगढ़)।',
    },
  },
  {
    id: 'match-culture-2',
    year: 'UPPSC Folk Arts',
    layer: 'culture',
    title: { en: 'Match List-I (Folk Dance / Song) with List-II (Region / District)', hi: 'सूची-1 (लोकनृत्य / लोकगीत) को सूची-2 (क्षेत्र / जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Folk Art)', hi: 'सूची-1 (लोककला)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Charkula Dance', hi: 'चरकुला नृत्य' }, right: { en: 'Mathura (Braj)', hi: 'मथुरा (ब्रज)' }, districtId: 'Mathura' },
      { left: { en: 'Karma Tribal Dance', hi: 'करमा जनजातीय नृत्य' }, right: { en: 'Sonbhadra', hi: 'सोनभद्र' }, districtId: 'Sonbhadra' },
      { left: { en: 'Kajri Monsoon Song', hi: 'कजरी लोकगीत' }, right: { en: 'Mirzapur', hi: 'मिर्जापुर' }, districtId: 'Mirzapur' },
      { left: { en: 'Alha Heroic Ballad', hi: 'आल्हा वीरगाथा' }, right: { en: 'Mahoba', hi: 'महोबा' }, districtId: 'Mahoba' },
    ],
    explanation: {
      en: 'Four classic UPPSC Culture perennials: Charkula = Mathura (Braj), Karma = Sonbhadra, Kajri = Mirzapur, Alha = Mahoba (Bundelkhand).',
      hi: 'चरकुला (मथुरा/ब्रज), करमा (सोनभद्र), कजरी (मिर्जापुर) और आल्हा (महोबा/बुंदेलखंड)।',
    },
  },
  {
    id: 'match-culture-3',
    year: 'UPPSC Melas PYQ',
    layer: 'culture',
    title: { en: 'Match List-I (Famous Fair / Mela) with List-II (District)', hi: 'सूची-1 (प्रसिद्ध मेला) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Mela)', hi: 'सूची-1 (मेला)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Nauchandi Mela', hi: 'नौचंदी मेला' }, right: { en: 'Meerut', hi: 'मेरठ' }, districtId: 'Meerut' },
      { left: { en: 'Dewa Sharif Mela', hi: 'देवा शरीफ मेला' }, right: { en: 'Barabanki', hi: 'बाराबंकी' }, districtId: 'Barabanki' },
      { left: { en: 'Dadri Cattle Mela', hi: 'ददरी पशु मेला' }, right: { en: 'Ballia', hi: 'बलिया' }, districtId: 'Ballia' },
      { left: { en: 'Bateshwar Cattle Mela', hi: 'बटेश्वर पशु मेला' }, right: { en: 'Agra', hi: 'आगरा' }, districtId: 'Agra' },
    ],
    explanation: {
      en: 'Nauchandi = Meerut; Dewa Sharif = Barabanki; Dadri = Ballia; Bateshwar = Agra! (Also: Syed Salar = Bahraich; Kakora = Budaun).',
      hi: 'नौचंदी (मेरठ), देवा शरीफ (बाराबंकी), ददरी (बलिया), बटेश्वर (आगरा)। (अन्य: सैयद सालार = बहराइच; ककोरा = बदायूं)।',
    },
  },
  {
    id: 'match-culture-4',
    year: 'UPPSC Sahitya',
    layer: 'culture',
    title: { en: 'Match List-I (Literary Icon) with List-II (Birthplace District)', hi: 'सूची-1 (साहित्यकार) को सूची-2 (जन्मस्थान जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Author / Poet)', hi: 'सूची-1 (साहित्यकार)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Amir Khusrau (Patiyali)', hi: 'अमीर खुसरो (पटियाली)' }, right: { en: 'Kasganj', hi: 'कासगंज' }, districtId: 'Kasganj' },
      { left: { en: 'Mahadevi Verma', hi: 'महादेवी वर्मा' }, right: { en: 'Farrukhabad', hi: 'फर्रुखाबाद' }, districtId: 'Farrukhabad' },
      { left: { en: 'Maithili Sharan Gupt (Chirgaon)', hi: 'मैथिलीशरण गुप्त (चिरगांव)' }, right: { en: 'Jhansi', hi: 'झांसी' }, districtId: 'Jhansi' },
      { left: { en: 'Malik Muhammad Jayasi (Jais)', hi: 'मलिक मुहम्मद जायसी (जायस)' }, right: { en: 'Amethi', hi: 'अमेठी' }, districtId: 'Amethi' },
    ],
    explanation: {
      en: 'Amir Khusrau = Patiyali (Kasganj); Mahadevi Verma = Farrukhabad; Maithili Sharan Gupt = Chirgaon (Jhansi); Jayasi = Jais (Amethi).',
      hi: 'अमीर खुसरो (कासगंज), महादेवी वर्मा (फर्रुखाबाद), मैथिलीशरण गुप्त (झांसी), मलिक मुहम्मद जायसी (अमेठी)।',
    },
  },
  {
    id: 'match-1857',
    year: 'UPPSC 1857 Revolt',
    layer: 'heritage',
    title: { en: 'Match List-I (1857 Revolt Leader) with List-II (Centre / District)', hi: 'सूची-1 (1857 क्रांति नायक) को सूची-2 (केंद्र / जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Leader)', hi: 'सूची-1 (नायक)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Maulvi Liyaqat Ali', hi: 'मौलवी लियाकत अली' }, right: { en: 'Prayagraj', hi: 'प्रयागराज' }, districtId: 'Prayagraj' },
      { left: { en: 'Khan Bahadur Khan', hi: 'खान बहादुर खान' }, right: { en: 'Bareilly', hi: 'बरेली' }, districtId: 'Bareilly' },
      { left: { en: 'Maulvi Ahmadullah Shah', hi: 'मौलवी अहमदुल्ला शाह' }, right: { en: 'Ayodhya (Faizabad)', hi: 'अयोध्या (फैजाबाद)' }, districtId: 'Ayodhya' },
      { left: { en: 'Begum Hazrat Mahal', hi: 'बेगम हजरत महल' }, right: { en: 'Lucknow', hi: 'लखनऊ' }, districtId: 'Lucknow' },
    ],
    explanation: {
      en: 'Prayagraj = Liyaqat Ali; Bareilly = Khan Bahadur Khan; Faizabad/Ayodhya = Maulvi Ahmadullah Shah; Lucknow = Begum Hazrat Mahal.',
      hi: 'प्रयागराज (मौलवी लियाकत अली), बरेली (खान बहादुर खान), अयोध्या (मौलवी अहमदुल्ला शाह), लखनऊ (बेगम हजरत महल)।',
    },
  },
  {
    id: 'match-mahajanapada',
    year: 'UPPSC Ancient History',
    layer: 'heritage',
    title: { en: 'Match List-I (UP Mahajanapada) with List-II (Capital / District)', hi: 'सूची-1 (महाजनपद) को सूची-2 (राजधानी / जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Mahajanapada)', hi: 'सूची-1 (महाजनपद)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Vatsa (Kaushambi)', hi: 'वत्स (कौशाम्बी)' }, right: { en: 'Kaushambi', hi: 'कौशाम्बी' }, districtId: 'Kaushambi' },
      { left: { en: 'Surasena (Mathura)', hi: 'शूरसेन (मथुरा)' }, right: { en: 'Mathura', hi: 'मथुरा' }, districtId: 'Mathura' },
      { left: { en: 'Malla (Kushinara)', hi: 'मल्ल (कुशीनारा)' }, right: { en: 'Kushinagar', hi: 'कुशीनगर' }, districtId: 'Kushinagar' },
      { left: { en: 'Kashi (Varanasi)', hi: 'काशी (वाराणसी)' }, right: { en: 'Varanasi', hi: 'वाराणसी' }, districtId: 'Varanasi' },
    ],
    explanation: {
      en: '8 Mahajanapadas in UP: Kuru (Meerut), Panchala (Bareilly/Farrukhabad), Surasena (Mathura), Kosala (Ayodhya/Shrawasti), Vatsa (Kaushambi), Malla (Kushinagar), Kashi (Varanasi), Chedi (Banda/Mahoba).',
      hi: 'उत्तर प्रदेश के 8 महाजनपद: वत्स (कौशाम्बी), शूरसेन (मथुरा), मल्ल (कुशीनगर), काशी (वाराणसी), कोसल, कुरु, पांचाल तथा चेदि।',
    },
  },
  {
    id: 'match-odop',
    year: 'UPPSC ODOP PYQ',
    layer: 'odop',
    title: { en: 'Match List-I (ODOP Product) with List-II (District)', hi: 'सूची-1 (ओडीओपी उत्पाद) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (ODOP)', hi: 'सूची-1 (ओडीओपी)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Black Clay Pottery (Nizamabad)', hi: 'काली मिट्टी के बर्तन (निजामाबाद)' }, right: { en: 'Azamgarh', hi: 'आजमगढ़' }, districtId: 'Azamgarh' },
      { left: { en: 'Desi Ghee', hi: 'देसी घी' }, right: { en: 'Auraiya', hi: 'औरैया' }, districtId: 'Auraiya' },
      { left: { en: 'Horn & Bone Craft', hi: 'सींग एवं हड्डी शिल्प' }, right: { en: 'Sambhal', hi: 'संभल' }, districtId: 'Sambhal' },
      { left: { en: 'Tarkashi Craft', hi: 'तारकशी कला' }, right: { en: 'Mainpuri', hi: 'मैनपुरी' }, districtId: 'Mainpuri' },
    ],
    explanation: {
      en: 'All four are repeated UPPSC Prelims match questions: Azamgarh (Black Pottery), Auraiya (Desi Ghee), Sambhal (Horn & Bone), Mainpuri (Tarkashi).',
      hi: 'आजमगढ़ (काली मिट्टी के बर्तन), औरैया (देसी घी), संभल (सींग एवं हड्डी शिल्प), मैनपुरी (तारकशी कला)।',
    },
  },
  {
    id: 'match-institutes',
    year: 'UPPSC Institutes PYQ',
    layer: 'minerals',
    title: { en: 'Match List-I (National Research Institute) with List-II (City)', hi: 'सूची-1 (राष्ट्रीय अनुसंधान संस्थान) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Institute)', hi: 'सूची-1 (संस्थान)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'IIPR (Pulses Research)', hi: 'आईआईपीआर (दलहन अनुसंधान संस्थान)' }, right: { en: 'Kanpur Nagar', hi: 'कानपुर नगर' }, districtId: 'Kanpur Nagar' },
      { left: { en: 'IIVR (Vegetable Research)', hi: 'आईआईवीआर (सब्जी अनुसंधान संस्थान)' }, right: { en: 'Varanasi', hi: 'वाराणसी' }, districtId: 'Varanasi' },
      { left: { en: 'IGFRI (Grassland & Fodder)', hi: 'आईजीएफआरआई (चारा अनुसंधान संस्थान)' }, right: { en: 'Jhansi', hi: 'झांसी' }, districtId: 'Jhansi' },
      { left: { en: 'CIRG (Goat Research, Makhdoom)', hi: 'सीआईआरजी (बकरी अनुसंधान केंद्र, मखदूम)' }, right: { en: 'Mathura', hi: 'मथुरा' }, districtId: 'Mathura' },
    ],
    explanation: {
      en: 'IIPR = Kanpur; IIVR = Varanasi; IGFRI = Jhansi; CIRG = Makhdoom (Mathura). (Also IVRI = Izatnagar, Bareilly!).',
      hi: 'आईआईपीआर (कानपुर नगर), आईआईवीआर (वाराणसी), आईजीएफआरआई (झांसी) और सीआईआरजी (मखदूम, मथुरा)। (आईवीआरआई = इज्जतनगर, बरेली)।',
    },
  },
  {
    id: 'match-ramsar',
    year: 'UPPSC Ramsar 2026',
    layer: 'ramsar',
    title: { en: 'Match List-I (Ramsar Bird Sanctuary / Lake) with List-II (District)', hi: 'सूची-1 (रामसर पक्षी विहार / झील) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Ramsar Site)', hi: 'सूची-1 (रामसर स्थल)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Samaspur Bird Sanctuary (2019)', hi: 'समसपुर पक्षी विहार (2019)' }, right: { en: 'Rae Bareli', hi: 'रायबरेली' }, districtId: 'Rae Bareli' },
      { left: { en: 'Sandi Bird Sanctuary (2019)', hi: 'सांडी पक्षी विहार (2019)' }, right: { en: 'Hardoi', hi: 'हरदोई' }, districtId: 'Hardoi' },
      { left: { en: 'Patna Bird Sanctuary (2025)', hi: 'पटना पक्षी विहार (2025)' }, right: { en: 'Etah', hi: 'एटा' }, districtId: 'Etah' },
      { left: { en: 'Shekha Jheel (2026)', hi: 'शेखा झील (2026)' }, right: { en: 'Aligarh', hi: 'अलीगढ़' }, districtId: 'Aligarh' },
    ],
    explanation: {
      en: 'Samaspur = Rae Bareli; Sandi = Hardoi; Patna = Etah (NOT Bihar!); Shekha Jheel = Aligarh (UP’s smallest Ramsar site).',
      hi: 'समसपुर (रायबरेली), सांडी (हरदोई), पटना (एटा — बिहार नहीं!) और शेखा झील (अलीगढ़ — सबसे छोटा रामसर स्थल)।',
    },
  },
  {
    id: 'match-hq',
    year: 'UPPSC HQ Trap PYQ',
    layer: 'census',
    title: { en: 'Match List-I (District) with List-II (Different Headquarters)', hi: 'सूची-1 (जिला) को सूची-2 (भिन्न मुख्यालय) से सुमेलित करें' },
    listALabel: { en: 'List-I (District)', hi: 'सूची-1 (जिला)' },
    listBLabel: { en: 'List-II (HQ)', hi: 'सूची-2 (मुख्यालय)' },
    pairs: [
      { left: { en: 'Siddharthnagar', hi: 'सिद्धार्थनगर' }, right: { en: 'Naugarh', hi: 'नौगढ़' }, districtId: 'Siddharthnagar' },
      { left: { en: 'Kushinagar', hi: 'कुशीनगर' }, right: { en: 'Padrauna', hi: 'पडरौना' }, districtId: 'Kushinagar' },
      { left: { en: 'Sant Kabir Nagar', hi: 'संत कबीर नगर' }, right: { en: 'Khalilabad', hi: 'खलीलाबाद' }, districtId: 'Sant Kabir Nagar' },
      { left: { en: 'Jalaun', hi: 'जालौन' }, right: { en: 'Orai', hi: 'उरई' }, districtId: 'Jalaun' },
    ],
    explanation: {
      en: 'Classic UPPSC HQ traps: Siddharthnagar = Naugarh; Kushinagar = Padrauna; Sant Kabir Nagar = Khalilabad; Jalaun = Orai.',
      hi: 'सिद्धार्थनगर = नौगढ़; कुशीनगर = पडरौना; संत कबीर नगर = खलीलाबाद; जालौन = उरई।',
    },
  },
  {
    id: 'match-rivers',
    year: 'UPPSC Rivers & Dams',
    layer: 'rivers',
    title: { en: 'Match List-I (River Dam / Lake) with List-II (District)', hi: 'सूची-1 (नदी बांध / झील) को सूची-2 (जिला) से सुमेलित करें' },
    listALabel: { en: 'List-I (Dam / Lake)', hi: 'सूची-1 (बांध / झील)' },
    listBLabel: { en: 'List-II (District)', hi: 'सूची-2 (जिला)' },
    pairs: [
      { left: { en: 'Fulhar Jheel (Gomti Origin)', hi: 'फुलहर झील (गोमती उद्गम)' }, right: { en: 'Pilibhit', hi: 'पीलीभीत' }, districtId: 'Pilibhit' },
      { left: { en: 'Matatila & Rajghat Dams', hi: 'माताटीला एवं राजघाट बांध' }, right: { en: 'Lalitpur', hi: 'ललितपुर' }, districtId: 'Lalitpur' },
      { left: { en: 'Rihand Dam (GB Pant Sagar)', hi: 'रिहंद बांध (गोविंद बल्लभ पंत सागर)' }, right: { en: 'Sonbhadra', hi: 'सोनभद्र' }, districtId: 'Sonbhadra' },
      { left: { en: 'Arjun Dam', hi: 'अर्जुन बांध' }, right: { en: 'Mahoba', hi: 'महोबा' }, districtId: 'Mahoba' },
    ],
    explanation: {
      en: 'Fulhar Jheel (Gomti) = Pilibhit; Matatila/Rajghat (Betwa) = Lalitpur; Rihand Dam = Sonbhadra; Arjun Dam = Mahoba.',
      hi: 'फुलहर झील (पीलीभीत), माताटीला/राजघाट (ललितपुर), रिहंद बांध (सोनभद्र) और अर्जुन बांध (महोबा)।',
    },
  },
];

// Curated + dynamically enriched Map Locator Drill prompts across all 9 layers!
export function buildMapDrillPrompts(districts: DistrictData[]): MapDrillPrompt[] {
  const curated: MapDrillPrompt[] = [
    // Borders
    {
      id: 'md-border-4states',
      layer: 'borders',
      targetDistrictIds: ['Sonbhadra'],
      prompt: {
        en: 'Click the ONLY district in India that borders 4 states (MP, Chhattisgarh, Jharkhand & Bihar).',
        hi: 'भारत के एकमात्र जिले पर क्लिक करें जो 4 राज्यों (मध्य प्रदेश, छत्तीसगढ़, झारखंड और बिहार) की सीमा को छूता है।',
      },
      hint: { en: 'Southernmost tip of UP (Mirzapur Division).', hi: 'उत्तर प्रदेश का सबसे दक्षिणी छोर (मिर्जापुर मंडल)।' },
      fact: { en: 'Sonbhadra (HQ Robertsganj) — Energy Capital of India & highest forest/ST %.', hi: 'सोनभद्र (मुख्यालय रॉबर्ट्सगंज) — भारत की ऊर्जा राजधानी तथा सर्वाधिक वन एवं अनुसूचित जनजाति प्रतिशत वाला जिला।' },
    },
    {
      id: 'md-border-hp',
      layer: 'borders',
      targetDistrictIds: ['Saharanpur'],
      prompt: {
        en: 'Locate the ONLY UP district that shares a border with Himachal Pradesh (touches 3 states total).',
        hi: 'उत्तर प्रदेश का एकमात्र जिला खोजें जो हिमाचल प्रदेश की सीमा को छूता है (कुल 3 राज्यों से संलग्न)।',
      },
      hint: { en: 'Northernmost tip of Uttar Pradesh.', hi: 'उत्तर प्रदेश का सबसे उत्तरी जिला।' },
      fact: { en: 'Saharanpur borders HP, Uttarakhand & Haryana; Yamuna enters UP here.', hi: 'सहारनपुर हिमाचल प्रदेश, उत्तराखंड और हरियाणा को छूता है; यमुना नदी यहीं से उत्तर प्रदेश में प्रवेश करती है।' },
    },
    {
      id: 'md-border-3mp',
      layer: 'borders',
      targetDistrictIds: ['Lalitpur'],
      prompt: {
        en: 'Pin the district surrounded on THREE sides by Madhya Pradesh (touches only Jhansi in UP).',
        hi: 'उस जिले को चिह्नित करें जो तीन तरफ से मध्य प्रदेश से घिरा है और उत्तर प्रदेश में केवल झांसी को छूता है।',
      },
      hint: { en: 'Hanging southern peninsula in Bundelkhand.', hi: 'बुंदेलखंड का दक्षिणी प्रायद्वीपीय भाग।' },
      fact: { en: 'Lalitpur — ONLY Uranium in UP, Lowest Density (242) & Deogarh Dashavatara Temple.', hi: 'ललितपुर — उत्तर प्रदेश में एकमात्र यूरेनियम भंडार, न्यूनतम जनसंख्या घनत्व (242) और देवगढ़ दशावतार मंदिर।' },
    },
    {
      id: 'md-border-east',
      layer: 'borders',
      targetDistrictIds: ['Ballia'],
      prompt: {
        en: 'Click the EASTERNMOST district of Uttar Pradesh (where Ganga exits UP into Bihar).',
        hi: 'उत्तर प्रदेश के सबसे पूर्वी जिले पर क्लिक करें (जहाँ से गंगा बिहार में प्रवेश करती है)।',
      },
      hint: { en: 'Far eastern tip protruding into Bihar (Azamgarh Division).', hi: 'पूर्वांचल का सबसे पूर्वी सिरा (आजमगढ़ मंडल)।' },
      fact: { en: 'Ballia ("Baghi Ballia") — Dadri Mela, Suraha Tal Ramsar (2026) & Bindi ODOP.', hi: 'बलिया ("बागी बलिया") — ददरी मेला, सुरहा ताल रामसर (2026) और बिंदी ओडीओपी।' },
    },
    {
      id: 'md-border-west',
      layer: 'borders',
      targetDistrictIds: ['Shamli'],
      prompt: {
        en: 'Pin the WESTERNMOST district of Uttar Pradesh (also the newest 8th UP district in Delhi NCR).',
        hi: 'उत्तर प्रदेश के सबसे पश्चिमी जिले को चिह्नित करें (दिल्ली एनसीआर में शामिल 8वाँ जिला)।',
      },
      hint: { en: 'Just south of Saharanpur along Haryana border.', hi: 'सहारनपुर के ठीक दक्षिण में हरियाणा सीमा पर।' },
      fact: { en: 'Shamli — Kirana Gharana (Kairana) & Iron Rim-Axle (ODOP).', hi: 'शामली — किराना घराना (कैराना) और लौह कला उत्पाद (रिम व धुरा, ओडीओपी)।' },
    },
    {
      id: 'md-border-nepal-uk',
      layer: 'borders',
      targetDistrictIds: ['Pilibhit'],
      prompt: {
        en: 'Click the ONLY district bordering BOTH Nepal and Uttarakhand (also origin of Gomti river!).',
        hi: 'उस एकमात्र जिले पर क्लिक करें जो नेपाल और उत्तराखंड दोनों की सीमा को छूता है (गोमती उद्गम स्थल)।',
      },
      hint: { en: 'Northern Rohilkhand / Bareilly Division.', hi: 'बरेली मंडल का उत्तरी सीमावर्ती जिला।' },
      fact: { en: 'Pilibhit — Fulhar Jheel (Gomti origin), Pilibhit Tiger Reserve (TX2), Bansuri (GI + ODOP).', hi: 'पीलीभीत — फुलहर झील (गोमती उद्गम), पीलीभीत टाइगर रिजर्व (टीएक्स2) और बांसुरी (जीआई व ओडीओपी)।' },
    },
    {
      id: 'md-border-nepal-bihar',
      layer: 'borders',
      targetDistrictIds: ['Maharajganj'],
      prompt: {
        en: 'Locate the ONLY district bordering BOTH Nepal and Bihar (home to World’s 1st Jatayu Centre).',
        hi: 'उत्तर प्रदेश का एकमात्र जिला खोजें जो नेपाल और बिहार दोनों को छूता है (विश्व का पहला जटायु संरक्षण केंद्र)।',
      },
      hint: { en: 'Northeastern corner of UP (Gorakhpur Division).', hi: 'उत्तर प्रदेश का उत्तर-पूर्वी कोना (गोरखपुर मंडल)।' },
      fact: { en: 'Maharajganj — Sohagi Barwa WLS & World’s 1st Asian King Vulture Centre.', hi: 'महराजगंज — सोहगी बरवा वन्यजीव अभयारण्य और विश्व का पहला एशियाई राजगिद्ध केंद्र।' },
    },
    {
      id: 'md-border-rj-hr',
      layer: 'borders',
      targetDistrictIds: ['Mathura'],
      prompt: {
        en: 'Pin the district bordering BOTH Rajasthan and Haryana (also receives lowest rainfall in UP!).',
        hi: 'राजस्थान और हरियाणा दोनों की सीमा को छूने वाले जिले पर क्लिक करें (प्रदेश में न्यूनतम वर्षा)।',
      },
      hint: { en: 'Braj region, north of Agra on the Yamuna.', hi: 'आगरा के ठीक उत्तर में यमुना तट पर ब्रज क्षेत्र।' },
      fact: { en: 'Mathura — Lowest rainfall (54.4 cm), 86 Melas/yr, IOCL Oil Refinery & CIRG Goat Institute.', hi: 'मथुरा — न्यूनतम वर्षा (54.4 सेमी), सर्वाधिक 86 मेले, तेल शोधक कारखाना और केंद्रीय बकरी अनुसंधान संस्थान।' },
    },
    // Ramsar
    {
      id: 'md-ramsar-nawabganj',
      layer: 'ramsar',
      targetDistrictIds: ['Unnao'],
      prompt: {
        en: 'Locate Nawabganj (Shaheed Chandra Shekhar Azad) Bird Sanctuary — UP’s 1st Bird Sanctuary & Ramsar site.',
        hi: 'नवाबगंज (शहीद चंद्रशेखर आजाद) पक्षी विहार — उत्तर प्रदेश के प्रथम पक्षी विहार एवं रामसर स्थल पर क्लिक करें।',
      },
      hint: { en: 'Between Lucknow and Kanpur along the Ganga.', hi: 'लखनऊ और कानपुर के मध्य स्थित।' },
      fact: { en: 'Unnao — Nawabganj BS (1984, Ramsar 2019) & Banthar Leather Park.', hi: 'उन्नाव — नवाबगंज पक्षी विहार (1984, रामसर 2019) एवं बंथर लेदर पार्क।' },
    },
    {
      id: 'md-ramsar-bakhira',
      layer: 'ramsar',
      targetDistrictIds: ['Sant Kabir Nagar'],
      prompt: {
        en: 'Click the district of Bakhira Wildlife Sanctuary (Ramsar 2022) & Sant Kabir’s Nirvana site Maghar.',
        hi: 'बखीरा वन्यजीव अभयारण्य (रामसर 2022) और संत कबीर के निर्वाण स्थल मगहर वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Basti Division (just west of Gorakhpur); HQ Khalilabad.', hi: 'गोरखपुर के पश्चिम में (बस्ती मंडल); मुख्यालय खलीलाबाद।' },
      fact: { en: 'Sant Kabir Nagar (HQ Khalilabad) — Bakhira Ramsar & Bakhira Brassware ODOP.', hi: 'संत कबीर नगर (मुख्यालय खलीलाबाद) — बखीरा रामसर एवं बखीरा पीतल उत्पाद ओडीओपी।' },
    },
    {
      id: 'md-ramsar-parvati',
      layer: 'ramsar',
      targetDistrictIds: ['Gonda'],
      prompt: {
        en: 'Locate Parvati Arga Bird Sanctuary (twin oxbow lakes, Ramsar 2019) — also HQ of Devipatan Division.',
        hi: 'पार्वती अरगा पक्षी विहार (रामसर 2019) और देवीपाटन मंडल मुख्यालय वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Just north of Ayodhya across the Ghaghara river.', hi: 'अयोध्या के उत्तर में घाघरा नदी के पार।' },
      fact: { en: 'Gonda — Parvati Arga Ramsar, Devipatan Div HQ & ITI Mankapur.', hi: 'गोंडा — पार्वती अरगा रामसर, देवीपाटन मंडल मुख्यालय और आईटीआई मनकापुर।' },
    },
    {
      id: 'md-ramsar-samaspur',
      layer: 'ramsar',
      targetDistrictIds: ['Rae Bareli'],
      prompt: {
        en: 'Pin Samaspur Bird Sanctuary (Ramsar 2019) — also home to Modern Rail Coach Factory (Lalganj).',
        hi: 'समसपुर पक्षी विहार (रामसर 2019) और लालगंज मॉडर्न रेल कोच फैक्ट्री वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'South of Lucknow/Barabanki, north of Ganga.', hi: 'लखनऊ के दक्षिण में अवध क्षेत्र।' },
      fact: { en: 'Rae Bareli — Samaspur Ramsar, NTPC Unchahar, IGRUA Fursatganj & longest canal network.', hi: 'रायबरेली — समसपुर रामसर, एनटीपीसी ऊंचाहार, इग्रुआ फुरसतगंज और सर्वाधिक नहर लंबाई।' },
    },
    {
      id: 'md-ramsar-sandi',
      layer: 'ramsar',
      targetDistrictIds: ['Hardoi'],
      prompt: {
        en: 'Locate Sandi Bird Sanctuary (Ramsar 2019) in the district that touches MAXIMUM (8) UP districts.',
        hi: 'सांडी पक्षी विहार (रामसर 2019) वाले जिले पर क्लिक करें — जो उत्तर प्रदेश के सर्वाधिक 8 जिलों की सीमा को छूता है।',
      },
      hint: { en: 'Large central-west Lucknow Division district.', hi: 'लखनऊ मंडल का बड़ा पश्चिमी जिला।' },
      fact: { en: 'Hardoi — Sandi BS (Ramsar 2019), touches 8 UP districts & Battle of Bilgram (1540).', hi: 'हरदोई — सांडी पक्षी विहार (रामसर 2019), 8 जिलों से सीमा और बिलग्राम का युद्ध (1540)।' },
    },
    {
      id: 'md-ramsar-saman-sauj',
      layer: 'ramsar',
      targetDistrictIds: ['Mainpuri'],
      prompt: {
        en: 'Click the district with TWO Ramsar lakes: Saman Bird Sanctuary (2019) & Sauj Jheel (2026) + Tarkashi GI!',
        hi: 'दो रामसर झीलों (समन पक्षी विहार व सौज झील) तथा तारकशी जीआई वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Eastern Agra Division, north of Etawah.', hi: 'इटावा के उत्तर में (आगरा मंडल)।' },
      fact: { en: 'Mainpuri — Saman BS + Sauj Jheel (14th Ramsar) & Mainpuri Tarkashi (GI + ODOP).', hi: 'मैनपुरी — समन एवं सौज झील रामसर और तारकशी कला (जीआई व ओडीओपी)।' },
    },
    {
      id: 'md-ramsar-patna',
      layer: 'ramsar',
      targetDistrictIds: ['Etah'],
      prompt: {
        en: 'Pin Patna Bird Sanctuary (new Ramsar site!) — also famous for Jalesar Ghungroo/Bells & Atranjikhera.',
        hi: 'पटना पक्षी विहार (रामसर स्थल) और जलेसर घुंघरू-घंटी शिल्प वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Aligarh Division, south of Kasganj.', hi: 'कासगंज के दक्षिण में (अलीगढ़ मंडल)।' },
      fact: { en: 'Etah — Patna BS (NOT Bihar!), Jalesar Bells (GI + ODOP) & Atranjikhera Iron Age site.', hi: 'एटा — पटना पक्षी विहार (बिहार नहीं!), जलेसर घुंघरू/घंटी (जीआई व ओडीओपी) और अतरंजीखेड़ा।' },
    },
    {
      id: 'md-ramsar-shekha',
      layer: 'ramsar',
      targetDistrictIds: ['Aligarh'],
      prompt: {
        en: 'Locate Shekha Jheel Bird Sanctuary (UP’s smallest Bird Sanctuary & 2026 Ramsar) — also Tala Nagari!',
        hi: 'शेखा झील पक्षी विहार (उत्तर प्रदेश का सबसे छोटा पक्षी विहार एवं 2026 रामसर) और ताला नगरी पर क्लिक करें।',
      },
      hint: { en: 'Western UP Doab, south of Bulandshahr.', hi: 'बुलंदशहर के दक्षिण में पश्चिमी दोआब।' },
      fact: { en: 'Aligarh — Locks & Hardware (ODOP + GI), Shekha Jheel Ramsar, AMU & Harduaganj TPS.', hi: 'अलीगढ़ — ताले व हार्डवेयर (ओडीओपी + जीआई), शेखा झील रामसर, एएमयू और हरदुआगंज ताप विद्युत गृह।' },
    },
    {
      id: 'md-ramsar-sarsai',
      layer: 'ramsar',
      targetDistrictIds: ['Etawah'],
      prompt: {
        en: 'Click Sarsai Nawar Jheel (Ramsar 2019) — also Lion Safari & UP’s most Chambal gully-eroded district!',
        hi: 'सरसई नावर झील (रामसर 2019), लॉयन सफारी और सर्वाधिक अवनालिका अपरदन वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Kanpur Division along Chambal–Yamuna border with MP.', hi: 'चंबल–यमुना तट पर मध्य प्रदेश सीमा (कानपुर मंडल)।' },
      fact: { en: 'Etawah — Sarsai Nawar Ramsar (2019, Sarus Crane), Lion Safari & Chambal Ravines.', hi: 'इटावा — सरसई नावर रामसर (2019), लॉयन सफारी और चंबल के बीहड़।' },
    },
    // Wildlife & Tiger Reserves
    {
      id: 'md-wl-dudhwa',
      layer: 'wildlife',
      targetDistrictIds: ['Lakhimpur Kheri'],
      prompt: {
        en: 'Pin Dudhwa National Park (UP’s ONLY National Park!) — also UP’s LARGEST district by area.',
        hi: 'उत्तर प्रदेश के एकमात्र राष्ट्रीय उद्यान (दुधवा) और क्षेत्रफल में सबसे बड़े जिले पर क्लिक करें।',
      },
      hint: { en: 'Huge Terai district bordering Nepal east of Pilibhit.', hi: 'पीलीभीत के पूर्व में नेपाल सीमा पर विशाल तराई जिला।' },
      fact: { en: 'Lakhimpur Kheri (7,680 sq km) — Dudhwa NP & 1st TR, Kishanpur WLS & Tharu Craft.', hi: 'लखीमपुर खीरी (7,680 वर्ग किमी) — सबसे बड़ा जिला, दुधवा राष्ट्रीय उद्यान/प्रथम टाइगर रिजर्व और थारू शिल्प।' },
    },
    {
      id: 'md-wl-ranipur',
      layer: 'wildlife',
      targetDistrictIds: ['Chitrakoot'],
      prompt: {
        en: 'Locate Ranipur Tiger Reserve — UP’s 4th & newest Tiger Reserve (also Wooden Toys GI + Divyang Univ).',
        hi: 'उत्तर प्रदेश के चौथे एवं नवीनतम टाइगर रिजर्व (रानीपुर) तथा लकड़ी के खिलौनों वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Eastern Bundelkhand, bordering MP west of Prayagraj.', hi: 'प्रयागराज के पश्चिम में बुंदेलखंड (मध्य प्रदेश सीमा)।' },
      fact: { en: 'Chitrakoot — Ranipur TR (2022), Wooden Toys (ODOP + GI), Glass Skywalk & Divyang Univ.', hi: 'चित्रकूट — रानीपुर टाइगर रिजर्व (2022), लकड़ी के खिलौने (जीआई) और दिव्यांग विश्वविद्यालय।' },
    },
    {
      id: 'md-wl-amangarh',
      layer: 'wildlife',
      targetDistrictIds: ['Bijnor'],
      prompt: {
        en: 'Click Amangarh Tiger Reserve (Jim Corbett buffer) — also where GANGA ENTERS Uttar Pradesh!',
        hi: 'अमानगढ़ टाइगर रिजर्व तथा जहाँ से गंगा उत्तर प्रदेश में प्रवेश करती है, उस जिले पर क्लिक करें।',
      },
      hint: { en: 'North-west Rohilkhand bordering Uttarakhand.', hi: 'उत्तराखंड सीमा पर मुजफ्फरनगर के पूर्व में।' },
      fact: { en: 'Bijnor — Ganga entry, Amangarh TR, Haiderpur Ramsar, Buksa/Mahigir tribes & Nagina Wood GI.', hi: 'बिजनौर — गंगा प्रवेश, अमानगढ़ टाइगर रिजर्व, बुक्सा/माहीगीर जनजाति और नगीना काष्ठ शिल्प (जीआई)।' },
    },
    {
      id: 'md-wl-chandraprabha',
      layer: 'wildlife',
      targetDistrictIds: ['Chandauli'],
      prompt: {
        en: 'Locate Chandra Prabha WLS (UP’s OLDEST Wildlife Sanctuary, 1957) — also "Rice Bowl of UP".',
        hi: 'उत्तर प्रदेश के सबसे पुराने वन्यजीव अभयारण्य (चंद्रप्रभा, 1957) और "धान का कटोरा" जिले पर क्लिक करें।',
      },
      hint: { en: 'Just east of Varanasi bordering Bihar.', hi: 'वाराणसी के ठीक पूर्व में बिहार सीमा पर।' },
      fact: { en: 'Chandauli — Chandra Prabha WLS (1957), Rajdari-Devdari falls, 2nd highest Forest Cover %.', hi: 'चंदौली — चंद्रप्रभा (1957), राजदरी-देवदरी जलप्रपात और वनावरण प्रतिशत में द्वितीय स्थान।' },
    },
    {
      id: 'md-wl-lakhbahosi',
      layer: 'wildlife',
      targetDistrictIds: ['Kannauj'],
      prompt: {
        en: 'Pin Lakh Bahosi (UP’s LARGEST Bird Sanctuary!) — also the Perfume (Attar) Capital of India.',
        hi: 'उत्तर प्रदेश के सबसे बड़े पक्षी विहार (लाख बहोसी) और इत्र नगरी पर क्लिक करें।',
      },
      hint: { en: 'Central Ganga bank, northwest of Kanpur Nagar.', hi: 'कानपुर के उत्तर-पश्चिम में गंगा किनारे।' },
      fact: { en: 'Kannauj — Lakh Bahosi BS (80.24 sq km), Attar (ODOP + GI) & Harshavardhana’s Capital.', hi: 'कन्नौज — लाख बहोसी (सबसे बड़ा पक्षी विहार), इत्र (ओडीओपी + जीआई) और हर्षवर्धन की राजधानी।' },
    },
    // ODOP & GI highlights
    {
      id: 'md-odop-kalanamak',
      layer: 'odop',
      targetDistrictIds: ['Siddharthnagar'],
      prompt: {
        en: 'Click the district famous for Kalanamak Rice (ODOP + GI) & Piprahwa Stupa (Ancient Kapilavastu)!',
        hi: 'काला नमक चावल (ओडीओपी + जीआई) और पिपरहवा स्तूप (प्राचीन कपिलवस्तु) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Nepal border, between Balrampur and Maharajganj; HQ Naugarh.', hi: 'नेपाल सीमा पर बलरामपुर और महराजगंज के बीच; मुख्यालय नौगढ़।' },
      fact: { en: 'Siddharthnagar (HQ Naugarh) — Kalanamak Rice & Kapilavastu relics.', hi: 'सिद्धार्थनगर (मुख्यालय नौगढ़) — काला नमक चावल और कपिलवस्तु अवशेष।' },
    },
    {
      id: 'md-odop-terracotta',
      layer: 'odop',
      targetDistrictIds: ['Gorakhpur'],
      prompt: {
        en: 'Locate the Terracotta GI/ODOP hub — also receives HIGHEST Rainfall in UP & Chauri Chaura site!',
        hi: 'टेराकोटा (जीआई + ओडीओपी), प्रदेश में सर्वाधिक वर्षा और चौरी-चौरा स्थल वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Major Purvanchal hub on Rapti river.', hi: 'पूर्वांचल का प्रमुख केंद्र (राप्ती नदी तट)।' },
      fact: { en: 'Gorakhpur — Highest rainfall (184.7 cm), Terracotta GI, Ramgarh Tal & Gita Press.', hi: 'गोरखपुर — सर्वाधिक वर्षा (184.7 सेमी), टेराकोटा जीआई, रामगढ़ ताल और गीता प्रेस।' },
    },
    {
      id: 'md-odop-blackpottery',
      layer: 'odop',
      targetDistrictIds: ['Azamgarh'],
      prompt: {
        en: 'Click the home of Nizamabad Black Clay Pottery (ODOP + GI) — also 2nd Highest Sex Ratio (1019)!',
        hi: 'निजामाबाद ब्लैक पॉटरी (ओडीओपी + जीआई) और द्वितीय सर्वाधिक लिंगानुपात (1,019) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Azamgarh Division HQ in central Purvanchal.', hi: 'पूर्वांचल में मऊ और जौनपुर के मध्य।' },
      fact: { en: 'Azamgarh — Nizamabad Black Pottery (GI + ODOP) & Sex Ratio 1019.', hi: 'आजमगढ़ — निजामाबाद ब्लैक पॉटरी (जीआई + ओडीओपी) और लिंगानुपात 1,019।' },
    },
    {
      id: 'md-odop-carpet',
      layer: 'odop',
      targetDistrictIds: ['Bhadohi'],
      prompt: {
        en: 'Pin the "Carpet City of India" (IICT + GI) — also UP’s LOWEST Forest Cover district (HQ Gyanpur)!',
        hi: '"कालीन नगरी" (आईआईसीटी + जीआई) और प्रदेश में न्यूनतम वनावरण वाले जिले पर क्लिक करें (मुख्यालय ज्ञानपुर)।',
      },
      hint: { en: 'Small district wedged between Prayagraj, Varanasi & Mirzapur.', hi: 'प्रयागराज, वाराणसी और मिर्जापुर के बीच छोटा जिला।' },
      fact: { en: 'Bhadohi (HQ Gyanpur) — Carpets (ODOP + GI), IICT & Lowest Forest Cover (~0.37%).', hi: 'भदोही (मुख्यालय ज्ञानपुर) — कालीन (ओडीओपी + जीआई) और न्यूनतम वनावरण (लगभग 0.37%)।' },
    },
    {
      id: 'md-odop-glass',
      layer: 'odop',
      targetDistrictIds: ['Firozabad'],
      prompt: {
        en: 'Locate "Suhag Nagari" — famous for Glassware & Bangles (ODOP + GI) & Battle of Chandawar (1194).',
        hi: '"सुहाग नगरी" (कांच की चूड़ियाँ ओडीओपी + जीआई) और चंदावर युद्ध (1194) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Immediately east of Agra.', hi: 'आगरा के ठीक पूर्व में।' },
      fact: { en: 'Firozabad — 70% of India’s glass bangles (GI + ODOP).', hi: 'फिरोजाबाद — भारत की 70% कांच की चूड़ियाँ (जीआई + ओडीओपी)।' },
    },
    {
      id: 'md-gi-brass',
      layer: 'gi',
      targetDistrictIds: ['Moradabad'],
      prompt: {
        en: 'Click "Pital Nagari" (Brassware ODOP + GI) — also 2nd Highest Population district in UP!',
        hi: '"पीतल नगरी" (धातु शिल्प ओडीओपी + जीआई) और द्वितीय सर्वाधिक जनसंख्या वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Rohilkhand Division HQ on Ramganga, bordering Uttarakhand.', hi: 'रामगंगा तट पर उत्तराखंड सीमा (मुरादाबाद मंडल)।' },
      fact: { en: 'Moradabad — Brassware (GI + ODOP), UP Police Academy & 2nd Population.', hi: 'मुरादाबाद — पीतल शिल्प, पुलिस अकादमी और दूसरी सर्वाधिक जनसंख्या।' },
    },
    {
      id: 'md-gi-kashi',
      layer: 'gi',
      targetDistrictIds: ['Varanasi'],
      prompt: {
        en: 'Locate India’s densest GI Tag hub (30+ GI tags: Paan, Langda Mango, Tabla, Silk Saree) & IIVR!',
        hi: '30+ जीआई टैग (पान, लंगड़ा आम, तबला, रेशमी साड़ी) और भारतीय सब्जी अनुसंधान संस्थान (आईआईवीआर) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Ancient Kashi on Ganga between Bhadohi & Chandauli.', hi: 'पूर्वांचल में गंगा तट पर भदोही और चंदौली के बीच।' },
      fact: { en: 'Varanasi — 30+ GI Tags, Sarnath (1st Sermon), IIVR, IRRI, BHU & #2 Density.', hi: 'वाराणसी — 30+ जीआई टैग, सारनाथ, आईआईवीआर, बीएचयू और द्वितीय जनसंख्या घनत्व।' },
    },
    // Minerals, Power & Institutes
    {
      id: 'md-min-narora',
      layer: 'minerals',
      targetDistrictIds: ['Bulandshahr'],
      prompt: {
        en: 'Pin the district with Narora (UP’s ONLY Nuclear Power Plant!) & Khurja Ceramics (ODOP + GI).',
        hi: 'नरौरा (उत्तर प्रदेश का एकमात्र परमाणु संयंत्र) और खुर्जा सिरेमिक पॉटरी वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'NCR district east of Gautam Buddha Nagar, north of Aligarh.', hi: 'अलीगढ़ के उत्तर में (मेरठ मंडल / एनसीआर)।' },
      fact: { en: 'Bulandshahr — Narora Atomic Plant, Lower Ganga Canal origin & Upper Ganga Ramsar.', hi: 'बुलंदशहर — नरौरा परमाणु केंद्र, खुर्जा पॉटरी (जीआई) और ऊपरी गंगा रामसर।' },
    },
    {
      id: 'md-min-iipr',
      layer: 'minerals',
      targetDistrictIds: ['Kanpur Nagar'],
      prompt: {
        en: 'Click the hub of IIPR (Pulses Research), National Sugar Institute (NSI) & Bhitargaon Gupta Temple!',
        hi: 'भारतीय दलहन अनुसंधान संस्थान (आईआईपीआर), राष्ट्रीय शर्करा संस्थान (एनएसआई) और भीतरगांव मंदिर वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Industrial hub on Ganga, southwest of Lucknow/Unnao.', hi: 'उन्नाव के पश्चिम में गंगा किनारे।' },
      fact: { en: 'Kanpur Nagar — Highest Female Literacy (75.1%), Leather Saddlery (GI) & "Manchester of North India".', hi: 'कानपुर नगर — सर्वाधिक महिला साक्षरता (75.1%), चमड़ा उत्पाद (जीआई), आईआईपीआर व एनएसआई।' },
    },
    {
      id: 'md-min-igfri',
      layer: 'minerals',
      targetDistrictIds: ['Jhansi'],
      prompt: {
        en: 'Locate IGFRI (Grassland & Fodder Institute) & the crossing point of North–South and East–West Highway Corridors!',
        hi: 'आईजीएफआरआई (चारा संस्थान) और उत्तर–दक्षिण व पूर्व–पश्चिम राजमार्ग गलियारों के संगम जिले पर क्लिक करें।',
      },
      hint: { en: 'Bundelkhand hub just north of Lalitpur.', hi: 'ललितपुर के ठीक उत्तर में बुंदेलखंड।' },
      fact: { en: 'Jhansi — IGFRI, CAFRI, Parichha Dam/TPS (Betwa), Soft Toys ODOP & Rani Lakshmibai Fort.', hi: 'झांसी — आईजीएफआरआई, गलियारा संगम, परीक्षा बांध और सॉफ्ट टॉयज ओडीओपी।' },
    },
    {
      id: 'md-min-ivri',
      layer: 'minerals',
      targetDistrictIds: ['Bareilly'],
      prompt: {
        en: 'Click the home of IVRI (Veterinary) & CARI (Avian) at Izatnagar + Ahichchhatra (North Panchala)!',
        hi: 'आईवीआरआई एवं सीएआरआई (इज्जतनगर) तथा अहिच्छत्र (उत्तरी पांचाल) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Rohilkhand Division HQ bordering Uttarakhand, west of Pilibhit.', hi: 'पीलीभीत के पश्चिम में उत्तराखंड सीमा पर।' },
      fact: { en: 'Bareilly — IVRI, CARI, IFFCO Aonla, Zari-Zardozi & Bamboo Furniture (GI).', hi: 'बरेली — आईवीआरआई, सीएआरआई, इफको आंवला, जरी-जरदोजी और बांस फर्नीचर (जीआई)।' },
    },
    {
      id: 'md-min-opium',
      layer: 'minerals',
      targetDistrictIds: ['Ghazipur'],
      prompt: {
        en: 'Pin UP’s ONLY Opium Factory (1820), Lord Cornwallis’s Tomb & Skandagupta’s Bhitari Pillar!',
        hi: 'उत्तर प्रदेश के एकमात्र अफीम कारखाने, कॉर्नवालिस के मकबरे और भीतरी स्तंभ लेख वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Varanasi Division, along Ganga bordering Bihar (west of Ballia).', hi: 'बलिया के पश्चिम में गंगा किनारे (वाराणसी मंडल)।' },
      fact: { en: 'Ghazipur ("Kashi ki Bahan") — Gomti meets Ganga at Kaithi; Jute Wall Hangings ODOP.', hi: 'गाजीपुर ("काशी की बहन") — अफीम कारखाना, कॉर्नवालिस मकबरा और जूट वॉल हैंगिंग ओडीओपी।' },
    },
    // Heritage & Census
    {
      id: 'md-her-unesco',
      layer: 'heritage',
      targetDistrictIds: ['Agra'],
      prompt: {
        en: 'Click the district that contains ALL THREE UNESCO World Heritage Sites of UP + Bateshwar Cattle Fair!',
        hi: 'उत्तर प्रदेश के तीनों यूनेस्को विश्व धरोहर स्थलों और बटेश्वर पशु मेले वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Southwestern Braj bordering Rajasthan & MP.', hi: 'दक्षिण-पश्चिमी उत्तर प्रदेश (राजस्थान एवं मध्य प्रदेश सीमा)।' },
      fact: { en: 'Agra — Taj Mahal, Agra Fort, Fatehpur Sikri, Sur Sarovar Ramsar & Leather/Petha GI.', hi: 'आगरा — तीनों यूनेस्को स्थल, सूर सरोवर रामसर, चमड़ा उत्पाद एवं पेठा जीआई।' },
    },
    {
      id: 'md-her-sankissa',
      layer: 'heritage',
      targetDistrictIds: ['Farrukhabad'],
      prompt: {
        en: 'Locate Sankissa (Buddhist site) & Kampil (South Panchala capital & Jain Mela) — HQ Fatehgarh!',
        hi: 'संकिसा (बौद्ध स्थल), कंपिल (दक्षिणी पांचाल) और फतेहगढ़ मुख्यालय वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'North of Kannauj on the Ganga (Kanpur Division).', hi: 'कन्नौज के उत्तर में गंगा तट पर।' },
      fact: { en: 'Farrukhabad (HQ Fatehgarh) — Block Cotton Print (GI + ODOP) & Mahadevi Verma birthplace.', hi: 'फर्रुखाबाद (मुख्यालय फतेहगढ़) — संकिसा, कंपिल, ब्लॉक प्रिंट (जीआई) और महादेवी वर्मा जन्मस्थली।' },
    },
    {
      id: 'md-her-meerut',
      layer: 'heritage',
      targetDistrictIds: ['Meerut'],
      prompt: {
        en: 'Click where the 1857 Revolt started (10 May), Alamgirpur (Easternmost IVC) & Nauchandi Mela!',
        hi: '10 मई 1857 क्रांति, आलमगीरपुर (हड़प्पा स्थल) और नौचंदी मेले वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Western UP NCR hub north of Hapur/Ghaziabad.', hi: 'गाजियाबाद/हापुड़ के उत्तर में (मेरठ मंडल मुख्यालय)।' },
      fact: { en: 'Meerut — Hastinapur (Largest WLS), Sports Goods (ODOP), Scissors (GI) & Sports University.', hi: 'मेरठ — 1857 क्रांति, आलमगीरपुर, हस्तिनापुर अभयारण्य, खेल सामग्री और कैंची (जीआई)।' },
    },
    {
      id: 'md-her-mirzapur',
      layer: 'heritage',
      targetDistrictIds: ['Mirzapur'],
      prompt: {
        en: 'Locate the IST 82°30′E Meridian, Kajri Folk Song, Chunar Sandstone (GI) & Vindhyachal Dham!',
        hi: 'भारतीय मानक समय रेखा (82°30′ पू.), कजरी लोकगीत, चुनार बलुआ पत्थर (जीआई) और विंध्याचल वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Between Prayagraj and Sonbhadra, bordering MP.', hi: 'प्रयागराज और सोनभद्र के बीच मध्य प्रदेश सीमा पर।' },
      fact: { en: 'Mirzapur — IST Meridian, Kajri Song, Chunar Fort/Sandstone, Asbestos & Kaimoor WLS.', hi: 'मिर्जापुर — मानक समय रेखा, कजरी, चुनार पत्थर, एस्बेस्टस और कैमूर अभयारण्य।' },
    },
    {
      id: 'md-cen-literacy-high',
      layer: 'census',
      targetDistrictIds: ['Gautam Buddha Nagar'],
      prompt: {
        en: 'Pin the district with BOTH Highest Literacy (80.1%) AND Lowest Sex Ratio (851) in Census 2011!',
        hi: 'जनगणना 2011 में सर्वाधिक साक्षरता (80.1%) और न्यूनतम लिंगानुपात (851) दोनों वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'NCR district bordering Delhi & Haryana (HQ Noida).', hi: 'दिल्ली और हरियाणा सीमा पर (मुख्यालय नोएडा)।' },
      fact: { en: 'Gautam Buddha Nagar — Okhla Bird Sanctuary, NTPC Dadri & Jewar Airport.', hi: 'गौतम बुद्ध नगर — ओखला पक्षी विहार, एनटीपीसी दादरी, सर्वाधिक साक्षरता और न्यूनतम लिंगानुपात।' },
    },
    {
      id: 'md-cen-literacy-low',
      layer: 'census',
      targetDistrictIds: ['Shrawasti'],
      prompt: {
        en: 'Click the district with LOWEST Literacy (46.7%) & LOWEST Urban % (3.5%) — also Buddha’s MAX sermons!',
        hi: 'न्यूनतम साक्षरता (46.7%), न्यूनतम नगरीकरण (3.5%) और बुद्ध के सर्वाधिक उपदेश वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Small Terai district on Nepal border between Bahraich & Balrampur.', hi: 'नेपाल सीमा पर बहराइच और बलरामपुर के बीच (मुख्यालय भिनगा)।' },
      fact: { en: 'Shrawasti (HQ Bhinga) — Sahet-Mahet (Jetavana Vihara) & Sohelwa WLS.', hi: 'श्रावस्ती (मुख्यालय भिनगा) — सहेत-महेत (जेतवन विहार) और न्यूनतम साक्षरता।' },
    },
    {
      id: 'md-cen-sexratio',
      layer: 'census',
      targetDistrictIds: ['Jaunpur'],
      prompt: {
        en: 'Locate "Shiraz-e-Hind" (Atala Masjid) — also HIGHEST Sex Ratio in UP (1,024 in Census 2011)!',
        hi: '"शिराज-ए-हिंद" (अटाला मस्जिद) और उत्तर प्रदेश में सर्वाधिक लिंगानुपात (1,024) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Northwest of Varanasi on the Gomti river.', hi: 'वाराणसी के उत्तर-पश्चिम में गोमती नदी तट पर।' },
      fact: { en: 'Jaunpur — Sex Ratio 1024 (#1), Atala Masjid, Jaunpur Imarti (GI) & Woollen Durries (ODOP).', hi: 'जौनपुर — लिंगानुपात 1,024 (प्रथम), अटाला मस्जिद, इमरती (जीआई) और ऊनी दरी।' },
    },
    {
      id: 'md-cen-density-high',
      layer: 'census',
      targetDistrictIds: ['Ghaziabad'],
      prompt: {
        en: 'Click the district with HIGHEST Population Density (3,971/sq km) & HIGHEST Urbanization (67.6%)!',
        hi: 'सर्वाधिक जनसंख्या घनत्व (3,971 प्रति वर्ग किमी) और सर्वाधिक नगरीकरण (67.6%) वाले जिले पर क्लिक करें।',
      },
      hint: { en: '"Gateway of UP" directly east of Delhi.', hi: 'दिल्ली के ठीक पूर्व में ("उत्तर प्रदेश का प्रवेश द्वार")।' },
      fact: { en: 'Ghaziabad — Highest Density & Urban %, Engineering Goods (ODOP), Namo Bharat RRTS.', hi: 'गाजियाबाद — सर्वाधिक घनत्व (3,971), इंजीनियरिंग गुड्स (ओडीओपी) और नमो भारत आरआरटीएस।' },
    },
    {
      id: 'md-cen-smallest',
      layer: 'census',
      targetDistrictIds: ['Hapur'],
      prompt: {
        en: 'Pin the SMALLEST District of Uttar Pradesh by Area (660 sq km) — also Garhmukteshwar Mela!',
        hi: 'क्षेत्रफल में उत्तर प्रदेश के सबसे छोटे जिले (660 वर्ग किमी) और गढ़मुक्तेश्वर मेले वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Tiny NCR district east of Ghaziabad, south of Meerut.', hi: 'गाजियाबाद के ठीक पूर्व में छोटा एनसीआर जिला।' },
      fact: { en: 'Hapur (660 sq km) — Upper Ganga Ramsar starts at Brijghat, Home Furnishings (ODOP).', hi: 'हापुड़ — सबसे छोटा जिला, गढ़मुक्तेश्वर (बृजघाट) रामसर प्रारंभ और होम फर्निशिंग ओडीओपी।' },
    },
    {
      id: 'md-cen-pop-high',
      layer: 'census',
      targetDistrictIds: ['Prayagraj'],
      prompt: {
        en: 'Locate UP’s MOST POPULOUS district (59.54 Lakh), Triveni Sangam, UPPSC HQ & UP’s 1st GI Tag (Surkha Guava)!',
        hi: 'उत्तर प्रदेश के सर्वाधिक जनसंख्या वाले जिले (59.54 लाख), त्रिवेणी संगम और सुर्खा अमरूद (प्रथम जीआई) पर क्लिक करें।',
      },
      hint: { en: 'Southern Ganga–Yamuna confluence bordering MP.', hi: 'गंगा–यमुना संगम पर मध्य प्रदेश सीमा (प्रयागराज मंडल)।' },
      fact: { en: 'Prayagraj — Max Population, 12 MLAs, NW-1 start, Silica Sand & Maha Kumbh.', hi: 'प्रयागराज — सर्वाधिक जनसंख्या, राष्ट्रीय जलमार्ग-1 प्रारंभ, सिलिका बालू, महाकुंभ और मूंज ओडीओपी।' },
    },
    {
      id: 'md-cen-pop-low',
      layer: 'census',
      targetDistrictIds: ['Mahoba'],
      prompt: {
        en: 'Click UP’s LEAST POPULOUS district (8.75 Lakh) — also Desawari Paan GI, Paan Research Centre & Alha-Udal!',
        hi: 'उत्तर प्रदेश के न्यूनतम जनसंख्या वाले जिले (8.75 लाख), देशावरी पान (जीआई) और आल्हा-ऊदल की भूमि पर क्लिक करें।',
      },
      hint: { en: 'Bundelkhand district between Jhansi and Banda bordering MP.', hi: 'बुंदेलखंड में झांसी और बांदा के बीच (मध्य प्रदेश सीमा)।' },
      fact: { en: 'Mahoba — Lowest Population, Gaura Stone (ODOP + GI), Vijaysagar BS & Arjun Dam.', hi: 'महोबा — न्यूनतम जनसंख्या, गौरा पत्थर, देशावरी पान और विजयसागर पक्षी विहार।' },
    },
    {
      id: 'md-cen-sc-st-min',
      layer: 'census',
      targetDistrictIds: ['Baghpat'],
      prompt: {
        en: 'Pin the district with BOTH Lowest ST Population AND Lowest SC % in UP — also Sinauli Chariots site!',
        hi: 'न्यूनतम अनुसूचित जनजाति जनसंख्या एवं न्यूनतम अनुसूचित जाति प्रतिशत वाले जिले (सिनौली रथ उत्खनन) पर क्लिक करें।',
      },
      hint: { en: 'Western NCR district north of Ghaziabad along Haryana border.', hi: 'गाजियाबाद के उत्तर में हरियाणा सीमा पर।' },
      fact: { en: 'Baghpat — Lowest ST & SC %, Sinauli Bronze Age Chariots & Home Furnishings (GI + ODOP).', hi: 'बागपत — न्यूनतम अनुसूचित जाति/जनजाति प्रतिशत, सिनौली रथ और होम फर्निशिंग (जीआई + ओडीओपी)।' },
    },
    {
      id: 'md-cen-sc-max',
      layer: 'census',
      targetDistrictIds: ['Kaushambi'],
      prompt: {
        en: 'Locate the district with HIGHEST SC % (34.7%) & ancient Vatsa Capital (sacred to both Buddhists & Jains)!',
        hi: 'सर्वाधिक अनुसूचित जाति प्रतिशत (34.7%) और प्राचीन वत्स राजधानी (बौद्ध व जैन तीर्थ) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Just west of Prayagraj between Ganga & Yamuna (HQ Manjhanpur).', hi: 'प्रयागराज के ठीक पश्चिम में (मुख्यालय मंझनपुर)।' },
      fact: { en: 'Kaushambi (HQ Manjhanpur) — Highest SC %, Banana Processing (ODOP), Ghoshitarama & Prabhasagiri.', hi: 'कौशाम्बी (मुख्यालय मंझनपुर) — सर्वाधिक अनुसूचित जाति प्रतिशत, केला उत्पाद ओडीओपी और वत्स राजधानी।' },
    },
    // Industry & Corridors
    {
      id: 'md-ind-pmmitra',
      layer: 'industry',
      targetDistrictIds: ['Hardoi', 'Lucknow'],
      prompt: {
        en: 'Pin the district hosting UP’s 1,000-acre PM MITRA Mega Textile Park (Lucknow–Hardoi border at Atari).',
        hi: 'उत्तर प्रदेश के 1,000 एकड़ पीएम मित्र मेगा टेक्सटाइल पार्क (लखनऊ–हरदोई सीमा) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'State capital Lucknow or its northwestern neighbour Hardoi.', hi: 'राजधानी लखनऊ या उसका उत्तर-पश्चिमी पड़ोसी हरदोई।' },
      fact: { en: 'PM MITRA Mega Textile Park sits on the Lucknow–Hardoi border; Lucknow is also a Defence Corridor Node (BrahMos-NG)!', hi: 'पीएम मित्र पार्क लखनऊ–हरदोई सीमा पर है; लखनऊ रक्षा गलियारे का नोड (ब्रह्मोस-एनजी) भी है।' },
    },
    {
      id: 'md-ind-bulkdrug',
      layer: 'industry',
      targetDistrictIds: ['Lalitpur'],
      prompt: {
        en: 'Locate UP’s mega Bulk Drug Pharma Park — also the ONLY district with Uranium reserves in UP!',
        hi: 'उत्तर प्रदेश के मेगा बल्क ड्रग फार्मा पार्क और एकमात्र यूरेनियम भंडार वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Southern Bundelkhand peninsula surrounded on 3 sides by MP.', hi: 'दक्षिणी बुंदेलखंड का जिला (3 तरफ मध्य प्रदेश)।' },
      fact: { en: 'Lalitpur — Bulk Drug Pharma Park, Uranium & Sonrai Copper, Mahavir Swami WLS & Deogarh Temple.', hi: 'ललितपुर — बल्क ड्रग पार्क, यूरेनियम, महावीर स्वामी अभयारण्य और देवगढ़ मंदिर।' },
    },
    {
      id: 'md-ind-ak203',
      layer: 'industry',
      targetDistrictIds: ['Amethi'],
      prompt: {
        en: 'Click where the Indo-Russian AK-203 Assault Rifle factory (Korwa) & BHEL Jagdishpur are located (HQ Gauriganj)!',
        hi: 'कोरवा एके-203 असॉल्ट राइफल फैक्ट्री और भेल जगदीशपुर वाले जिले पर क्लिक करें (मुख्यालय गौरीगंज)।',
      },
      hint: { en: 'Awadh district between Rae Bareli and Sultanpur.', hi: 'रायबरेली और सुल्तानपुर के बीच (अयोध्या मंडल)।' },
      fact: { en: 'Amethi (HQ Gauriganj) — Korwa AK-203 Factory, HAL, RGIPT Jais & Moonj Craft (GI).', hi: 'अमेठी (मुख्यालय गौरीगंज) — कोरवा एके-203 फैक्ट्री, आरजीआईपीटी जायस और मूंज शिल्प (जीआई)।' },
    },
    {
      id: 'md-ind-medicalpark',
      layer: 'industry',
      targetDistrictIds: ['Gautam Buddha Nagar'],
      prompt: {
        en: 'Locate UP’s Medical Device Park, Toy Park & Noida International Airport (Jewar)!',
        hi: 'उत्तर प्रदेश का मेडिकल डिवाइस पार्क, टॉय पार्क और जेवर अंतरराष्ट्रीय हवाई अड्डे वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'NCR district southeast of Delhi (HQ Noida).', hi: 'दिल्ली से सटा एनसीआर जिला (मुख्यालय नोएडा)।' },
      fact: { en: 'Gautam Buddha Nagar — Jewar Intl Airport, Medical Device & Toy Parks, NTPC Dadri & Highest Literacy.', hi: 'गौतम बुद्ध नगर — जेवर अंतरराष्ट्रीय हवाई अड्डा, मेडिकल/टॉय पार्क और सर्वाधिक साक्षरता।' },
    },
    // ODOC 2026 Cuisine
    {
      id: 'md-odoc-imarti',
      layer: 'odoc',
      targetDistrictIds: ['Jaunpur'],
      prompt: {
        en: 'Click the ODOC 2026 & GI-tagged hub famous for pure desi-ghee "Imarti" — also UP’s Highest Sex Ratio (1024)!',
        hi: 'ओडीओसी 2026 एवं जीआई-टैग प्राप्त "इमरती" तथा सर्वाधिक लिंगानुपात (1,024) वाले जिले पर क्लिक करें।',
      },
      hint: { en: '"Shiraz-e-Hind" northwest of Varanasi on the Gomti.', hi: '"शिराज-ए-हिंद" — वाराणसी के उत्तर-पश्चिम में गोमती तट पर।' },
      fact: { en: 'Jaunpur — Jaunpur Imarti (GI + ODOC), Atala Masjid & Sex Ratio 1024.', hi: 'जौनपुर — जौनपुर इमरती (जीआई + ओडीओसी), अटाला मस्जिद और लिंगानुपात 1,024।' },
    },
    {
      id: 'md-odoc-chandrakala',
      layer: 'odoc',
      targetDistrictIds: ['Barabanki'],
      prompt: {
        en: 'Pin the ODOC 2026 district designated for "Chandrakala" sweet — also Dewa Sharif Mela & Opium production!',
        hi: 'ओडीओसी 2026 की "चंद्रकला" मिठाई, देवा शरीफ मेला और अफीम उत्पादन वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Immediately east of Lucknow in Ayodhya Division.', hi: 'लखनऊ के ठीक पूर्व में (अयोध्या मंडल)।' },
      fact: { en: 'Barabanki — Chandrakala (ODOC), Dewa Sharif Mela, Handloom (GI) & Max Opium cultivation.', hi: 'बाराबंकी — चंद्रकला (ओडीओसी), देवा शरीफ मेला और हथकरघा (जीआई)।' },
    },
    {
      id: 'md-odoc-sohanhalwa',
      layer: 'odoc',
      targetDistrictIds: ['Banda'],
      prompt: {
        en: 'Locate the ODOC 2026 home of "Sohan Halwa" — also Kalinjar Fort & Ken river Shajar Stone (GI)!',
        hi: 'ओडीओसी 2026 के "सोहन हलवा", कालिंजर दुर्ग और शजर पत्थर (जीआई) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Bundelkhand district between Mahoba and Chitrakoot.', hi: 'बुंदेलखंड में महोबा और चित्रकूट के बीच।' },
      fact: { en: 'Banda — Sohan Halwa (ODOC), Shajar Stone (ODOP + GI) & Kalinjar Fort.', hi: 'बांदा — सोहन हलवा (ओडीओसी), शजर पत्थर (जीआई) और कालिंजर दुर्ग।' },
    },
    {
      id: 'md-odoc-sandila',
      layer: 'odoc',
      targetDistrictIds: ['Hardoi'],
      prompt: {
        en: 'Click the district famous for earthen-pot "Sandila Laddu" (ODOC) — also Sandi Ramsar & touches 8 districts!',
        hi: 'प्रसिद्ध "संडीला लड्डू" (ओडीओसी), सांडी रामसर और 8 जिलों से सीमा साझा करने वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Large Lucknow Division district northwest of Lucknow.', hi: 'लखनऊ के उत्तर-पश्चिम में बड़ा जिला।' },
      fact: { en: 'Hardoi — Sandila Laddu & Aloo Puri (ODOC), Sandi BS (Ramsar 2019), PM MITRA border.', hi: 'हरदोई — संडीला लड्डू (ओडीओसी), सांडी पक्षी विहार रामसर और 8 जिलों से सीमा।' },
    },
    // Culture: Gharanas, Folk & Sahitya
    {
      id: 'md-cul-kirana',
      layer: 'culture',
      targetDistrictIds: ['Shamli'],
      prompt: {
        en: 'Click the district of Kairana — birthplace of the "Kirana Gharana" (Pt. Bhimsen Joshi, Abdul Karim Khan)!',
        hi: 'प्रसिद्ध "किराना घराना" (कैराना — पं. भीमसेन जोशी, अब्दुल करीम खां) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Westernmost district of UP, south of Saharanpur.', hi: 'उत्तर प्रदेश का सबसे पश्चिमी जिला (सहारनपुर के दक्षिण में)।' },
      fact: { en: 'Shamli — Kirana Gharana (Kairana), Westernmost UP & 8th NCR district.', hi: 'शामली — किराना घराना (कैराना), सबसे पश्चिमी जिला।' },
    },
    {
      id: 'md-cul-charkula',
      layer: 'culture',
      targetDistrictIds: ['Mathura'],
      prompt: {
        en: 'Pin the home of "Charkula" (108-lamp wheel dance), Lathmar Holi & MAXIMUM Fairs (86/yr) in UP!',
        hi: '"चरकुला" लोकनृत्य, लठमार होली और उत्तर प्रदेश में सर्वाधिक मेले (86/वर्ष) वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Braj heartland on Yamuna north of Agra.', hi: 'आगरा के उत्तर में ब्रज क्षेत्र।' },
      fact: { en: 'Mathura — Charkula Dance, 86 Melas/yr, Lowest Rainfall, Mathura Peda (ODOC) & Oil Refinery.', hi: 'मथुरा — चरकुला, 86 मेले, मथुरा पेड़ा (ओडीओसी) और तेल शोधक कारखाना।' },
    },
    {
      id: 'md-cul-karma',
      layer: 'culture',
      targetDistrictIds: ['Sonbhadra'],
      prompt: {
        en: 'Locate the tribal heartland of "Karma" Folk Dance (Kharwar tribe) — also Highest ST % & 4-State border!',
        hi: 'खरवार जनजाति के "करमा" लोकनृत्य, सर्वाधिक अनुसूचित जनजाति प्रतिशत और 4-राज्य सीमा वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Southernmost district of UP.', hi: 'उत्तर प्रदेश का सबसे दक्षिणी जिला।' },
      fact: { en: 'Sonbhadra — Karma Dance, Rihand Dam, HINDALCO, Singrauli Coal & 4-State border.', hi: 'सोनभद्र — करमा नृत्य, रिहंद बांध, हिंडाल्को और 4 राज्यों की सीमा।' },
    },
    {
      id: 'md-cul-khusrau',
      layer: 'culture',
      targetDistrictIds: ['Kasganj'],
      prompt: {
        en: 'Click Patiyali’s district — birthplace of Amir Khusrau ("Tuti-e-Hind", pioneer of Sitar, Tabla & Khadi Boli)!',
        hi: 'अमीर खुसरो ("तूती-ए-हिंद") के जन्मस्थान पटियाली वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Aligarh Division district between Budaun and Etah.', hi: 'बदायूं और एटा के बीच (अलीगढ़ मंडल)।' },
      fact: { en: 'Kasganj — Patiyali (Amir Khusrau), Soron Sukar Kshetra & Zari-Zardozi (ODOP).', hi: 'कासगंज — पटियाली (अमीर खुसरो), सोरों और जरी-जरदोजी।' },
    },
    // History & 1857
    {
      id: 'md-his-chauri',
      layer: 'heritage',
      targetDistrictIds: ['Gorakhpur'],
      prompt: {
        en: 'Locate the district of Chauri Chaura (4 Feb 1922) & Gita Press (1923) — also Highest Rainfall in UP!',
        hi: 'चौरी-चौरा (4 फरवरी 1922), गीता प्रेस और प्रदेश में सर्वाधिक वर्षा वाले जिले पर क्लिक करें।',
      },
      hint: { en: 'Major Purvanchal hub on Rapti river.', hi: 'पूर्वांचल में राप्ती नदी के किनारे।' },
      fact: { en: 'Gorakhpur — Chauri Chaura (1922), Gita Press, Khichdi Mela, Litti-Chokha (ODOC) & Terracotta (GI).', hi: 'गोरखपुर — चौरी-चौरा, गीता प्रेस, खिचड़ी मेला और टेराकोटा (जीआई)।' },
    },
  ];

  // Also add clean ODOP prompts for additional distinctive districts not yet covered
  const coveredOdop = new Set(curated.filter((c) => c.layer === 'odop').flatMap((c) => c.targetDistrictIds));
  const extraOdopDistricts = [
    'Aligarh', 'Amroha', 'Auraiya', 'Ayodhya', 'Banda', 'Barabanki', 'Bijnor', 'Bulandshahr',
    'Chitrakoot', 'Etah', 'Farrukhabad', 'Ghazipur', 'Hathras', 'Jalaun', 'Kannauj', 'Kushinagar',
    'Lucknow', 'Mahoba', 'Mainpuri', 'Meerut', 'Moradabad', 'Muzaffarnagar', 'Pilibhit',
    'Pratapgarh', 'Saharanpur', 'Sambhal', 'Varanasi',
  ];

  const generatedOdop: MapDrillPrompt[] = extraOdopDistricts
    .filter((id) => !coveredOdop.has(id))
    .map((id) => districts.find((d) => d.id === id))
    .filter((d): d is DistrictData => Boolean(d))
    .map((d) => ({
      id: `md-odop-${d.id.toLowerCase().replace(/\s+/g, '-')}`,
      layer: 'odop',
      targetDistrictIds: [d.id],
      prompt: {
        en: `Click the ODOP district for "${d.odop.product}"${d.giTags.length ? ' (GI-tagged cluster)' : ''}.`,
        hi: `"${d.odop.hiProduct}" के ओडीओपी जिले पर क्लिक करें${d.giTags.length ? ' (जीआई टैग)' : ''}।`,
      },
      hint: {
        en: `${d.division} Division (${d.region})${d.hq ? ` · HQ: ${d.hq}` : ''}.`,
        hi: `${HI_TERMS[d.division] ?? d.division} मंडल (${HI_TERMS[d.region] ?? d.region})${d.hq ? ` · मुख्यालय: ${HI_TERMS[d.hq] ?? d.hq}` : ''}।`,
      },
      fact: d.pcsHighYield,
    }));

  return [...curated, ...generatedOdop];
}

export function getLayerQuestionCount(layer: LayerId): number {
  if (layer === 'mastery') return PYQ_QUESTIONS.length;
  return PYQ_QUESTIONS.filter((q) => q.layer === layer).length;
}
