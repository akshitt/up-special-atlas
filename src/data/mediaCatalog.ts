/**
 * Image matching & gallery aggregation over verified Wikipedia/Wikimedia URLs in `mediaData.ts`.
 * `KEYWORD_RULES` maps district crafts, ODOC dishes, GI products, wetlands, and personalities
 * to normalized 4:3 photography, and `getAllGalleryItems` builds the 416-item Visual Gallery.
 */
import type { DistrictData, LayerId } from '../types';
import { FAMOUS_PLACES_BY_DISTRICT, CONCEPT_MEDIA, type MediaItem } from './mediaData';

export type { MediaItem };

export type GalleryCategory =
  | 'places'
  | 'odoc'
  | 'gi_odop'
  | 'culture_history'
  | 'wildlife_geo';

export interface GalleryMediaItem extends MediaItem {
  id: string;
  districtId: string;
  districtName: string;
  division: string;
  category: GalleryCategory;
}

export { FAMOUS_PLACES_BY_DISTRICT, CONCEPT_MEDIA };

const KEYWORD_RULES: Array<[RegExp, string]> = [
  // Cuisines (ODOC 2026)
  [/petha/i, 'petha'],
  [/dalmoth/i, 'dalmoth'],
  [/lal peda/i, 'lal_peda'],
  [/peda/i, 'peda'],
  [/rabri/i, 'rabri'],
  [/khurchan/i, 'khurchan'],
  [/lassi/i, 'lassi'],
  [/tirang/i, 'tirangi_barfi'],
  [/malaiyo/i, 'malaiyo'],
  [/makhan malai|nimish/i, 'makhan_malai'],
  [/tamatar chaat/i, 'tamatar_chaat'],
  [/tokri chaat|basket chaat/i, 'basket_chaat'],
  [/chaat/i, 'chaat'],
  [/bedmi|bedai/i, 'bedmi_puri'],
  [/kachori/i, 'kachori'],
  [/samosa/i, 'samosa'],
  [/imarti/i, 'imarti'],
  [/jalebi/i, 'jalebi'],
  [/gajak/i, 'gajak'],
  [/rewari|revdi/i, 'rewari'],
  [/jaggery|gur|gud/i, 'jaggery'],
  [/besan laddu|hanumangarhi|sandila laddu|thaggu/i, 'besan_laddu'],
  [/laddu/i, 'laddu'],
  [/chandrakala/i, 'chandrakala'],
  [/gujiya|gujhiya/i, 'gujiya'],
  [/sohan halwa/i, 'sohan_halwa'],
  [/halwa/i, 'halwa'],
  [/ghewar/i, 'ghewar'],
  [/litti|baati/i, 'litti_chokha'],
  [/thekua/i, 'thekua'],
  [/khichdi/i, 'khichdi'],
  [/balushahi/i, 'balushahi'],
  [/sohan papdi/i, 'sohan_papdi'],
  [/gulab jamun/i, 'gulab_jamun'],
  [/rasgulla/i, 'rasgulla'],
  [/kheer/i, 'kheer'],
  [/malpua/i, 'malpua'],
  [/murabba/i, 'murabba'],
  [/amla/i, 'amla'],
  [/dusseheri|dasheri/i, 'mango_dusseheri'],
  [/langda|mango/i, 'mango_langda'],
  [/guava|amrood|surkha/i, 'guava_pink'],
  [/paan/i, 'paan'],
  [/thandai/i, 'thandai'],
  [/papad/i, 'papad'],
  [/kulfi/i, 'kulfi'],
  [/sewaiyan/i, 'sewaiyan'],
  [/dal-bafla|bafla/i, 'dal_bafla'],
  [/banana|kela/i, 'banana_chips'],
  [/khaja|khurma/i, 'khaja'],
  [/tehri/i, 'tehri'],
  [/soya chaap/i, 'soya_chaap'],
  [/barfi|chamcham|gulgula|launglata|chhena/i, 'barfi'],

  // GI Tags & ODOP Crafts
  [/banaras.*saree|brocade|silk saree|powerloom/i, 'banarasi_saree'],
  [/chikan/i, 'chikankari'],
  [/zari|zardozi/i, 'zari_zardozi'],
  [/carpet|kaleen/i, 'carpet_bhadohi'],
  [/durrie|dari/i, 'durrie'],
  [/brassware|metal craft|pital/i, 'brassware_moradabad'],
  [/glass|bangle|kaanch/i, 'glass_bangles'],
  [/khurja|ceramic/i, 'khurja_pottery'],
  [/black.*pottery|nizamabad/i, 'black_pottery'],
  [/terracotta/i, 'terracotta_gorakhpur'],
  [/wood carving|wood craft|kashth/i, 'wood_carving'],
  [/wooden toy|soft toy/i, 'wooden_toys'],
  [/tarkashi/i, 'tarkashi'],
  [/lock|taala/i, 'locks_aligarh'],
  [/scissor/i, 'scissors'],
  [/sport/i, 'sports_cricket'],
  [/flute|bansuri/i, 'flute_bansuri'],
  [/dholak|musical/i, 'dholak'],
  [/ghungroo|bell/i, 'brass_bells'],
  [/perfume|attar/i, 'attar_perfume'],
  [/inlay|parchin/i, 'marble_inlay'],
  [/saddlery/i, 'saddlery'],
  [/leather|shoe|footwear/i, 'leather_shoes'],
  [/paper/i, 'handmade_paper'],
  [/moonj/i, 'moonj_basket'],
  [/banana fibre/i, 'banana_fibre'],
  [/horn|bone/i, 'horn_craft'],
  [/shajar/i, 'agate_shajar'],
  [/gaura/i, 'soapstone_craft'],
  [/sandstone/i, 'sandstone_chunar'],
  [/bindi|tikuli/i, 'bindi'],
  [/jute/i, 'jute_craft'],
  [/garment/i, 'garments'],
  [/handloom|bedsheet|home furnishing|textile|print/i, 'handloom'],
  [/aluminium/i, 'aluminium_utensils'],
  [/iron|engineering/i, 'iron_craft'],
  [/ghee/i, 'desi_ghee'],
  [/hing|asafoetida/i, 'hing_asafoetida'],
  [/kalanamak|adamchini|rice/i, 'kalanamak_rice'],
  [/pulse|dal/i, 'pulses_dal'],
  [/wheat-stalk|tribal craft/i, 'wheat_stalk_craft'],
  [/patchwork|applique/i, 'patchwork'],

  // Culture, Gharanas, Folk & Sahitya
  [/kirana|bhimsen/i, 'bhimsen_joshi'],
  [/bismillah|shehnai/i, 'bismillah_khan'],
  [/lucknow gharana|birju|kathak/i, 'birju_maharaj'],
  [/banaras gharana|tabla|zakir/i, 'zakir_hussain'],
  [/sitar|imdadkhani|ravi shankar/i, 'ravi_shankar'],
  [/girija devi|thumri/i, 'girija_devi'],
  [/agra gharana|faiyaz/i, 'faiyaz_khan'],
  [/atrauli|alladiya/i, 'alladiya_khan'],
  [/sarangi/i, 'sarangi'],
  [/bansuri|flute/i, 'bansuri'],
  [/tanpura/i, 'tanpura'],
  [/sarod/i, 'sarod'],
  [/ramlila/i, 'ramlila'],
  [/holi/i, 'holi_festival'],
  [/raslila|charkula|mayur/i, 'raslila'],
  [/kumbh|magh mela|snan/i, 'kumbh_mela'],
  [/deepawali|deepotsav|diwali/i, 'diwali_lamps'],
  [/dargah|qawwali|dewa|salar|numaish/i, 'qawwali_dargah'],
  [/cattle|bateshwar|dadri|nauchandi/i, 'cattle_fair'],
  [/nautanki|swang/i, 'nautanki_theatre'],
  [/karma|dhobia|rai|pai danda|jogini|kajri|alha|birha|ragini|folk/i, 'tribal_dance'],
  [/khusrau/i, 'amir_khusrau'],
  [/kabir/i, 'kabir'],
  [/tulsidas/i, 'tulsidas'],
  [/premchand/i, 'premchand'],
  [/ghalib/i, 'mirza_ghalib'],
  [/syed ahmad/i, 'sir_syed'],
  [/bachchan/i, 'harivansh_bachchan'],
  [/mahadevi/i, 'mahadevi_varma'],
  [/surdas/i, 'surdas'],
  [/jaishankar/i, 'jaishankar_prasad'],
  [/maithili/i, 'maithili_sharan_gupt'],

  // History & 1857
  [/lakshmibai|jhansi/i, 'rani_lakshmibai'],
  [/jhalkari/i, 'jhalkari_bai'],
  [/mangal pandey|ballia/i, 'mangal_pandey'],
  [/nana saheb|bithoor/i, 'nana_saheb'],
  [/tatya tope/i, 'tatya_tope'],
  [/hazrat mahal|lucknow.*1857/i, 'begum_hazrat_mahal'],
  [/ahmadullah|faizabad|ayodhya.*1857/i, 'ahmadullah_shah'],
  [/bakht khan|bareilly/i, 'bakht_khan'],
  [/kunwar singh/i, 'kunwar_singh'],
  [/uda devi/i, 'uda_devi'],
  [/malaviya/i, 'madan_mohan_malaviya'],
  [/shastri/i, 'lal_bahadur_shastri'],
  [/chauri chaura/i, 'chauri_chaura'],
  [/kakori/i, 'kakori_conspiracy'],
  [/azad/i, 'chandrashekhar_azad'],
  [/bismil|ashfaq/i, 'ram_prasad_bismil'],
  [/ashoka|prashasti/i, 'ashoka_lion_capital'],
  [/buddh|stupa|sarnath|jetavana|sankissa|kapilavastu|kushinagar/i, 'buddha_stupa'],
  [/jain|tirthankar|prabhasagiri/i, 'jain_tirthankara'],
  [/alamgirpur|sinauli|atranjikhera|damdama|koldihwa|hulas/i, 'harappan_archaeology'],

  // Wildlife, Ramsar, Industry & Geo
  [/sur sarovar|keetham/i, 'sur_sarovar'],
  [/haiderpur/i, 'haiderpur_wetland'],
  [/nawabganj/i, 'nawabganj_bs'],
  [/bakhira/i, 'bakhira_wls'],
  [/patna bird/i, 'patna_bs'],
  [/tiger|ranipur|dudhwa|amangarh|pilibhit/i, 'bengal_tiger'],
  [/sarus|sarsai/i, 'sarus_crane'],
  [/barasingha/i, 'barasingha'],
  [/gharial|kukrail|katarniaghat|chambal/i, 'gharial'],
  [/dolphin/i, 'gangetic_dolphin'],
  [/rhino/i, 'one_horned_rhino'],
  [/elephant/i, 'asian_elephant'],
  [/jatayu|vulture/i, 'vulture_jatayu'],
  [/lion safari/i, 'asiatic_lion'],
  [/peacock/i, 'peacock'],
  [/blackbuck|kaimoor/i, 'blackbuck'],
  [/bird sanctuary|ramsar|wetland|jheel|bakhira|sandi|samaspur|parvati|patna|shekha|okhla|nawabganj|sur sarovar/i, 'migratory_ducks'],
  [/brahmos|defence|ak-203|ammo|updic/i, 'brahmos_missile'],
  [/hal|aircraft|igrua/i, 'hal_aircraft'],
  [/blw|locomotive/i, 'electric_locomotive'],
  [/coach factory|rrts/i, 'rail_coach'],
  [/expressway/i, 'expressway_highway'],
  [/airport|jewar/i, 'airport_terminal'],
  [/refinery|petrochemical|gail/i, 'oil_refinery'],
  [/nuclear|narora|atomic/i, 'nuclear_power'],
  [/thermal|ntpc|obra|anpara|rosa|harduaganj|meja|panki/i, 'thermal_power'],
  [/solar/i, 'solar_park'],
  [/dam|barrage|rihand|matatila|rajghat|parichha|arjun/i, 'hydro_dam'],
  [/coal|uranium|limestone|silica|copper|bauxite|mineral/i, 'coal_mining'],
  [/waterfall|rajdari|wyndham/i, 'waterfall'],
  [/yamuna/i, 'yamuna_river'],
  [/ganga|gomti|ghaghara|saryu|betwa|ken|rapti/i, 'ganga_river'],
];

