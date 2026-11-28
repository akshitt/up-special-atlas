/**
 * UPMap — interactive d3-geo Mercator SVG of UP's 75 districts.
 * Renders thematic choropleth fills, map pin badges, 5 stackable vector overlays,
 * the Brass Spyglass lens (secondary layer clipped under the cursor), hover tooltips,
 * and the Map Drill feedback mode. Supports wheel zoom and pointer-drag pan.
 */
import React, { useMemo, useState, useRef, useEffect } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Tag,
  Sparkles,
  Compass,
  SearchCode,
  Layers,
  Minus,
  Plus,
} from 'lucide-react';
import upGeoJsonRaw from '../data/up-districts.json';
import { DISTRICTS_BY_ID } from '../data/districts';
import { LAYERS, ODOP_CATEGORIES, ODOC_CATEGORIES, BORDER_TARGETS } from '../data/layers';
import {
  VECTOR_OVERLAYS,
  RIVER_VECTORS,
  RIVER_CALLOUTS,
  EXPRESSWAY_VECTORS,
  DEFENCE_CORRIDOR_NODES,
  DEFENCE_CORRIDOR_PATHS,
  IST_MERIDIAN_COORDS,
  IST_CALLOUT_COORD,
  toSmoothSvgPath,
  computeMandalBoundaryPath,
} from '../data/vectors';
import { getDistrictVisualStyle } from '../utils/mapColors';
import { getDistrictFamousPlaces, getDistrictLayerMedia } from '../data/mediaCatalog';
import {
  loc,
  locDialect,
  locDivisionShort,
  locMapBadge,
  locWildlifeType,
} from '../utils/i18n';
import type { DistrictData, Language, LayerId, MasteryStats, OverlayId, Theme } from '../types';

interface UPFeature {
  type: 'Feature';
  properties: { district: string; dt_code: string };
  geometry: GeoJSON.Geometry;
}

interface UPFeatureCollection {
  type: 'FeatureCollection';
  features: UPFeature[];
}

const upGeoJson = upGeoJsonRaw as unknown as UPFeatureCollection;

const MAP_WIDTH = 920;
const MAP_HEIGHT = 760;

interface UPMapProps {
  layer: LayerId;
  lang: Language;
  theme: Theme;
  selectedDistrictId: string | null;
  onSelectDistrict: (districtId: string) => void;
  divisionFilter: string | null;
  subFilter: string | null;
  onSubFilterChange: (sf: string | null) => void;
  masteryMap: Record<string, MasteryStats>;
  activeOverlays?: OverlayId[];
  onToggleOverlay?: (id: OverlayId) => void;
  spyglassEnabled?: boolean;
  onToggleSpyglass?: () => void;
  spyglassLayer?: Exclude<LayerId, 'mastery'>;
  onSpyglassLayerChange?: (layer: Exclude<LayerId, 'mastery'>) => void;
  flyToTarget?: { districtId: string; nonce: number } | null;
  drillMode?: boolean;
  drillFeedback?: {
    clickedId: string;
    correctIds: string[];
    isCorrect: boolean;
  } | null;
  drillHintDistrictId?: string | null;
}

function getCompactDistrictLabel(dist: DistrictData, lang: Language): string {
  if (lang === 'en') {
    return dist.id
      .replace('Gautam Buddha Nagar', 'GB Nagar')
      .replace('Sant Kabir Nagar', 'SK Nagar')
      .replace('Ambedkar Nagar', 'Amb. Nagar')
      .replace('Lakhimpur Kheri', 'Kheri')
      .replace('Siddharthnagar', 'Siddharth.');
  }
  return dist.hiName
    .replace('गौतम बुद्ध नगर', 'गौ.बु. नगर')
    .replace('संत कबीर नगर', 'संत कबीर')
    .replace('अम्बेडकर नगर', 'अम्बेडकर')
    .replace('अंबेडकर नगर', 'अंबेडकर')
    .replace('लखीमपुर खीरी', 'खीरी')
    .replace('सिद्धार्थनगर', 'सिद्धार्थ.');
}

function getLayerTooltipSummary(
  dist: DistrictData,
  targetLayer: LayerId,
  lang: Language
): { title: string; body: string } {
  switch (targetLayer) {
    case 'odop':
      return {
        title: lang === 'en' ? 'ODOP' : 'ओडीओपी',
        body: lang === 'en' ? dist.odop.product : dist.odop.hiProduct,
      };
    case 'industry': {
      const parts: string[] = [];
      if (dist.industry.isDefenceNode) {
        parts.push(lang === 'en' ? 'UPDIC Defence Node' : 'यूपीडीआईसी रक्षा नोड');
      }
      if (dist.industry.intlAirport) parts.push(loc(dist.industry.intlAirport, lang));
      if (dist.industry.parks.length) parts.push(loc(dist.industry.parks[0], lang));
      if (dist.industry.psus.length) parts.push(loc(dist.industry.psus[0], lang));
      return {
        title: lang === 'en' ? 'Industry' : 'उद्योग',
        body: parts.length ? parts.join(' · ') : dist.industry.note[lang],
      };
    }
    case 'gi':
      return {
        title: lang === 'en' ? 'GI Tags' : 'जीआई टैग',
        body: dist.giTags.length
          ? dist.giTags.slice(0, 3).map((g) => loc(g, lang)).join(', ')
          : lang === 'en'
          ? 'No registered GI tag'
          : 'कोई पंजीकृत जीआई टैग नहीं',
      };
    case 'odoc':
      return {
        title: dist.odoc.giFood
          ? lang === 'en'
            ? 'ODOC 2026 · GI'
            : 'व्यंजन २०२६ · जीआई'
          : lang === 'en'
          ? 'ODOC 2026'
          : 'व्यंजन २०२६',
        body: `${lang === 'en' ? dist.odoc.dish : dist.odoc.hiDish}${
          dist.odoc.isIconicCluster ? '' : lang === 'en' ? ' (Regional)' : ' (क्षेत्रीय)'
        }`,
      };
    case 'culture': {
      const bits: string[] = [locDialect(dist.cultureProfile.dialect, lang)];
      if (dist.cultureProfile.gharanas.length) {
        bits.push(loc(dist.cultureProfile.gharanas[0].split(' (')[0], lang));
      }
      if (dist.cultureProfile.folkArts.length) {
        bits.push(loc(dist.cultureProfile.folkArts[0], lang));
      }
      if (dist.cultureProfile.sahitya.length) {
        bits.push(loc(dist.cultureProfile.sahitya[0].split(' (')[0], lang));
      }
      return {
        title: lang === 'en' ? 'Culture' : 'संस्कृति',
        body: bits.join(' · '),
      };
    }
    case 'heritage':
      return {
        title: lang === 'en' ? 'History / 1857' : 'इतिहास / १८५७',
        body: dist.heritage.revolt1857
          ? loc(dist.heritage.revolt1857, lang)
          : dist.heritage.mahajanapada
          ? lang === 'en'
            ? `Mahajanapada: ${dist.heritage.mahajanapada} · ${dist.heritage.sites[0] || ''}`
            : `महाजनपद: ${loc(dist.heritage.mahajanapada, 'hi')} · ${
                dist.heritage.sites[0] ? loc(dist.heritage.sites[0], 'hi') : ''
              }`
          : dist.heritage.note[lang],
      };
    case 'ramsar':
      return {
        title: lang === 'en' ? 'Ramsar' : 'रामसर',
        body: dist.ramsar.length
          ? dist.ramsar.map((r) => `${loc(r.name, lang)} (${r.year})`).join(', ')
          : lang === 'en'
          ? 'No Ramsar wetland'
          : 'कोई रामसर स्थल नहीं',
      };
    case 'wildlife':
      return {
        title: lang === 'en' ? 'Wildlife' : 'वन्यजीव',
        body: dist.wildlife.length
          ? dist.wildlife.map((w) => `${loc(w.name, lang)} [${locWildlifeType(w.type, lang)}]`).join(', ')
          : lang === 'en'
          ? 'No notified sanctuary'
          : 'कोई अधिसूचित अभयारण्य नहीं',
      };
    case 'borders':
      return {
        title: lang === 'en' ? 'Borders' : 'सीमाएँ',
        body: dist.borders.length
          ? dist.borders.map((b) => loc(b, lang)).join(', ')
          : lang === 'en'
          ? 'Interior district'
          : 'आंतरिक ज़िला',
      };
    case 'rivers':
      return {
        title: lang === 'en' ? 'Rivers' : 'नदियाँ',
        body: dist.rivers.rivers.map((r) => loc(r, lang)).join(', '),
      };
    case 'minerals':
      return {
        title: lang === 'en' ? 'Minerals & Power' : 'खनिज व ऊर्जा',
        body: dist.minerals.note[lang],
      };
    case 'census':
      return {
        title: lang === 'en' ? 'Census 2011' : 'जनगणना २०११',
        body: dist.census.extremes.length
          ? dist.census.extremes.map((ex) => loc(ex, lang)).join(' · ')
          : dist.census.note[lang],
      };
    case 'mastery':
      return {
        title: lang === 'en' ? 'High-Yield' : 'सारांश',
        body: dist.pcsHighYield[lang],
      };
  }
}

