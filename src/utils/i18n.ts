import { HI_TERMS } from '../data/hiTermsDict';
import type { Language, MasteryLevel } from '../types';

/**
 * Bilingual localization & zero-Latin-leak Devanagari pipeline.
 * Resolution tiers for Hindi (`lang === 'hi'`):
 *   1. Exact lookup in the 1,842-entry curated UPPSC glossary (`HI_TERMS`)
 *   2. Parenthetical year/tag split & delimiter decomposition (' · ', ', ', ' / ', etc.)
 *   3. Syllable-aware Latin-to-Devanagari phonetic transliterator fallback
 */

const DIGRAPHS: Array<[string, string]> = [
  ['shri', 'श्री'],
  ['ksha', 'क्ष'],
  ['gya', 'ज्ञ'],
  ['tra', 'त्र'],
  ['chh', 'छ'],
  ['sh', 'श'],
  ['th', 'थ'],
  ['dh', 'ध'],
  ['ph', 'फ'],
  ['bh', 'भ'],
  ['kh', 'ख'],
  ['gh', 'घ'],
  ['ch', 'च'],
  ['jh', 'झ'],
  ['ng', 'ंग'],
];

const VOWEL_START: Record<string, string> = {
  aa: 'आ',
  ai: 'ऐ',
  au: 'औ',
  ee: 'ई',
  oo: 'ऊ',
  a: 'अ',
  i: 'इ',
  u: 'उ',
  e: 'ए',
  o: 'ओ',
};

const MATRA: Record<string, string> = {
  aa: 'ा',
  ai: 'ै',
  au: 'ौ',
  ee: 'ी',
  oo: 'ू',
  a: '',
  i: 'ि',
  u: 'ु',
  e: 'े',
  o: 'ो',
};

const CONSONANTS: Record<string, string> = {
  b: 'ब',
  c: 'क',
  d: 'द',
  f: 'फ़',
  g: 'ग',
  h: 'ह',
  j: 'ज',
  k: 'क',
  l: 'ल',
  m: 'म',
  n: 'न',
  p: 'प',
  q: 'क़',
  r: 'र',
  s: 'स',
  t: 'त',
  v: 'व',
  w: 'व',
  x: 'क्स',
  y: 'य',
  z: 'ज़',
};

const ACRONYMS_HI: Record<string, string> = {
  uppsc: 'उ.प्र. लो.से.आ.',
  ro: 'आरओ',
  aro: 'एआरओ',
  updic: 'यूपीडीआईसी',
  upeida: 'यूपीडा',
  odop: 'ओडीओपी',
  odoc: 'ओडीओसी',
  gi: 'जीआई',
  np: 'राष्ट्रीय उद्यान',
  tr: 'टाइगर रिज़र्व',
  wls: 'वन्यजीव विहार',
  bs: 'पक्षी विहार',
  ncr: 'एनसीआर',
  hq: 'मुख्यालय',
  psu: 'सार्वजनिक उपक्रम',
  ntpc: 'एनटीपीसी',
  bhel: 'भेल',
  hal: 'एचएएल',
  iffco: 'इफको',
  blw: 'बीएलडब्ल्यू',
  mcf: 'एमसीएफ',
  iivr: 'आईआईवीआर',
  ivri: 'आईवीआरआई',
  iipr: 'आईआईपीआर',
  iit: 'आईआईटी',
  bhu: 'बीएचयू',
  amu: 'एएमयू',
  ist: 'आईएसटी',
  unesco: 'यूनेस्को',
  ramsar: 'रामसर',
  sc: 'अनुसूचित जाति',
  st: 'अनुसूचित जनजाति',
  ut: 'केंद्र शासित प्रदेश',
  mp: 'मध्य प्रदेश',
  rj: 'राजस्थान',
  hr: 'हरियाणा',
  uk: 'उत्तराखंड',
  hp: 'हिमाचल प्रदेश',
  cg: 'छत्तीसगढ़',
  jh: 'झारखंड',
  br: 'बिहार',
  up: 'उत्तर प्रदेश',
  intl: 'अंतरराष्ट्रीय',
  max: 'सर्वाधिक',
  min: 'न्यूनतम',
  new: 'नया',
  river: 'नदी',
  dam: 'बाँध',
  lake: 'झील',
  mineral: 'खनिज',
  power: 'विद्युत',
  institute: 'संस्थान',
  airport: 'हवाई अड्डा',
  expressway: 'एक्सप्रेसवे',
  special: 'विशेष',
};