const DIVERSE_POOLS: Record<string, string[]> = {
  migratory_ducks: [
    'painted_stork',
    'black_necked_stork',
    'eurasian_spoonbill',
    'northern_pintail',
    'red_crested_pochard',
    'gadwall',
    'common_teal',
    'indian_skimmer',
    'openbill_stork',
    'ruddy_shelduck',
    'purple_swamphen',
    'pheasant_tailed_jacana',
    'spot_billed_duck',
    'sarus_crane',
  ],
  harmonium_vocal: [
    'harmonium_vocal',
    'bhimsen_joshi',
    'bismillah_khan',
    'birju_maharaj',
    'ravi_shankar',
    'zakir_hussain',
    'girija_devi',
    'faiyaz_khan',
    'alladiya_khan',
    'sarangi',
    'tanpura',
  ],
  rani_lakshmibai: [
    'rani_lakshmibai',
    'mangal_pandey',
    'nana_saheb',
    'tatya_tope',
    'begum_hazrat_mahal',
    'ahmadullah_shah',
    'bakht_khan',
    'kunwar_singh',
    'jhalkari_bai',
    'uda_devi',
    'chandrashekhar_azad',
    'ram_prasad_bismil',
  ],
  handloom: [
    'indian_handloom',
    'cotton_textile',
    'silk_weaving',
    'banarasi_saree',
    'chikankari',
    'zari_zardozi',
    'carpet_weaving',
    'handloom',
  ],
};