export const UPMap: React.FC<UPMapProps> = ({
  layer,
  lang,
  theme,
  selectedDistrictId,
  onSelectDistrict,
  divisionFilter,
  subFilter,
  onSubFilterChange,
  masteryMap,
  activeOverlays = [],
  onToggleOverlay,
  spyglassEnabled = false,
  onToggleSpyglass,
  spyglassLayer = 'odoc',
  onSpyglassLayerChange,
  flyToTarget = null,
  drillMode = false,
  drillFeedback = null,
  drillHintDistrictId = null,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [lensMapPt, setLensMapPt] = useState<{ x: number; y: number } | null>(null);
  const [lensRadius, setLensRadius] = useState<number>(88);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showBadges, setShowBadges] = useState<boolean>(true);

  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef<{ x: number; y: number; panX: number; panY: number }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const innerGroupRef = useRef<SVGGElement>(null);

  const {
    paths,
    graticuleLines,
    stateLabels,
    riverPaths,
    riverCallouts,
    expresswayPaths,
    defenceArcPaths,
    defenceNodes,
    istLine,
    istCallout,
    mandalBoundaryPath,
  } = useMemo(() => {
    const projection = geoMercator().fitExtent(
      [
        [52, 66],
        [MAP_WIDTH - 48, MAP_HEIGHT - 74],
      ],
      upGeoJson as unknown as GeoPermissibleObjects
    );
    const pathGenerator = geoPath().projection(projection);

    const computedPaths = upGeoJson.features.map((f) => {
      const d = pathGenerator(f as unknown as GeoPermissibleObjects) || '';
      const centroid = pathGenerator.centroid(f as unknown as GeoPermissibleObjects);
      const bounds = pathGenerator.bounds(f as unknown as GeoPermissibleObjects);
      const width = bounds[1][0] - bounds[0][0];
      const height = bounds[1][1] - bounds[0][1];
      return {
        id: f.properties.district,
        d,
        centroid: [
          Number.isFinite(centroid[0]) ? centroid[0] : 0,
          Number.isFinite(centroid[1]) ? centroid[1] : 0,
        ] as [number, number],
        size: Math.min(width, height),
      };
    });

    const lons = [77, 78, 79, 80, 81, 82, 83, 84];
    const lats = [24, 25, 26, 27, 28, 29, 30];
    const gLines: {
      key: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      labelEn: string;
      labelHi: string;
      lx: number;
      ly: number;
    }[] = [];

    lons.forEach((lon) => {
      const p1 = projection([lon, 23.6]);
      const p2 = projection([lon, 30.6]);
      if (p1 && p2) {
        gLines.push({
          key: `lon-${lon}`,
          x1: p1[0],
          y1: 36,
          x2: p2[0],
          y2: MAP_HEIGHT - 36,
          labelEn: `${lon}°E`,
          labelHi: `${lon}°पू`,
          lx: p1[0],
          ly: 28,
        });
      }
    });
    lats.forEach((lat) => {
      const p1 = projection([76.8, lat]);
      const p2 = projection([84.9, lat]);
      if (p1 && p2) {
        gLines.push({
          key: `lat-${lat}`,
          x1: 24,
          y1: p1[1],
          x2: MAP_WIDTH - 24,
          y2: p2[1],
          labelEn: `${lat}°N`,
          labelHi: `${lat}°उ`,
          lx: 16,
          ly: p1[1] - 4,
        });
      }
    });

    const neighborCoords: { name: string; hiName: string; coord: [number, number]; isIntl?: boolean }[] = [
      { name: 'NEPAL (INTL)', hiName: 'नेपाल (अंतरराष्ट्रीय)', coord: [82.0, 28.45], isIntl: true },
      { name: 'UTTARAKHAND', hiName: 'उत्तराखंड', coord: [79.25, 29.85] },
      { name: 'HIMACHAL PRADESH', hiName: 'हिमाचल प्रदेश', coord: [77.65, 30.35] },
      { name: 'HARYANA', hiName: 'हरियाणा', coord: [76.88, 28.95] },
      { name: 'DELHI', hiName: 'दिल्ली', coord: [77.08, 28.58] },
      { name: 'RAJASTHAN', hiName: 'राजस्थान', coord: [77.15, 27.15] },
      { name: 'MADHYA PRADESH', hiName: 'मध्य प्रदेश', coord: [79.9, 24.45] },
      { name: 'CHHATTISGARH', hiName: 'छत्तीसगढ़', coord: [82.95, 23.68] },
      { name: 'JHARKHAND', hiName: 'झारखंड', coord: [83.85, 24.15] },
      { name: 'BIHAR', hiName: 'बिहार', coord: [84.42, 26.25] },
    ];

    const sLabels = neighborCoords
      .map((n) => {
        const pt = projection(n.coord);
        return pt ? { ...n, x: pt[0], y: pt[1] } : null;
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const rPaths = RIVER_VECTORS.map((rv) => {
      const pts = rv.coords
        .map((c) => projection(c))
        .filter((p): p is [number, number] => Boolean(p));
      const lpt = rv.labelCoord ? projection(rv.labelCoord) : null;
      return {
        id: rv.id,
        name: rv.name,
        hiName: rv.hiName,
        width: rv.width,
        d: toSmoothSvgPath(pts, 0.55),
        labelPt: lpt as [number, number] | null,
      };
    });

    const rCallouts = RIVER_CALLOUTS.map((rc) => {
      const pt = projection(rc.coord);
      return pt ? { ...rc, x: pt[0], y: pt[1] } : null;
    }).filter((x): x is NonNullable<typeof x> => Boolean(x));

    const ePaths = EXPRESSWAY_VECTORS.map((ex) => {
      const pts = ex.coords
        .map((c) => projection(c))
        .filter((p): p is [number, number] => Boolean(p));
      const lpt = projection(ex.labelCoord);
      return {
        id: ex.id,
        name: ex.name,
        hiName: ex.hiName,
        lengthLabel: ex.lengthLabel,
        d: toSmoothSvgPath(pts, 0.4),
        labelPt: lpt as [number, number] | null,
      };
    });

    const dArcs = DEFENCE_CORRIDOR_PATHS.map((arc, idx) => {
      const pts = arc
        .map((c) => projection(c))
        .filter((p): p is [number, number] => Boolean(p));
      return { id: `def-arc-${idx}`, d: toSmoothSvgPath(pts, 0.35) };
    });

    const dNodes = DEFENCE_CORRIDOR_NODES.map((node) => {
      const pt = projection(node.coord);
      return pt ? { ...node, x: pt[0], y: pt[1] } : null;
    }).filter((x): x is NonNullable<typeof x> => Boolean(x));

    const istP1 = projection(IST_MERIDIAN_COORDS[0]);
    const istP2 = projection(IST_MERIDIAN_COORDS[1]);
    const istCal = projection(IST_CALLOUT_COORD);

    const mandalPath = computeMandalBoundaryPath(upGeoJson, DISTRICTS_BY_ID, projection);

    return {
      paths: computedPaths,
      graticuleLines: gLines,
      stateLabels: sLabels,
      riverPaths: rPaths,
      riverCallouts: rCallouts,
      expresswayPaths: ePaths,
      defenceArcPaths: dArcs,
      defenceNodes: dNodes,
      istLine: istP1 && istP2 ? { x1: istP1[0], y1: istP1[1], x2: istP2[0], y2: istP2[1] } : null,
      istCallout: istCal ? { x: istCal[0], y: istCal[1] } : null,
      mandalBoundaryPath: mandalPath,
    };
  }, []);

  useEffect(() => {
    if (!flyToTarget || drillMode) return;
    const found = paths.find((p) => p.id === flyToTarget.districtId);
    if (!found) return;
    const targetZoom = 1.95;
    const dx = (MAP_WIDTH / 2 - found.centroid[0]) * targetZoom;
    const dy = (MAP_HEIGHT / 2 - found.centroid[1]) * targetZoom;
    setZoom(targetZoom);
    setPan({ x: dx, y: dy });
  }, [flyToTarget, paths, drillMode]);

  const spyglassContent = useMemo(() => {
    if (!spyglassEnabled || drillMode) return null;
    return paths.map((p) => {
      const dist = DISTRICTS_BY_ID[p.id];
      if (!dist) return null;
      const style = getDistrictVisualStyle(
        dist,
        spyglassLayer,
        theme,
        null,
        divisionFilter,
        masteryMap
      );
      const showLbl = showLabels && (zoom >= 1.2 || p.size >= 22 || selectedDistrictId === p.id);
      const showBdg = showBadges && style.badgeText && (!divisionFilter || dist.division === divisionFilter);
      return {
        p,
        dist,
        style,
        showLbl,
        showBdg,
      };
    });
  }, [
    spyglassEnabled,
    drillMode,
    paths,
    spyglassLayer,
    theme,
    divisionFilter,
    masteryMap,
    showLabels,
    showBadges,
    zoom,
    selectedDistrictId,
  ]);

  // Native non-passive wheel listener: React's synthetic onWheel is passive, so
  // preventDefault() there logs a console error and the page still scrolls.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 1.15 : 0.87;
      setZoom((prev) => Math.min(4.5, Math.max(0.85, Number((prev * delta).toFixed(3)))));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Set once the pointer travels > 4px while held, so releasing a pan
  // does not also register as a district click (or a wrong Map Drill answer).
  const didDragRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    didDragRef.current = false;
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }

    // Spyglass: invert the zoomed/panned <g> screen matrix to convert the cursor
    // into map-space coordinates for the lens clipPath centre.
    if (spyglassEnabled && !drillMode && svgRef.current && innerGroupRef.current) {
      const ctm = innerGroupRef.current.getScreenCTM();
      if (ctm) {
        const pt = svgRef.current.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const transformed = pt.matrixTransform(ctm.inverse());
        setLensMapPt({ x: transformed.x, y: transformed.y });
      }
    }

    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (Math.hypot(dx, dy) > 4) didDragRef.current = true;
    setPan({ x: dragStart.current.panX + dx, y: dragStart.current.panY + dy });
  };

  const handlePointerUp = () => setIsDragging(false);

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const hoveredDistrict = hoveredId ? DISTRICTS_BY_ID[hoveredId] : null;
  const spyglassLayerMeta = LAYERS.find((l) => l.id === spyglassLayer);

  const renderLayerLegend = () => {
    if (drillMode) return null;

    if (layer === 'odop') {
      return (
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(ODOP_CATEGORIES).map(([key, val]) => {
            const active = subFilter === key;
            return (
              <button
                key={key}
                onClick={() => onSubFilterChange(active ? null : key)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)] shadow-xs ring-1 ring-[var(--atlas-gold)]/40'
                    : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80 hover:bg-[var(--atlas-surface)]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: theme === 'dark' ? val.darkColor : val.color }}
                />
                <span>{val.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'industry') {
      const items = [
        { id: 'defence', label: { en: '6 Defence Nodes', hi: '६ रक्षा नोड' }, color: '#9E2A2B' },
        { id: 'airports', label: { en: '5 Intl Airports', hi: '५ अंतरराष्ट्रीय हवाई अड्डे' }, color: '#B08227' },
        { id: 'parks', label: { en: 'Special Parks (PM MITRA/Drug/Med)', hi: 'विशेष औद्योगिक पार्क' }, color: '#1E5B78' },
        { id: 'psu', label: { en: 'Major PSUs (BLW/MCF/HAL)', hi: 'प्रमुख सार्वजनिक उपक्रम' }, color: '#B45309' },
      ];
      return (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => {
            const active = subFilter === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onSubFilterChange(active ? null : it.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]'
                    : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80 hover:bg-[var(--atlas-surface)]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: it.color }} />
                <span>{it.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'odoc') {
      return (
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(ODOC_CATEGORIES).map(([key, val]) => {
            const active = subFilter === key;
            return (
              <button
                key={key}
                onClick={() => onSubFilterChange(active ? null : key)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]'
                    : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80 hover:bg-[var(--atlas-surface)]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: theme === 'dark' ? val.darkColor : val.color }}
                />
                <span>{val.label[lang]}</span>
              </button>
            );
          })}
          <button
            onClick={() => onSubFilterChange(subFilter === 'gi_food' ? null : 'gi_food')}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border transition-all cursor-pointer ${
              subFilter === 'gi_food'
                ? 'border-[var(--atlas-gold)] bg-[var(--atlas-gold-soft)] text-[var(--atlas-ink)]'
                : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80'
            }`}
          >
            <span className="text-[10px] font-mono-data font-bold text-[var(--atlas-accent)]">
              {lang === 'en' ? 'GI' : 'जीआई'}
            </span>
            <span>{lang === 'en' ? 'GI Foods Only' : 'केवल जीआई खाद्य'}</span>
          </button>
        </div>
      );
    }

    if (layer === 'culture') {
      const items = [
        { id: 'gharanas', label: { en: 'Music Gharanas', hi: 'संगीत घराने' }, color: '#86198F' },
        { id: 'folk', label: { en: 'Folk Dances & Songs', hi: 'लोकनृत्य व गीत' }, color: '#9D174D' },
        { id: 'melas', label: { en: 'Major Fairs', hi: 'प्रमुख मेले' }, color: '#A21CAF' },
        { id: 'sahitya', label: { en: 'Literary Birthplaces', hi: 'साहित्यकार जन्मस्थान' }, color: '#6B21A8' },
      ];
      return (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => {
            const active = subFilter === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onSubFilterChange(active ? null : it.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border cursor-pointer ${
                  active
                    ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]'
                    : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80 hover:bg-[var(--atlas-surface)]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: it.color }} />
                <span>{it.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'heritage') {
      const items = [
        { id: 'mahajanapada', label: { en: '8 Mahajanapadas', hi: '८ महाजनपद' }, color: '#7C2D12' },
        { id: 'revolt_1857', label: { en: '1857 Revolt & Freedom Centres', hi: '१८५७ क्रांति केंद्र' }, color: '#9E2A2B' },
        { id: 'unesco_ancient', label: { en: 'UNESCO, IVC & Buddhist/Jain', hi: 'यूनेस्को, हड़प्पा व बौद्ध/जैन' }, color: '#B45309' },
      ];
      return (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => {
            const active = subFilter === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onSubFilterChange(active ? null : it.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border cursor-pointer ${
                  active
                    ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]'
                    : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80 hover:bg-[var(--atlas-surface)]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: it.color }} />
                <span>{it.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'borders') {
      return (
        <div className="flex flex-wrap gap-1">
          {BORDER_TARGETS.map((b) => {
            const active = subFilter === b.id;
            return (
              <button
                key={b.id}
                onClick={() => onSubFilterChange(active ? null : b.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)] ring-1 ring-[var(--atlas-gold)]/30'
                    : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80 hover:bg-[var(--atlas-surface)]'
                }`}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
                <span>{b.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'wildlife') {
      const items = [
        { id: 'TR_NP', label: { en: 'National Park & 4 Tiger Reserves', hi: 'राष्ट्रीय उद्यान व ४ टाइगर रिज़र्व' }, color: '#14532D' },
        { id: 'WLS', label: { en: 'Wildlife Sanctuaries (11)', hi: 'वन्यजीव विहार (११)' }, color: '#15803D' },
        { id: 'BS', label: { en: 'Bird Sanctuaries (14)', hi: 'पक्षी विहार (१४)' }, color: '#0D9488' },
      ];
      return (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => {
            const active = subFilter === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onSubFilterChange(active ? null : it.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border transition-all cursor-pointer ${
                  active ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]' : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: it.color }} />
                <span>{it.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'ramsar') {
      return (
        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#0369A1]" />
            {lang === 'en' ? '1st Site (2005 Upper Ganga)' : 'प्रथम स्थल (२००५ ऊपरी गंगा)'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#0284C7]" />
            {lang === 'en' ? '2019–2022 Sites (9)' : '२०१९–२०२२ स्थल (९)'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#0E7490]" />
            {lang === 'en' ? 'New 2025–26 Additions (4)' : 'नवीन २०२५–२६ स्थल (४)'}
          </span>
        </div>
      );
    }

    if (layer === 'rivers') {
      const items = [
        { id: 'Ganga', label: { en: 'Ganga Belt (28 dist.)', hi: 'गंगा पट्टी (२८ ज़िले)' }, color: '#0369A1' },
        { id: 'Yamuna', label: { en: 'Yamuna Belt', hi: 'यमुना पट्टी' }, color: '#60A5FA' },
        { id: 'Dams', label: { en: 'Key Dams / Lakes', hi: 'प्रमुख बाँध एवं झीलें' }, color: '#0284C7' },
      ];
      return (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => {
            const active = subFilter === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onSubFilterChange(active ? null : it.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border cursor-pointer ${
                  active ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]' : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: it.color }} />
                <span>{it.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'minerals') {
      const items = [
        { id: 'minerals', label: { en: 'Minerals Belt', hi: 'खनिज क्षेत्र' }, color: '#B45309' },
        { id: 'power', label: { en: 'Nuclear / Thermal Power', hi: 'परमाणु व ताप विद्युत' }, color: '#D97706' },
        { id: 'institutes', label: { en: 'Research Institutes', hi: 'प्रमुख शोध संस्थान' }, color: '#2563EB' },
      ];
      return (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => {
            const active = subFilter === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onSubFilterChange(active ? null : it.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border cursor-pointer ${
                  active ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]' : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: it.color }} />
                <span>{it.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'census') {
      const items = [
        { id: 'extremes', label: { en: 'Census Extremes', hi: 'जनगणना शीर्ष/न्यूनतम' }, color: '#6D28D9' },
        { id: 'tribes', label: { en: 'Notified Tribes (ST)', hi: 'अधिसूचित जनजातियाँ' }, color: '#0F766E' },
        { id: 'hq', label: { en: 'Different HQ (16)', hi: 'भिन्न मुख्यालय (१६)' }, color: '#B45309' },
        { id: 'ncr', label: { en: 'Delhi NCR (8)', hi: 'दिल्ली एनसीआर (८)' }, color: '#2563EB' },
        { id: 'mandals', label: { en: '18 Divisions Map', hi: '१८ मंडल मानचित्र' }, color: '#B84A27' },
      ];
      return (
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => {
            const active = subFilter === it.id;
            return (
              <button
                key={it.id}
                onClick={() => onSubFilterChange(active ? null : it.id)}
                className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border cursor-pointer ${
                  active ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)]' : 'border-[var(--atlas-border)] bg-[var(--atlas-surface)]/80'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: it.color }} />
                <span>{it.label[lang]}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (layer === 'gi') {
      return (
        <div className="flex flex-wrap gap-2 text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#9A3412]" />{' '}
            {lang === 'en' ? '5+ GI Tags (Kashi Hub)' : '५+ जीआई टैग (काशी संकुल)'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#C2410C]" />{' '}
            {lang === 'en' ? '3–4 GI Tags' : '३–४ जीआई टैग'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706]" />{' '}
            {lang === 'en' ? '1–2 GI Tags' : '१–२ जीआई टैग'}
          </span>
        </div>
      );
    }

    if (layer === 'mastery') {
      return (
        <div className="flex flex-wrap gap-2.5 text-[11px]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#059669]" />{' '}
            {lang === 'en' ? 'Mastered' : 'सिद्ध'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706]" />{' '}
            {lang === 'en' ? 'Learning' : 'अध्ययनरत'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#DC2626]" />{' '}
            {lang === 'en' ? 'Weak / Revise' : 'कमज़ोर / दोहराएँ'}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs border border-[var(--atlas-border-strong)] bg-[var(--atlas-district-base)]" />{' '}
            {lang === 'en' ? 'Unseen' : 'अपठित'}
          </span>
        </div>
      );
    }

    return null;
  };

  const hasRiversOverlay = activeOverlays.includes('rivers');
  const hasExpresswaysOverlay = activeOverlays.includes('expressways');
  const hasDefenceOverlay = activeOverlays.includes('defence');
  const hasIstOverlay = activeOverlays.includes('ist');
  const hasMandalsOverlay = activeOverlays.includes('mandals');

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden atlas-map-canvas select-none touch-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        handlePointerUp();
        setHoveredId(null);
        setLensMapPt(null);
      }}
    >
      {/* Ornate Royal Double-Line Corner Filigree Frame */}
      <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[var(--atlas-gold)]/25 z-10" />
      <div className="pointer-events-none absolute top-2.5 left-2.5 w-6 h-6 border-t-2 border-l-2 border-[var(--atlas-gold)]/65 rounded-tl-xl z-10" />
      <div className="pointer-events-none absolute top-2.5 right-2.5 w-6 h-6 border-t-2 border-r-2 border-[var(--atlas-gold)]/65 rounded-tr-xl z-10" />
      <div className="pointer-events-none absolute bottom-2.5 left-2.5 w-6 h-6 border-b-2 border-l-2 border-[var(--atlas-gold)]/65 rounded-bl-xl z-10" />
      <div className="pointer-events-none absolute bottom-2.5 right-2.5 w-6 h-6 border-b-2 border-r-2 border-[var(--atlas-gold)]/65 rounded-br-xl z-10" />

      {/* Top-Left Royal Atlas Cartouche & Active Legend Popover */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 max-w-[min(460px,calc(100%-84px))]">
        <div className="pointer-events-none inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)]/88 backdrop-blur-md shadow-xs">
          <Compass className="w-3.5 h-3.5 text-[var(--atlas-gold-ink)]" />
          <span className="font-mono-data text-[10px] tracking-wider uppercase text-[var(--atlas-ink-muted)]">
            {lang === 'en'
              ? '23°52′N–30°24′N · 77°05′E–84°38′E · 75 DISTRICTS · 18 DIVISIONS'
              : '२३°५२′उ–३०°२४′उ · ७७°०५′पू–८४°३८′पू · ७५ ज़िले · १८ मंडल'}
          </span>
        </div>

        {!drillMode && (
          <div className="rounded-xl border border-[var(--atlas-border-strong)]/80 bg-[var(--atlas-surface)]/92 backdrop-blur-md px-2.5 py-2 shadow-xs no-print">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono-data text-[9px] uppercase tracking-wider font-bold text-[var(--atlas-gold-ink)]">
                {lang === 'en' ? 'Layer Filter & Legend' : 'परत फ़िल्टर एवं संकेतिका'}
              </span>
              {subFilter && (
                <button
                  onClick={() => onSubFilterChange(null)}
                  className="text-[10px] font-semibold text-[var(--atlas-accent)] hover:underline cursor-pointer"
                >
                  {lang === 'en' ? 'Clear' : 'हटाएँ'}
                </button>
              )}
            </div>
            {renderLayerLegend()}
          </div>
        )}
      </div>

      {/* Top-Right Floating Royal Map Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5 no-print">
        <div className="flex flex-col rounded-xl border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)]/92 backdrop-blur-md shadow-sm overflow-hidden">
          <button
            onClick={() => setZoom((z) => Math.min(4.5, Number((z * 1.25).toFixed(2))))}
            title={lang === 'en' ? 'Zoom In' : 'बड़ा करें'}
            className="p-2 hover:bg-[var(--atlas-surface-2)] text-[var(--atlas-ink)] transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="h-px bg-[var(--atlas-border)]" />
          <button
            onClick={() => setZoom((z) => Math.max(0.85, Number((z * 0.8).toFixed(2))))}
            title={lang === 'en' ? 'Zoom Out' : 'छोटा करें'}
            className="p-2 hover:bg-[var(--atlas-surface-2)] text-[var(--atlas-ink)] transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <div className="h-px bg-[var(--atlas-border)]" />
          <button
            onClick={resetView}
            title={lang === 'en' ? 'Reset Map View' : 'मानचित्र रीसेट करें'}
            className="p-2 hover:bg-[var(--atlas-surface-2)] text-[var(--atlas-ink)] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {!drillMode && (
          <div className="flex flex-col rounded-xl border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)]/92 backdrop-blur-md shadow-sm overflow-hidden">
            <button
              onClick={() => setShowLabels((v) => !v)}
              title={lang === 'en' ? 'Toggle District Labels' : 'ज़िलों के नाम दिखाएँ/छिपाएँ'}
              className={`p-2 transition-colors cursor-pointer ${
                showLabels
                  ? 'bg-[var(--atlas-gold-soft)] text-[var(--atlas-gold-ink)]'
                  : 'text-[var(--atlas-ink-muted)] hover:bg-[var(--atlas-surface-2)]'
              }`}
            >
              <Tag className="w-4 h-4" />
            </button>
            <div className="h-px bg-[var(--atlas-border)]" />
            <button
              onClick={() => setShowBadges((v) => !v)}
              title={lang === 'en' ? 'Toggle Layer Pins' : 'परत बैज दिखाएँ/छिपाएँ'}
              className={`p-2 transition-colors cursor-pointer ${
                showBadges
                  ? 'bg-[var(--atlas-gold-soft)] text-[var(--atlas-gold-ink)]'
                  : 'text-[var(--atlas-ink-muted)] hover:bg-[var(--atlas-surface-2)]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Main Interactive SVG */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className={`w-full h-full ${
          spyglassEnabled && !drillMode
            ? 'cursor-crosshair'
            : isDragging
            ? 'cursor-grabbing'
            : 'cursor-grab'
        }`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="brassBezelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D061" />
            <stop offset="45%" stopColor="#B08227" />
            <stop offset="100%" stopColor="#6E4E12" />
          </linearGradient>
          <radialGradient id="spyglassGlare" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0)" />
            <stop offset="100%" stopColor="rgba(212,175,55,0.16)" />
          </radialGradient>
          {spyglassEnabled && lensMapPt && !drillMode && (
            <clipPath id="royal-spyglass-clip">
              <circle cx={lensMapPt.x} cy={lensMapPt.y} r={lensRadius / zoom} />
            </clipPath>
          )}
        </defs>

        <g
          ref={innerGroupRef}
          transform={`translate(${pan.x}, ${pan.y}) translate(${MAP_WIDTH / 2}, ${MAP_HEIGHT / 2}) scale(${zoom}) translate(${-MAP_WIDTH / 2}, ${-MAP_HEIGHT / 2})`}
          style={{
            transition: isDragging ? 'none' : 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Cartographic Graticule Grid */}
          <g className="pointer-events-none" opacity={theme === 'dark' ? 0.28 : 0.48}>
            {graticuleLines.map((g) => (
              <g key={g.key}>
                <line
                  x1={g.x1}
                  y1={g.y1}
                  x2={g.x2}
                  y2={g.y2}
                  stroke={theme === 'dark' ? '#3B4D66' : '#C3AF8A'}
                  strokeWidth={0.55 / Math.sqrt(zoom)}
                  strokeDasharray="3 4"
                />
                <text
                  x={g.lx}
                  y={g.ly}
                  fontSize={8.5 / Math.sqrt(zoom)}
                  className="font-mono-data"
                  fill={theme === 'dark' ? '#8C7B52' : '#8A7858'}
                  textAnchor="middle"
                >
                  {lang === 'en' ? g.labelEn : g.labelHi}
                </text>
              </g>
            ))}
          </g>

          {/* Neighboring States & Nepal Labels */}
          <g className="pointer-events-none">
            {stateLabels.map((s) => (
              <text
                key={s.name}
                x={s.x}
                y={s.y}
                textAnchor="middle"
                fontSize={(s.isIntl ? 11.5 : 9.5) / Math.sqrt(zoom)}
                letterSpacing={lang === 'en' ? '2.2' : '0.4'}
                fontWeight={s.isIntl ? 700 : 600}
                fontStyle="italic"
                fill={
                  s.isIntl
                    ? theme === 'dark'
                      ? 'rgba(248, 113, 113, 0.85)'
                      : 'rgba(158, 42, 43, 0.82)'
                    : theme === 'dark'
                    ? 'rgba(212, 175, 55, 0.55)'
                    : 'rgba(110, 88, 56, 0.72)'
                }
              >
                {lang === 'en' ? s.name : s.hiName}
              </text>
            ))}
          </g>

          {/* === BASE LAYER: 75 DISTRICT POLYGONS === */}
          <g>
            {paths.map((p) => {
              const dist = DISTRICTS_BY_ID[p.id];
              if (!dist) return null;

              const isSelected = selectedDistrictId === p.id;
              const isHovered = hoveredId === p.id;

              let fill = theme === 'dark' ? '#182332' : '#E9DEC4';
              let stroke = theme === 'dark' ? '#3C4F66' : '#9E8C6C';
              let strokeWidth = 0.75;
              let opacity = 1;

              if (drillMode) {
                fill = theme === 'dark' ? '#182332' : '#E9DEC4';
                if (drillFeedback) {
                  if (drillFeedback.correctIds.includes(p.id)) {
                    fill = '#059669';
                    stroke = '#ECFDF5';
                    strokeWidth = 1.8;
                  } else if (drillFeedback.clickedId === p.id && !drillFeedback.isCorrect) {
                    fill = '#DC2626';
                    stroke = '#FEF2F2';
                    strokeWidth = 1.8;
                  }
                } else if (drillHintDistrictId === p.id) {
                  fill = '#D97706';
                  stroke = '#FFFBEB';
                  strokeWidth = 1.6;
                } else if (isHovered) {
                  fill = theme === 'dark' ? '#2B3E56' : '#DAC9A3';
                }
              } else {
                const style = getDistrictVisualStyle(
                  dist,
                  layer,
                  theme,
                  subFilter,
                  divisionFilter,
                  masteryMap
                );
                fill = style.fill;
                stroke = style.stroke;
                strokeWidth = style.strokeWidth;
                opacity = style.opacity;
              }

              if (isSelected && !drillMode) {
                stroke = theme === 'dark' ? '#F5D061' : '#1E1610';
                strokeWidth = 2.2 / Math.sqrt(zoom);
                opacity = 1;
              } else if (isHovered && !drillMode) {
                stroke = theme === 'dark' ? '#F5D061' : '#1E1610';
                strokeWidth = 1.5 / Math.sqrt(zoom);
              }

              return (
                <path
                  key={p.id}
                  d={p.d}
                  fill={fill}
                  fillOpacity={opacity}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinejoin="round"
                  className="district-path"
                  onMouseEnter={() => setHoveredId(p.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === p.id ? null : prev))}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (didDragRef.current) {
                      didDragRef.current = false;
                      return;
                    }
                    onSelectDistrict(p.id);
                  }}
                />
              );
            })}
          </g>

          {/* === BASE LAYER BADGES & LABELS === */}
          <g className="pointer-events-none">
            {paths.map((p) => {
              const dist = DISTRICTS_BY_ID[p.id];
              if (!dist) return null;
              const style = getDistrictVisualStyle(
                dist,
                layer,
                theme,
                subFilter,
                divisionFilter,
                masteryMap
              );

              const showThisLabel =
                !drillMode &&
                showLabels &&
                (zoom >= 1.35 || p.size >= 24 || selectedDistrictId === p.id || hoveredId === p.id);

              const showDrillRevealLabel =
                drillMode &&
                drillFeedback &&
                (drillFeedback.correctIds.includes(p.id) || drillFeedback.clickedId === p.id);

              const localizedBadge = locMapBadge(style.badgeText, layer, lang);
              const showThisBadge =
                !drillMode && showBadges && localizedBadge && (!divisionFilter || dist.division === divisionFilter);
              const compactBadge = showThisBadge && zoom < 1.35 && p.size < 25;

              const onHighlightedDarkFill =
                showDrillRevealLabel ||
                (style.isHighlighted && !(layer === 'rivers' && theme === 'light' && !style.badgeText));

              return (
                <g key={`meta-${p.id}`}>
                  {showThisBadge &&
                    (compactBadge ? (
                      <circle
                        cx={p.centroid[0]}
                        cy={p.centroid[1] - (showThisLabel ? 8.5 / Math.sqrt(zoom) : 0)}
                        r={3.2 / Math.sqrt(zoom)}
                        fill={style.badgeColor || '#1E1610'}
                        stroke="#FFFDF7"
                        strokeWidth={0.8 / Math.sqrt(zoom)}
                      />
                    ) : (
                      <g
                        transform={`translate(${p.centroid[0]}, ${
                          p.centroid[1] - (showThisLabel ? 9.5 / Math.sqrt(zoom) : 0)
                        })`}
                      >
                        <rect
                          x={-(localizedBadge!.length > 3 ? 14 : 11) / Math.sqrt(zoom)}
                          y={-6 / Math.sqrt(zoom)}
                          width={(localizedBadge!.length > 3 ? 28 : 22) / Math.sqrt(zoom)}
                          height={11.5 / Math.sqrt(zoom)}
                          rx={3.5 / Math.sqrt(zoom)}
                          fill={style.badgeColor || '#1E1610'}
                          fillOpacity={0.94}
                          stroke="#FFFDF7"
                          strokeWidth={0.6 / Math.sqrt(zoom)}
                        />
                        <text
                          y={2.1 / Math.sqrt(zoom)}
                          textAnchor="middle"
                          fontSize={(localizedBadge!.length > 3 ? 5.3 : 6.0) / Math.sqrt(zoom)}
                          fontWeight={700}
                          className="font-mono-data"
                          fill="#FFFFFF"
                        >
                          {localizedBadge}
                        </text>
                      </g>
                    ))}

                  {(showThisLabel || showDrillRevealLabel) && (
                    <text
                      x={p.centroid[0]}
                      y={
                        p.centroid[1] +
                        (showThisBadge ? (compactBadge ? 5.5 : 8.5) / Math.sqrt(zoom) : 2.5 / Math.sqrt(zoom))
                      }
                      textAnchor="middle"
                      fontSize={(selectedDistrictId === p.id || showDrillRevealLabel ? 8.8 : 7.1) / Math.sqrt(zoom)}
                      fontWeight={selectedDistrictId === p.id || showDrillRevealLabel ? 700 : 600}
                      fill={
                        onHighlightedDarkFill
                          ? '#FFFFFF'
                          : theme === 'dark'
                          ? '#F6F0E2'
                          : '#1E1610'
                      }
                      style={{
                        paintOrder: 'stroke',
                        stroke: onHighlightedDarkFill
                          ? 'rgba(15,12,8,0.88)'
                          : theme === 'dark'
                          ? 'rgba(10,14,21,0.92)'
                          : 'rgba(255,253,247,0.94)',
                        strokeWidth: `${2.5 / Math.sqrt(zoom)}px`,
                        strokeLinejoin: 'round',
                      }}
                    >
                      {getCompactDistrictLabel(dist, lang)}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* === ROYAL BRASS SPYGLASS LENS PEEK LAYER (CLIPPED) === */}
          {spyglassEnabled && !drillMode && lensMapPt && spyglassContent && (
            <g clipPath="url(#royal-spyglass-clip)" className="pointer-events-none">
              <rect
                x={-MAP_WIDTH}
                y={-MAP_HEIGHT}
                width={MAP_WIDTH * 3}
                height={MAP_HEIGHT * 3}
                fill={theme === 'dark' ? '#070B11' : '#FAF2DE'}
              />
              {spyglassContent.map((item) => {
                if (!item) return null;
                return (
                  <path
                    key={`spy-poly-${item.p.id}`}
                    d={item.p.d}
                    fill={item.style.fill}
                    fillOpacity={item.style.opacity}
                    stroke={item.style.stroke}
                    strokeWidth={item.style.strokeWidth}
                    strokeLinejoin="round"
                  />
                );
              })}
              {spyglassContent.map((item) => {
                if (!item) return null;
                const { p, dist, style, showLbl, showBdg } = item;
                const spyBadge = locMapBadge(style.badgeText, spyglassLayer, lang);
                const onSpyDark = style.isHighlighted;
                return (
                  <g key={`spy-meta-${p.id}`}>
                    {showBdg && spyBadge && (
                      <g
                        transform={`translate(${p.centroid[0]}, ${
                          p.centroid[1] - (showLbl ? 8.5 / Math.sqrt(zoom) : 0)
                        })`}
                      >
                        <rect
                          x={-(spyBadge.length > 3 ? 14 : 11) / Math.sqrt(zoom)}
                          y={-5.8 / Math.sqrt(zoom)}
                          width={(spyBadge.length > 3 ? 28 : 22) / Math.sqrt(zoom)}
                          height={11 / Math.sqrt(zoom)}
                          rx={3.5 / Math.sqrt(zoom)}
                          fill={style.badgeColor || '#1E1610'}
                          stroke="#F5D061"
                          strokeWidth={0.7 / Math.sqrt(zoom)}
                        />
                        <text
                          y={2 / Math.sqrt(zoom)}
                          textAnchor="middle"
                          fontSize={(spyBadge.length > 3 ? 5.3 : 6.0) / Math.sqrt(zoom)}
                          fontWeight={700}
                          className="font-mono-data"
                          fill="#FFFFFF"
                        >
                          {spyBadge}
                        </text>
                      </g>
                    )}
                    {showLbl && (
                      <text
                        x={p.centroid[0]}
                        y={p.centroid[1] + (showBdg ? 8 / Math.sqrt(zoom) : 2.5 / Math.sqrt(zoom))}
                        textAnchor="middle"
                        fontSize={7.2 / Math.sqrt(zoom)}
                        fontWeight={700}
                        fill={onSpyDark ? '#FFFFFF' : theme === 'dark' ? '#F6F0E2' : '#1E1610'}
                        style={{
                          paintOrder: 'stroke',
                          stroke: onSpyDark
                            ? 'rgba(15,12,8,0.88)'
                            : theme === 'dark'
                            ? 'rgba(7,11,17,0.92)'
                            : 'rgba(255,253,247,0.94)',
                          strokeWidth: `${2.4 / Math.sqrt(zoom)}px`,
                          strokeLinejoin: 'round',
                        }}
                      >
                        {getCompactDistrictLabel(dist, lang)}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* === STACKABLE VECTOR OVERLAY 1: 18 DIVISION BOUNDARIES === */}
          {!drillMode && hasMandalsOverlay && mandalBoundaryPath && (
            <path
              d={mandalBoundaryPath}
              fill="none"
              stroke={theme === 'dark' ? '#F5D061' : '#5E3D10'}
              strokeWidth={1.75 / Math.sqrt(zoom)}
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={0.88}
              className="pointer-events-none"
            />
          )}

          {/* === STACKABLE VECTOR OVERLAY 2: TRUE RIVERS (9) === */}
          {!drillMode && hasRiversOverlay && (
            <g className="pointer-events-none">
              {riverPaths.map((rp) => (
                <g key={rp.id}>
                  <path
                    d={rp.d}
                    fill="none"
                    stroke={theme === 'dark' ? 'rgba(14, 165, 233, 0.3)' : 'rgba(255, 255, 255, 0.7)'}
                    strokeWidth={(rp.width + 1.8) / Math.sqrt(zoom)}
                    strokeLinecap="round"
                  />
                  <path
                    d={rp.d}
                    fill="none"
                    stroke={theme === 'dark' ? '#38BDF8' : '#0284C7'}
                    strokeWidth={rp.width / Math.sqrt(zoom)}
                    strokeLinecap="round"
                    strokeDasharray={`${8 / Math.sqrt(zoom)} ${4 / Math.sqrt(zoom)}`}
                    className="animate-river-flow"
                  />
                  {rp.labelPt && (
                    <text
                      x={rp.labelPt[0]}
                      y={rp.labelPt[1] - 4 / Math.sqrt(zoom)}
                      textAnchor="middle"
                      fontSize={7.2 / Math.sqrt(zoom)}
                      fontWeight={700}
                      fontStyle="italic"
                      fill={theme === 'dark' ? '#BAE6FD' : '#075985'}
                      style={{
                        paintOrder: 'stroke',
                        stroke: theme === 'dark' ? 'rgba(10,14,21,0.88)' : 'rgba(255,253,247,0.92)',
                        strokeWidth: `${2.2 / Math.sqrt(zoom)}px`,
                      }}
                    >
                      {lang === 'en' ? rp.name : rp.hiName}
                    </text>
                  )}
                </g>
              ))}
              {riverCallouts.map((rc) => (
                <g key={rc.id} transform={`translate(${rc.x}, ${rc.y})`}>
                  <circle
                    r={3.2 / Math.sqrt(zoom)}
                    fill="#38BDF8"
                    stroke="#0C4A6E"
                    strokeWidth={1 / Math.sqrt(zoom)}
                  />
                  <text
                    y={-6 / Math.sqrt(zoom)}
                    textAnchor="middle"
                    fontSize={6.5 / Math.sqrt(zoom)}
                    fontWeight={700}
                    className="font-mono-data"
                    fill={theme === 'dark' ? '#E0F2FE' : '#0C4A6E'}
                    style={{
                      paintOrder: 'stroke',
                      stroke: theme === 'dark' ? 'rgba(10,14,21,0.92)' : 'rgba(255,253,247,0.94)',
                      strokeWidth: `${2.2 / Math.sqrt(zoom)}px`,
                    }}
                  >
                    {rc.label[lang]}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* === STACKABLE VECTOR OVERLAY 3: 6 EXPRESSWAYS === */}
          {!drillMode && hasExpresswaysOverlay && (
            <g className="pointer-events-none">
              {expresswayPaths.map((ex) => (
                <g key={ex.id}>
                  <path
                    d={ex.d}
                    fill="none"
                    stroke={theme === 'dark' ? '#1E1610' : '#451A03'}
                    strokeWidth={3.1 / Math.sqrt(zoom)}
                    strokeLinecap="round"
                    opacity={0.78}
                  />
                  <path
                    d={ex.d}
                    fill="none"
                    stroke={theme === 'dark' ? '#FBBF24' : '#F59E0B'}
                    strokeWidth={1.6 / Math.sqrt(zoom)}
                    strokeLinecap="round"
                  />
                  {ex.labelPt && (
                    <g transform={`translate(${ex.labelPt[0]}, ${ex.labelPt[1]})`}>
                      <rect
                        x={-30 / Math.sqrt(zoom)}
                        y={-6 / Math.sqrt(zoom)}
                        width={60 / Math.sqrt(zoom)}
                        height={11 / Math.sqrt(zoom)}
                        rx={3 / Math.sqrt(zoom)}
                        fill="#78350F"
                        fillOpacity={0.92}
                        stroke="#FDE68A"
                        strokeWidth={0.6 / Math.sqrt(zoom)}
                      />
                      <text
                        y={2 / Math.sqrt(zoom)}
                        textAnchor="middle"
                        fontSize={5.8 / Math.sqrt(zoom)}
                        fontWeight={700}
                        className="font-mono-data"
                        fill="#FEF3C7"
                      >
                        {lang === 'en'
                          ? ex.name.replace(' Expwy', '').replace(' Expressway', '')
                          : ex.hiName.replace(' एक्सप्रेसवे', '')}
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </g>
          )}

          {/* === STACKABLE VECTOR OVERLAY 4: 6-NODE DEFENCE CORRIDOR === */}
          {!drillMode && hasDefenceOverlay && (
            <g className="pointer-events-none">
              {defenceArcPaths.map((arc) => (
                <path
                  key={arc.id}
                  d={arc.d}
                  fill="none"
                  stroke={theme === 'dark' ? '#FB7185' : '#9E2A2B'}
                  strokeWidth={2.0 / Math.sqrt(zoom)}
                  strokeDasharray={`${5 / Math.sqrt(zoom)} ${3 / Math.sqrt(zoom)}`}
                  opacity={0.9}
                />
              ))}
              {defenceNodes.map((dn) => (
                <g key={dn.districtId} transform={`translate(${dn.x}, ${dn.y})`}>
                  <circle
                    r={9 / Math.sqrt(zoom)}
                    fill="none"
                    stroke={theme === 'dark' ? '#F5D061' : '#9E2A2B'}
                    strokeWidth={1.4 / Math.sqrt(zoom)}
                    className="pulse-ring"
                  />
                  <polygon
                    points={`0,${-5.5 / Math.sqrt(zoom)} ${5.5 / Math.sqrt(zoom)},0 0,${5.5 / Math.sqrt(zoom)} ${-5.5 / Math.sqrt(zoom)},0`}
                    fill="#9E2A2B"
                    stroke="#F5D061"
                    strokeWidth={1.1 / Math.sqrt(zoom)}
                  />
                  <text
                    y={-8.5 / Math.sqrt(zoom)}
                    textAnchor="middle"
                    fontSize={7.2 / Math.sqrt(zoom)}
                    fontWeight={700}
                    className="font-mono-data"
                    fill={theme === 'dark' ? '#FECDD3' : '#7F1D1D'}
                    style={{
                      paintOrder: 'stroke',
                      stroke: theme === 'dark' ? 'rgba(10,14,21,0.92)' : 'rgba(255,253,247,0.95)',
                      strokeWidth: `${2.2 / Math.sqrt(zoom)}px`,
                    }}
                  >
                    {lang === 'en' ? dn.label : dn.hiLabel}
                  </text>
                </g>
              ))}
            </g>
          )}

          {/* === STACKABLE VECTOR OVERLAY 5: 82°30′E IST MERIDIAN === */}
          {!drillMode && hasIstOverlay && istLine && (
            <g className="pointer-events-none">
              <line
                x1={istLine.x1}
                y1={istLine.y1}
                x2={istLine.x2}
                y2={istLine.y2}
                stroke={theme === 'dark' ? '#F5D061' : '#9E2A2B'}
                strokeWidth={1.8 / Math.sqrt(zoom)}
                strokeDasharray={`${7 / Math.sqrt(zoom)} ${4 / Math.sqrt(zoom)}`}
              />
              {istCallout && (
                <g transform={`translate(${istCallout.x}, ${istCallout.y})`}>
                  <circle r={4 / Math.sqrt(zoom)} fill="#F5D061" stroke="#9E2A2B" strokeWidth={1.2 / Math.sqrt(zoom)} />
                  <rect
                    x={6 / Math.sqrt(zoom)}
                    y={-8 / Math.sqrt(zoom)}
                    width={106 / Math.sqrt(zoom)}
                    height={15 / Math.sqrt(zoom)}
                    rx={4 / Math.sqrt(zoom)}
                    fill={theme === 'dark' ? '#111722' : '#1E1610'}
                    stroke="#F5D061"
                    strokeWidth={0.8 / Math.sqrt(zoom)}
                  />
                  <text
                    x={59 / Math.sqrt(zoom)}
                    y={2 / Math.sqrt(zoom)}
                    textAnchor="middle"
                    fontSize={6.6 / Math.sqrt(zoom)}
                    fontWeight={700}
                    className="font-mono-data"
                    fill="#F5D061"
                  >
                    {lang === 'en' ? '82°30′E IST (Mirzapur)' : '८२°३०′पू मानक समय (मिर्ज़ापुर)'}
                  </text>
                </g>
              )}
            </g>
          )}

          {/* === ORNATE ROYAL BRASS ASTROLABE SPYGLASS BEZEL === */}
          {spyglassEnabled && !drillMode && lensMapPt && (
            <g
              transform={`translate(${lensMapPt.x}, ${lensMapPt.y})`}
              className="pointer-events-none"
            >
              <circle
                r={lensRadius / zoom}
                fill="url(#spyglassGlare)"
                stroke="url(#brassBezelGrad)"
                strokeWidth={3.6 / zoom}
              />
              <circle
                r={(lensRadius - 5) / zoom}
                fill="none"
                stroke={theme === 'dark' ? 'rgba(245, 208, 97, 0.5)' : 'rgba(158, 42, 43, 0.45)'}
                strokeWidth={0.9 / zoom}
                strokeDasharray={`${4 / zoom} ${4 / zoom}`}
              />
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i * 30 * Math.PI) / 180;
                const r1 = (lensRadius - 3) / zoom;
                const r2 = (lensRadius + 3) / zoom;
                return (
                  <line
                    key={i}
                    x1={Math.cos(angle) * r1}
                    y1={Math.sin(angle) * r1}
                    x2={Math.cos(angle) * r2}
                    y2={Math.sin(angle) * r2}
                    stroke="#F5D061"
                    strokeWidth={1.3 / zoom}
                  />
                );
              })}
              <g transform={`translate(0, ${(lensRadius + 10) / zoom})`}>
                <rect
                  x={-52 / zoom}
                  y={-7 / zoom}
                  width={104 / zoom}
                  height={14 / zoom}
                  rx={5 / zoom}
                  fill={theme === 'dark' ? '#111722' : '#1E1610'}
                  stroke="#D4AF37"
                  strokeWidth={1 / zoom}
                />
                <text
                  y={2.5 / zoom}
                  textAnchor="middle"
                  fontSize={7 / zoom}
                  fontWeight={700}
                  className="font-mono-data"
                  fill="#F5D061"
                >
                  {lang === 'en'
                    ? `LENS · ${spyglassLayerMeta?.shortLabel.en.toUpperCase()}`
                    : `लेंस · ${spyglassLayerMeta?.shortLabel.hi}`}
                </text>
              </g>
            </g>
          )}

          {/* Pulse Target Ring during Drill Feedback */}
          {drillMode && drillFeedback && (
            <g className="pointer-events-none">
              {drillFeedback.correctIds.map((cid) => {
                const found = paths.find((p) => p.id === cid);
                if (!found) return null;
                return (
                  <g key={`pulse-${cid}`}>
                    <circle
                      cx={found.centroid[0]}
                      cy={found.centroid[1]}
                      r={14 / Math.sqrt(zoom)}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth={2.5 / Math.sqrt(zoom)}
                      className="pulse-ring"
                    />
                    <circle
                      cx={found.centroid[0]}
                      cy={found.centroid[1]}
                      r={4 / Math.sqrt(zoom)}
                      fill="#FFFFFF"
                      stroke="#059669"
                      strokeWidth={1.8 / Math.sqrt(zoom)}
                    />
                  </g>
                );
              })}
            </g>
          )}
        </g>

        {/* Ornate Royal Compass Rose & Scale Bar */}
        <g transform={`translate(${MAP_WIDTH - 96}, ${MAP_HEIGHT - 102})`} className="pointer-events-none" opacity={0.85}>
          <circle
            cx={34}
            cy={22}
            r={22}
            fill="none"
            stroke={theme === 'dark' ? '#D4AF37' : '#9E8248'}
            strokeWidth={0.9}
            strokeDasharray="2 2"
          />
          <circle
            cx={34}
            cy={22}
            r={16}
            fill="none"
            stroke={theme === 'dark' ? 'rgba(212,175,55,0.35)' : 'rgba(158,130,72,0.35)'}
            strokeWidth={0.6}
          />
          <polygon points="34,3 38,22 34,18 30,22" fill={theme === 'dark' ? '#E06D44' : '#9E2A2B'} />
          <polygon points="34,41 38,22 34,26 30,22" fill={theme === 'dark' ? '#8C7B52' : '#8C7F6B'} />
          <polygon points="15,22 34,18 30,22 34,26" fill={theme === 'dark' ? '#8C7B52' : '#8C7F6B'} />
          <polygon points="53,22 34,18 38,22 34,26" fill={theme === 'dark' ? '#8C7B52' : '#8C7F6B'} />
          <text
            x={34}
            y={-1}
            textAnchor="middle"
            fontSize={9}
            fontWeight={700}
            className="font-royal"
            fill={theme === 'dark' ? '#F5D061' : '#9E2A2B'}
          >
            {lang === 'en' ? 'N' : 'उ'}
          </text>
          <g transform="translate(-14, 58)">
            <line x1={0} y1={0} x2={92} y2={0} stroke={theme === 'dark' ? '#D4AF37' : '#786D5B'} strokeWidth={1.2} />
            <line x1={0} y1={-3} x2={0} y2={3} stroke={theme === 'dark' ? '#D4AF37' : '#786D5B'} strokeWidth={1.2} />
            <line x1={46} y1={-3} x2={46} y2={3} stroke={theme === 'dark' ? '#D4AF37' : '#786D5B'} strokeWidth={1.2} />
            <line x1={92} y1={-3} x2={92} y2={3} stroke={theme === 'dark' ? '#D4AF37' : '#786D5B'} strokeWidth={1.2} />
            <text x={0} y={11} fontSize={7.5} className="font-mono-data" fill={theme === 'dark' ? '#B8C0CC' : '#5A4B3C'}>0</text>
            <text x={46} y={11} textAnchor="middle" fontSize={7.5} className="font-mono-data" fill={theme === 'dark' ? '#B8C0CC' : '#5A4B3C'}>100</text>
            <text x={92} y={11} textAnchor="end" fontSize={7.5} className="font-mono-data" fill={theme === 'dark' ? '#B8C0CC' : '#5A4B3C'}>
              {lang === 'en' ? '200 km' : '२०० किमी'}
            </text>
          </g>
        </g>
      </svg>

      {/* Floating Cartographic Hover Tooltip */}
      {hoveredDistrict && !drillMode && !isDragging && (
        <div
          className="pointer-events-none absolute z-30 max-w-[310px] rounded-xl border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)]/96 backdrop-blur-md px-3 py-2.5 shadow-xl"
          style={{
            left: Math.max(12, Math.min(mousePos.x + 18, (containerRef.current?.clientWidth || 640) - 320)),
            top: Math.max(12, Math.min(mousePos.y - 12, (containerRef.current?.clientHeight || 520) - 200)),
          }}
        >
          {(() => {
            const thumbLayer = layer === 'mastery' ? 'heritage' : layer;
            const thumb =
              getDistrictLayerMedia(hoveredDistrict, thumbLayer)[0] ||
              getDistrictFamousPlaces(hoveredDistrict)[0];
            const baseSum = getLayerTooltipSummary(hoveredDistrict, layer, lang);
            const spySum =
              spyglassEnabled && spyglassLayer !== layer
                ? getLayerTooltipSummary(hoveredDistrict, spyglassLayer, lang)
                : null;
            const spyThumb =
              spySum && spyglassLayer
                ? getDistrictLayerMedia(hoveredDistrict, spyglassLayer)[0]
                : null;

            return (
              <>
                <div className="flex items-start gap-2.5">
                  {thumb?.src && (
                    <div className="w-[60px] h-[45px] rounded-lg overflow-hidden border border-[var(--atlas-border-strong)] shrink-0 bg-[var(--atlas-surface-2)]">
                      <img
                        src={thumb.src}
                        alt={loc(thumb.label, lang)}
                        onError={(e) => {
                          (e.currentTarget.parentElement ?? e.currentTarget).style.display = 'none';
                        }}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-serif-display font-bold text-sm text-[var(--atlas-ink)] truncate">
                      {lang === 'en' ? hoveredDistrict.name : hoveredDistrict.hiName}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1 text-[10px] font-mono-data text-[var(--atlas-ink-muted)]">
                      <span>{locDivisionShort(hoveredDistrict.division, lang)}</span>
                      <span>· {locDialect(hoveredDistrict.cultureProfile.dialect, lang)}</span>
                      {hoveredDistrict.hq && (
                        <span className="px-1 py-0.2 rounded bg-amber-100 text-amber-950 border border-amber-400/80 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45 font-semibold">
                          {lang === 'en'
                            ? `HQ: ${hoveredDistrict.hq}`
                            : `मुख्यालय: ${loc(hoveredDistrict.hq, 'hi')}`}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-1.5 pt-1.5 border-t border-[var(--atlas-border)] space-y-1.5 text-[11px] leading-snug text-[var(--atlas-ink-muted)]">
                  <p>
                    <strong className="text-[var(--atlas-ink)]">{baseSum.title}: </strong>
                    {baseSum.body}
                  </p>
                  {spySum && (
                    <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-[var(--atlas-gold-soft)] border border-[var(--atlas-gold)]/45">
                      {spyThumb?.src && (
                        <img
                          src={spyThumb.src}
                          alt={loc(spyThumb.label, lang)}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                          className="w-8 h-6 rounded object-cover object-center shrink-0 border border-[var(--atlas-gold)]/45"
                        />
                      )}
                      <p className="min-w-0">
                        <strong className="text-[var(--atlas-gold-ink)]">
                          {lang === 'en' ? `Lens (${spySum.title}): ` : `लेंस (${spySum.title}): `}
                        </strong>
                        <span className="text-[var(--atlas-ink)]">{spySum.body}</span>
                      </p>
                    </div>
                  )}
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* === FLOATING BOTTOM-CENTER ILLUMINATED BRASS HUD DOCK === */}
      {!drillMode && onToggleOverlay && onToggleSpyglass && onSpyglassLayerChange && (
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 max-w-[calc(100%-24px)] no-print">
          <div className="flex flex-wrap items-center justify-center gap-1.5 px-3 py-2 rounded-2xl border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)]/92 backdrop-blur-md shadow-xl">
            <span className="hidden sm:inline-flex items-center gap-1 font-mono-data text-[9px] uppercase tracking-wider font-bold text-[var(--atlas-gold-ink)] pr-1">
              <Layers className="w-3 h-3" />
              {lang === 'en' ? 'Overlays' : 'आवरण'}
            </span>

            {VECTOR_OVERLAYS.map((ov) => {
              const active = activeOverlays.includes(ov.id);
              const dotColor = theme === 'dark' ? ov.darkColor : ov.color;
              return (
                <button
                  key={ov.id}
                  onClick={() => onToggleOverlay(ov.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[var(--atlas-surface-2)] text-[var(--atlas-ink)] border-[var(--atlas-gold)] shadow-xs'
                      : 'bg-transparent text-[var(--atlas-ink-muted)] border-[var(--atlas-border)] hover:border-[var(--atlas-border-strong)] hover:text-[var(--atlas-ink)]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-transform ${active ? 'scale-110' : 'opacity-60'}`}
                    style={{ backgroundColor: dotColor }}
                  />
                  <span>{ov.shortLabel[lang]}</span>
                </button>
              );
            })}

            <div className="hidden sm:block w-px h-5 bg-[var(--atlas-border-strong)] mx-0.5" />

            {/* Royal Brass Spyglass Controls */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={onToggleSpyglass}
                title={
                  lang === 'en'
                    ? 'Toggle Royal Brass Spyglass Lens (Shortcut: L)'
                    : 'पीतल सूक्ष्मदर्शी लेंस चालू/बंद करें'
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                  spyglassEnabled
                    ? 'bg-[#8A6114] text-white border-[#D4AF37] dark:bg-[var(--atlas-gold)] dark:text-[#1E1610] shadow-sm'
                    : 'bg-amber-100/80 text-amber-950 border-amber-400/75 dark:bg-[var(--atlas-gold-soft)] dark:text-[var(--atlas-ink)] dark:border-[var(--atlas-gold)]/45 hover:border-[var(--atlas-gold)]'
                }`}
              >
                <SearchCode className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Spyglass' : 'सूक्ष्मदर्शी'}</span>
                {lang === 'en' && (
                  <kbd className="hidden md:inline font-mono-data text-[9px] px-1 rounded bg-black/15">L</kbd>
                )}
              </button>

              {spyglassEnabled && (
                <>
                  <select
                    value={spyglassLayer}
                    onChange={(e) => onSpyglassLayerChange(e.target.value as Exclude<LayerId, 'mastery'>)}
                    aria-label={lang === 'en' ? 'Spyglass peek layer' : 'लेंस परत चुनें'}
                    className="px-2 py-1 rounded-lg border border-[var(--atlas-gold)]/60 bg-[var(--atlas-bg)] text-[11px] font-semibold text-[var(--atlas-ink)] cursor-pointer focus:outline-none"
                  >
                    {LAYERS.filter((l) => l.id !== 'mastery').map((l) => (
                      <option key={l.id} value={l.id}>
                        {lang === 'en' ? `Peek: ${l.shortLabel.en}` : `लेंस: ${l.shortLabel.hi}`}
                      </option>
                    ))}
                  </select>
                  <div className="hidden md:inline-flex items-center rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-bg)] overflow-hidden">
                    <button
                      onClick={() => setLensRadius((r) => Math.max(58, r - 14))}
                      title={lang === 'en' ? 'Shrink Lens' : 'लेंस छोटा करें'}
                      className="p-1 hover:bg-[var(--atlas-surface-2)] text-[var(--atlas-ink-muted)] cursor-pointer"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => setLensRadius((r) => Math.min(138, r + 14))}
                      title={lang === 'en' ? 'Expand Lens' : 'लेंस बड़ा करें'}
                      className="p-1 hover:bg-[var(--atlas-surface-2)] text-[var(--atlas-ink-muted)] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
