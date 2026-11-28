/**
 * Maps each UP district record and active thematic LayerId to SVG fill/stroke styling
 * and compact map pin badges across Parchment (light) and Obsidian (dark) themes.
 */
import type { DistrictData, LayerId, MasteryStats, Theme } from '../types';
import { ODOP_CATEGORIES, ODOC_CATEGORIES, BORDER_TARGETS } from '../data/layers';

export interface DistrictVisualStyle {
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  badgeText?: string;
  badgeColor?: string;
  isHighlighted: boolean;
}

const DIVISION_PALETTE_LIGHT = [
  '#B84A27', '#2463A6', '#2A7B52', '#B57B1C', '#774EC6', '#BC2F32',
  '#237273', '#AF2E78', '#905418', '#2C76C2', '#33935E', '#CA9228',
  '#643FB5', '#CE6222', '#2B8C8A', '#D93B3B', '#525EC9', '#704114',
];

const DIVISION_PALETTE_DARK = [
  '#E07048', '#4299E1', '#48BB78', '#ECC94B', '#9F7AEA', '#F56565',
  '#4FD1C5', '#ED64A6', '#D69E2E', '#63B3ED', '#68D391', '#F6E05E',
  '#B794F4', '#ED8936', '#38B2AC', '#FC8181', '#7F9CF5', '#B7791F',
];

export function getDivisionColor(division: string, theme: Theme): string {
  const divisions = [
    'Agra', 'Aligarh', 'Ayodhya', 'Azamgarh', 'Bareilly', 'Basti',
    'Chitrakoot', 'Devipatan', 'Gorakhpur', 'Jhansi', 'Kanpur', 'Lucknow',
    'Meerut', 'Mirzapur', 'Moradabad', 'Prayagraj', 'Saharanpur', 'Varanasi',
  ];
  const idx = Math.max(0, divisions.indexOf(division));
  return theme === 'dark' ? DIVISION_PALETTE_DARK[idx % 18] : DIVISION_PALETTE_LIGHT[idx % 18];
}