function transliterateWordToDevanagari(word: string): string {
  const lower = word.toLowerCase();
  if (ACRONYMS_HI[lower]) return ACRONYMS_HI[lower];
  if (HI_TERMS[word]) return HI_TERMS[word];

  let out = '';
  let i = 0;
  while (i < lower.length) {
    const rest = lower.slice(i);

    let matched = false;
    // Check vowel at start or after vowel/space
    if (i === 0) {
      for (const vk of ['aa', 'ai', 'au', 'ee', 'oo', 'a', 'i', 'u', 'e', 'o']) {
        if (rest.startsWith(vk)) {
          out += VOWEL_START[vk];
          i += vk.length;
          matched = true;
          break;
        }
      }
      if (matched) continue;
    }

    let cons = '';
    for (const [dg, dev] of DIGRAPHS) {
      if (rest.startsWith(dg)) {
        cons = dev;
        i += dg.length;
        break;
      }
    }
    if (!cons && CONSONANTS[lower[i]]) {
      cons = CONSONANTS[lower[i]];
      i += 1;
    }

    if (cons) {
      const after = lower.slice(i);
      let matra = '';
      for (const vk of ['aa', 'ai', 'au', 'ee', 'oo', 'a', 'i', 'u', 'e', 'o']) {
        if (after.startsWith(vk)) {
          matra = MATRA[vk];
          i += vk.length;
          break;
        }
      }
      out += cons + matra;
      continue;
    }

    let vowelHit = false;
    for (const vk of ['aa', 'ai', 'au', 'ee', 'oo', 'a', 'i', 'u', 'e', 'o']) {
      if (rest.startsWith(vk)) {
        out += VOWEL_START[vk];
        i += vk.length;
        vowelHit = true;
        break;
      }
    }
    if (!vowelHit) {
      i += 1;
    }
  }
  return out || '•';
}

export function fallbackDevanagari(text: string): string {
  return text.replace(/[A-Za-z]+/g, (word) => transliterateWordToDevanagari(word));
}

/**
 * Localizes any canonical English dataset string cleanly into English or pure Shuddh Devanagari Hindi.
 * Never returns Latin letters when lang === 'hi'.
 */
export function loc(text: string | undefined | null, lang: Language): string {
  if (!text) return '';
  if (lang === 'en') return text;

  const trimmed = text.trim();
  if (HI_TERMS[trimmed]) return HI_TERMS[trimmed];

  // Try stripping parenthetical year e.g. "Sandi Bird Sanctuary (2019)"
  const parenMatch = trimmed.match(/^(.+?)\s*\(([^)]+)\)$/);
  if (parenMatch) {
    const left = HI_TERMS[parenMatch[1].trim()];
    const rightRaw = parenMatch[2].trim();
    const right = HI_TERMS[rightRaw] || (/^[0-9\s–-]+$/.test(rightRaw) ? rightRaw : undefined);
    if (left && right) return `${left} (${right})`;
    if (left && !/[A-Za-z]/.test(rightRaw)) return `${left} (${rightRaw})`;
  }

  // Try splitting on common structural delimiters
  for (const sep of [' · ', ', ', ' / ', ' — ', ' – ', ' + ', '; ']) {
    if (trimmed.includes(sep)) {
      const parts = trimmed.split(sep).map((p) => loc(p.trim(), 'hi'));
      const joined = parts.join(sep);
      if (!/[A-Za-z]/.test(joined)) return joined;
    }
  }

  return fallbackDevanagari(trimmed);
}

export function locDivision(division: string, lang: Language): string {
  if (lang === 'en') return `${division} Division`;
  return `${loc(division, 'hi')} मंडल`;
}

export function locDivisionShort(division: string, lang: Language): string {
  if (lang === 'en') return division;
  return loc(division, 'hi');
}

export function locRegion(region: string, lang: Language): string {
  if (lang === 'en') return region;
  const map: Record<string, string> = {
    Paschimanchal: 'पश्चिमांचल',
    Awadh: 'अवध',
    Purvanchal: 'पूर्वांचल',
    Bundelkhand: 'बुंदेलखंड',
    Rohilkhand: 'रोहिलखंड',
    Braj: 'ब्रज',
  };
  return map[region] || loc(region, 'hi');
}

export function locDialect(dialect: string, lang: Language): string {
  if (lang === 'en') return dialect;
  const map: Record<string, string> = {
    'Khari Boli': 'खड़ी बोली',
    'Braj Bhasha': 'ब्रजभाषा',
    Kannauji: 'कन्नौजी',
    Bundeli: 'बुंदेली',
    Awadhi: 'अवधी',
    Bhojpuri: 'भोजपुरी',
  };
  return map[dialect] || loc(dialect, 'hi');
}

