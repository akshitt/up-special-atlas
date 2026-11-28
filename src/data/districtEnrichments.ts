import type { DistrictEnrichment } from '../types';

export const DISTRICT_ENRICHMENTS: Record<string, DistrictEnrichment> = {
  Agra: {
    industry: {
      isDefenceNode: true,
      parks: ['Agra Leather & Footwear Park', 'IT Park Agra'],
      psus: [],
      expressways: ['Yamuna Expressway', 'Agra–Lucknow Expressway'],
      note: {
        en: 'UP Defence Corridor Node (defence electronics & aerospace micro-components); junction of Yamuna & Agra–Lucknow Expressways.',
        hi: 'उत्तर प्रदेश रक्षा औद्योगिक गलियारा नोड (रक्षा इलेक्ट्रॉनिक्स एवं एयरोस्पेस सूक्ष्म-घटक); यमुना एवं आगरा–लखनऊ एक्सप्रेसवे का संगम।',
      },
    },
    odoc: {
      dish: 'Agra Petha & Dalmoth',
      hiDish: 'आगरा पेठा एवं दालमोट',
      secondaryDishes: ['Bedai–Jalebi', 'Agra Paratha'],
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'Iconic GI-tagged ash gourd sweet (Agra Petha) & spicy lentil-sev Dalmoth under ODOC 2026.',
        hi: 'एक जनपद एक व्यंजन (ओडीओसी) 2026 के अंतर्गत जीआई-टैग प्राप्त विश्व प्रसिद्ध पेठा एवं मसालेदार दालमोट।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: ['Agra Gharana (Hindustani Vocal — Sujaan Khan, Ustad Faiyaz Khan "Prem Piya")'],
      folkArts: ['Raslila', 'Swang & Nautanki', 'Sulh-e-Kul (Hindu–Muslim Harmony)'],
      sahitya: ['Mirza Ghalib (birthplace)', 'Surdas (Runkata)', 'Abul Fazl & Faizi', 'Nazir Akbarabadi'],
      isCulturalHub: true,
      note: {
        en: 'Cradle of Agra Gharana vocal music, Mirza Ghalib, Surdas (Runkata), and Bateshwar Cattle Fair.',
        hi: 'आगरा घराना गायन (उस्ताद फ़ैयाज़ ख़ान), मिर्ज़ा ग़ालिब, महाकवि सूरदास (रुनकता) एवं बटेश्वर पशु मेला।',
      },
    },
  },

  Aligarh: {
    industry: {
      isDefenceNode: true,
      parks: ['Aligarh Hardware & Defence Node'],
      psus: [],
      expressways: ['Yamuna Expressway'],
      note: {
        en: 'UP Defence Industrial Corridor Node (small arms, drones & precision engineering); major lock & hardware export hub.',
        hi: 'उत्तर प्रदेश रक्षा औद्योगिक गलियारा नोड (लघु शस्त्र, ड्रोन एवं परिशुद्ध अभियांत्रिकी); प्रमुख ताला एवं हार्डवेयर निर्यात केंद्र।',
      },
    },
    odoc: {
      dish: 'Aligarh Kachori & Chamcham',
      hiDish: 'अलीगढ़ कचौड़ी एवं चमचम',
      secondaryDishes: ['Barfi', 'Aloo-Bedmi'],
      category: 'chaat_snacks',
      isIconicCluster: true,
      note: {
        en: 'Renowned for crisp morning Kachori–Sabzi and soft milk-chhena Chamcham under ODOC.',
        hi: 'ओडीओसी के अंतर्गत अलीगढ़ की कुरकुरी कचौड़ी-सब्ज़ी एवं मुलायम छेना चमचम प्रमुख हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: ['Atrauli Gharana (Jaipur–Atrauli — Ustad Alladiya Khan, Kesarbai Kerkar)'],
      folkArts: ['Aligarh Numaish', 'Rasiya'],
      sahitya: ['Sir Syed Ahmad Khan (Aligarh Movement 1875)', 'Gopaldas Neeraj (poet)'],
      isCulturalHub: true,
      note: {
        en: 'Atrauli (Aligarh) gave birth to the Alladiya Khan vocal lineage; Aligarh Numaish since 1880.',
        hi: 'अतरौली घराना (उस्ताद अल्लादिया ख़ान) की जन्मस्थली एवं ऐतिहासिक अलीगढ़ नुमाइश (1880 से)।',
      },
    },
  },

  'Ambedkar Nagar': {
    industry: {
      parks: ['Tanda Powerloom Textile Cluster'],
      psus: ['NTPC Tanda Thermal Power Project'],
      expressways: ['Purvanchal Expressway', 'Gorakhpur Link Expressway'],
      note: {
        en: 'Major handloom/powerloom cluster (Tanda) served by Purvanchal & Gorakhpur Link Expressways + NTPC Tanda.',
        hi: 'टांडा पावरलूम वस्त्र संकुल, एनटीपीसी टांडा तापीय परियोजना एवं पूर्वांचल तथा गोरखपुर लिंक एक्सप्रेसवे से जुड़ाव।',
      },
    },
    odoc: {
      dish: 'Gujiya & Khoya Barfi',
      hiDish: 'गुजिया एवं खोया बर्फी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Traditional Awadh–Purvanchal milk sweets and festive gujiya.',
        hi: 'अवध–पूर्वांचल की पारंपरिक खोया बर्फी एवं त्योहारी गुजिया।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Tanda Terracotta', 'Avadhi Sohar & Kajri'],
      sahitya: ['Dr. Ram Manohar Lohia (birthplace Akbarpur)'],
      isCulturalHub: false,
      note: {
        en: 'Birthplace of socialist thinker Dr. Ram Manohar Lohia; famous for Govind Saheb Mela.',
        hi: 'समाजवादी चिंतक डॉ. राम मनोहर लोहिया की जन्मभूमि (अकबरपुर) एवं प्रसिद्ध गोविंद साहेब मेला।',
      },
    },
  },

  Amethi: {
    industry: {
      parks: ['Jagdishpur Industrial Area (UPSIDA)'],
      psus: ['HAL Korwa (Avionics)', 'Indo-Russian Rifles (AK-203, Korwa)', 'BHEL Jagdishpur', 'Indo-Gulf Fertilizer'],
      expressways: ['Purvanchal Expressway'],
      note: {
        en: 'Strategic PSU & defence manufacturing belt: AK-203 Rifles & HAL at Korwa + BHEL Jagdishpur.',
        hi: 'रणनीतिक सार्वजनिक उपक्रम एवं रक्षा विनिर्माण क्षेत्र: कोरवा में एके-203 राइफल कारखाना व एचएएल तथा जगदीशपुर में भेल एवं उर्वरक संयंत्र।',
      },
    },
    odoc: {
      dish: 'Awadhi Tehri & Besan Laddu',
      hiDish: 'अवधी तहरी एवं बेसन लड्डू',
      category: 'staple_drink',
      isIconicCluster: false,
      note: {
        en: 'Traditional Awadhi spiced rice preparation and festive sweets.',
        hi: 'पारंपरिक अवधी मसालेदार तहरी एवं बेसन के लड्डू।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Moonj Basketry', 'Awadhi Lokgeet'],
      sahitya: ['Malik Muhammad Jayasi (Jais — author of "Padmavat", 1540)'],
      isCulturalHub: true,
      note: {
        en: 'Jais in Amethi is the birthplace of Sufi poet Malik Muhammad Jayasi (Awadhi epic Padmavat).',
        hi: 'अमेठी का जायस सूफ़ी कवि मलिक मुहम्मद जायसी ("पद्मावत", 1540) का जन्मस्थान है।',
      },
    },
  },

  Amroha: {
    industry: {
      parks: ['Gajraula Chemical & Agro Cluster'],
      psus: [],
      expressways: ['Ganga Expressway'],
      note: {
        en: 'Gajraula industrial corridor on NH-9 and Ganga Expressway route; famous for Dholak workshops.',
        hi: 'गजरौला रसायन एवं कृषि-औद्योगिक गलियारा तथा गंगा एक्सप्रेसवे मार्ग पर स्थित; ढोलक निर्माण के लिए प्रसिद्ध।',
      },
    },
    odoc: {
      dish: 'Desi Mango Preserve & Kachori',
      hiDish: 'आम पाक एवं कचौड़ी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Known for mango-based delicacies and Rohilkhand snacks.',
        hi: 'आम से बने पारंपरिक व्यंजन एवं रुहेलखंड की कचौड़ी।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Amroha Dholak Craft (300+ artisan guilds)', 'Tigri Ganga Mela'],
      sahitya: ['Jaun Elia (famous Urdu poet)', 'Kamal Amrohi (filmmaker/writer)'],
      isCulturalHub: false,
      note: {
        en: 'Home of GI-tagged Amroha Dholak, Tigri Ganga Mela, and Urdu poet Jaun Elia.',
        hi: 'जीआई-टैग प्राप्त अमरोहा ढोलक शिल्प, तिगरी गंगा मेला एवं प्रसिद्ध उर्दू शायर जौन एलिया की भूमि।',
      },
    },
  },

  Auraiya: {
    industry: {
      parks: ['Dibiyapur Plastic City'],
      psus: ['GAIL Pata Petrochemical Complex (HVJ Pipeline)', 'NTPC Auraiya Gas Power Station'],
      expressways: ['Bundelkhand Expressway', 'Agra–Lucknow Expressway (nearby)'],
      note: {
        en: 'Plastic City (Dibiyapur), GAIL Pata Petrochemical plant & NTPC Gas Station along Bundelkhand Expressway.',
        hi: 'प्लास्टिक सिटी (दिबियापुर), गेल पाता पेट्रोरसायन संयंत्र एवं एनटीपीसी गैस विद्युत केंद्र (बुंदेलखंड एक्सप्रेसवे)।',
      },
    },
    odoc: {
      dish: 'Desi Ghee Malpua & Gujiya',
      hiDish: 'देसी घी मालपुआ एवं गुजिया',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Dairy & pure Desi Ghee hub — ODOC signature Desi Ghee Malpua and festive Gujiya.',
        hi: 'शुद्ध देसी घी (ओडीओपी) के लिए प्रसिद्ध औरैया का मालपुआ एवं गुजिया ओडीओसी में शामिल हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: [],
      folkArts: ['Rasiya & Bundeli-Kannauji Folk Songs'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Transitional Kannauji–Braj cultural belt on the Yamuna.',
        hi: 'यमुना तट पर कन्नौजी–ब्रज लोक संस्कृति का संगम क्षेत्र।',
      },
    },
  },

  Ayodhya: {
    industry: {
      parks: ['Ayodhya Tourism & Pilgrim Logistics Hub'],
      psus: [],
      expressways: ['Purvanchal Expressway'],
      intlAirport: 'Maharishi Valmiki International Airport, Ayodhya',
      note: {
        en: 'Houses UP’s newest Maharishi Valmiki International Airport + Purvanchal Expressway link.',
        hi: 'उत्तर प्रदेश के 5 अंतरराष्ट्रीय हवाई अड्डों में शामिल महर्षि वाल्मीकि अंतरराष्ट्रीय हवाई अड्डा एवं पूर्वांचल एक्सप्रेसवे से जुड़ाव।',
      },
    },
    odoc: {
      dish: 'Hanumangarhi Besan Laddu & Khurchan Peda',
      hiDish: 'हनुमानगढ़ी बेसन लड्डू एवं खुरचन पेड़ा',
      secondaryDishes: ['Kulhad Dahi-Jalebi', 'Kachori'],
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'Iconic temple-town ODOC specialties: Hanumangarhi Besan Laddu, Khurchan Peda & Kulhad Dahi-Jalebi.',
        hi: 'ओडीओसी 2026 के प्रमुख व्यंजन: हनुमानगढ़ी बेसन लड्डू, खुरचन पेड़ा एवं कुल्हड़ दही-जलेबी।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Jogini Dance (Ram Navami)', 'Awadhi Ramlila', 'Parikrama Mela & Deepotsav'],
      sahitya: ['Goswami Tulsidas composed Ramcharitmanas partly here (1574)', 'Umrao Jaan Ada (Mirza Hadi Ruswa — Faizabad links)'],
      isCulturalHub: true,
      note: {
        en: 'Epicentre of Awadhi culture, Jogini folk dance, Ram Navami Mela, and Deepotsav.',
        hi: 'अवधी संस्कृति का केंद्र: जोगिनी लोकनृत्य, रामनवमी मेला, परिक्रमा मेला एवं दीपोत्सव।',
      },
    },
    revolt1857: 'Maulvi Ahmadullah Shah (Faizabad — ₹50,000 British bounty; led Battle of Chinhat!)',
  },

  Azamgarh: {
    industry: {
      parks: ['Nizamabad Pottery Cluster', 'Mubarakpur Silk Handloom Cluster'],
      psus: [],
      expressways: ['Purvanchal Expressway', 'Gorakhpur Link Expressway'],
      note: {
        en: 'Connected by both Purvanchal & Gorakhpur Link Expressways; famous for Mubarakpur silk & Nizamabad pottery.',
        hi: 'पूर्वांचल एवं गोरखपुर लिंक एक्सप्रेसवे से जुड़ा; मुबारकपुर रेशमी साड़ी तथा निज़ामाबाद काली मिट्टी (ब्लैक पॉटरी) संकुल।',
      },
    },
    odoc: {
      dish: 'Gulgula & Launglata',
      hiDish: 'गुलगुला एवं लौंगलता',
      secondaryDishes: ['Awadhi-Bhojpuri Tehri'],
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Highlighted in UP Govt ODOC 2026 launch: traditional sweet wheat-jaggery Gulgula & clove-pinned Launglata.',
        hi: 'ओडीओसी 2026 में आज़मगढ़ का पारंपरिक गुलगुला एवं लौंगलता विशेष रूप से चयनित है।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: ['Hariharpur Sangeet Gharana (Purvanchal Classical Vocal & Tabla!)'],
      folkArts: ['Dhobia Folk Dance', 'Natwari Dance', 'Birha & Kajri'],
      sahitya: ['Rahul Sankrityayan', 'Ayodhya Singh Upadhyay "Hariaudh"', 'Kaifi Azmi', 'Shibli Nomani'],
      isCulturalHub: true,
      note: {
        en: 'Cultural powerhouse: Hariharpur Music Gharana, Dhobia folk dance, plus Rahul Sankrityayan, Hariaudh & Kaifi Azmi!',
        hi: 'हरिहरपुर संगीत घराना, धोबिया लोकनृत्य तथा राहुल सांकृत्यायन, अयोध्या सिंह उपाध्याय "हरिऔध" व कैफ़ी आज़मी की भूमि।',
      },
    },
    revolt1857: 'Kunwar Singh (held Azamgarh briefly in 1858)',
  },

  Baghpat: {
    industry: {
      parks: ['Khekra Handloom & Home Furnishing Cluster'],
      psus: [],
      expressways: ['Eastern Peripheral Expressway', 'Delhi–Saharanpur Economic Corridor'],
      note: {
        en: 'NCR textile/handloom export belt (GI-tagged Home Furnishings) & major sugar industry.',
        hi: 'एनसीआर का हथकरघा निर्यात क्षेत्र (जीआई-टैग प्राप्त होम फर्निशिंग), ईस्टर्न पेरिफेरल एक्सप्रेसवे एवं प्रमुख चीनी उद्योग।',
      },
    },
    odoc: {
      dish: 'Baghpat Ghewar',
      hiDish: 'बागपत घेवर',
      secondaryDishes: ['Gur-Patti'],
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Official ODOC 2026 signature sweet: crisp honeycomb Baghpat Ghewar steeped in saffron syrup.',
        hi: 'ओडीओसी 2026 के अंतर्गत बागपत का केसरिया कुरकुरा घेवर आधिकारिक रूप से चयनित है।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Ragini Folk Singing', 'Swang'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Khari Boli Ragini folk singing & Pura Mahadev Mela.',
        hi: 'खड़ी बोली रागिनी लोकगीत, स्वांग एवं पुरा महादेव मेला।',
      },
    },
  },

  Bahraich: {
    industry: {
      parks: ['Terai Agro & Bamboo Craft Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Terai agro-processing & Wheat-Stalk Handicraft cluster.',
        hi: 'तराई कृषि-प्रसंस्करण एवं गेहूं-डंठल हस्तकला (व्हीट-स्टॉक क्राफ्ट) संकुल।',
      },
    },
    odoc: {
      dish: 'Terai Kheer & Maize-Jaggery Roti',
      hiDish: 'तराई खीर एवं मक्का-गुड़ रोटी',
      category: 'staple_drink',
      isIconicCluster: false,
      note: {
        en: 'Terai rice-milk sweets and rural winter delicacies.',
        hi: 'तराई क्षेत्र की पारंपरिक खीर एवं शीतकालीन गुड़ व्यंजन।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Syed Salar Mela (UPPSC super-PYQ)', 'Tharu Folk Dances'],
      sahitya: [],
      isCulturalHub: true,
      note: {
        en: 'Hosts the iconic Syed Salar Mela (repeatedly asked in UPPSC Prelims) & Tharu tribal culture.',
        hi: 'प्रसिद्ध सैयद सालार मेला (यूपीपीएससी का अत्यंत महत्वपूर्ण प्रश्न) एवं थारू जनजातीय लोक संस्कृति।',
      },
    },
  },

  Ballia: {
    industry: {
      parks: ['Bindi (Tikuli) Micro-Enterprise Cluster'],
      psus: [],
      expressways: ['Purvanchal Expressway Link (Buxar–Ballia)'],
      note: {
        en: 'Famous for Bindi (Tikuli) artisan households & rural agro-processing.',
        hi: 'बिंदी (टिकुली) कुटीर शिल्प संकुल एवं पूर्वांचल एक्सप्रेसवे लिंक (बक्सर–बलिया) से जुड़ाव।',
      },
    },
    odoc: {
      dish: 'Thekua & Baati-Chokha (Sattu)',
      hiDish: 'ठेकुआ एवं सत्तू बाटी-चोखा',
      secondaryDishes: ['Khaja'],
      category: 'staple_drink',
      isIconicCluster: true,
      note: {
        en: 'Official ODOC 2026 highlight: crispy wheat-jaggery Thekua & coal-roasted Sattu Baati-Chokha.',
        hi: 'ओडीओसी 2026 में बलिया का कुरकुरा ठेकुआ एवं सत्तू बाटी-चोखा प्रमुख व्यंजन हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Dadri Cattle Fair (2nd largest in India)', 'Birha, Chaiti & Chhath Songs', 'Dhobia'],
      sahitya: ['Acharya Hazari Prasad Dwivedi (birthplace)', 'Bhairav Prasad Gupta'],
      isCulturalHub: true,
      note: {
        en: 'Dadri Mela, Bhojpuri folk music, and birthplace of Acharya Hazari Prasad Dwivedi.',
        hi: 'ददरी पशु मेला (भारत का दूसरा सबसे बड़ा), भोजपुरी लोकगीत एवं आचार्य हजारी प्रसाद द्विवेदी की जन्मभूमि।',
      },
    },
    revolt1857: 'Mangal Pandey (1857, Nagwa) & Chittu Pandey (1942 Quit India Parallel Govt — "Baghi Ballia"!)',
  },

  Balrampur: {
    industry: {
      parks: ['Balrampur Chini Mills Agro Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Major sugarcane & pulses processing belt.',
        hi: 'प्रमुख गन्ना एवं दलहन प्रसंस्करण उद्योग क्षेत्र।',
      },
    },
    odoc: {
      dish: 'Urad Dal Kachori & Imarti',
      hiDish: 'उड़द दाल कचौड़ी एवं इमरती',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Pulse-rich Awadh Terai savoury snacks.',
        hi: 'दलहन आधारित पारंपरिक कचौड़ी एवं मिठाइयां।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Devipatan Mela (Tulsipur)', 'Tharu Tribal Folk Dance'],
      sahitya: [],
      isCulturalHub: true,
      note: {
        en: 'Devipatan Shakti Peeth Mela (Tulsipur) & India’s first Tharu Tribal Museum (Imliya Koder).',
        hi: 'देवीपाटन शक्तिपीठ मेला (तुलसीपुर) एवं भारत का प्रथम थारू जनजातीय संग्रहालय (इमलिया कोडर)।',
      },
    },
  },

  Banda: {
    industry: {
      parks: ['Shajar Stone & Bundelkhand Agro Park'],
      psus: [],
      expressways: ['Bundelkhand Expressway'],
      note: {
        en: 'Bundelkhand Expressway corridor & GI-tagged Shajar stone lapidary workshops.',
        hi: 'बुंदेलखंड एक्सप्रेसवे पर स्थित एवं जीआई-टैग प्राप्त शजर पत्थर शिल्प संकुल।',
      },
    },
    odoc: {
      dish: 'Banda Sohan Halwa',
      hiDish: 'बांदा सोहन हलवा',
      secondaryDishes: ['Mahua Laddu'],
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Official ODOC 2026 showcase sweet: rich caramelized sprouted-wheat Banda Sohan Halwa.',
        hi: 'ओडीओसी 2026 में बांदा का अंकुरित गेहूं व घी से बना सोहन हलवा प्रमुख मिठाई है।',
      },
    },
    cultureProfile: {
      dialect: 'Bundeli',
      gharanas: [],
      folkArts: ['Rai & Diwari Dance', 'Alha Ballad', 'Kalinjar Mela'],
      sahitya: ['Vamdev Rishi heritage'],
      isCulturalHub: false,
      note: {
        en: 'Bundeli folk traditions & Kalinjar Fort fair.',
        hi: 'बुंदेली लोक कला (राई, दिवारी, आल्हा) एवं कालिंजर दुर्ग मेला।',
      },
    },
    revolt1857: 'Nawab Ali Bahadur II (Banda — allied with Rani Lakshmibai & Tatya Tope in 1857)',
  },

  Barabanki: {
    industry: {
      parks: ['Barabanki Handloom & Mentha Processing Hub'],
      psus: [],
      expressways: ['Purvanchal Expressway'],
      note: {
        en: 'Purvanchal Expressway & SCR industrial zone; India’s Mentha & Handloom hub.',
        hi: 'पूर्वांचल एक्सप्रेसवे एवं राज्य राजधानी क्षेत्र (एससीआर) में स्थित; मेंथा व हथकरघा उद्योग का प्रमुख केंद्र।',
      },
    },
    odoc: {
      dish: 'Chandrakala & Dewa Lal Peda',
      hiDish: 'चंद्रकला एवं देवा लाल पेड़ा',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'ODOC 2026 star entry: crescent-shaped khoya-stuffed Chandrakala sweet & Dewa Sharif Lal Peda.',
        hi: 'ओडीओसी 2026 में बाराबंकी की खोया-युक्त चंद्रकला एवं देवा शरीफ़ का लाल पेड़ा चयनित हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Dewa Sharif Mela (Kartik — Sufi Qawwali & Unity Fair!)'],
      sahitya: [],
      isCulturalHub: true,
      note: {
        en: 'Dewa Sharif Mela (Haji Waris Ali Shah) is one of UPPSC’s highest-frequency cultural PYQs.',
        hi: 'देवा शरीफ़ मेला (हाजी वारिस अली शाह) — यूपीपीएससी परीक्षा का सर्वाधिक पूछा जाने वाला सांस्कृतिक मेला।',
      },
    },
  },

  Bareilly: {
    industry: {
      parks: ['Mega Food Park (Baheri)', 'Bareilly Zari & Bamboo Cluster'],
      psus: ['IFFCO Aonla Fertilizer Plant', 'IVRI & CARI (Izatnagar)'],
      expressways: [],
      note: {
        en: 'IFFCO Aonla fertilizer complex, Baheri Mega Food Park, and GI-tagged Zari/Cane-Bamboo clusters.',
        hi: 'इफको आंवला उर्वरक संयंत्र, बहेड़ी मेगा फूड पार्क एवं जीआई-टैग प्राप्त ज़री-ज़रदोज़ी तथा बेंत-बांस संकुल।',
      },
    },
    odoc: {
      dish: 'Bareilly Barfi, Sewaiyan & Chaat',
      hiDish: 'बरेली बर्फी, सेवइयां एवं चाट',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Rohilkhand ODOC culinary hub featuring delicate khoya Barfi, Sewaiyan and street Chaat.',
        hi: 'ओडीओसी में रुहेलखंड की प्रसिद्ध खोया बर्फी, सेवइयां एवं चाट शामिल हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: ['Rohilkhand Surma & Manjha Heritage'],
      folkArts: ['Ramganga Chaubari Mela', 'Jhumka Heritage'],
      sahitya: ['Radheshyam Kathavachak (Ramayana)'],
      isCulturalHub: true,
      note: {
        en: 'Centre of Rohilkhand heritage, 1857 leadership, and Chaubari Ramganga Mela.',
        hi: 'रुहेलखंड विरासत, 1857 की क्रांति का नेतृत्व एवं रामगंगा चौबारी मेला।',
      },
    },
    revolt1857: 'Khan Bahadur Khan Rohilla (proclaimed Nawab of Rohilkhand in 1857!)',
  },

  Basti: {
    industry: {
      parks: ['Basti Wood Craft & Sugar Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Wood Craft ODOP & Indo-Israel Centre of Excellence for Fruits.',
        hi: 'काष्ठ कला (ओडीओपी) एवं भारत–इज़राइल फल उत्कृष्टता केंद्र।',
      },
    },
    odoc: {
      dish: 'Khoya Peda & Chura-Matar',
      hiDish: 'खोया पेड़ा एवं चूड़ा-मटर',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Regional Purvanchal sweets and winter snacks.',
        hi: 'क्षेत्रीय पूर्वांचल पेड़ा एवं शीतकालीन चूड़ा-मटर।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Makhauda Mela', 'Avadhi-Bhojpuri Lokgeet'],
      sahitya: ['Acharya Ramchandra Shukla (Agona, Basti — Father of Hindi Literary Criticism!)'],
      isCulturalHub: true,
      note: {
        en: 'Birthplace of Acharya Ramchandra Shukla ("Hindi Sahitya ka Itihas").',
        hi: 'हिंदी साहित्यिक आलोचना के जनक आचार्य रामचंद्र शुक्ल (अगोना, बस्ती) की जन्मभूमि।',
      },
    },
    revolt1857: 'Chhawani Shaheed Sthal (250+ martyrs hanged on Peepal tree in 1857–58)',
  },

  Bhadohi: {
    industry: {
      parks: ['Bhadohi Carpet Expo Mart & SEZ'],
      psus: ['IICT (Indian Institute of Carpet Technology)'],
      expressways: [],
      note: {
        en: 'Carpet City of India — accounts for ~60% of India’s handmade carpet exports.',
        hi: 'भारत की कालीन नगरी — भारतीय कालीन प्रौद्योगिकी संस्थान (आईआईसीटी) एवं कालीन एक्सपो मार्ट (विशेष आर्थिक क्षेत्र)।',
      },
    },
    odoc: {
      dish: 'Dal Peetha & Sattu Kachori',
      hiDish: 'दाल पीठा एवं सत्तू कचौड़ी',
      category: 'staple_drink',
      isIconicCluster: false,
      note: {
        en: 'Steamed rice-flour lentil dumplings (Dal Peetha) & traditional Purvanchal snacks.',
        hi: 'भदोही का पारंपरिक भाप में पका दाल पीठा एवं सत्तू कचौड़ी।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Carpet Weaving Tradition', 'Sitamarhi Mela', 'Birha'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Persian-influenced hand-knotted carpet weaving & Sitamarhi Mela.',
        hi: 'हस्तनिर्मित कालीन बुनाई परंपरा, बिरहा एवं सीतामढ़ी मेला।',
      },
    },
  },

  Bijnor: {
    industry: {
      parks: ['Nagina Wood Craft Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'GI-tagged Nagina Ebony Wood Carving & major sugar-paper belt.',
        hi: 'जीआई-टैग प्राप्त नगीना आबनूस काष्ठ शिल्प एवं प्रमुख गन्ना-कागज उद्योग क्षेत्र।',
      },
    },
    odoc: {
      dish: 'Bijnori Gur-Khoya & Balushahi',
      hiDish: 'बिजनौरी गुड़-खोया एवं बालूशाही',
      category: 'gur_winter',
      isIconicCluster: false,
      note: {
        en: 'Sugarcane-belt winter jaggery confections and Balushahi.',
        hi: 'गन्ना पट्टी की शीतकालीन गुड़-मिश्रित मिठाइयां एवं बालूशाही।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Vidur Kuti Ganga Mela', 'Buksa & Mahigir Tribal Heritage'],
      sahitya: ['Dushyant Kumar (birthplace — famous Hindi Ghazal poet!)'],
      isCulturalHub: true,
      note: {
        en: 'Birthplace of Hindi ghazal pioneer Dushyant Kumar ("Saaye mein Dhoop") & Vidur Kuti Mela.',
        hi: 'हिंदी ग़ज़ल के अग्रदूत कवि दुष्यंत कुमार का जन्मस्थान एवं विदुर कुटी गंगा मेला।',
      },
    },
  },

  Budaun: {
    industry: {
      parks: ['Budaun Zari-Zardozi & Mentha Cluster'],
      psus: [],
      expressways: ['Ganga Expressway'],
      note: {
        en: 'Connected by Ganga Expressway; major Mentha & Zari-Zardozi centre.',
        hi: 'गंगा एक्सप्रेसवे पर स्थित; मेंथा एवं ज़री-ज़रदोज़ी उद्योग का प्रमुख केंद्र।',
      },
    },
    odoc: {
      dish: 'Budauni Peda & Sohan Papdi',
      hiDish: 'बदायूं पेड़ा एवं सोहन पापड़ी',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Signature ODOC slow-cooked caramelized Budauni Peda & flaky Sohan Papdi.',
        hi: 'ओडीओसी में धीमी आंच पर भुना बदायूं का पेड़ा एवं सोहन पापड़ी प्रसिद्ध हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: ['Sahaswan–Rampur Gharana (Ustad Nissar Hussain Khan, Ghulam Mustafa Khan)'],
      folkArts: ['Kakora Mela (Mini Kumbh of Rohilkhand!)'],
      sahitya: ['Nizamuddin Auliya (birthplace)', 'Shakeel Badayuni', 'Abdul Qadir Badauni'],
      isCulturalHub: true,
      note: {
        en: 'Sahaswan music lineage, Kakora Mela, Hazrat Nizamuddin Auliya & Shakeel Badayuni.',
        hi: 'सहसवान संगीत घराना, ककोरा मेला (रुहेलखंड का मिनी कुंभ), निज़ामुद्दीन औलिया एवं शकील बदायूंनी।',
      },
    },
  },

  Bulandshahr: {
    industry: {
      parks: ['Khurja Ceramic & Pottery Cluster'],
      psus: ['Narora Atomic Power Station (NPCIL)', 'CGCRI Khurja'],
      expressways: ['Ganga Expressway'],
      note: {
        en: 'UP’s ONLY Nuclear Power Plant (Narora), Khurja Ceramic City (GI), and Ganga Expressway corridor.',
        hi: 'उत्तर प्रदेश का एकमात्र परमाणु विद्युत संयंत्र (नरौरा), खुर्जा सिरेमिक सिटी (जीआई) एवं गंगा एक्सप्रेसवे गलियारा।',
      },
    },
    odoc: {
      dish: 'Khurja Khurchan & Mawa Barfi',
      hiDish: 'खुर्जा खुरचन एवं मावा बर्फी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Western Doab dairy sweets — Khurchan and Mawa Barfi.',
        hi: 'पश्चिमी दोआब की प्रसिद्ध खुर्जा खुरचन एवं मावा बर्फी।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: ['Khurja Gharana (Vocal & Sarangi)'],
      folkArts: ['Anupshahr Ganga Snan Mela'],
      sahitya: ['Ziauddin Barani (Baran/Bulandshahr — Tarikh-i-Firoz Shahi!)'],
      isCulturalHub: true,
      note: {
        en: 'Medieval historian Ziauddin Barani hailed from Baran (Bulandshahr)!',
        hi: 'मध्यकालीन इतिहासकार ज़ियाउद्दीन बरनी ("तारीख़-ए-फ़िरोज़शाही") बरन (बुलंदशहर) के निवासी थे।',
      },
    },
  },

  Chandauli: {
    industry: {
      parks: ['Chandauli Rice Milling & EDFC Logistics Hub'],
      psus: ['Pt. DDU Nagar Railway Marshalling Yard & EDFC Junction'],
      expressways: [],
      note: {
        en: 'Major Eastern Dedicated Freight Corridor (EDFC) railway junction at Pt. DDU Nagar & Rice Bowl hub.',
        hi: 'पंडित दीनदयाल उपाध्याय नगर में पूर्वी समर्पित माल ढुलाई गलियारा (ईडीएफसी) जंक्शन एवं धान का कटोरा (चावल मिलिंग केंद्र)।',
      },
    },
    odoc: {
      dish: 'Adamchini Rice Kheer & Chura-Matar',
      hiDish: 'आदमचीनी चावल की खीर एवं चूड़ा-मटर',
      category: 'staple_drink',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'Features GI-tagged aromatic Adamchini Rice & Black Rice preparations under ODOC.',
        hi: 'जीआई-टैग प्राप्त सुगंधित आदमचीनी चावल एवं काले चावल की खीर तथा चूड़ा-मटर (ओडीओसी)।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Kajri, Birha & Karma'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Birthplace of PM Lal Bahadur Shastri (Mughalsarai / Pt. DDU Nagar).',
        hi: 'पूर्व प्रधानमंत्री लाल बहादुर शास्त्री की जन्मभूमि (मुगलसराय/पंडित दीनदयाल उपाध्याय नगर) एवं भोजपुरी लोक संस्कृति।',
      },
    },
  },

  Chitrakoot: {
    industry: {
      isDefenceNode: true,
      parks: ['Chitrakoot Defence Node & Wooden Toy Cluster'],
      psus: [],
      expressways: ['Bundelkhand Expressway (Origin at Bharatkoop)'],
      note: {
        en: 'UP Defence Corridor Node (UAVs/drones) + Starting point of the 296-km Bundelkhand Expressway!',
        hi: 'उत्तर प्रदेश रक्षा औद्योगिक गलियारा नोड (ड्रोन/यूएवी) एवं 296 किमी लंबे बुंदेलखंड एक्सप्रेसवे का प्रारंभिक बिंदु (भरतकूप)।',
      },
    },
    odoc: {
      dish: 'Bundeli Khoya Peda & Mahua Laddu',
      hiDish: 'बुंदेली खोया पेड़ा एवं महुआ लड्डू',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Traditional Bundeli temple sweets and forest Mahua laddus.',
        hi: 'बुंदेली मंदिरों का पारंपरिक पेड़ा एवं वन्य महुआ के लड्डू।',
      },
    },
    cultureProfile: {
      dialect: 'Bundeli',
      gharanas: [],
      folkArts: ['Ramayana Mela (Chitrakoot)', 'Diwali Deepdan Mela', 'Rai & Pai Danda'],
      sahitya: ['Goswami Tulsidas (birthplace Rajapur — Ramcharitmanas!)'],
      isCulturalHub: true,
      note: {
        en: 'Birthplace of Goswami Tulsidas (Rajapur) and host of national Ramayana Mela.',
        hi: 'गोस्वामी तुलसीदास (राजापुर) का जन्मस्थान एवं राष्ट्रीय रामायण मेला।',
      },
    },
  },

  Deoria: {
    industry: {
      parks: ['Pratappur Historic Sugar Belt (India’s 1st Sugar Mill, 1903)'],
      psus: [],
      expressways: [],
      note: {
        en: 'Site of India’s FIRST sugar mill (Pratappur, 1903); agro & decorative craft cluster.',
        hi: 'भारत की प्रथम चीनी मिल (प्रतापपुर, 1903) यहीं स्थापित हुई थी; कृषि एवं सजावटी शिल्प संकुल।',
      },
    },
    odoc: {
      dish: 'Khaja & Anarsa',
      hiDish: 'खजा एवं अनरसा',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Traditional Purvanchal crisp layered Khaja and sesame-coated Anarsa.',
        hi: 'पूर्वांचल का पारंपरिक कुरकुरा खजा एवं तिल-युक्त अनरसा।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Barhaj Mela', 'Birha & Sohar'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Bhojpuri cultural belt along Ghaghara & Rapti.',
        hi: 'घाघरा–राप्ती तटीय भोजपुरी लोक संस्कृति एवं बरहज मेला।',
      },
    },
  },

  Etah: {
    industry: {
      parks: ['Jalesar Brass Bell & Ghungroo Cluster'],
      psus: ['Jawaharpur Thermal Power Project'],
      expressways: [],
      note: {
        en: 'GI-tagged Jalesar Dhatu Shilp (bells & ankle bells) + Jawaharpur Thermal Power Plant.',
        hi: 'जीआई-टैग प्राप्त जलेसर धातु शिल्प (घंटी एवं घुंघरू) तथा जवाहरपुर तापीय विद्युत परियोजना।',
      },
    },
    odoc: {
      dish: 'Khoya Barfi & Chikori',
      hiDish: 'खोया बर्फी एवं चिकोरी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Braj dairy sweets and chicory-spiced winter snacks.',
        hi: 'ब्रज क्षेत्र की खोया बर्फी एवं चिकोरी मसाला व्यंजन।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: [],
      folkArts: ['Rasiya', 'Jalesar Metal Craft'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Braj heritage and Early Iron Age Atranjikhera site.',
        hi: 'ब्रज संस्कृति एवं प्रारंभिक लौह युग का अतरंजीखेड़ा पुरातात्विक स्थल।',
      },
    },
  },

  Etawah: {
    industry: {
      parks: ['Etawah Handloom Textile Cluster'],
      psus: [],
      expressways: ['Agra–Lucknow Expressway', 'Bundelkhand Expressway (Terminus at Kudrail)'],
      note: {
        en: 'Junction of Agra–Lucknow & Bundelkhand Expressways (Kudrail) + Textile weaving cluster.',
        hi: 'आगरा–लखनऊ एवं बुंदेलखंड एक्सप्रेसवे का संगम स्थल (कुदरैल) तथा हथकरघा वस्त्र बुनाई संकुल।',
      },
    },
    odoc: {
      dish: 'Etawah Besan Laddu & Kachori',
      hiDish: 'इटावा बेसन लड्डू एवं कचौड़ी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Traditional Doab besan sweets and spiced kachori.',
        hi: 'दोआब क्षेत्र के पारंपरिक बेसन लड्डू एवं मसालेदार कचौड़ी।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: ['Etawah Gharana / Imdadkhani Gharana (Sitar & Surbahar — Ustad Imdad Khan, Vilayat Khan!)'],
      folkArts: ['Saifai Mahotsav', 'Nautanki'],
      sahitya: ['Deva Kavi (Reeti Kaal)', 'Babu Gulabrai'],
      isCulturalHub: true,
      note: {
        en: 'World-famous Imdadkhani (Etawah) Sitar Gharana of Ustad Vilayat Khan!',
        hi: 'विश्व प्रसिद्ध इमदादख़ानी (इटावा) सितार घराना (उस्ताद इमदाद ख़ान एवं उस्ताद विलायत ख़ान)!',
      },
    },
  },

  Farrukhabad: {
    industry: {
      parks: ['Farrukhabad Block Printing & Zardozi Cluster'],
      psus: [],
      expressways: ['Ganga Expressway (adjacent)'],
      note: {
        en: 'GI-tagged Cotton Block Printing cluster & major potato agro-cold storage belt.',
        hi: 'जीआई-टैग प्राप्त सूती ब्लॉक प्रिंटिंग संकुल एवं प्रमुख आलू शीतगृह (कोल्ड स्टोरेज) पट्टी।',
      },
    },
    odoc: {
      dish: 'Namkeen Dalmoth & Bhuna Aloo Chaat',
      hiDish: 'नमकीन दालमोट एवं भुना आलू चाट',
      category: 'chaat_snacks',
      isIconicCluster: true,
      note: {
        en: 'Iconic ODOC snack belt celebrating UP’s potato hub with smoky Bhuna Aloo Chaat & crisp Dalmoth.',
        hi: 'ओडीओसी में फ़र्रुख़ाबाद की कुरकुरी दालमोट एवं भुना आलू चाट प्रमुखता से चयनित हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: ['Farrukhabad Tabla Gharana (Haji Vilayat Ali Khan, Ustad Amir Hussain Khan!)'],
      folkArts: ['Kampil Jain Mela', 'Ramnagaria Mela'],
      sahitya: ['Mahadevi Verma (birthplace — Chhayavaad poetess!)', 'Dr. Ram Manohar Lohia (karma-kshetra)'],
      isCulturalHub: true,
      note: {
        en: 'Double cultural icon: Farrukhabad Tabla Gharana + birthplace of Mahadevi Verma!',
        hi: 'फ़र्रुख़ाबाद तबला घराना एवं छायावादी कवयित्री महादेवी वर्मा का जन्मस्थान!',
      },
    },
  },

  Fatehpur: {
    industry: {
      parks: ['Malwan Industrial Area & Bedsheet Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Bedsheet weaving & iron fabrication MSME cluster in Doab.',
        hi: 'मलवां औद्योगिक क्षेत्र, बेडशीट बुनाई एवं लौह निर्माण एमएसएमई संकुल।',
      },
    },
    odoc: {
      dish: 'Bedmi Puri & Alwa-Sattu',
      hiDish: 'बेडमी पूरी एवं सत्तू',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Listed in ODOC regional specialties for traditional spiced Bedmi Puri.',
        hi: 'ओडीओसी में फ़तेहपुर की पारंपरिक मसालेदार बेडमी पूरी शामिल है।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Bhitaura Ganga Mela'],
      sahitya: ['Ganesh Shankar Vidyarthi (journalist-martyr)', 'Sohan Lal Dwivedi'],
      isCulturalHub: false,
      note: {
        en: 'Birthplace of freedom-era editor Ganesh Shankar Vidyarthi & poet Sohan Lal Dwivedi.',
        hi: 'स्वतंत्रता सेनानी पत्रकार गणेश शंकर विद्यार्थी एवं कवि सोहन लाल द्विवेदी की कर्मभूमि।',
      },
    },
    revolt1857: 'Hikmatullah & Thakur Jodha Singh (Bawani Imli — 52 freedom fighters hanged in 1858)',
  },

  Firozabad: {
    industry: {
      parks: ['Firozabad Glass & Bangle Park'],
      psus: ['CDGI (Centre for Development of Glass Industry)'],
      expressways: ['Agra–Lucknow Expressway'],
      note: {
        en: 'Produces ~70% of India’s glass bangles (GI + ODOP); served by Agra–Lucknow Expressway.',
        hi: 'भारत की लगभग 70% कांच की चूड़ियों का उत्पादन (जीआई एवं ओडीओपी) तथा आगरा–लखनऊ एक्सप्रेसवे से जुड़ाव।',
      },
    },
    odoc: {
      dish: 'Bedai-Sabzi & Jalebi',
      hiDish: 'बेड़ई-सब्ज़ी एवं जलेबी',
      category: 'chaat_snacks',
      isIconicCluster: true,
      note: {
        en: 'Classic Braj–Doab ODOC breakfast pairing: puffed spiced Bedai with tangy potato curry & crisp Jalebi.',
        hi: 'ओडीओसी में फ़िरोज़ाबाद की फूली हुई बेड़ई-सब्ज़ी एवं कुरकुरी जलेबी प्रमुख हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: [],
      folkArts: ['Suhag Nagari Glass Art', 'Rasiya'],
      sahitya: ['Banarasidas Chaturvedi'],
      isCulturalHub: false,
      note: {
        en: 'Braj cultural zone & Chandawar battlefield heritage.',
        hi: 'सुहाग नगरी ब्रज संस्कृति एवं ऐतिहासिक चंदावर युद्ध की विरासत।',
      },
    },
  },

  'Gautam Buddha Nagar': {
    industry: {
      parks: ['Medical Device Park (YEIDA)', 'Toy Park (Sector 33)', 'Apparel Park', 'Film City & Noida SEZ', 'Semiconductor/Data Centre Hub'],
      psus: ['NTPC Dadri (Thermal & Gas)'],
      expressways: ['Yamuna Expressway (Origin at Greater Noida)', 'Eastern Peripheral Expressway'],
      intlAirport: 'Noida International Airport (Jewar)',
      note: {
        en: 'UP’s premier tech & infra hub: Noida Intl Airport (Jewar), Medical Device Park, Toy Park, Noida SEZ & NTPC Dadri!',
        hi: 'उत्तर प्रदेश का प्रमुख तकनीकी केंद्र: नोएडा अंतरराष्ट्रीय हवाई अड्डा (जेवर), मेडिकल डिवाइस पार्क, टॉय पार्क, फ़िल्म सिटी, नोएडा विशेष आर्थिक क्षेत्र एवं एनटीपीसी दादरी।',
      },
    },
    odoc: {
      dish: 'Kachori-Sabzi & Khoya Lassi',
      hiDish: 'कचौड़ी-सब्ज़ी एवं खोया लस्सी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Western NCR snacks and dairy beverages.',
        hi: 'पश्चिमी एनसीआर क्षेत्र की पारंपरिक कचौड़ी-सब्ज़ी एवं लस्सी।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Ragini', 'Buddh International Circuit'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Khari Boli NCR belt; Bisrakh & Dankaur heritage.',
        hi: 'खड़ी बोली एनसीआर क्षेत्र एवं बिसरख तथा दनकौर की पौराणिक विरासत।',
      },
    },
  },

  Ghaziabad: {
    industry: {
      parks: ['Sahibabad Industrial Area', 'Tronica City', 'Namo Bharat RRTS Hub'],
      psus: ['CEL (Central Electronics Ltd)', 'BEL (Bharat Electronics)', 'Hindon Air Force Station'],
      expressways: ['Delhi–Meerut Expressway', 'Eastern Peripheral Expressway'],
      note: {
        en: 'Gateway of UP — Electronics/Defence PSUs (BEL, CEL) & India’s 1st Namo Bharat RRTS rail corridor!',
        hi: 'उत्तर प्रदेश का प्रवेश द्वार — बीईएल व सीईएल जैसे रक्षा एवं इलेक्ट्रॉनिक्स सार्वजनिक उपक्रम तथा भारत की प्रथम नमो भारत आरआरटीएस रेल सेवा।',
      },
    },
    odoc: {
      dish: 'Soya Chaap & Bedmi-Kachori',
      hiDish: 'सोया चाप एवं बेड़मी-कचौड़ी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Listed under ODOC 2026 NCR savoury dishes (Soya Chaap).',
        hi: 'ओडीओसी 2026 में ग़ाज़ियाबाद का लोकप्रिय सोया चाप शामिल है।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Ragini', 'Dudheshwar Nath Heritage'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Khari Boli NCR urban corridor.',
        hi: 'खड़ी बोली एनसीआर नगरीय संस्कृति एवं दूधेश्वरनाथ मंदिर विरासत।',
      },
    },
  },

  Ghazipur: {
    industry: {
      parks: ['Jute Wall Hanging Craft Cluster'],
      psus: ['Government Opium & Alkaloid Works (est. 1820 — ONLY in UP!)'],
      expressways: ['Purvanchal Expressway (Terminus at Hydaria)'],
      note: {
        en: 'UP’s ONLY Opium Factory (1820) + Eastern terminus of Purvanchal Expressway (Hydaria).',
        hi: 'उत्तर प्रदेश का एकमात्र राजकीय अफ़ीम कारख़ाना (स्थापना 1820) एवं पूर्वांचल एक्सप्रेसवे का अंतिम बिंदु (हैदरिया)।',
      },
    },
    odoc: {
      dish: 'Litti-Chokha & Launglata',
      hiDish: 'लिट्टी-चोखा एवं लौंगलता',
      category: 'staple_drink',
      isIconicCluster: false,
      note: {
        en: 'Classic Purvanchal–Bhojpuri Litti-Chokha and syrup-soaked Launglata.',
        hi: 'पूर्वांचल–भोजपुरी अंचल का पारंपरिक लिट्टी-चोखा एवं चाशनी-युक्त लौंगलता।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Birha & Kajri', 'Dhobia'],
      sahitya: ['Rahi Masoom Raza (birthplace — "Aadha Gaon" & Mahabharat screenplay!)'],
      isCulturalHub: true,
      note: {
        en: 'Birthplace of writer Rahi Masoom Raza & PVC Abdul Hamid; "Kashi ki Bahan".',
        hi: 'साहित्यकार राही मासूम रज़ा व परमवीर चक्र विजेता अब्दुल हमीद की जन्मभूमि; "काशी की बहन"।',
      },
    },
  },

  Gonda: {
    industry: {
      parks: ['Gonda Dal & Agro Processing Cluster'],
      psus: ['ITI Mankapur (Telecom Equipment PSU)'],
      expressways: [],
      note: {
        en: 'Home to ITI Mankapur telecom manufacturing plant (frequent UPPSC PSU PYQ!).',
        hi: 'आईटीआई मनकापुर दूरसंचार उपकरण कारख़ाना (सार्वजनिक उपक्रम) — यूपीपीएससी का प्रमुख औद्योगिक प्रश्न।',
      },
    },
    odoc: {
      dish: 'Dal Kachori & Peda',
      hiDish: 'दाल कचौड़ी एवं पेड़ा',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Pulses-belt kachori and Awadh dairy pedas.',
        hi: 'दलहन पट्टी की कचौड़ी एवं अवध क्षेत्र के पेड़े।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Paska Mela', 'Awadhi Lokgeet'],
      sahitya: ['Tulsidas’s Guru Narharidas Ashram (Sukar Kshetra, Paska)'],
      isCulturalHub: false,
      note: {
        en: 'Swaminarayan Chhapia & Paska Sukar Kshetra.',
        hi: 'स्वामीनारायण छपिया मंदिर एवं तुलसीदास के गुरु नरहरिदास का आश्रम (पसका सूकर क्षेत्र)।',
      },
    },
    revolt1857: 'Raja Devi Baksh Singh (Gonda — hero of 1857 in Devipatan/Awadh)',
  },

  Gorakhpur: {
    industry: {
      parks: ['GIDA (Gorakhpur Industrial Dev Authority)', 'Plastic Park', 'Flatted Factory Complex'],
      psus: ['HURL Fertilizer Plant (Reopened 2021)', 'AIIMS Gorakhpur', 'Gita Press (1923)'],
      expressways: ['Gorakhpur Link Expressway'],
      note: {
        en: 'Purvanchal industrial anchor: GIDA, Plastic Park, HURL Urea Plant & Gorakhpur Link Expressway.',
        hi: 'पूर्वांचल का औद्योगिक केंद्र: गीडा (गोरखपुर औद्योगिक विकास प्राधिकरण), प्लास्टिक पार्क, हर्ल यूरिया उर्वरक संयंत्र एवं गोरखपुर लिंक एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Gorakhpuri Litti-Chokha & Khichdi Prasad',
      hiDish: 'गोरखपुरी लिट्टी-चोखा एवं खिचड़ी प्रसाद',
      secondaryDishes: ['Chole-Samosa', 'Barfi'],
      category: 'staple_drink',
      isIconicCluster: true,
      note: {
        en: 'Signature ODOC 2026 Purvanchal comfort fare: smoky Litti-Chokha & Gorakhnath Makar Sankranti Khichdi!',
        hi: 'ओडीओसी 2026 में गोरखपुर का लिट्टी-चोखा, छोले-समोसा एवं गोरखनाथ मकर संक्रांति खिचड़ी प्रसाद चयनित हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Khichdi Mela (Makar Sankranti)', 'Gorakhpur Terracotta (GI)', 'Birha & Sohar'],
      sahitya: ['Firaq Gorakhpuri (Jnanpith Awardee)', 'Munshi Premchand (taught here)', 'Gita Press (Gandhi Peace Prize 2021)'],
      isCulturalHub: true,
      note: {
        en: 'Firaq Gorakhpuri, Gita Press (1923), Khichdi Mela, and GI-tagged Terracotta art!',
        hi: 'फ़िराक़ गोरखपुरी, गीता प्रेस (1923), खिचड़ी मेला एवं जीआई-टैग प्राप्त टेराकोटा कला।',
      },
    },
    revolt1857: 'Chauri Chaura Incident (4 Feb 1922 — Non-Cooperation suspended!) & Raja Harprasad Singh',
  },

  Hamirpur: {
    industry: {
      parks: ['Sumerpur Industrial Area & Footwear Cluster'],
      psus: [],
      expressways: ['Bundelkhand Expressway'],
      note: {
        en: 'Served by Bundelkhand Expressway; handcrafted Bundeli footwear cluster.',
        hi: 'बुंदेलखंड एक्सप्रेसवे से जुड़ाव एवं पारंपरिक हस्तनिर्मित बुंदेली जूता उद्योग।',
      },
    },
    odoc: {
      dish: 'Bundeli Gujhiya & Dal-Baati',
      hiDish: 'बुंदेली गुजिया एवं दाल-बाटी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Traditional Bundeli festive sweets and roasted wheat-lentil meal.',
        hi: 'पारंपरिक बुंदेली त्योहारी मिठाइयां एवं दाल-बाटी।',
      },
    },
    cultureProfile: {
      dialect: 'Bundeli',
      gharanas: [],
      folkArts: ['Rai & Pai Danda Dance', 'Alha Singing', 'Isuri Phag'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Bundeli folk dances (Rai, Pai Danda) and Alha traditions.',
        hi: 'बुंदेली लोकनृत्य (राई, पाई डंडा), ईसुरी फाग एवं आल्हा गायन परंपरा।',
      },
    },
  },

  Hapur: {
    industry: {
      parks: ['Pilkhuwa Textile & Handloom Park', 'Steel Pipe & Papad Cluster'],
      psus: ['IGMRI (Indian Grain Storage Management & Research Institute)'],
      expressways: ['Ganga Expressway', 'Delhi–Meerut Expressway'],
      note: {
        en: 'Pilkhuwa handloom & bedsheet hub on Ganga Expressway + IGMRI.',
        hi: 'पिलखुवा वस्त्र एवं हथकरघा पार्क, गंगा एक्सप्रेसवे तथा भारतीय अनाज भंडारण प्रबंधन एवं अनुसंधान संस्थान (आईजीएमआरआई)।',
      },
    },
    odoc: {
      dish: 'Hapur Masala Papad & Kulfi',
      hiDish: 'हापुड़ मसाला पापड़ एवं कुल्फ़ी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Famous across North India for crisp spiced Hapur Papad.',
        hi: 'संपूर्ण उत्तर भारत में प्रसिद्ध हापुड़ का कुरकुरा मसाला पापड़।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Garhmukteshwar Kartik Purnima Ganga Mela'],
      sahitya: [],
      isCulturalHub: true,
      note: {
        en: 'Garhmukteshwar Ganga Mela (Kartik Purnima) — frequent UPPSC Fair PYQ!',
        hi: 'गढ़मुक्तेश्वर कार्तिक पूर्णिमा गंगा मेला — यूपीपीएससी का प्रमुख मेला प्रश्न।',
      },
    },
  },

  Hardoi: {
    industry: {
      parks: ['PM MITRA Mega Textile Park (Lucknow–Hardoi Border, Atari)', 'Sandila Industrial Area'],
      psus: [],
      expressways: ['Ganga Expressway'],
      note: {
        en: 'Hosts India’s 1,000-acre PM MITRA Mega Textile Park (Lucknow–Hardoi border) + Ganga Expressway!',
        hi: 'लखनऊ–हरदोई सीमा (अटारी) पर भारत का 1,000 एकड़ का पीएम मित्र मेगा टेक्सटाइल पार्क एवं गंगा एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Sandila Laddu & Aloo Puri',
      hiDish: 'संडीला लड्डू एवं आलू पूरी',
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'Famous across UP for earthen-pot Sandila Besan Laddu & ODOC-listed Aloo Puri.',
        hi: 'मिट्टी की हांडी में बने प्रसिद्ध संडीला बेसन लड्डू एवं ओडीओसी में सूचीबद्ध आलू पूरी।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: [],
      folkArts: ['Hatyahaaran Tirth Fair', 'Phag & Nautanki'],
      sahitya: ['Nirala & Pratap Narayan Mishra links'],
      isCulturalHub: false,
      note: {
        en: 'Kannauji–Awadhi cultural transition & Battle of Bilgram heritage.',
        hi: 'कन्नौजी–अवधी सांस्कृतिक संगम, हत्याहरण तीर्थ मेला एवं बिलग्राम युद्ध विरासत।',
      },
    },
    revolt1857: 'Raja Narpat Singh (Ruiya Fort, Hardoi — defeated British forces in 1858)',
  },

  Hathras: {
    industry: {
      parks: ['Hathras Hing (Asafoetida) Processing Park'],
      psus: [],
      expressways: ['Yamuna Expressway (adjacent)'],
      note: {
        en: 'India’s #1 Hing (Asafoetida) processing hub (GI + ODOP) + brass & colour-gulal industry.',
        hi: 'भारत का प्रमुख हींग प्रसंस्करण केंद्र (जीआई एवं ओडीओपी) तथा पीतल व गुलाल उद्योग।',
      },
    },
    odoc: {
      dish: 'Hathras Rabri & Hing Kachori',
      hiDish: 'हाथरस रबड़ी एवं हींग कचौड़ी',
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'Iconic ODOC duo: thick caramelized Braj Rabri & fragrant GI-tagged Hathras Hing Kachori.',
        hi: 'ओडीओसी में हाथरस की गाढ़ी रबड़ी एवं जीआई-टैग प्राप्त सुगंधित हींग कचौड़ी प्रसिद्ध हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: ['Hathras Nautanki Gharana (Natharam Sharma Gaur — Swang/Sangeet)'],
      folkArts: ['Nautanki (Hathras Style)', 'Dauji Mela (Lakhi Mela)'],
      sahitya: ['Kaka Hathrasi (Padma Shri Hindi humour poet)'],
      isCulturalHub: true,
      note: {
        en: 'Hathras Style of Nautanki (opposed to Kanpur style!), Dauji Mela & poet Kaka Hathrasi!',
        hi: 'नौटंकी की हाथरस शैली (नथाराम शर्मा गौड़), दाऊजी लक्खी मेला एवं हास्य कवि काका हाथरसी!',
      },
    },
  },

  Jalaun: {
    industry: {
      parks: ['Kalpi Handmade Paper Cluster'],
      psus: [],
      expressways: ['Bundelkhand Expressway'],
      note: {
        en: 'GI-tagged Kalpi Handmade Paper industry & Bundelkhand Expressway transit.',
        hi: 'जीआई-टैग प्राप्त कालपी हस्तनिर्मित कागज़ (हैंडमेड पेपर) उद्योग एवं बुंदेलखंड एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Orai Gulab Jamun & Kalpi Gujiya',
      hiDish: 'उरई गुलाब जामुन एवं कालपी गुजिया',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Bundelkhand ODOC sweet hub — famous for juicy Orai Gulab Jamun and Kalpi Gujiya.',
        hi: 'ओडीओसी 2026 में उरई के रसीले गुलाब जामुन एवं कालपी की गुजिया चयनित हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Bundeli',
      gharanas: [],
      folkArts: ['Alha', 'Bundeli Rai & Shaira'],
      sahitya: ['Birbal / Mahesh Das (birthplace Kalpi)', 'Maharishi Ved Vyas heritage'],
      isCulturalHub: false,
      note: {
        en: 'Kalpi — birthplace of Akbar’s witty minister Birbal (Mahesh Das)!',
        hi: 'कालपी — अकबर के मंत्री बीरबल (महेश दास) की जन्मभूमि एवं महर्षि वेदव्यास से जुड़ी विरासत।',
      },
    },
  },

  Jaunpur: {
    industry: {
      parks: ['Satharia Industrial Area (SIDA)', 'Woollen Dari Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Satharia industrial hub & traditional Woollen Dari (carpet) weaving cluster.',
        hi: 'सथरिया औद्योगिक क्षेत्र (सीडा) एवं पारंपरिक ऊनी दरी (ओडीओपी) बुनाई संकुल।',
      },
    },
    odoc: {
      dish: 'Jaunpur Imarti (GI)',
      hiDish: 'जौनपुर इमरती (जीआई टैग)',
      secondaryDishes: ['Makuni (Sattu-Paratha)', 'Mooli'],
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'GI-tagged & ODOC 2026 crown jewel: pure desi-ghee fermented urad-dal Jaunpur Imarti (since Sharqi era)!',
        hi: 'जीआई-टैग प्राप्त एवं ओडीओसी 2026 का प्रमुख रत्न: देसी घी व उड़द दाल से निर्मित शर्की-युगीन जौनपुर इमरती!',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: ['Jaunpur Sharqi Music & Architecture ("Shiraz-e-Hind")'],
      folkArts: ['Kajri', 'Birha', 'Dhobia'],
      sahitya: ['Malik Muhammad Jayasi (Sharqi court patronage)', 'Pandit Vidyadhar'],
      isCulturalHub: true,
      note: {
        en: 'Called "Shiraz-e-Hind" under Sharqi Sultans (Sultan Hussain Sharqi invented Khayal & Rag Jaunpuri)!',
        hi: 'शर्की शासन में "शिराज़-ए-हिंद" — सुल्तान हुसैन शर्की ने ख़याल गायकी एवं राग जौनपुरी का विकास किया!',
      },
    },
    revolt1857: 'Raja Maheshwar Dayal / Dobhi Thakurs revolt (1857)',
  },

  Jhansi: {
    industry: {
      isDefenceNode: true,
      parks: ['BIDA (Bundelkhand Industrial Dev Authority)', 'Jhansi Defence Node'],
      psus: ['BHEL Jhansi (Transformers)', 'Bharat Dynamics Ltd (BDL Propellant Unit)'],
      expressways: ['N–S & E–W Highway Corridors', 'Bundelkhand Expressway Link'],
      note: {
        en: 'UP Defence Corridor Node (BDL propellants) + BHEL Jhansi + BIDA Industrial Township + N–S/E–W Crossing!',
        hi: 'उत्तर प्रदेश रक्षा औद्योगिक गलियारा नोड (बीडीएल प्रणोदक इकाई), भेल झांसी, बीडा औद्योगिक नगरी एवं उत्तर-दक्षिण व पूर्व-पश्चिम गलियारे का संगम।',
      },
    },
    odoc: {
      dish: 'Bundeli Dal-Bafla & Gujiya',
      hiDish: 'बुंदेली दाल-बाफला एवं गुजिया',
      category: 'staple_drink',
      isIconicCluster: true,
      note: {
        en: 'Featured in ODOC 2026 for iconic Bundelkhandi baked wheat-ghee Dal-Bafla & festive Gujiya.',
        hi: 'ओडीओसी 2026 में झांसी का पारंपरिक बुंदेली दाल-बाफला एवं गुजिया शामिल हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Bundeli',
      gharanas: [],
      folkArts: ['Rai (Peacock Dance)', 'Pai Danda (Bundeli Dandiya)', 'Diwari', 'Jal Vihar Mela (Mauranipur)'],
      sahitya: ['Rashtrakavi Maithili Sharan Gupt (Chirgaon)', 'Vrindavan Lal Verma ("Jhansi ki Rani")'],
      isCulturalHub: true,
      note: {
        en: 'Bundeli cultural capital: Rai & Pai Danda dances + Rashtrakavi Maithili Sharan Gupt (Chirgaon)!',
        hi: 'बुंदेली लोकनृत्य (राई, पाई डंडा) तथा राष्ट्रकवि मैथिलीशरण गुप्त (चिरगांव) एवं वृंदावनलाल वर्मा की भूमि।',
      },
    },
    revolt1857: 'Rani Lakshmibai (June 1857 — "Khoob ladi mardani"; fought Sir Hugh Rose)',
  },

  Kannauj: {
    industry: {
      parks: ['Kannauj International Perfume Park'],
      psus: ['FFDC (Fragrance & Flavour Development Centre)'],
      expressways: ['Agra–Lucknow Expressway'],
      note: {
        en: 'Perfume Capital of India — Perfume Park & FFDC on Agra–Lucknow Expressway.',
        hi: 'भारत की इत्र नगरी — अंतरराष्ट्रीय परफ्यूम पार्क, सुगंध एवं सुरस विकास केंद्र (एफएफडीसी) एवं आगरा–लखनऊ एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Gatta-Chaat & Rose-Scented Thandai',
      hiDish: 'गट्टा चाट एवं गुलाब ठंडाई',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Aromatic Kannauji rose-water sweets and Gatta-Chaat.',
        hi: 'सुगंधित कन्नौजी गुलाब-जल युक्त मिठाइयां एवं गट्टा चाट।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: [],
      folkArts: ['Deg-Bhapka Traditional Attar Distillation', 'Nautanki'],
      sahitya: ['Banabhatta (Harshavardhana court — "Harshacharita")', 'Bhavabhuti (Yashovarman court)'],
      isCulturalHub: true,
      note: {
        en: 'Core of Kannauji dialect & ancient Kanyakubja literary court (Banabhatta, Bhavabhuti)!',
        hi: 'कन्नौजी बोली का केंद्र तथा बाणभट्ट व भवभूति की प्राचीन कान्यकुब्ज साहित्यिक सभा!',
      },
    },
  },

  'Kanpur Dehat': {
    industry: {
      parks: ['Rania & Jainpur Industrial Areas (Aluminium)'],
      psus: [],
      expressways: [],
      note: {
        en: 'Aluminium utensil & plastic industrial clusters at Rania and Jainpur.',
        hi: 'रनियां एवं जैनपुर एल्युमिनियम बर्तन (ओडीओपी) व प्लास्टिक औद्योगिक संकुल।',
      },
    },
    odoc: {
      dish: 'Bati-Chokha & Khoya Barfi',
      hiDish: 'बाटी-चोखा एवं खोया बर्फी',
      category: 'staple_drink',
      isIconicCluster: false,
      note: {
        en: 'Rural Doab staples and khoya sweets.',
        hi: 'ग्रामीण दोआब का पारंपरिक बाटी-चोखा एवं खोया बर्फी।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: [],
      folkArts: ['Rasiya', 'Nautanki'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Paraunkh village (birthplace of 14th President Ram Nath Kovind).',
        hi: 'परौंख ग्राम (भारत के 14वें राष्ट्रपति रामनाथ कोविंद का जन्मस्थान) एवं कन्नौजी लोक संस्कृति।',
      },
    },
  },

  'Kanpur Nagar': {
    industry: {
      isDefenceNode: true,
      parks: ['Mega Leather Cluster (Ramaipur)', 'Kanpur Defence Node', 'Hosiery/Textile Cluster'],
      psus: ['HAL Kanpur', 'Adani Defence Ammunition Complex', 'Ordnance Factories (OFC/SAF/OPF)', 'ALIMCO', 'Lohia Corp'],
      expressways: ['Kanpur–Lucknow Expressway (Upcoming)'],
      note: {
        en: 'UP’s Heavy Defence & Industrial Capital: UPDIC Node (Adani Ammo + HAL + OFB), ALIMCO & Mega Leather Cluster!',
        hi: 'उत्तर प्रदेश की रक्षा एवं औद्योगिक राजधानी: रक्षा गलियारा नोड (अडाणी आयुध, एचएएल, आयुध निर्माणी), एलिम्को एवं मेगा लेदर क्लस्टर (रमईपुर)।',
      },
    },
    odoc: {
      dish: 'Thaggu ke Laddu & Badnam Kulfi',
      hiDish: 'ठग्गू के लड्डू एवं बदनाम कुल्फ़ी',
      secondaryDishes: ['Samosa-Chaat', 'Buknu'],
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Legendary Kanpur culinary icons under ODOC: suji-khoya "Thaggu ke Laddu", Badnam Kulfi & Samosa-Chaat!',
        hi: 'ओडीओसी में कानपुर के प्रसिद्ध "ठग्गू के लड्डू", बदनाम कुल्फ़ी एवं समोसा-चाट शामिल हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: ['Kanpur Nautanki Gharana (Sri Krishna Pahalwan — distinct from Hathras style!)'],
      folkArts: ['Nautanki (Kanpur Style)', 'Bithoor Ganga Mahotsav'],
      sahitya: ['Pratap Narayan Mishra', 'Ganesh Shankar Vidyarthi ("Pratap" newspaper!)', 'Shyamlal Gupta Parshad ("Jhanda Uncha Rahe Hamara")'],
      isCulturalHub: true,
      note: {
        en: 'Kanpur Style of Nautanki, "Pratap" press of Freedom Struggle, and Shyamlal Gupta Parshad!',
        hi: 'नौटंकी की कानपुर शैली (श्रीकृष्ण पहलवान), "प्रताप" समाचार पत्र (गणेश शंकर विद्यार्थी) एवं श्यामलाल गुप्त पार्षद।',
      },
    },
    revolt1857: 'Nana Saheb (Bithoor), Tatya Tope & Azimullah Khan (5 June 1857); HRA founded here (Oct 1924)!',
  },

  Kasganj: {
    industry: {
      parks: ['Zari-Zardozi Handicraft Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Zari-Zardozi artisan cluster & Soron pilgrimage economy.',
        hi: 'ज़री-ज़रदोज़ी हस्तशिल्प संकुल एवं सोरों तीर्थ अर्थव्यवस्था।',
      },
    },
    odoc: {
      dish: 'Peda & Khoya Gujiya',
      hiDish: 'पेड़ा एवं खोया गुजिया',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Braj–Doab temple sweets of Soron.',
        hi: 'ब्रज–दोआब क्षेत्र के सोरों तीर्थ के पारंपरिक पेड़ा एवं गुजिया।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: ['Amir Khusrau Legacy (Qawwali, Sitar, Tabla & Khayal pioneer!)'],
      folkArts: ['Soron Margashirsha Mela'],
      sahitya: ['Amir Khusrau (born 1253 CE at Patiyali — "Tuti-e-Hind", Father of Khadi Boli & Qawwali!)'],
      isCulturalHub: true,
      note: {
        en: 'SUPER-PYQ: Patiyali (Kasganj) is the birthplace of Amir Khusrau — pioneer of Sitar, Tabla, Qawwali & Khadi Boli!',
        hi: 'अत्यंत महत्वपूर्ण यूपीपीएससी प्रश्न: "तूती-ए-हिंद" अमीर ख़ुसरो (सितार, तबला, क़व्वाली एवं खड़ी बोली के जनक) का जन्म पटियाली (कासगंज) में हुआ!',
      },
    },
  },

  Kaushambi: {
    industry: {
      parks: ['Kaushambi Banana Food Processing Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Banana & Guava food processing cluster near Prayagraj.',
        hi: 'प्रयागराज के निकट केला (ओडीओपी) एवं अमरूद खाद्य प्रसंस्करण संकुल।',
      },
    },
    odoc: {
      dish: 'Banana Chips & Guava Barfi',
      hiDish: 'केले के चिप्स एवं अमरूद बर्फी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Banana & guava value-added snacks and sweets.',
        hi: 'केले एवं अमरूद से बने मूल्यवर्धित स्नैक्स और मिठाइयां।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Sheetla Mata Mela (Kada Dham)'],
      sahitya: ['Sant Malukdas (Kara Dham — "Ajgar kare na chakri...")'],
      isCulturalHub: true,
      note: {
        en: 'Kara (Kada Dham) was the seat of Bhakti saint Malukdas!',
        hi: 'कड़ा धाम (कौशांबी) भक्ति संत मलूकदास की कर्मभूमि एवं शीतला माता मेले का स्थल है।',
      },
    },
  },

  Kushinagar: {
    industry: {
      parks: ['Banana Fibre Craft Cluster'],
      psus: [],
      expressways: [],
      intlAirport: 'Kushinagar International Airport (2021)',
      note: {
        en: 'One of UP’s 5 International Airports (Buddhist Circuit hub) + Banana Fibre ODOP.',
        hi: 'उत्तर प्रदेश के 5 अंतरराष्ट्रीय हवाई अड्डों में से एक कुशीनगर अंतरराष्ट्रीय हवाई अड्डा (बौद्ध परिपथ) एवं केला रेशा (ओडीओपी)।',
      },
    },
    odoc: {
      dish: 'Lal Khurma & Banana Halwa',
      hiDish: 'लाल खुरमा एवं केला हलवा',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Highlighted in UP’s official ODOC 2026 release: ruby-red caramelized sugar-paneer sweet Lal Khurma!',
        hi: 'उत्तर प्रदेश सरकार की आधिकारिक ओडीओसी 2026 सूची में कुशीनगर का "लाल खुरमा" शामिल है!',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Buddha Purnima Mela', 'Birha & Sohar'],
      sahitya: ['Satchidananda Hirananda Vatsyayan "Agyeya" (Kasia/Kushinagar links)'],
      isCulturalHub: false,
      note: {
        en: 'Buddhist Mahaparinirvana heritage & Bhojpuri culture.',
        hi: 'बौद्ध महापरिनिर्वाण विरासत, अज्ञेय से जुड़ाव एवं भोजपुरी संस्कृति।',
      },
    },
  },

  'Lakhimpur Kheri': {
    industry: {
      parks: ['Terai Sugarcane & Jaggery Cluster', 'Tharu Craft Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'UP’s #1 Sugarcane producing district + Tharu tribal craft MSMEs.',
        hi: 'उत्तर प्रदेश का सर्वाधिक गन्ना उत्पादक ज़िला एवं थारू जनजातीय हस्तशिल्प संकुल।',
      },
    },
    odoc: {
      dish: 'Kheri Sugarcane Gur & Tharu Anadi Rice',
      hiDish: 'गन्ना गुड़ एवं थारू अनदी चावल',
      category: 'gur_winter',
      isIconicCluster: false,
      note: {
        en: 'Terai sugarcane jaggery and traditional Tharu rice delicacies.',
        hi: 'तराई का शुद्ध गन्ना गुड़ एवं थारू जनजाति के पारंपरिक चावल व्यंजन।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Tharu Tribe Culture (Diwali as mourning; Holi "Khichdi" dance!)', 'Gola Gokarnath Mela'],
      sahitya: [],
      isCulturalHub: true,
      note: {
        en: 'Tharu tribal traditions (observe Diwali as a day of mourning / Shok Parva — classic UPPSC PYQ!) & Chhoti Kashi Gola Gokarnath.',
        hi: 'थारू जनजाति संस्कृति (दीपावली को शोक पर्व के रूप में मनाते हैं — प्रमुख यूपीपीएससी प्रश्न) एवं छोटी काशी गोला गोकर्णनाथ।',
      },
    },
  },

  Lalitpur: {
    industry: {
      parks: ['Lalitpur Bulk Drug Pharma Park (1,472 Acres!)'],
      psus: ['Lalitpur Thermal Power Project'],
      expressways: [],
      note: {
        en: 'Houses UP’s mega Bulk Drug (Pharmaceutical) Park + Uranium & Copper mineral belt!',
        hi: 'उत्तर प्रदेश का मेगा बल्क ड्रग (फार्मा) पार्क (1,472 एकड़) एवं यूरेनियम–तांबा खनिज पट्टी!',
      },
    },
    odoc: {
      dish: 'Doodh ka Halwa',
      hiDish: 'दूध का हलवा',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Featured in UP Govt’s official ODOC 2026 announcement: rich slow-reduced Bundeli Doodh ka Halwa!',
        hi: 'उत्तर प्रदेश सरकार की आधिकारिक ओडीओसी 2026 घोषणा में ललितपुर का "दूध का हलवा" चयनित है!',
      },
    },
    cultureProfile: {
      dialect: 'Bundeli',
      gharanas: [],
      folkArts: ['Rai & Saharia Tribal Folk Dances'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Bundeli dialect, Saharia tribal heritage, and Gupta-era Deogarh sculpture.',
        hi: 'बुंदेली बोली, सहरिया जनजाति विरासत एवं गुप्तकालीन देवगढ़ मूर्तिकला।',
      },
    },
  },

  Lucknow: {
    industry: {
      isDefenceNode: true,
      parks: ['PM MITRA Mega Textile Park (Lucknow–Hardoi)', 'Biotech Park', 'IT City & Nadarganj Industrial Area'],
      psus: ['BrahMos-NG Aerospace Missile Facility', 'HAL Lucknow', 'SCOOTERS India (EV Park)'],
      expressways: ['Agra–Lucknow Expressway', 'Purvanchal Expressway', 'Kanpur–Lucknow Expressway'],
      intlAirport: 'Chaudhary Charan Singh International Airport',
      note: {
        en: 'UP Defence Corridor Node (BrahMos-NG!) + PM MITRA Park + CCS Intl Airport + Agra–Lucknow & Purvanchal Expwys!',
        hi: 'उत्तर प्रदेश रक्षा गलियारा नोड (ब्रह्मोस-एनजी), एचएएल, पीएम मित्र पार्क, चौधरी चरण सिंह अंतरराष्ट्रीय हवाई अड्डा तथा आगरा–लखनऊ व पूर्वांचल एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Makhan Malai, Tokri Chaat & Revdi',
      hiDish: 'मक्खन मलाई, टोकरी चाट एवं रेवड़ी',
      secondaryDishes: ['Malihabadi Dusseheri (GI)', 'Sheermal'],
      category: 'gur_winter',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: '100% Vegetarian Awadhi ODOC icons: winter morning Makhan Malai (Nimish), Basket Chaat & Lucknowi Revdi!',
        hi: 'ओडीओसी 2026 (शाकाहारी): लखनऊ की मक्खन मलाई (निमिश), टोकरी चाट, रेवड़ी एवं मलिहाबादी दशहरी आम (जीआई)।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: ['Lucknow Gharana (Kathak — Bindadin, Shambhu, Pt. Birju Maharaj; Tabla — Modu & Bakshu Khan)'],
      folkArts: ['Kathak & Thumri (Wajid Ali Shah "Akhtar Piya")', 'Chikankari & Zardozi', 'Lucknow Mahotsav'],
      sahitya: ['Mirza Hadi Ruswa ("Umrao Jaan Ada")', 'Bhagwati Charan Verma', 'Amritlal Nagar', 'Chakbast'],
      isCulturalHub: true,
      note: {
        en: 'Cradle of Lucknow Kathak Gharana, Bhatkhande Sangeet Vidyapeeth (1926), and Awadhi Tehzeeb!',
        hi: 'लखनऊ कथक घराना (पं. बिरजू महाराज), भातखंडे संगीत संस्थान (1926), चिकनकारी एवं अवधी तहज़ीब।',
      },
    },
    revolt1857: 'Begum Hazrat Mahal & Birjis Qadr (4 June 1857) + Kakori Train Action (9 Aug 1925)!',
  },

  Maharajganj: {
    industry: {
      parks: ['Wood Furniture MSME Cluster'],
      psus: ['Jatayu Conservation & Breeding Centre (Bhari Baisi)'],
      expressways: [],
      note: {
        en: 'Wood Furniture ODOP & World’s 1st Asian King Vulture Conservation Centre.',
        hi: 'काष्ठ फर्नीचर (ओडीओपी) एवं विश्व का प्रथम एशियाई गिद्ध (जटायु) संरक्षण एवं प्रजनन केंद्र (भारीबैसी)।',
      },
    },
    odoc: {
      dish: 'Ram Kachori & Litti-Chokha',
      hiDish: 'राम कचौड़ी एवं लिट्टी-चोखा',
      secondaryDishes: ['Meetha Samosa', 'Gud'],
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Official ODOC directory entries: Ram Kachori, Meetha Samosa & Litti-Chokha.',
        hi: 'ओडीओसी निर्देशिका में महराजगंज की राम कचौड़ी, मीठा समोसा एवं लिट्टी-चोखा शामिल हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Tharu Folk Culture', 'Sohar & Birha'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Terai Bhojpuri–Tharu cultural crossroads near Nepal.',
        hi: 'नेपाल सीमा के निकट तराई भोजपुरी–थारू सांस्कृतिक संगम।',
      },
    },
  },

  Mahoba: {
    industry: {
      parks: ['Gaura Stone Craft Cluster'],
      psus: [],
      expressways: ['Bundelkhand Expressway'],
      note: {
        en: 'Gaura Stone Craft (GI + ODOP), Desawari Paan Research Centre & Bundelkhand Expressway.',
        hi: 'गौरा पत्थर शिल्प (जीआई एवं ओडीओपी), देसावरी पान अनुसंधान केंद्र एवं बुंदेलखंड एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Desawari Paan & Bundeli Ras Kheer',
      hiDish: 'देसावरी पान एवं बुंदेली रस खीर',
      category: 'staple_drink',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'GI-tagged Mahoba Desawari Paan & traditional sugarcane-juice Ras Kheer.',
        hi: 'जीआई-टैग प्राप्त महोबा देसावरी पान एवं पारंपरिक गन्ने के रस की खीर।',
      },
    },
    cultureProfile: {
      dialect: 'Bundeli',
      gharanas: [],
      folkArts: ['Alha Folk Ballad (Alha–Udal epic!)', 'Kajali Mahotsav', 'Rai Dance'],
      sahitya: ['Jagnik ("Alha Khand" / Parmal Raso — 12th C Chandela court!)'],
      isCulturalHub: true,
      note: {
        en: 'Birthplace of Alha-Khand (poet Jagnik) & heroic ballads of Alha–Udal — staple UPPSC Culture PYQ!',
        hi: 'कवि जगनिक ("आल्हा खंड"), वीर आल्हा–ऊदल की गाथा एवं कजली महोत्सव — यूपीपीएससी का प्रमुख प्रश्न!',
      },
    },
  },

  Mainpuri: {
    industry: {
      parks: ['Mainpuri Tarkashi Handicraft Cluster'],
      psus: [],
      expressways: ['Agra–Lucknow Expressway'],
      note: {
        en: 'GI-tagged Tarkashi (brass-wire wood inlay) & Agra–Lucknow Expressway transit.',
        hi: 'जीआई-टैग प्राप्त मैनपुरी तारकशी हस्तशिल्प (पीतल के तार की जड़ाई) एवं आगरा–लखनऊ एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Khoya Peda & Sarson-Garlic Chutney',
      hiDish: 'खोया पेड़ा एवं सरसों-लहसुन चटनी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Braj dairy sweets and garlic-belt condiments.',
        hi: 'ब्रज क्षेत्र का खोया पेड़ा एवं लहसुन-प्रधान पारंपरिक चटनी।',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: [],
      folkArts: ['Devi Mela', 'Rasiya & Swang'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Braj cultural belt & Tarkashi inlay craft guild.',
        hi: 'ब्रज सांस्कृतिक क्षेत्र, देवी मेला एवं तारकशी शिल्प परंपरा।',
      },
    },
  },

  Mathura: {
    industry: {
      parks: ['Mathura Poshak, Sanitary & Silverware Cluster'],
      psus: ['IOCL Mathura Oil Refinery (ONLY Oil Refinery in UP!)'],
      expressways: ['Yamuna Expressway'],
      note: {
        en: 'UP’s ONLY Oil Refinery (IOCL Mathura) + Yamuna Expressway industrial corridor.',
        hi: 'उत्तर प्रदेश की एकमात्र तेल रिफ़ाइनरी (आईओसीएल मथुरा) एवं यमुना एक्सप्रेसवे औद्योगिक गलियारा।',
      },
    },
    odoc: {
      dish: 'Mathura Peda & Khurchan',
      hiDish: 'मथुरा पेड़ा एवं खुरचन',
      secondaryDishes: ['Chhappan Bhog', 'Kullhad Lassi'],
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Iconic ODOC 2026 signature sweet: slow-caramelized Mathura Peda, Mishri Khurchan & Braj Lassi!',
        hi: 'ओडीओसी 2026 का विश्व प्रसिद्ध मथुरा पेड़ा, मिश्री खुरचन एवं ब्रज कुल्हड़ लस्सी!',
      },
    },
    cultureProfile: {
      dialect: 'Braj Bhasha',
      gharanas: ['Haveli Sangeet & Pushtimarg Ashtachhap Tradition (Swami Haridas)'],
      folkArts: ['Charkula Dance (108 Lamps — SUPER PYQ!)', 'Raslila', 'Mayur Nritya', 'Lathmar Holi (Barsana)', 'Rasiya Song'],
      sahitya: ['Swami Haridas (Guru of Tansen)', 'Raskhan', 'Bihari Lal'],
      isCulturalHub: true,
      note: {
        en: 'UP’s #1 Fair District (86 Melas/yr!) — Charkula Dance, Lathmar Holi, Raslila, Rasiya & Swami Haridas!',
        hi: 'उत्तर प्रदेश में सर्वाधिक मेले (86 प्रति वर्ष) — चरकुला नृत्य, लठमार होली, रासलीला, रसिया एवं स्वामी हरिदास!',
      },
    },
    revolt1857: 'Kuar Devi Singh (Tappa Raya, Mathura — led 1857 uprising)',
  },

  Mau: {
    industry: {
      parks: ['Maunath Bhanjan Powerloom Textile Cluster'],
      psus: ['ICAR-NBAIM & Indian Institute of Seed Science (Kushmaur)'],
      expressways: ['Purvanchal Expressway'],
      note: {
        en: 'Powerloom saree cluster on Purvanchal Expressway + ICAR Seed Science & NBAIM.',
        hi: 'मऊनाथ भंजन पावरलूम साड़ी संकुल (ओडीओपी), पूर्वांचल एक्सप्रेसवे तथा आईसीएआर राष्ट्रीय कृषि सूक्ष्मजीव एवं बीज विज्ञान संस्थान (कुशमौर)।',
      },
    },
    odoc: {
      dish: 'Khaja & Baati-Chokha',
      hiDish: 'खजा एवं बाटी-चोखा',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Traditional Purvanchal festive Khaja and Baati-Chokha.',
        hi: 'पूर्वांचल का पारंपरिक त्योहारी खजा एवं बाटी-चोखा।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Dhobia & Birha'],
      sahitya: ['Lakshminarayan Mishra (Hindi dramatist)'],
      isCulturalHub: false,
      note: {
        en: 'Bhojpuri weaving heritage of Maunath Bhanjan.',
        hi: 'मऊनाथ भंजन की बुनाई परंपरा, धोबिया, बिरहा एवं नाटककार लक्ष्मीनारायण मिश्र।',
      },
    },
  },

  Meerut: {
    industry: {
      parks: ['Meerut Sports Goods & Scissors Cluster', 'Partapur Industrial Estate'],
      psus: [],
      expressways: ['Ganga Expressway (Origin at Bijoli, Meerut!)', 'Delhi–Meerut Expressway', 'Namo Bharat RRTS'],
      note: {
        en: 'Origin point of the 594-km Ganga Expressway + India’s Sports Goods & Scissors capital!',
        hi: '594 किमी लंबे गंगा एक्सप्रेसवे का प्रारंभिक बिंदु (बिजौली) तथा भारत की खेल सामग्री एवं कैंची नगरी!',
      },
    },
    odoc: {
      dish: 'Meerut Gajak & Rewari (GI)',
      hiDish: 'मेरठ गजक एवं रेवड़ी (जीआई टैग)',
      category: 'gur_winter',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'GI-tagged & ODOC 2026 winter icon: crisp hammered sesame–jaggery Meerut Gajak & Rewari!',
        hi: 'जीआई-टैग प्राप्त मेरठ की गजक एवं रेवड़ी — ओडीओसी 2026 का प्रमुख शीतकालीन व्यंजन!',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: ['Ajrada Gharana (Tabla — Ustad Kallu Khan & Miru Khan, Ajrara village in Meerut/Hapur!)'],
      folkArts: ['Nauchandi Mela (Hindu–Muslim Unity Fair!)', 'Ragini & Swang'],
      sahitya: ['Vishnu Prabhakar ("Awara Masiha")', 'Ismat Chughtai (educated/links)'],
      isCulturalHub: true,
      note: {
        en: 'Nauchandi Mela (UPPSC super-PYQ!) + Ajrada Tabla Gharana + Khari Boli literary belt!',
        hi: 'नौचंदी मेला (हिंदू–मुस्लिम एकता — यूपीपीएससी का प्रमुख प्रश्न) एवं अजराड़ा तबला घराना।',
      },
    },
    revolt1857: '10 May 1857 Revolt Epicentre! (3rd Bengal Light Cavalry; Kotwal Dhan Singh Gurjar & Kadam Singh)',
  },

  Mirzapur: {
    industry: {
      parks: ['Mirzapur Carpet & Brassware Cluster', 'Chunar Sandstone Quarry Belt'],
      psus: ['Dadar Kalan 75 MW Solar Plant (Indo-French)'],
      expressways: [],
      note: {
        en: 'GI-tagged Carpets, Chunar Sandstone, Glaze Pottery, Brassware & UP’s flagship Indo-French Solar Plant.',
        hi: 'जीआई-टैग प्राप्त कालीन, चुनार बलुआ पत्थर, पीतल बर्तन एवं दादर कलां में भारत–फ़्रांस सौर ऊर्जा संयंत्र।',
      },
    },
    odoc: {
      dish: 'Mirzapur Lal Peda & Balushahi',
      hiDish: 'मिर्ज़ापुर लाल पेड़ा एवं बालूशाही',
      category: 'mithai',
      isIconicCluster: true,
      note: {
        en: 'Official ODOC highlight: rich Vindhyachal prasad Lal Peda, Balushahi & Rasgulla.',
        hi: 'ओडीओसी में मिर्ज़ापुर का विंध्याचल प्रसाद लाल पेड़ा एवं बालूशाही शामिल हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Kajri Folk Song (Mirzapur — #1 UPPSC Culture PYQ!)', 'Karma Dance', 'Dhadhiya Dance', 'Kajri Mahotsav'],
      sahitya: [],
      isCulturalHub: true,
      note: {
        en: 'BIRTHPLACE OF KAJRI FOLK SONG (monsoon love-song genre) + Karma & Dhadhiya tribal dances!',
        hi: 'कजरी लोकगीत का जन्मस्थान (यूपीपीएससी का शीर्ष प्रश्न) तथा करमा व ढढ़िया जनजातीय लोकनृत्य!',
      },
    },
  },

  Moradabad: {
    industry: {
      parks: ['Moradabad Brassware SEZ', 'Metal Handicrafts Service Centre'],
      psus: [],
      expressways: [],
      note: {
        en: 'Pital Nagari — Dedicated Handicraft SEZ exporting brassware worldwide.',
        hi: 'पीतल नगरी — समर्पित पीतल हस्तशिल्प विशेष आर्थिक क्षेत्र (जीआई एवं ओडीओपी)।',
      },
    },
    odoc: {
      dish: 'Moradabadi Dal & Bedmi-Puri',
      hiDish: 'मुरादाबादी मूंग दाल एवं बेड़मी-पूरी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'World-famous tangy spiced steamed yellow moong dal ("Moradabadi Dal" chaat).',
        hi: 'विश्व प्रसिद्ध मसालेदार उबली मूंग दाल ("मुरादाबादी दाल" चाट) एवं बेड़मी पूरी।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: ['Moradabad Brass Guilds'],
      folkArts: ['Rohilkhandi Folk'],
      sahitya: ['Jigar Moradabadi (legendary Urdu Ghazal poet!)'],
      isCulturalHub: false,
      note: {
        en: 'Home of classical Urdu ghazal poet Jigar Moradabadi.',
        hi: 'सुप्रसिद्ध उर्दू ग़ज़ल शायर जिगर मुरादाबादी की जन्मभूमि एवं पीतल शिल्प परंपरा।',
      },
    },
  },

  Muzaffarnagar: {
    industry: {
      parks: ['Asia’s Largest Jaggery (Gur) Mandi', 'Steel & Paper Mill Belt'],
      psus: [],
      expressways: [],
      note: {
        en: 'Asia’s biggest Jaggery (Gur) trading hub + steel & paper industry.',
        hi: 'एशिया की सबसे बड़ी गुड़ मंडी तथा इस्पात एवं कागज़ मिल उद्योग पट्टी।',
      },
    },
    odoc: {
      dish: 'Organic Spiced Jaggery (Masala Gur)',
      hiDish: 'मसाला गुड़ (जैविक मेवा गुड़)',
      category: 'gur_winter',
      isIconicCluster: true,
      note: {
        en: 'ODOC 2026 showcase of Western UP: dry-fruit, ginger & sesame infused artisanal Masala Gur!',
        hi: 'ओडीओसी 2026 में एशिया की सबसे बड़ी गुड़ मंडी का मेवा, अदरक व तिल-युक्त मसाला गुड़ चयनित है!',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Shukratal Ganga Mela', 'Ragini'],
      sahitya: ['Vishnu Prabhakar (born at Miranpur, Muzaffarnagar)'],
      isCulturalHub: false,
      note: {
        en: 'Shukratal Bhagavata Purana heritage & Khari Boli Ragini folk.',
        hi: 'शुकताल भागवत कथा तीर्थ स्थल, खड़ी बोली रागिनी एवं साहित्यकार विष्णु प्रभाकर।',
      },
    },
  },

  Pilibhit: {
    industry: {
      parks: ['Pilibhit Bansuri (Flute) Craft Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Produces ~95% of India’s bamboo flutes (GI + ODOP) + Terai sugar mills.',
        hi: 'भारत की लगभग 95% बांस की बांसुरी का निर्माण (जीआई एवं ओडीओपी) तथा तराई चीनी मिलें।',
      },
    },
    odoc: {
      dish: 'Terai Khoya Barfi & Sugarcane Kheer',
      hiDish: 'तराई खोया बर्फी एवं गन्ना रस खीर',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Terai dairy sweets and sugarcane-juice kheer.',
        hi: 'तराई क्षेत्र की खोया बर्फी एवं गन्ने के रस की खीर।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: ['Pilibhit Bansuri Makers Guild'],
      folkArts: ['Minimum Fairs in UP (Trivia PYQ: Mathura Max 86, Pilibhit Min!)'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'UPPSC Trivia PYQ: Lowest number of fairs in UP (Pilibhit) vs Highest (Mathura)!',
        hi: 'यूपीपीएससी तथ्य प्रश्न: उत्तर प्रदेश में सबसे कम मेले पीलीभीत में लगते हैं (मथुरा में सर्वाधिक 86)!',
      },
    },
  },

  Pratapgarh: {
    industry: {
      parks: ['Pratapgarh Amla Agro Processing Cluster'],
      psus: [],
      expressways: ['Ganga Expressway'],
      note: {
        en: 'India’s Amla Processing Capital (GI + ODOP) + Ganga Expressway corridor.',
        hi: 'भारत की आंवला प्रसंस्करण राजधानी (जीआई एवं ओडीओपी) तथा गंगा एक्सप्रेसवे गलियारा।',
      },
    },
    odoc: {
      dish: 'Amla Murabba, Laddu & Candy (GI)',
      hiDish: 'आंवला मुरब्बा, लड्डू एवं कैंडी (जीआई टैग)',
      category: 'gur_winter',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'GI-tagged Pratapgarh Amla Murabba, Laddu & spiced Candy featured under ODOC.',
        hi: 'जीआई-टैग प्राप्त प्रतापगढ़ का आंवला मुरब्बा, लड्डू एवं मसाला कैंडी (ओडीओसी)।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Awadhi Sohar & Kajri'],
      sahitya: ['Dr. Harivansh Rai Bachchan (ancestral Babupatti, Pratapgarh!)', 'Sumitranandan Pant (Kalakankar links)'],
      isCulturalHub: true,
      note: {
        en: 'Ancestral home (Babupatti) of poet Harivansh Rai Bachchan & Kalakankar (Raja Rampal Singh)!',
        hi: 'डॉ. हरिवंश राय बच्चन का पैतृक ग्राम (बाबूपट्टी) एवं कालाकांकर साहित्यिक परंपरा।',
      },
    },
  },

  Prayagraj: {
    industry: {
      parks: ['Saraswati Hi-Tech City (Naini)', 'Shankargarh Silica Sand Belt'],
      psus: ['IFFCO Phulpur Fertilizer', 'ITI Naini', 'Triveni Structurals'],
      expressways: ['Ganga Expressway (Terminus at Prayagraj!)'],
      note: {
        en: 'Terminus of Ganga Expressway + NW-1 Inland Waterway origin + IFFCO Phulpur + Saraswati Hi-Tech City!',
        hi: 'गंगा एक्सप्रेसवे का अंतिम बिंदु, राष्ट्रीय जलमार्ग-1 की शुरुआत, इफको फूलपुर एवं सरस्वती हाई-टेक सिटी (नैनी)।',
      },
    },
    odoc: {
      dish: 'Dehati Rasgulla, Damaloo-Kachori & Surkha Guava',
      hiDish: 'देहाती रसगुल्ला, दमआलू एवं सुर्खा अमरूद',
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'ODOC 2026 showcases Prayagraj’s hot syrupy Dehati Rasgulla, spicy Damaloo-Kachori & UP’s 1st GI Surkha Guava!',
        hi: 'ओडीओसी 2026 में प्रयागराज का गरम देहाती रसगुल्ला, दमआलू-कचौड़ी एवं उत्तर प्रदेश का प्रथम जीआई सुर्खा अमरूद!',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: ['Prayag Sangeet Samiti & NCZCC (North Central Zone Cultural Centre!)'],
      folkArts: ['Maha Kumbh & Magh Mela', 'Birha & Alha'],
      sahitya: ['Suryakant Tripathi Nirala (Daraganj)', 'Harivansh Rai Bachchan', 'Akbar Allahabadi', 'Dharmavir Bharati', 'Sumitranandan Pant'],
      isCulturalHub: true,
      note: {
        en: 'Literary Capital of Hindi ("Allahabad/Daraganj") + NCZCC HQ + Maha Kumbh!',
        hi: 'हिंदी साहित्य की राजधानी (निराला, बच्चन, धर्मवीर भारती, पंत), उत्तर मध्य क्षेत्र सांस्कृतिक केंद्र मुख्यालय एवं महाकुंभ!',
      },
    },
    revolt1857: 'Maulvi Liyaqat Ali (1857) + Chandra Shekhar Azad Martyrdom (27 Feb 1931, Alfred Park)!',
  },

  'Rae Bareli': {
    industry: {
      parks: ['Lalganj Rail Ancillary Park'],
      psus: ['Modern Coach Factory (MCF, Lalganj)', 'NTPC Unchahar', 'ITI Raebareli', 'IGRUA (Fursatganj)'],
      expressways: ['Ganga Expressway'],
      note: {
        en: 'Major PSU hub: Modern Coach Factory (Lalganj), NTPC Unchahar, IGRUA Pilot Academy & Ganga Expressway!',
        hi: 'प्रमुख सार्वजनिक उपक्रम केंद्र: मॉडर्न कोच फैक्ट्री (लालगंज), एनटीपीसी ऊंचाहार, इग्रुआ (फुरसतगंज) एवं गंगा एक्सप्रेसवे!',
      },
    },
    odoc: {
      dish: 'Khoya Peda & Samosa-Chaat',
      hiDish: 'खोया पेड़ा एवं समोसा-चाट',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Awadhi highway pedas and spiced samosa-chaat.',
        hi: 'अवधी खोया पेड़ा एवं मसालेदार समोसा-चाट।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Dalmau Kartik Mela'],
      sahitya: ['Acharya Mahavir Prasad Dwivedi (born at Daulatpur, Raebareli — Dwivedi Yug & "Saraswati" editor!)'],
      isCulturalHub: true,
      note: {
        en: 'Birthplace of Acharya Mahavir Prasad Dwivedi (Daulatpur — shaped modern Hindi prose)!',
        hi: 'आचार्य महावीर प्रसाद द्विवेदी ("सरस्वती" पत्रिका एवं द्विवेदी युग के प्रवर्तक) का जन्मस्थान (दौलतपुर)!',
      },
    },
    revolt1857: 'Rana Beni Madhav Baksh Singh (Baiswara — key Awadh 1857 commander)',
  },

  Rampur: {
    industry: {
      parks: ['Rampur Zari-Patchwork & Knife Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Zari-Patchwork ODOP, traditional Rampuri cutlery & sugar/distillery units.',
        hi: 'पैचवर्क एवं ज़री (ओडीओपी), पारंपरिक रामपुरी चाकू उद्योग तथा चीनी मिलें।',
      },
    },
    odoc: {
      dish: 'Rampuri Veg Halwa & Adrak Halwa',
      hiDish: 'रामपुरी हलवा एवं अदरक हलवा',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Nawab-era spiced ginger halwa and dry-fruit sweets.',
        hi: 'नवाबी अदरक हलवा एवं मेवा-युक्त पारंपरिक मिठाइयां।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: ['Rampur–Sahaswan Gharana (Ustad Inayat Hussain Khan, Mushtaq Hussain Khan, Ustad Rashid Khan!)'],
      folkArts: ['Rampur Raza Library Manuscripts (1774)'],
      sahitya: ['Dagh Dehlvi & Mirza Ghalib (Rampur court patronage!)'],
      isCulturalHub: true,
      note: {
        en: 'Iconic Rampur–Sahaswan Classical Gharana & Rampur Raza Library (1774)!',
        hi: 'प्रसिद्ध रामपुर–सहसवान शास्त्रीय संगीत घराना एवं रामपुर रज़ा लाइब्रेरी (1774)!',
      },
    },
  },

  Saharanpur: {
    industry: {
      parks: ['Saharanpur Wood Carving Cluster (GI)', 'Paper & Pulp Industrial Belt'],
      psus: ['CPPRI (Central Pulp & Paper Research Institute)', 'Star Paper Mills'],
      expressways: ['Delhi–Dehradun Expressway'],
      note: {
        en: 'UP’s Paper Industry Capital (CPPRI) + GI Wood Carving + Delhi–Dehradun Expressway.',
        hi: 'उत्तर प्रदेश की कागज़ उद्योग राजधानी (सीपीपीआरआई), जीआई-टैग प्राप्त काष्ठ नक्काशी एवं दिल्ली–देहरादून एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Saharanpuri Ghewar & Gur-Til',
      hiDish: 'सहारनपुरी घेवर एवं गुड़-तिल',
      category: 'gur_winter',
      isIconicCluster: false,
      note: {
        en: 'Western UP winter jaggery-sesame confections and monsoon Ghewar.',
        hi: 'पश्चिमी उत्तर प्रदेश की शीतकालीन गुड़-तिल मिठाइयां एवं मानसून घेवर।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Maa Shakumbhari Devi Mela (Shivalik)', 'Gugga Madi Mela', 'Ragini'],
      sahitya: ['Kanhaiyalal Mishra Prabhakar'],
      isCulturalHub: true,
      note: {
        en: 'Shakumbhari Devi Mela (frequent UPPSC Fair PYQ!) & Darul Uloom Deoband (1866).',
        hi: 'माँ शाकंभरी देवी मेला (प्रमुख यूपीपीएससी प्रश्न) एवं दारुल उलूम देवबंद (1866)।',
      },
    },
  },

  Sambhal: {
    industry: {
      parks: ['Sambhal Horn & Bone Craft Cluster (GI)'],
      psus: [],
      expressways: ['Ganga Expressway'],
      note: {
        en: 'GI-tagged Horn & Bone Craft cluster (2023) & Ganga Expressway corridor.',
        hi: 'जीआई-टैग प्राप्त सींग एवं हड्डी शिल्प संकुल (2023) तथा गंगा एक्सप्रेसवे गलियारा।',
      },
    },
    odoc: {
      dish: 'Gur-Peda & Khoya Barfi',
      hiDish: 'गुड़-पेड़ा एवं खोया बर्फी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Rohilkhand–Doab jaggery-infused sweets.',
        hi: 'रुहेलखंड–दोआब की गुड़-मिश्रित मिठाइयां एवं पेड़ा।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: [],
      folkArts: ['Kalki Mahotsav', 'Horn Craft Guilds'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Kalki Dham heritage & GI Horn-Bone craftsmanship.',
        hi: 'कल्कि धाम विरासत, कल्कि महोत्सव एवं जीआई सींग-हड्डी हस्तशिल्प।',
      },
    },
  },

  'Sant Kabir Nagar': {
    industry: {
      parks: ['Bakhira Brassware Cluster', 'Khalilabad Hosiery & Textile Cluster'],
      psus: [],
      expressways: ['Gorakhpur Link Expressway'],
      note: {
        en: 'Bakhira Brassware (ODOP), Khalilabad hosiery & Gorakhpur Link Expressway.',
        hi: 'बखिरा पीतल बर्तन संकुल (ओडीओपी), खलीलाबाद होज़री एवं गोरखपुर लिंक एक्सप्रेसवे।',
      },
    },
    odoc: {
      dish: 'Khoya Peda & Sattu-Kachori',
      hiDish: 'खोया पेड़ा एवं सत्तू-कचौड़ी',
      category: 'chaat_snacks',
      isIconicCluster: false,
      note: {
        en: 'Regional Purvanchal pedas and sattu snacks.',
        hi: 'क्षेत्रीय पूर्वांचल पेड़ा एवं सत्तू कचौड़ी।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Maghar Kabir Mela / Mahotsav', 'Nirgun Bhajan Tradition'],
      sahitya: ['Sant Kabir Das (passed away at Maghar in 1518 — Samadhi & Mazar side by side!)'],
      isCulturalHub: true,
      note: {
        en: 'Maghar — Nirvana Sthal of Bhakti-Nirgun poet Sant Kabir Das (1518)!',
        hi: 'मगहर — निर्गुण भक्ति संत कबीरदास का निर्वाण स्थल (समाधि एवं मज़ार साथ-साथ, 1518)!',
      },
    },
  },

  Shahjahanpur: {
    industry: {
      parks: ['Zari-Zardozi & Carpet Cluster'],
      psus: ['Ordnance Clothing Factory (OCF)', 'Rosa Thermal Power Plant', 'Kribhco Fertilizer'],
      expressways: ['Ganga Expressway (3.5 km Emergency Fighter Airstrip!)'],
      note: {
        en: 'Ganga Expressway’s 3.5-km Fighter Jet Airstrip + Ordnance Clothing Factory + Rosa TPS!',
        hi: 'गंगा एक्सप्रेसवे पर 3.5 किमी की लड़ाकू विमान आपातकालीन हवाई पट्टी, आयुध वस्त्र निर्माणी (ओसीएफ) एवं रोज़ा तापीय विद्युत संयंत्र।',
      },
    },
    odoc: {
      dish: 'Kheer Mohan & Khoya Barfi',
      hiDish: 'खीर मोहन एवं खोया बर्फी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Rohilkhand chhena-milk sweets.',
        hi: 'रुहेलखंड की प्रसिद्ध छेना-दूध मिठाई खीर मोहन एवं खोया बर्फी।',
      },
    },
    cultureProfile: {
      dialect: 'Kannauji',
      gharanas: ['Shahjahanpur Sarod Gharana (Niyamatullah Khan, Enayat Ali Khan — alongside Maihar/Lucknow!)'],
      folkArts: ['Dhai Ghat Mela (Ganga)', 'Nautanki'],
      sahitya: ['Ram Prasad Bismil (poet-revolutionary: "Sarfaroshi ki Tamanna...")'],
      isCulturalHub: true,
      note: {
        en: 'Shahjahanpur Sarod Gharana + Shaheedon ki Nagari (Bismil, Ashfaqulla Khan, Roshan Singh)!',
        hi: 'शाहजहांपुर सरोद घराना एवं बिस्मिल–अशफ़ाक़ुल्लाह–रोशन सिंह की "शहीदों की नगरी"!',
      },
    },
    revolt1857: 'Maulvi Ahmadullah Shah died near Powayan (1858); Kakori Heroes Bismil, Ashfaqulla & Roshan Singh (1925)!',
  },

  Shamli: {
    industry: {
      parks: ['Shamli Iron Rim & Axle Cluster'],
      psus: [],
      expressways: ['Delhi–Dehradun Economic Corridor'],
      note: {
        en: 'Agricultural iron rim-axle manufacturing (ODOP) & sugar mills.',
        hi: 'कृषि लौह रिम एवं धुरी (एक्सल) निर्माण संकुल (ओडीओपी) तथा चीनी मिलें।',
      },
    },
    odoc: {
      dish: 'Shamli Jaggery-Til & Peda',
      hiDish: 'शामली गुड़-तिल एवं पेड़ा',
      category: 'gur_winter',
      isIconicCluster: false,
      note: {
        en: 'Sugarcane-belt winter jaggery sweets.',
        hi: 'गन्ना पट्टी की शीतकालीन गुड़-तिल मिठाइयां एवं पेड़ा।',
      },
    },
    cultureProfile: {
      dialect: 'Khari Boli',
      gharanas: ['Kirana Gharana (Kairana — Ustad Abdul Karim Khan, Pt. Bhimsen Joshi, Gangubai Hangal, Prabha Atre!)'],
      folkArts: ['Ragini', 'Swang'],
      sahitya: [],
      isCulturalHub: true,
      note: {
        en: 'HOME OF KIRANA GHARANA (Kairana town) — India’s most celebrated Khayal vocal gharana (Bharat Ratna Pt. Bhimsen Joshi)!',
        hi: 'किराना घराना (कैराना, शामली) — उस्ताद अब्दुल करीम ख़ान एवं भारत रत्न पं. भीमसेन जोशी (अत्यंत महत्वपूर्ण प्रश्न)!',
      },
    },
  },

  Shrawasti: {
    industry: {
      parks: ['Buddhist Circuit Tourism & Tribal Craft Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Buddhist tourism infrastructure (Shrawasti Airport) & Tribal Crafts ODOP.',
        hi: 'बौद्ध परिपथ पर्यटन अवसंरचना (श्रावस्ती हवाई अड्डा) एवं जनजातीय हस्तशिल्प (ओडीओपी)।',
      },
    },
    odoc: {
      dish: 'Awadhi Imarti',
      hiDish: 'अवधी इमरती',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Listed in UP Govt ODOC 2026 release (Imarti).',
        hi: 'उत्तर प्रदेश सरकार की ओडीओसी 2026 सूची में श्रावस्ती की इमरती शामिल है।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Tharu Tribal Dance', 'Buddhist Chanting Heritage'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Ancient Kosala Buddhist–Jain pilgrimage heritage.',
        hi: 'प्राचीन कोसल बौद्ध–जैन तीर्थ परंपरा एवं थारू जनजातीय नृत्य।',
      },
    },
  },

  Siddharthnagar: {
    industry: {
      parks: ['Kalanamak Rice Processing Cluster (GI + ODOP)'],
      psus: [],
      expressways: [],
      note: {
        en: 'PM-Award winning Kalanamak Rice cluster (GI + ODOP).',
        hi: 'प्रधानमंत्री पुरस्कार विजेता काला नमक चावल प्रसंस्करण संकुल (जीआई एवं ओडीओपी)।',
      },
    },
    odoc: {
      dish: 'Kalanamak Rice Kheer',
      hiDish: 'काला नमक चावल की खीर',
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'Aromatic GI-tagged Kalanamak ("Buddha’s Mahaprasad") Rice Kheer under ODOC 2026!',
        hi: 'जीआई-टैग प्राप्त सुगंधित काला नमक चावल ("बुद्ध का महाप्रसाद") की खीर — ओडीओसी 2026!',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Kapilvastu Mahotsav', 'Tharu Folk Art'],
      sahitya: [],
      isCulturalHub: false,
      note: {
        en: 'Kapilvastu (Piprahwa) Buddhist heritage & Kapilvastu Mahotsav.',
        hi: 'कपिलवस्तु (पिपरहवा) बौद्ध विरासत एवं कपिलवस्तु महोत्सव।',
      },
    },
  },

  Sitapur: {
    industry: {
      parks: ['Laharpur & Khairabad Handloom Durrie Cluster'],
      psus: [],
      expressways: [],
      note: {
        en: 'Traditional Handloom Durrie weaving (ODOP) & sugar mills.',
        hi: 'लहरपुर एवं खैराबाद हथकरघा दरी बुनाई संकुल (ओडीओपी) तथा चीनी मिलें।',
      },
    },
    odoc: {
      dish: 'Khoya Barfi & Kachori',
      hiDish: 'खोया बर्फी एवं कचौड़ी',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Awadhi Naimisharanya prasad sweets.',
        hi: 'नैमिषारण्य प्रसाद की पारंपरिक खोया बर्फी एवं कचौड़ी।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Naimisharanya 84 Kosi Parikrama Mela', 'Misrikh Mela'],
      sahitya: ['Raja Todar Mal (Laharpur — Akbar’s Revenue Minister)', 'Narottam Das ("Sudama Charit")'],
      isCulturalHub: true,
      note: {
        en: '84 Kosi Naimisharanya Parikrama Mela + birthplace of Raja Todar Mal & Awadhi poet Narottam Das!',
        hi: 'नैमिषारण्य 84 कोसी परिक्रमा मेला, राजा टोडरमल (लहरपुर) एवं कवि नरोत्तमदास ("सुदामा चरित")!',
      },
    },
  },

  Sonbhadra: {
    industry: {
      parks: ['Singrauli Coalfield & Energy Capital Belt'],
      psus: ['HINDALCO Aluminium (Renukoot — ONLY Aluminium plant in UP!)', 'NTPC Singrauli & Rihand', 'Obra & Anpara Thermal', 'Churk & Dalla Cement'],
      expressways: [],
      note: {
        en: 'ENERGY CAPITAL OF INDIA: HINDALCO Renukoot (UP’s ONLY Aluminium plant), Singrauli Coal, Rihand/Obra/Anpara Power & Cement!',
        hi: 'भारत की ऊर्जा राजधानी: हिंडाल्को रेणुकूट (उत्तर प्रदेश का एकमात्र एल्युमिनियम संयंत्र), सिंगरौली कोयला, रिहंद, ओबरा व अनपरा विद्युत तथा चुर्क-डल्ला सीमेंट।',
      },
    },
    odoc: {
      dish: 'Mahua Laddu & Kodo-Kutki Kheer',
      hiDish: 'महुआ लड्डू एवं कोदो-कुटकी खीर',
      category: 'staple_drink',
      isIconicCluster: false,
      note: {
        en: 'Indigenous tribal millet (Kodo-Kutki) kheer and Mahua sweets.',
        hi: 'आदिवासी श्रीअन्न (कोदो-कुटकी) खीर एवं महुआ के लड्डू।',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: [],
      folkArts: ['Karma Folk Dance (Kharwar Tribe — #1 UPPSC PYQ!)', 'Shaila, Cholariya & Darkahari Dances'],
      sahitya: ['Devakinandan Khatri’s "Chandrakanta" inspired by Vijaygarh Fort'],
      isCulturalHub: true,
      note: {
        en: 'UPPSC #1 Tribe/Culture PYQ: Karma, Shaila & Cholariya folk dances of Kharwar/Gond tribes!',
        hi: 'यूपीपीएससी का शीर्ष जनजातीय प्रश्न: खरवार एवं गोंड जनजाति का करमा, शैला व चोलरिया लोकनृत्य!',
      },
    },
  },

  Sultanpur: {
    industry: {
      parks: ['Moonj Craft Cluster (GI)'],
      psus: [],
      expressways: ['Purvanchal Expressway (Kurebhar 3.2-km Fighter Jet Airstrip!)'],
      note: {
        en: 'Features Purvanchal Expressway’s 3.2-km Kurebhar Fighter Airstrip + GI-tagged Moonj Craft!',
        hi: 'पूर्वांचल एक्सप्रेसवे पर कुरेभार की 3.2 किमी लड़ाकू विमान हवाई पट्टी एवं जीआई-टैग प्राप्त मूंज शिल्प!',
      },
    },
    odoc: {
      dish: 'Sultanpuri Khoya Peda & Chhena',
      hiDish: 'सुल्तानपुरी खोया पेड़ा एवं छेना',
      category: 'mithai',
      isIconicCluster: false,
      note: {
        en: 'Awadhi milk sweets of the Gomti valley.',
        hi: 'गोमती घाटी का पारंपरिक खोया पेड़ा एवं छेना मिठाई।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Dhopap Ganga Dussehra Mela', 'Awadhi Birha/Sohar'],
      sahitya: ['Majrooh Sultanpuri (Dadasaheb Phalke lyricist)', 'Ramnaresh Tripathi', 'Trilochan Shastri'],
      isCulturalHub: true,
      note: {
        en: 'Birthplace of Majrooh Sultanpuri, Ramnaresh Tripathi & Trilochan Shastri!',
        hi: 'मजरूह सुल्तानपुरी, रामनरेश त्रिपाठी एवं त्रिलोचन शास्त्री की जन्मभूमि तथा धोपाप गंगा दशहरा मेला।',
      },
    },
  },

  Unnao: {
    industry: {
      parks: ['Banthar Leather Technology Park', 'Trans-Ganga Hi-Tech City'],
      psus: [],
      expressways: ['Agra–Lucknow Expressway', 'Ganga Expressway'],
      note: {
        en: 'Banthar Leather Technology Park + Trans-Ganga City + crossed by BOTH Agra–Lucknow & Ganga Expressways!',
        hi: 'बंथर चमड़ा प्रौद्योगिकी पार्क, ट्रांस-गंगा हाई-टेक सिटी तथा आगरा–लखनऊ एवं गंगा एक्सप्रेसवे दोनों से जुड़ाव!',
      },
    },
    odoc: {
      dish: 'Makkhan Samosa & Malai Barfi',
      hiDish: 'मक्खन समोसा एवं मलाई बर्फी',
      category: 'chaat_snacks',
      isIconicCluster: true,
      note: {
        en: 'Awadhi culinary stopover known for flaky buttered samosas and rich Malai Barfi.',
        hi: 'ओडीओसी में उन्नाव का परतदार मक्खन समोसा एवं मलाई बर्फी प्रसिद्ध हैं।',
      },
    },
    cultureProfile: {
      dialect: 'Awadhi',
      gharanas: [],
      folkArts: ['Nautanki', 'Awadhi Lokgeet'],
      sahitya: ['Suryakant Tripathi "Nirala" (Garhakola)', 'Hasrat Mohani ("Inquilab Zindabad"!)', 'Bhagwati Charan Verma', 'Shivmangal Singh "Suman"'],
      isCulturalHub: true,
      note: {
        en: 'EXTRAORDINARY LITERARY DISTRICT: Nirala, Hasrat Mohani ("Inquilab Zindabad"), Bhagwati Charan Verma & Suman!',
        hi: 'साहित्य का गढ़: सूर्यकांत त्रिपाठी "निराला" (गढ़ाकोला), हसरत मोहानी ("इंकलाब ज़िंदाबाद"), भगवती चरण वर्मा एवं शिवमंगल सिंह "सुमन"!',
      },
    },
    revolt1857: 'Rao Ram Baksh Singh (Buxar/Daundiya Khera, 1857) + Chandra Shekhar Azad ancestral village Badarka!',
  },

  Varanasi: {
    industry: {
      parks: ['Kashi Silk & GI Handicraft Cluster (30+ GI Tags)', 'Multi-Modal Terminal (Ramnagar, NW-1)'],
      psus: ['BLW (Banaras Locomotive Works — Maruadih)', 'IIVR & IRRI Rice Centre'],
      expressways: [],
      intlAirport: 'Lal Bahadur Shastri International Airport (Babatpur)',
      note: {
        en: 'BLW (Locomotives) + Lal Bahadur Shastri Intl Airport + India’s 1st NW-1 Multi-Modal River Terminal (Ramnagar)!',
        hi: 'बीएलडब्ल्यू (मड़ुआडीह), लाल बहादुर शास्त्री अंतरराष्ट्रीय हवाई अड्डा (बाबतपुर) एवं रामनगर में भारत का प्रथम राष्ट्रीय जलमार्ग-1 नदी टर्मिनल!',
      },
    },
    odoc: {
      dish: 'Banarasi Tirangi Barfi, Malaiyo & Lal Peda (GI)',
      hiDish: 'बनारसी तिरंगी बर्फी, मलइयो एवं लाल पेड़ा (जीआई टैग)',
      secondaryDishes: ['Tamatar Chaat', 'Thandai (GI)', 'Banarasi Paan (GI)'],
      category: 'mithai',
      isIconicCluster: true,
      giFood: true,
      note: {
        en: 'Culinary Jewel of ODOC 2026: GI-tagged Tirangi Barfi (Quit India freedom sweet!), winter Malaiyo, Lal Peda, Thandai & Tamatar Chaat!',
        hi: 'ओडीओसी 2026 का रत्न: जीआई-टैग प्राप्त तिरंगी बर्फी (1942 भारत छोड़ो स्वतंत्रता मिठाई), शीतकालीन मलइयो, लाल पेड़ा, ठंडाई एवं टमाटर चाट!',
      },
    },
    cultureProfile: {
      dialect: 'Bhojpuri',
      gharanas: ['Banaras Gharana (Tabla: Kishan Maharaj/Samta Prasad; Shehnai: Bismillah Khan; Thumri: Girija Devi; Kathak: Sitara Devi)'],
      folkArts: ['Dev Deepawali', 'Dhrupad Mela', 'Nakkataiya Mela', 'Birha, Chaiti & Kajri'],
      sahitya: ['Munshi Premchand (Lamhi)', 'Kabir Das', 'Sant Ravidas', 'Jaishankar Prasad', 'Bhartendu Harishchandra'],
      isCulturalHub: true,
      note: {
        en: 'UNESCO City of Music & SCO Cultural Capital: Banaras Gharana (Bismillah Khan/Girija Devi), Premchand, Kabir, Jaishankar Prasad & Dev Deepawali!',
        hi: 'यूनेस्को संगीत नगरी: बनारस घराना (बिस्मिल्लाह ख़ान, गिरिजा देवी, किशन महाराज), मुंशी प्रेमचंद, कबीर, जयशंकर प्रसाद एवं देव दीपावली!',
      },
    },
    revolt1857: 'Rani Lakshmibai birthplace (Bhadaini, Varanasi) + Quit India Tirangi Barfi heritage!',
  },
};
