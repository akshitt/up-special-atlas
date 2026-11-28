import type { DistrictBaseData, DistrictData } from '../types';
import { DISTRICTS_PART_1 } from './districtsPart1';
import { DISTRICTS_PART_2 } from './districtsPart2';
import { DISTRICT_ENRICHMENTS } from './districtEnrichments';
import { loc } from '../utils/i18n';

const BASE_DISTRICTS: DistrictBaseData[] = [...DISTRICTS_PART_1, ...DISTRICTS_PART_2];

/** Complete 75-district merged dataset combining base records and Industry/ODOC/Culture enrichments. */
export const DISTRICTS: DistrictData[] = BASE_DISTRICTS.map((base) => {
  const enrichment = DISTRICT_ENRICHMENTS[base.id];
  return {
    ...base,
    heritage: {
      ...base.heritage,
      revolt1857: enrichment?.revolt1857 || base.heritage.revolt1857,
    },
    industry: enrichment.industry,
    odoc: enrichment.odoc,
    cultureProfile: enrichment.cultureProfile,
  };
});

/** O(1) lookup table keyed by exact GeoJSON district ID (e.g., "Lakhimpur Kheri"). */
export const DISTRICTS_BY_ID: Record<string, DistrictData> = Object.fromEntries(
  DISTRICTS.map((d) => [d.id, d])
);

/** Districts grouped into UP's 18 administrative divisions (Mandals). */
export const DISTRICTS_BY_DIVISION: Record<string, DistrictData[]> = DISTRICTS.reduce(
  (acc, d) => {
    if (!acc[d.division]) acc[d.division] = [];
    acc[d.division].push(d);
    return acc;
  },
  {} as Record<string, DistrictData[]>
);

/** Deduplicated count of unique Ramsar wetland sites across UP (multi-district wetlands counted once). */
export const UNIQUE_RAMSAR_COUNT: number = new Set(
  DISTRICTS.flatMap((d) => d.ramsar.map((r) => r.name))
).size;

/**
 * Precomputed lowercase bilingual search index per district ID.
 * Built once at startup so CommandPalette and DataBankView perform zero array allocations per keystroke.
 */
export const DISTRICT_SEARCH_INDEX: Record<string, string> = Object.fromEntries(
  DISTRICTS.map((d) => {
    const tokens = [
      d.name,
      d.hiName,
      d.hq || '',
      d.hq ? loc(d.hq, 'hi') : '',
      d.division,
      loc(d.division, 'hi'),
      d.region,
      loc(d.region, 'hi'),
      d.odop.product,
      d.odop.hiProduct,
      d.odoc.dish,
      d.odoc.hiDish,
      ...(d.odoc.secondaryDishes || []),
      ...d.giTags,
      ...d.giTags.map((g) => loc(g, 'hi')),
      ...d.industry.parks,
      ...d.industry.psus,
      ...d.industry.expressways,
      d.industry.intlAirport || '',
      d.industry.isDefenceNode ? 'defence corridor updic रक्षा गलियारा' : '',
      d.cultureProfile.dialect,
      ...d.cultureProfile.gharanas,
      ...d.cultureProfile.folkArts,
      ...d.cultureProfile.sahitya,
      d.heritage.mahajanapada || '',
      d.heritage.revolt1857 || '',
      ...d.heritage.sites,
      ...d.heritage.fairs,
      ...d.ramsar.map((r) => r.name),
      ...d.wildlife.map((w) => w.name),
      ...d.borders,
      ...d.rivers.rivers,
      ...d.rivers.damsLakes,
      ...d.minerals.minerals,
      ...d.minerals.institutes,
      ...d.minerals.powerPlants,
      ...d.census.extremes,
      ...d.census.tribes,
      d.pcsHighYield.en,
      d.pcsHighYield.hi,
    ];
    return [d.id, tokens.filter(Boolean).join(' ').toLowerCase()];
  })
);