export function locBorder(border: string, lang: Language): string {
  if (lang === 'en') {
    return border === 'Nepal' ? 'Nepal (Intl)' : border;
  }
  if (border === 'Nepal') return 'नेपाल (अंतरराष्ट्रीय)';
  return loc(border, 'hi');
}

export function locWildlifeType(type: 'NP' | 'TR' | 'WLS' | 'BS', lang: Language): string {
  if (lang === 'en') return type;
  const map: Record<string, string> = {
    NP: 'राष्ट्रीय उद्यान',
    TR: 'टाइगर रिज़र्व',
    WLS: 'वन्यजीव विहार',
    BS: 'पक्षी विहार',
  };
  return map[type] || 'अभयारण्य';
}

export function locMastery(level: MasteryLevel, lang: Language): string {
  const en: Record<MasteryLevel, string> = {
    unseen: 'Unseen',
    weak: 'Weak',
    learning: 'Learning',
    mastered: 'Mastered',
  };
  const hi: Record<MasteryLevel, string> = {
    unseen: 'अपठित',
    weak: 'कमज़ोर',
    learning: 'अध्ययनरत',
    mastered: 'सिद्ध',
  };
  return lang === 'en' ? en[level] : hi[level];
}

export function locExtremeDir(dir: 'North' | 'South' | 'East' | 'West', lang: Language): string {
  if (lang === 'en') return `${dir}ernmost UP`;
  const map = {
    North: 'सर्वाधिक उत्तरी उ.प्र.',
    South: 'सर्वाधिक दक्षिणी उ.प्र.',
    East: 'सर्वाधिक पूर्वी उ.प्र.',
    West: 'सर्वाधिक पश्चिमी उ.प्र.',
  };
  return map[dir];
}

export function locExamYear(year: string, lang: Language): string {
  if (lang === 'en') return year;
  if (HI_TERMS[year]) return HI_TERMS[year];
  return year
    .replace(/UPPSC Prelims/gi, 'उ.प्र. लो.से.आ. प्रारंभिक')
    .replace(/UPPSC/gi, 'उ.प्र. लो.से.आ.')
    .replace(/UP\s*GK/gi, 'उ.प्र. सामान्य ज्ञान')
    .replace(/RO\/ARO/gi, 'आरओ/एआरओ')
    .replace(/Mains/gi, 'मुख्य')
    .replace(/ODOC\s*2026\s*Special/gi, 'ओडीओसी २०२६ विशेष')
    .replace(/ODOC/gi, 'ओडीओसी')
    .replace(/Special/gi, 'विशेष')
    .replace(/[A-Za-z]+/g, (w) => transliterateWordToDevanagari(w));
}

const SVG_BADGE_HI: Record<string, string> = {
  GI: 'जीआई',
  DEF: 'रक्षा',
  AIR: 'विमान',
  PRK: 'पार्क',
  PSU: 'उपक्रम',
  GH: 'घराना',
  FK: 'लोक',
  ML: 'मेला',
  SH: 'साहि.',
  MJ: 'महा.',
  R: 'राम.',
  NEW: 'नया',
  '1st': 'प्रथम',
  NP: 'उद्यान',
  TR: 'बाघ',
  BS: 'पक्षी',
  WLS: 'वन्य',
  IN: 'प्रवेश',
  OUT: 'निकास',
  GMT: 'गोमती',
  SGM: 'संगम',
  DAM: 'बाँध',
  U: 'यूरे.',
  NUC: 'परमाणु',
  COAL: 'कोयला',
  RES: 'शोध',
  PWR: 'विद्युत',
  MIN: 'खनिज',
  HQ: 'मुख्या.',
  MAX: 'बड़ा',
  ST: 'जन.',
  NCR: 'एनसीआर',
  '3S': '३रा',
  '4S': '४रा',
  'N+': 'ने+',
  '2★': '२★',
  '3★': '३★',
  '57': '५७',
  N: 'उ',
  S: 'द',
  E: 'पू',
  W: 'प',
  '✓': '✓',
  '!': '!',
  '★': '★',
};

export function locMapBadge(badge: string | undefined, layer: string, lang: Language): string | undefined {
  if (!badge) return undefined;
  if (lang === 'en') return badge;
  if (badge === 'MIN' && layer === 'census') return 'छोटा';
  if (badge === 'NP' && layer === 'borders') return 'नेपाल';
  if (SVG_BADGE_HI[badge]) return SVG_BADGE_HI[badge];
  if (!/[A-Za-z]/.test(badge)) return badge;
  return fallbackDevanagari(badge);
}