function hashText(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function matchConceptPhoto(text: string, fallbackKey = 'ganga_river'): string {
  for (const [re, key] of KEYWORD_RULES) {
    if (re.test(text) && CONCEPT_MEDIA[key]) {
      if (DIVERSE_POOLS[key]) {
        const pool = DIVERSE_POOLS[key].filter((k) => CONCEPT_MEDIA[k]);
        if (pool.length > 0) {
          return CONCEPT_MEDIA[pool[hashText(text) % pool.length]];
        }
      }
      return CONCEPT_MEDIA[key];
    }
  }
  if (DIVERSE_POOLS[fallbackKey]) {
    const pool = DIVERSE_POOLS[fallbackKey].filter((k) => CONCEPT_MEDIA[k]);
    if (pool.length > 0) {
      return CONCEPT_MEDIA[pool[hashText(text) % pool.length]];
    }
  }
  return CONCEPT_MEDIA[fallbackKey] || Object.values(CONCEPT_MEDIA)[0];
}

export function getDistrictFamousPlaces(district: DistrictData): MediaItem[] {
  const curated = FAMOUS_PLACES_BY_DISTRICT[district.id];
  if (curated && curated.length > 0) return curated;
  return [
    {
      label: district.heritage.sites[0] || district.name,
      tag: district.division,
      src: matchConceptPhoto(district.heritage.sites[0] || district.rivers.rivers[0] || '', 'ganga_river'),
      query: `${district.name} Uttar Pradesh`,
    },
  ];
}

export function getDistrictLayerMedia(
  district: DistrictData,
  layer: Exclude<LayerId, 'mastery'>
): MediaItem[] {
  const places = getDistrictFamousPlaces(district);
  const items: MediaItem[] = [];
  const seen = new Set<string>();
  const push = (item: MediaItem) => {
    if (!item.src || seen.has(item.src)) return;
    seen.add(item.src);
    items.push(item);
  };

  switch (layer) {
    case 'odop': {
      push({
        label: district.odop.product,
        tag: 'ODOP',
        src: matchConceptPhoto(district.odop.product, 'handloom'),
        query: `${district.odop.product} ${district.name}`,
      });
      break;
    }
    case 'odoc': {
      push({
        label: district.odoc.dish,
        tag: district.odoc.giFood ? 'ODOC · GI' : 'ODOC 2026',
        src: matchConceptPhoto(district.odoc.dish, 'barfi'),
        query: `${district.odoc.dish} Indian food`,
      });
      for (const sec of district.odoc.secondaryDishes || []) {
        push({
          label: sec,
          tag: 'ODOC',
          src: matchConceptPhoto(sec, 'chaat'),
          query: `${sec} Indian sweet snack`,
        });
      }
      break;
    }
    case 'gi': {
      for (const gi of district.giTags.slice(0, 5)) {
        push({
          label: gi,
          tag: 'GI Tag',
          src: matchConceptPhoto(gi, 'handloom'),
          query: `${gi} Uttar Pradesh`,
        });
      }
      break;
    }
    case 'industry': {
      if (district.industry.isDefenceNode) {
        push({
          label: `${district.name} Defence Node`,
          tag: 'UPDIC',
          src: matchConceptPhoto('brahmos defence', 'brahmos_missile'),
          query: 'BrahMos defence Uttar Pradesh',
        });
      }
      if (district.industry.intlAirport) {
        push({
          label: district.industry.intlAirport,
          tag: 'Intl Airport',
          src: matchConceptPhoto('airport', 'airport_terminal'),
          query: district.industry.intlAirport,
        });
      }
      for (const p of [...district.industry.psus, ...district.industry.parks].slice(0, 3)) {
        push({
          label: p.split(' (')[0],
          tag: 'Industry',
          src: matchConceptPhoto(p, 'thermal_power'),
          query: p,
        });
      }
      if (items.length === 0 && district.industry.expressways.length > 0) {
        push({
          label: district.industry.expressways[0],
          tag: 'Expressway',
          src: CONCEPT_MEDIA.expressway_highway || matchConceptPhoto('expressway', 'ganga_river'),
          query: district.industry.expressways[0],
        });
      }
      break;
    }
    case 'culture': {
      for (const g of district.cultureProfile.gharanas.slice(0, 2)) {
        push({
          label: g.split(' (')[0],
          tag: 'Gharana',
          src: matchConceptPhoto(g, 'harmonium_vocal'),
          query: g,
        });
      }
      for (const f of [...district.cultureProfile.folkArts, ...district.heritage.fairs].slice(0, 2)) {
        push({
          label: f.split(' (')[0],
          tag: 'Folk / Mela',
          src: matchConceptPhoto(f, 'tribal_dance'),
          query: f,
        });
      }
      for (const s of district.cultureProfile.sahitya.slice(0, 2)) {
        push({
          label: s.split(' (')[0],
          tag: 'Sahitya',
          src: matchConceptPhoto(s, 'premchand'),
          query: s.split(' (')[0],
        });
      }
      break;
    }
    case 'heritage': {
      if (district.heritage.revolt1857) {
        push({
          label: district.heritage.revolt1857.split(' (')[0],
          tag: '1857 / Freedom',
          src: matchConceptPhoto(district.heritage.revolt1857, 'rani_lakshmibai'),
          query: district.heritage.revolt1857.split(' (')[0],
        });
      }
      for (const pl of places.slice(0, 3)) push(pl);
      break;
    }
    case 'ramsar': {
      for (const r of district.ramsar) {
        push({
          label: `${r.name} (${r.year})`,
          tag: 'Ramsar',
          src: matchConceptPhoto(r.name, 'migratory_ducks'),
          query: r.name,
        });
      }
      break;
    }
    case 'wildlife': {
      for (const w of district.wildlife) {
        push({
          label: w.name,
          tag: w.type,
          src: matchConceptPhoto(`${w.name} ${w.note.en}`, 'bengal_tiger'),
          query: w.name,
        });
      }
      break;
    }
    case 'rivers': {
      for (const d of district.rivers.damsLakes.slice(0, 2)) {
        push({
          label: d.split(' (')[0],
          tag: 'Dam / Lake',
          src: matchConceptPhoto(d, 'hydro_dam'),
          query: d,
        });
      }
      for (const r of district.rivers.rivers.slice(0, 2)) {
        push({
          label: `${r} River`,
          tag: 'River',
          src: matchConceptPhoto(r, 'ganga_river'),
          query: `${r} river Uttar Pradesh`,
        });
      }
      break;
    }
    case 'minerals': {
      for (const pp of district.minerals.powerPlants.slice(0, 2)) {
        push({
          label: pp.split(' (')[0],
          tag: 'Power',
          src: matchConceptPhoto(pp, 'thermal_power'),
          query: pp,
        });
      }
      for (const m of district.minerals.minerals.slice(0, 2)) {
        push({
          label: m.split(' (')[0],
          tag: 'Mineral',
          src: matchConceptPhoto(m, 'coal_mining'),
          query: `${m} mineral`,
        });
      }
      for (const inst of district.minerals.institutes.slice(0, 1)) {
        push({
          label: inst.split(' (')[0],
          tag: 'Institute',
          src: places[0]?.src || CONCEPT_MEDIA.ashoka_lion_capital || matchConceptPhoto('ashoka'),
          query: inst.split(' (')[0],
        });
      }
      break;
    }
    case 'borders':
    case 'census': {
      for (const pl of places.slice(0, 2)) push(pl);
      break;
    }
  }

  return items;
}

export function getAllGalleryItems(districts: DistrictData[]): GalleryMediaItem[] {
  const out: GalleryMediaItem[] = [];
  const seenKeys = new Set<string>();

  const pushUnique = (item: GalleryMediaItem) => {
    const key = `${item.districtId}|${item.label}`;
    if (!item.src || seenKeys.has(key)) return;
    seenKeys.add(key);
    out.push(item);
  };

  for (const d of districts) {
    for (const pl of getDistrictFamousPlaces(d)) {
      pushUnique({
        ...pl,
        id: `pl-${d.id}-${pl.label}`,
        districtId: d.id,
        districtName: d.name,
        division: d.division,
        category: 'places',
      });
    }
    if (d.odoc.isIconicCluster || d.odoc.giFood) {
      pushUnique({
        label: d.odoc.dish,
        tag: d.odoc.giFood ? 'ODOC · GI' : 'ODOC 2026',
        src: matchConceptPhoto(d.odoc.dish, 'barfi'),
        query: `${d.odoc.dish} Indian food`,
        id: `odoc-${d.id}`,
        districtId: d.id,
        districtName: d.name,
        division: d.division,
        category: 'odoc',
      });
    }
    if (d.giTags.length > 0) {
      for (const gi of d.giTags.slice(0, 2)) {
        pushUnique({
          label: gi,
          tag: 'GI Tag',
          src: matchConceptPhoto(gi, 'handloom'),
          query: gi,
          id: `gi-${d.id}-${gi}`,
          districtId: d.id,
          districtName: d.name,
          division: d.division,
          category: 'gi_odop',
        });
      }
    } else {
      pushUnique({
        label: d.odop.product,
        tag: 'ODOP',
        src: matchConceptPhoto(d.odop.product, 'handloom'),
        query: d.odop.product,
        id: `odop-${d.id}`,
        districtId: d.id,
        districtName: d.name,
        division: d.division,
        category: 'gi_odop',
      });
    }
    if (d.cultureProfile.gharanas.length > 0) {
      const g = d.cultureProfile.gharanas[0].split(' (')[0];
      pushUnique({
        label: g,
        tag: 'Gharana',
        src: matchConceptPhoto(g, 'harmonium_vocal'),
        query: g,
        id: `cul-gh-${d.id}`,
        districtId: d.id,
        districtName: d.name,
        division: d.division,
        category: 'culture_history',
      });
    }
    if (d.heritage.revolt1857) {
      const r = d.heritage.revolt1857.split(' (')[0];
      pushUnique({
        label: r,
        tag: '1857 / Freedom',
        src: matchConceptPhoto(r, 'rani_lakshmibai'),
        query: r,
        id: `his-57-${d.id}`,
        districtId: d.id,
        districtName: d.name,
        division: d.division,
        category: 'culture_history',
      });
    }
    for (const r of d.ramsar) {
      pushUnique({
        label: `${r.name} (${r.year})`,
        tag: 'Ramsar',
        src: matchConceptPhoto(r.name, 'migratory_ducks'),
        query: r.name,
        id: `ram-${d.id}-${r.name}`,
        districtId: d.id,
        districtName: d.name,
        division: d.division,
        category: 'wildlife_geo',
      });
    }
    for (const w of d.wildlife.slice(0, 1)) {
      pushUnique({
        label: w.name,
        tag: w.type,
        src: matchConceptPhoto(`${w.name} ${w.note.en}`, 'bengal_tiger'),
        query: w.name,
        id: `wl-${d.id}-${w.name}`,
        districtId: d.id,
        districtName: d.name,
        division: d.division,
        category: 'wildlife_geo',
      });
    }
  }

  return out;
}