export function getDistrictVisualStyle(
  district: DistrictData,
  layer: LayerId,
  theme: Theme,
  subFilter: string | null,
  divisionFilter: string | null,
  masteryMap: Record<string, MasteryStats>
): DistrictVisualStyle {
  const baseFill = theme === 'dark' ? '#182332' : '#E9DEC4';
  const mutedFill = theme === 'dark' ? '#141D29' : '#E3D7BC';
  const baseStroke = theme === 'dark' ? '#33455C' : '#A69578';

  if (divisionFilter && district.division !== divisionFilter) {
    return {
      fill: mutedFill,
      stroke: baseStroke,
      strokeWidth: 0.55,
      opacity: 0.25,
      isHighlighted: false,
    };
  }

  switch (layer) {
    case 'odop': {
      const cat = ODOP_CATEGORIES[district.odop.category];
      const matches = !subFilter || district.odop.category === subFilter;
      return {
        fill: matches ? (theme === 'dark' ? cat.darkColor : cat.color) : mutedFill,
        stroke: theme === 'dark' ? '#0C121B' : '#FFFDF7',
        strokeWidth: matches ? 0.9 : 0.55,
        opacity: matches ? (theme === 'dark' ? 0.86 : 0.84) : 0.28,
        badgeText: matches && district.giTags.length > 0 ? 'GI' : undefined,
        badgeColor: '#78350F',
        isHighlighted: matches,
      };
    }

    case 'industry': {
      const isDef = Boolean(district.industry.isDefenceNode);
      const hasAirport = Boolean(district.industry.intlAirport);
      const hasParks = district.industry.parks.length > 0;
      const hasPsus = district.industry.psus.length > 0;
      const hasExp = district.industry.expressways.length > 0;

      const matches =
        subFilter === 'defence'
          ? isDef
          : subFilter === 'parks'
          ? hasParks
          : subFilter === 'psu'
          ? hasPsus
          : subFilter === 'airports'
          ? hasAirport
          : isDef || hasAirport || hasParks || hasPsus;

      if (!matches) {
        return {
          fill: hasExp && !subFilter ? (theme === 'dark' ? '#232C3C' : '#DDD0B5') : mutedFill,
          stroke: baseStroke,
          strokeWidth: 0.6,
          opacity: hasExp && !subFilter ? 0.52 : 0.34,
          isHighlighted: false,
        };
      }

      const fill = isDef
        ? '#9E2A2B'
        : hasAirport
        ? '#B08227'
        : hasParks
        ? '#1E5B78'
        : '#B45309';
      const badgeText = isDef
        ? 'DEF'
        : hasAirport
        ? 'AIR'
        : hasParks
        ? 'PRK'
        : 'PSU';

      return {
        fill: theme === 'dark' && isDef ? '#C83E3F' : fill,
        stroke: theme === 'dark' ? '#F5D061' : '#FFFDF7',
        strokeWidth: isDef || hasAirport ? 1.25 : 0.95,
        opacity: 0.92,
        badgeText,
        badgeColor: isDef ? '#450A0A' : hasAirport ? '#713F12' : '#0C4A6E',
        isHighlighted: true,
      };
    }

    case 'gi': {
      const count = district.giTags.length;
      if (count === 0) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.6, opacity: 0.42, isHighlighted: false };
      }
      const fill =
        count >= 5
          ? '#9A3412'
          : count >= 3
          ? '#C2410C'
          : count === 2
          ? '#EA580C'
          : '#D97706';
      return {
        fill,
        stroke: theme === 'dark' ? '#FDE68A' : '#FFFBEB',
        strokeWidth: 1.0,
        opacity: 0.9,
        badgeText: count > 1 ? `${count}` : 'GI',
        badgeColor: '#7C2D12',
        isHighlighted: true,
      };
    }

    case 'odoc': {
      // Iconic Culinary Belt Clusters Only (~34 exam-famous districts)
      const isIconic = district.odoc.isIconicCluster;
      const matchesFilter =
        subFilter === 'gi_food'
          ? isIconic && Boolean(district.odoc.giFood)
          : subFilter
          ? isIconic && district.odoc.category === subFilter
          : isIconic;

      if (!matchesFilter) {
        return {
          fill: mutedFill,
          stroke: baseStroke,
          strokeWidth: 0.58,
          opacity: 0.34,
          isHighlighted: false,
        };
      }
      const cat = ODOC_CATEGORIES[district.odoc.category];
      return {
        fill: theme === 'dark' ? cat.darkColor : cat.color,
        stroke: theme === 'dark' ? '#FDE68A' : '#FFFDF7',
        strokeWidth: district.odoc.giFood ? 1.2 : 0.95,
        opacity: 0.92,
        badgeText: district.odoc.giFood ? 'GI' : '★',
        badgeColor: district.odoc.giFood ? '#7C2D12' : '#713F12',
        isHighlighted: true,
      };
    }

    case 'culture': {
      const hasGharana = district.cultureProfile.gharanas.length > 0;
      const hasFolk = district.cultureProfile.folkArts.length > 0;
      const hasMela = district.heritage.fairs.length > 0;
      const hasSahitya = district.cultureProfile.sahitya.length > 0;

      const matches =
        subFilter === 'gharanas'
          ? hasGharana
          : subFilter === 'folk'
          ? hasFolk
          : subFilter === 'melas'
          ? hasMela
          : subFilter === 'sahitya'
          ? hasSahitya
          : district.cultureProfile.isCulturalHub || hasGharana || hasMela || hasSahitya;

      if (!matches) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.6, opacity: 0.34, isHighlighted: false };
      }

      const fill = hasGharana
        ? theme === 'dark'
          ? '#A21CAF'
          : '#86198F'
        : hasFolk
        ? theme === 'dark'
          ? '#BE185D'
          : '#9D174D'
        : hasMela
        ? theme === 'dark'
          ? '#C026D3'
          : '#A21CAF'
        : theme === 'dark'
        ? '#7E22CE'
        : '#6B21A8';

      const badgeText =
        subFilter === 'gharanas' || (hasGharana && !subFilter)
          ? 'GH'
          : subFilter === 'folk' || (hasFolk && !hasGharana && !subFilter)
          ? 'FK'
          : subFilter === 'melas' || (hasMela && !hasGharana && !subFilter)
          ? 'ML'
          : 'SH';

      return {
        fill,
        stroke: theme === 'dark' ? '#F5D0FE' : '#FAF5FF',
        strokeWidth: hasGharana ? 1.15 : 0.9,
        opacity: hasGharana ? 0.92 : 0.84,
        badgeText,
        badgeColor: '#4A044E',
        isHighlighted: true,
      };
    }

    case 'heritage': {
      const hasMaha = Boolean(district.heritage.mahajanapada);
      const has1857 = Boolean(district.heritage.revolt1857);
      const hasSites = district.heritage.sites.length > 0;

      const matches =
        subFilter === 'mahajanapada'
          ? hasMaha
          : subFilter === 'revolt_1857'
          ? has1857
          : subFilter === 'unesco_ancient'
          ? district.id === 'Agra' ||
            district.id === 'Varanasi' ||
            district.id === 'Meerut' ||
            district.id === 'Pratapgarh' ||
            district.id === 'Prayagraj' ||
            district.id === 'Siddharthnagar' ||
            district.id === 'Shrawasti' ||
            district.id === 'Kushinagar' ||
            district.id === 'Kaushambi' ||
            district.id === 'Farrukhabad' ||
            district.id === 'Lalitpur' ||
            district.id === 'Baghpat'
          : hasMaha || has1857 || hasSites;

      if (!matches) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.6, opacity: 0.35, isHighlighted: false };
      }

      const highlightCore =
        subFilter === 'revolt_1857' ? has1857 : subFilter === 'mahajanapada' ? hasMaha : hasMaha || has1857;
      const fill =
        subFilter === 'revolt_1857'
          ? '#9E2A2B'
          : hasMaha
          ? '#7C2D12'
          : has1857
          ? '#9E2A2B'
          : theme === 'dark'
          ? '#5C4430'
          : '#C7A97E';

      return {
        fill: theme === 'dark' && hasMaha ? '#9A3412' : fill,
        stroke: theme === 'dark' ? '#FDE68A' : '#FFFBEB',
        strokeWidth: highlightCore ? 1.1 : 0.7,
        opacity: highlightCore ? 0.9 : 0.58,
        badgeText:
          district.id === 'Agra' && subFilter !== 'revolt_1857'
            ? '3★'
            : subFilter === 'revolt_1857' || (has1857 && !hasMaha && !subFilter)
            ? '57'
            : hasMaha
            ? 'MJ'
            : undefined,
        badgeColor: has1857 && (!hasMaha || subFilter === 'revolt_1857') ? '#7F1D1D' : '#431407',
        isHighlighted: highlightCore,
      };
    }

    case 'ramsar': {
      const count = district.ramsar.length;
      if (count === 0) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.6, opacity: 0.4, isHighlighted: false };
      }
      const hasNew2026 = district.ramsar.some((r) => r.year >= 2025);
      const hasFirst = district.ramsar.some((r) => r.year === 2005);
      const fill = hasNew2026 ? '#0E7490' : hasFirst ? '#0369A1' : '#0284C7';
      return {
        fill,
        stroke: theme === 'dark' ? '#BAE6FD' : '#F0F9FF',
        strokeWidth: 1.15,
        opacity: 0.92,
        badgeText: count >= 2 ? '2★' : hasNew2026 ? 'NEW' : hasFirst ? '1st' : 'R',
        badgeColor: hasNew2026 ? '#155E75' : '#075985',
        isHighlighted: true,
      };
    }

    case 'wildlife': {
      const items = district.wildlife;
      const filtered = subFilter
        ? items.filter((w) =>
            subFilter === 'TR_NP' ? w.type === 'TR' || w.type === 'NP' : w.type === subFilter
          )
        : items;
      if (filtered.length === 0) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.6, opacity: 0.4, isHighlighted: false };
      }
      const hasNP = filtered.some((w) => w.type === 'NP');
      const hasTR = filtered.some((w) => w.type === 'TR');
      const hasBS = filtered.some((w) => w.type === 'BS');
      const fill = hasNP ? '#14532D' : hasTR ? '#166534' : hasBS ? '#0D9488' : '#15803D';
      const badgeText = hasNP ? 'NP' : hasTR ? 'TR' : hasBS ? 'BS' : 'WLS';
      return {
        fill,
        stroke: theme === 'dark' ? '#BBF7D0' : '#F0FDF4',
        strokeWidth: 1.05,
        opacity: 0.9,
        badgeText,
        badgeColor: hasNP || hasTR ? '#052E16' : '#115E59',
        isHighlighted: true,
      };
    }

    case 'borders': {
      const borders = district.borders;
      if (subFilter) {
        const matches = borders.includes(subFilter);
        const targetMeta = BORDER_TARGETS.find((b) => b.id === subFilter);
        return {
          fill: matches ? targetMeta?.color || '#4338CA' : mutedFill,
          stroke: matches ? '#FFFFFF' : baseStroke,
          strokeWidth: matches ? 1.15 : 0.55,
          opacity: matches ? 0.92 : 0.34,
          badgeText: matches && district.extremeDirection ? district.extremeDirection[0] : undefined,
          badgeColor: '#1E1B4B',
          isHighlighted: matches,
        };
      }
      if (borders.length === 0) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.55, opacity: 0.38, isHighlighted: false };
      }
      if (borders.length >= 3) {
        return {
          fill: '#991B1B',
          stroke: '#FEF2F2',
          strokeWidth: 1.3,
          opacity: 0.95,
          badgeText: `${borders.length}S`,
          badgeColor: '#7F1D1D',
          isHighlighted: true,
        };
      }
      if (borders.includes('Nepal')) {
        return {
          fill: '#DC2626',
          stroke: '#FEF2F2',
          strokeWidth: 1.0,
          opacity: 0.88,
          badgeText: borders.length > 1 ? 'N+' : 'NP',
          badgeColor: '#991B1B',
          isHighlighted: true,
        };
      }
      const primary = BORDER_TARGETS.find((b) => borders.includes(b.id));
      return {
        fill: primary?.color || '#4338CA',
        stroke: theme === 'dark' ? '#E0E7FF' : '#FFFFFF',
        strokeWidth: 0.9,
        opacity: 0.84,
        badgeText: district.extremeDirection ? district.extremeDirection[0] : undefined,
        badgeColor: '#1E1B4B',
        isHighlighted: true,
      };
    }

    case 'rivers': {
      const hasDamsOrSpecial =
        district.rivers.damsLakes.length > 0 ||
        district.id === 'Bijnor' ||
        district.id === 'Ballia' ||
        district.id === 'Saharanpur' ||
        district.id === 'Pilibhit' ||
        district.id === 'Prayagraj' ||
        district.id === 'Etawah';
      const hasGanga = district.rivers.rivers.some((r) => r.includes('Ganga'));
      const hasYamuna = district.rivers.rivers.some((r) => r.includes('Yamuna'));
      if (subFilter === 'Ganga' && !hasGanga) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.55, opacity: 0.32, isHighlighted: false };
      }
      if (subFilter === 'Yamuna' && !hasYamuna) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.55, opacity: 0.32, isHighlighted: false };
      }
      if (subFilter === 'Dams' && district.rivers.damsLakes.length === 0) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.55, opacity: 0.32, isHighlighted: false };
      }
      const fill = hasDamsOrSpecial
        ? '#0369A1'
        : hasGanga
        ? '#38BDF8'
        : hasYamuna
        ? '#60A5FA'
        : '#7DD3FC';
      return {
        fill: theme === 'dark' ? (hasDamsOrSpecial ? '#0284C7' : '#1E4E6E') : fill,
        stroke: theme === 'dark' ? '#0C2333' : '#F0F9FF',
        strokeWidth: hasDamsOrSpecial ? 1.0 : 0.65,
        opacity: hasDamsOrSpecial ? 0.9 : 0.62,
        badgeText:
          district.id === 'Bijnor'
            ? 'IN'
            : district.id === 'Ballia'
            ? 'OUT'
            : district.id === 'Pilibhit'
            ? 'GMT'
            : district.id === 'Prayagraj'
            ? 'SGM'
            : district.rivers.damsLakes.length >= 2
            ? 'DAM'
            : undefined,
        badgeColor: '#0C4A6E',
        isHighlighted: hasDamsOrSpecial,
      };
    }

    case 'minerals': {
      const hasMin = district.minerals.minerals.length > 0;
      const hasPower = district.minerals.powerPlants.length > 0;
      const hasInst = district.minerals.institutes.length > 0;
      const matches =
        subFilter === 'minerals'
          ? hasMin
          : subFilter === 'power'
          ? hasPower
          : subFilter === 'institutes'
          ? hasInst
          : hasMin || hasPower || hasInst;
      if (!matches) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.6, opacity: 0.4, isHighlighted: false };
      }
      const fill = hasMin && hasPower ? '#92400E' : hasMin ? '#B45309' : hasPower ? '#D97706' : '#2563EB';
      const badgeText =
        district.id === 'Lalitpur'
          ? 'U'
          : district.id === 'Bulandshahr'
          ? 'NUC'
          : district.id === 'Sonbhadra'
          ? 'COAL'
          : hasInst && !hasMin && !hasPower
          ? 'RES'
          : hasPower
          ? 'PWR'
          : 'MIN';
      return {
        fill,
        stroke: theme === 'dark' ? '#FDE68A' : '#FFFBEB',
        strokeWidth: 1.0,
        opacity: 0.9,
        badgeText,
        badgeColor: '#451A03',
        isHighlighted: true,
      };
    }

    case 'census': {
      if (subFilter === 'mandals') {
        return {
          fill: getDivisionColor(district.division, theme),
          stroke: theme === 'dark' ? '#0F172A' : '#FFFFFF',
          strokeWidth: 0.85,
          opacity: 0.84,
          isHighlighted: true,
        };
      }
      const hasExtremes = district.census.extremes.length > 0;
      const hasTribes = district.census.tribes.length > 0;
      const hasHq = Boolean(district.hq);
      const isNcr = Boolean(district.census.ncr);

      const matches =
        subFilter === 'extremes'
          ? hasExtremes
          : subFilter === 'tribes'
          ? hasTribes
          : subFilter === 'hq'
          ? hasHq
          : subFilter === 'ncr'
          ? isNcr
          : hasExtremes || hasTribes || hasHq || isNcr;

      if (!matches) {
        return { fill: mutedFill, stroke: baseStroke, strokeWidth: 0.6, opacity: 0.38, isHighlighted: false };
      }
      const fill =
        subFilter === 'tribes'
          ? '#0F766E'
          : subFilter === 'hq'
          ? '#B45309'
          : subFilter === 'ncr'
          ? '#2563EB'
          : hasExtremes
          ? '#6D28D9'
          : hasTribes
          ? '#0F766E'
          : hasHq
          ? '#B45309'
          : '#4F46E5';
      return {
        fill,
        stroke: theme === 'dark' ? '#EDE9FE' : '#FFFFFF',
        strokeWidth: 1.0,
        opacity: 0.88,
        badgeText:
          subFilter === 'hq' || (hasHq && !hasExtremes && !subFilter)
            ? 'HQ'
            : district.census.areaExtreme === 'largest'
            ? 'MAX'
            : district.census.areaExtreme === 'smallest'
            ? 'MIN'
            : hasTribes && (subFilter === 'tribes' || !hasExtremes)
            ? 'ST'
            : hasExtremes
            ? '★'
            : isNcr
            ? 'NCR'
            : undefined,
        badgeColor: '#2E1065',
        isHighlighted: true,
      };
    }

    case 'mastery': {
      const m = masteryMap[district.id]?.level || 'unseen';
      const colors = {
        mastered: theme === 'dark' ? '#10B981' : '#059669',
        learning: theme === 'dark' ? '#F59E0B' : '#D97706',
        weak: theme === 'dark' ? '#EF4444' : '#DC2626',
        unseen: baseFill,
      };
      return {
        fill: colors[m],
        stroke: theme === 'dark' ? '#111827' : '#FAF6EE',
        strokeWidth: m === 'unseen' ? 0.65 : 1.0,
        opacity: m === 'unseen' ? 0.65 : 0.9,
        badgeText: m === 'mastered' ? '✓' : m === 'weak' ? '!' : undefined,
        badgeColor: m === 'mastered' ? '#064E3B' : '#7F1D1D',
        isHighlighted: m !== 'unseen',
      };
    }
  }
}
