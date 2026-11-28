/** Supported UI & dataset display languages (pure English or pure Devanagari Hindi). */
export type Language = 'en' | 'hi';

/** Surface palette mode synced to document `.dark` class. */
export type Theme = 'light' | 'dark';

/** Top-level application workspaces. */
export type StudyMode = 'explore' | 'gallery' | 'drill' | 'databank' | 'mastery';

/** User self-assessed / drill-computed revision state for each district. */
export type MasteryLevel = 'unseen' | 'weak' | 'learning' | 'mastered';

/** Categorized groupings inside the Left Atlas Layers sidebar. */
export type LayerFolioId = 'economy' | 'culture_food' | 'ecology_geo' | 'polity_mastery';

/** All 13 thematic choropleth layers available in the Atlas. */
export type LayerId =
  | 'odop'
  | 'industry'
  | 'gi'
  | 'odoc'
  | 'culture'
  | 'heritage'
  | 'ramsar'
  | 'wildlife'
  | 'rivers'
  | 'minerals'
  | 'borders'
  | 'census'
  | 'mastery';

export type OverlayId = 'rivers' | 'expressways' | 'defence' | 'ist' | 'mandals';

export type OdopCategory =
  | 'craft'
  | 'textile'
  | 'agro'
  | 'metal_glass'
  | 'wood_paper'
  | 'leather_stone';

export type OdocCategory = 'mithai' | 'chaat_snacks' | 'gur_winter' | 'staple_drink';

export type UpDialect =
  | 'Khari Boli'
  | 'Braj Bhasha'
  | 'Kannauji'
  | 'Bundeli'
  | 'Awadhi'
  | 'Bhojpuri';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface RamsarSiteInfo {
  name: string;
  year: number;
  note: BilingualText;
}

export interface WildlifeInfo {
  name: string;
  type: 'NP' | 'TR' | 'WLS' | 'BS'; // National Park, Tiger Reserve, Wildlife Sanctuary, Bird Sanctuary
  year?: number;
  note: BilingualText;
}

export interface RiverProjectInfo {
  rivers: string[];
  damsLakes: string[];
  note: BilingualText;
}

export interface MineralPowerInfo {
  minerals: string[];
  powerPlants: string[];
  institutes: string[];
  note: BilingualText;
}

export interface HeritageInfo {
  mahajanapada?: string;
  sites: string[];
  fairs: string[];
  culture: string[];
  revolt1857?: string;
  note: BilingualText;
}

export interface CensusTribeInfo {
  extremes: string[];
  tribes: string[];
  ncr?: boolean;
  areaExtreme?: 'largest' | 'smallest';
  note: BilingualText;
}

export interface IndustryInfo {
  isDefenceNode?: boolean;
  parks: string[];
  psus: string[];
  expressways: string[];
  intlAirport?: string;
  note: BilingualText;
}

export interface OdocCuisineInfo {
  dish: string;
  hiDish: string;
  secondaryDishes?: string[];
  category: OdocCategory;
  isIconicCluster: boolean;
  giFood?: boolean;
  note: BilingualText;
}

export interface CultureProfileInfo {
  dialect: UpDialect;
  gharanas: string[];
  folkArts: string[];
  sahitya: string[];
  isCulturalHub: boolean;
  note: BilingualText;
}

export interface DistrictEnrichment {
  industry: IndustryInfo;
  odoc: OdocCuisineInfo;
  cultureProfile: CultureProfileInfo;
  revolt1857?: string;
}

export interface DistrictBaseData {
  id: string; // matches geojson properties.district exactly
  name: string;
  hiName: string;
  hq?: string; // only if different from district name (classic UPPSC PYQ!)
  division: string; // one of 18 Mandals
  region: 'Paschimanchal' | 'Awadh' | 'Purvanchal' | 'Bundelkhand' | 'Rohilkhand' | 'Braj';
  odop: {
    product: string;
    hiProduct: string;
    category: OdopCategory;
  };
  giTags: string[];
  ramsar: RamsarSiteInfo[];
  wildlife: WildlifeInfo[];
  borders: string[];
  extremeDirection?: 'North' | 'South' | 'East' | 'West';
  borderNote?: BilingualText;
  rivers: RiverProjectInfo;
  minerals: MineralPowerInfo;
  heritage: HeritageInfo;
  census: CensusTribeInfo;
  pcsHighYield: BilingualText;
  pyqHits: number;
}

export interface DistrictData extends DistrictBaseData {
  industry: IndustryInfo;
  odoc: OdocCuisineInfo;
  cultureProfile: CultureProfileInfo;
}

export interface PyqQuestion {
  id: string;
  year: string;
  layer: Exclude<LayerId, 'mastery'>;
  districtIds: string[];
  question: BilingualText;
  options: [BilingualText, BilingualText, BilingualText, BilingualText];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: BilingualText;
}

export interface MatchPair {
  left: BilingualText;
  right: BilingualText;
  districtId: string;
}

export interface MatchQuestion {
  id: string;
  year: string;
  layer: Exclude<LayerId, 'mastery'>;
  title: BilingualText;
  listALabel: BilingualText;
  listBLabel: BilingualText;
  pairs: [MatchPair, MatchPair, MatchPair, MatchPair];
  explanation: BilingualText;
}

export interface MapDrillPrompt {
  id: string;
  layer: Exclude<LayerId, 'mastery'>;
  targetDistrictIds: string[];
  prompt: BilingualText;
  hint: BilingualText;
  fact: BilingualText;
}

export interface LayerMeta {
  id: LayerId;
  folio: LayerFolioId;
  label: BilingualText;
  shortLabel: BilingualText;
  description: BilingualText;
  accent: string;
  accentBg: string;
}

export interface MasteryStats {
  level: MasteryLevel;
  correctCount: number;
  wrongCount: number;
  lastStudied?: number;
}
