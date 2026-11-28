import React from 'react';
import {
  X,
  MapPin,
  Award,
  Droplets,
  Trees,
  Globe2,
  Waves,
  Pickaxe,
  Landmark,
  BarChart3,
  Star,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Circle,
  Zap,
  Building2,
  Factory,
  UtensilsCrossed,
  Music,
  Shield,
  Plane,
  Camera,
} from 'lucide-react';
import { getDistrictFamousPlaces, getDistrictLayerMedia } from '../data/mediaCatalog';
import {
  loc,
  locBorder,
  locDialect,
  locDivision,
  locExtremeDir,
  locMastery,
  locRegion,
  locWildlifeType,
} from '../utils/i18n';
import { useResizableWidth } from '../utils/useResizableWidth';
import { ExpandablePhoto } from './ExpandablePhoto';
import type { DistrictData, Language, LayerId, MasteryLevel, MasteryStats } from '../types';

interface DistrictDrawerProps {
  district: DistrictData | null;
  lang: Language;
  activeLayer: LayerId;
  spyglassLayer?: Exclude<LayerId, 'mastery'>;
  mastery: MasteryStats | undefined;
  onSetMastery: (districtId: string, level: MasteryLevel) => void;
  onClose: () => void;
  onLaunchDistrictQuiz: (districtId: string) => void;
  matchingPyqCount: number;
}

const MASTERY_OPTIONS: {
  id: MasteryLevel;
  icon: React.ReactNode;
  activeCls: string;
}[] = [
  {
    id: 'unseen',
    icon: <Circle className="w-3.5 h-3.5 shrink-0" />,
    activeCls:
      'bg-stone-200/90 text-stone-900 border-stone-400 dark:bg-stone-500/25 dark:text-stone-100 dark:border-stone-400/55',
  },
  {
    id: 'weak',
    icon: <AlertTriangle className="w-3.5 h-3.5 shrink-0" />,
    activeCls:
      'bg-red-100 text-red-950 border-red-400/85 dark:bg-red-500/20 dark:text-red-200 dark:border-red-400/50',
  },
  {
    id: 'learning',
    icon: <BookOpen className="w-3.5 h-3.5 shrink-0" />,
    activeCls:
      'bg-amber-100 text-amber-950 border-amber-400/85 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/50',
  },
  {
    id: 'mastered',
    icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />,
    activeCls:
      'bg-emerald-100 text-emerald-950 border-emerald-400/85 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/50',
  },
];

export const DistrictDrawer: React.FC<DistrictDrawerProps> = ({
  district,
  lang,
  activeLayer,
  spyglassLayer,
  mastery,
  onSetMastery,
  onClose,
  onLaunchDistrictQuiz,
  matchingPyqCount,
}) => {
  // Default desktop width reduced by 25%: 445px -> 334px
  const {
    width: drawerWidth,
    isDragging,
    startResize,
    resetWidth,
  } = useResizableWidth({
    storageKey: 'up_atlas_right_drawer_w_v1',
    defaultWidth: 334,
    minWidth: 260,
    maxWidth: 620,
    direction: 'right-drawer',
  });

  if (!district) return null;

  const currentLevel: MasteryLevel = mastery?.level || 'unseen';
  const famousPlaces = getDistrictFamousPlaces(district);
  const displayDistrictName = lang === 'en' ? district.name : district.hiName;

  const renderMediaStrip = (layerId: Exclude<LayerId, 'mastery'>) => {
    const media = getDistrictLayerMedia(district, layerId);
    if (!media.length) return null;
    return (
      <div className="mt-2.5 flex flex-wrap gap-2 items-start">
        {media.map((m) => {
          const cap = loc(m.label, lang);
          const tag = m.tag ? loc(m.tag, lang) : undefined;
          return (
            <ExpandablePhoto
              key={`${layerId}-${m.label}`}
              src={m.src}
              alt={cap}
              caption={cap}
              badge={tag}
              fallbackQuery={m.query}
              size="sm"
              lang={lang}
            />
          );
        })}
      </div>
    );
  };

  const sections: {
    id: Exclude<LayerId, 'mastery'>;
    title: { en: string; hi: string };
    icon: React.ReactNode;
    accent: string;
    hasContent: boolean;
    content: React.ReactNode;
  }[] = [
    {
      id: 'odop',
      title: { en: 'ODOP (One District One Product)', hi: 'एक जनपद एक उत्पाद (ओडीओपी)' },
      icon: <Award className="w-4 h-4" />,
      accent: '#9E2A2B',
      hasContent: true,
      content: (
        <div className="space-y-1.5">
          <div className="text-sm font-semibold text-[var(--atlas-ink)]">
            {lang === 'en' ? district.odop.product : district.odop.hiProduct}
          </div>
          {renderMediaStrip('odop')}
        </div>
      ),
    },
    {
      id: 'industry',
      title: { en: 'Industry, Corridors & Infra', hi: 'उद्योग, गलियारे एवं अवसंरचना' },
      icon: <Factory className="w-4 h-4" />,
      accent: '#B08227',
      hasContent:
        Boolean(district.industry.isDefenceNode) ||
        Boolean(district.industry.intlAirport) ||
        district.industry.parks.length > 0 ||
        district.industry.psus.length > 0 ||
        district.industry.expressways.length > 0,
      content: (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {district.industry.isDefenceNode && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#9E2A2B] text-[#F5D061] border border-[#D4AF37]/60">
                <Shield className="w-3 h-3" />{' '}
                {lang === 'en' ? 'UPDIC Defence Node' : 'यूपीडीआईसी रक्षा नोड'}
              </span>
            )}
            {district.industry.intlAirport && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100 text-amber-950 border border-amber-400/85 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45">
                <Plane className="w-3 h-3" /> {loc(district.industry.intlAirport, lang)}
              </span>
            )}
          </div>
          {district.industry.parks.length > 0 && (
            <div>
              <span className="text-[10px] font-mono-data uppercase text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Parks & Clusters' : 'औद्योगिक पार्क एवं संकुल'}
              </span>
              <div className="mt-1 flex flex-wrap gap-1">
                {district.industry.parks.map((p) => (
                  <span
                    key={p}
                    className="px-2 py-0.5 rounded text-xs font-medium bg-sky-100 text-sky-950 border border-sky-300/85 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/45"
                  >
                    {loc(p, lang)}
                  </span>
                ))}
              </div>
            </div>
          )}
          {district.industry.psus.length > 0 && (
            <div>
              <span className="text-[10px] font-mono-data uppercase text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Major PSUs & Factories' : 'प्रमुख उपक्रम एवं कारखाने'}
              </span>
              <ul className="mt-0.5 space-y-0.5 text-xs text-[var(--atlas-ink)] list-disc list-inside">
                {district.industry.psus.map((p) => (
                  <li key={p}>{loc(p, lang)}</li>
                ))}
              </ul>
            </div>
          )}
          {district.industry.expressways.length > 0 && (
            <div className="text-xs text-[var(--atlas-ink)]">
              <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Expressways: ' : 'एक्सप्रेसवे: '}
              </span>
              {district.industry.expressways.map((e) => loc(e, lang)).join(' · ')}
            </div>
          )}
          <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">
            {district.industry.note[lang]}
          </p>
          {renderMediaStrip('industry')}
        </div>
      ),
    },
    {
      id: 'odoc',
      title: { en: 'One District One Cuisine (ODOC 2026)', hi: 'एक जनपद एक व्यंजन (२०२६)' },
      icon: <UtensilsCrossed className="w-4 h-4" />,
      accent: '#C2410C',
      hasContent: true,
      content: (
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-sm font-bold text-[var(--atlas-ink)]">
                {lang === 'en' ? district.odoc.dish : district.odoc.hiDish}
              </div>
              {district.odoc.secondaryDishes && district.odoc.secondaryDishes.length > 0 && (
                <div className="text-xs text-[var(--atlas-ink-muted)] mt-0.5">
                  + {district.odoc.secondaryDishes.map((s) => loc(s, lang)).join(' · ')}
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {district.odoc.giFood && (
                <span className="font-mono-data text-[10px] px-1.5 py-0.5 rounded bg-orange-700 text-white font-bold">
                  {lang === 'en' ? 'GI FOOD' : 'जीआई खाद्य'}
                </span>
              )}
              {district.odoc.isIconicCluster && (
                <span className="font-mono-data text-[10px] px-1.5 py-0.5 rounded bg-amber-100 border border-amber-400/85 text-amber-950 dark:bg-amber-500/20 dark:border-amber-400/45 dark:text-amber-200 font-bold">
                  {lang === 'en' ? 'ICONIC' : 'प्रमुख'}
                </span>
              )}
            </div>
          </div>
          <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">
            {district.odoc.note[lang]}
          </p>
          {renderMediaStrip('odoc')}
        </div>
      ),
    },
    {
      id: 'culture',
      title: {
        en: 'Culture: Gharanas, Folk Arts, Fairs & Literature',
        hi: 'संस्कृति: घराने, लोककला, मेले एवं साहित्य',
      },
      icon: <Music className="w-4 h-4" />,
      accent: '#86198F',
      hasContent: true,
      content: (
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold bg-fuchsia-100 text-fuchsia-950 border border-fuchsia-300/85 dark:bg-fuchsia-500/20 dark:text-fuchsia-200 dark:border-fuchsia-400/45">
            {lang === 'en' ? 'Dialect:' : 'बोली:'} {locDialect(district.cultureProfile.dialect, lang)}
          </div>
          {district.cultureProfile.gharanas.length > 0 && (
            <div>
              <span className="text-[10px] font-mono-data uppercase text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Music & Dance Gharanas' : 'संगीत एवं नृत्य घराने'}
              </span>
              <ul className="mt-0.5 space-y-0.5 text-xs font-medium text-[var(--atlas-ink)] list-disc list-inside">
                {district.cultureProfile.gharanas.map((g) => (
                  <li key={g}>{loc(g, lang)}</li>
                ))}
              </ul>
            </div>
          )}
          {district.cultureProfile.folkArts.length > 0 && (
            <div className="text-xs text-[var(--atlas-ink)]">
              <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Folk Arts & Songs: ' : 'लोककला एवं गीत: '}
              </span>
              {district.cultureProfile.folkArts.map((f) => loc(f, lang)).join(' · ')}
            </div>
          )}
          {district.heritage.fairs.length > 0 && (
            <div className="text-xs text-[var(--atlas-ink)]">
              <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Fairs: ' : 'प्रमुख मेले: '}
              </span>
              {district.heritage.fairs.map((f) => loc(f, lang)).join(' · ')}
            </div>
          )}
          {district.cultureProfile.sahitya.length > 0 && (
            <div className="text-xs text-[var(--atlas-ink)]">
              <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Literature & Icons: ' : 'साहित्य एवं विभूतियाँ: '}
              </span>
              {district.cultureProfile.sahitya.map((s) => loc(s, lang)).join(' · ')}
            </div>
          )}
          <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">
            {district.cultureProfile.note[lang]}
          </p>
          {renderMediaStrip('culture')}
        </div>
      ),
    },
    {
      id: 'heritage',
      title: {
        en: 'History: Mahajanapadas, Sites & 1857',
        hi: 'इतिहास: महाजनपद, ऐतिहासिक स्थल एवं १८५७',
      },
      icon: <Landmark className="w-4 h-4" />,
      accent: '#7C2D12',
      hasContent: true,
      content: (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {district.heritage.mahajanapada && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold bg-amber-100 text-amber-950 border border-amber-400/85 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45">
                {lang === 'en' ? 'Mahajanapada:' : 'महाजनपद:'} {loc(district.heritage.mahajanapada, lang)}
              </span>
            )}
          </div>
          {district.heritage.revolt1857 && (
            <div className="p-2 rounded-lg bg-red-100/85 border border-red-400/75 text-xs text-red-950 dark:bg-red-500/15 dark:border-red-400/40 dark:text-red-100">
              <span className="font-mono-data text-[10px] uppercase font-bold text-[#9E2A2B] dark:text-rose-300 block mb-0.5">
                {lang === 'en' ? '1857 Revolt & Freedom Struggle' : '१८५७ की क्रांति एवं स्वतंत्रता संग्राम'}
              </span>
              {loc(district.heritage.revolt1857, lang)}
            </div>
          )}
          {district.heritage.sites.length > 0 && (
            <div className="text-xs text-[var(--atlas-ink)]">
              <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Historic Sites: ' : 'ऐतिहासिक स्थल: '}
              </span>
              {district.heritage.sites.map((s) => loc(s, lang)).join(' · ')}
            </div>
          )}
          <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">
            {district.heritage.note[lang]}
          </p>
          {renderMediaStrip('heritage')}
        </div>
      ),
    },
    {
      id: 'gi',
      title: { en: 'GI Tags (Geographical Indication)', hi: 'भौगोलिक संकेतक (जीआई टैग)' },
      icon: <Star className="w-4 h-4" />,
      accent: '#9A3412',
      hasContent: district.giTags.length > 0,
      content: (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {district.giTags.map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 rounded-md text-xs font-semibold bg-orange-100 text-orange-950 border border-orange-400/85 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-400/45"
              >
                {loc(g, lang)}
              </span>
            ))}
          </div>
          {renderMediaStrip('gi')}
        </div>
      ),
    },
    {
      id: 'ramsar',
      title: { en: 'Ramsar Wetlands', hi: 'रामसर आर्द्रभूमि स्थल' },
      icon: <Droplets className="w-4 h-4" />,
      accent: '#0284C7',
      hasContent: district.ramsar.length > 0,
      content: (
        <div className="space-y-2">
          {district.ramsar.map((r) => (
            <div
              key={r.name}
              className="p-2 rounded-lg bg-sky-100/80 border border-sky-300/80 dark:bg-sky-500/12 dark:border-sky-400/35"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-sky-950 dark:text-sky-100">
                  {loc(r.name, lang)}
                </span>
                <span className="font-mono-data text-[10px] px-1.5 py-0.5 rounded bg-sky-700 text-white font-semibold">
                  {r.year}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--atlas-ink-muted)] leading-relaxed">{r.note[lang]}</p>
            </div>
          ))}
          {renderMediaStrip('ramsar')}
        </div>
      ),
    },
    {
      id: 'wildlife',
      title: {
        en: 'Wildlife, Bird Sanctuaries & Tiger Reserves',
        hi: 'वन्यजीव, पक्षी विहार एवं टाइगर रिज़र्व',
      },
      icon: <Trees className="w-4 h-4" />,
      accent: '#1F6F54',
      hasContent: district.wildlife.length > 0,
      content: (
        <div className="space-y-2">
          {district.wildlife.map((w) => (
            <div
              key={w.name}
              className="p-2 rounded-lg bg-emerald-100/80 border border-emerald-300/85 dark:bg-emerald-500/12 dark:border-emerald-400/35"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-emerald-950 dark:text-emerald-100">
                  {loc(w.name, lang)}
                </span>
                <span className="font-mono-data text-[10px] px-1.5 py-0.5 rounded bg-emerald-700 text-white font-semibold shrink-0">
                  {locWildlifeType(w.type, lang)}
                  {w.year ? ` · ${w.year}` : ''}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--atlas-ink-muted)] leading-relaxed">{w.note[lang]}</p>
            </div>
          ))}
          {renderMediaStrip('wildlife')}
        </div>
      ),
    },
    {
      id: 'borders',
      title: { en: 'Bordering States / UT / Nepal', hi: 'सीमावर्ती राज्य / केंद्र शासित प्रदेश / नेपाल' },
      icon: <Globe2 className="w-4 h-4" />,
      accent: '#4338CA',
      hasContent: district.borders.length > 0 || Boolean(district.borderNote),
      content: (
        <div className="space-y-1.5">
          {district.borders.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {district.borders.map((b) => (
                <span
                  key={b}
                  className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${
                    b === 'Nepal'
                      ? 'bg-red-100 text-red-950 border-red-400/85 dark:bg-red-500/20 dark:text-red-200 dark:border-red-400/45'
                      : 'bg-indigo-100 text-indigo-950 border-indigo-300/85 dark:bg-indigo-500/20 dark:text-indigo-200 dark:border-indigo-400/45'
                  }`}
                >
                  {locBorder(b, lang)}
                </span>
              ))}
            </div>
          )}
          {district.borderNote && (
            <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">{district.borderNote[lang]}</p>
          )}
        </div>
      ),
    },
    {
      id: 'rivers',
      title: { en: 'Rivers, Dams, Lakes & Canals', hi: 'नदियाँ, बाँध, झीलें एवं नहरें' },
      icon: <Waves className="w-4 h-4" />,
      accent: '#0369A1',
      hasContent: true,
      content: (
        <div className="space-y-1.5">
          <div className="flex flex-wrap gap-1.5">
            {district.rivers.rivers.map((r) => (
              <span
                key={r}
                className="px-2 py-0.5 rounded text-xs font-medium bg-sky-100 text-sky-950 border border-sky-300/85 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/45"
              >
                {loc(r, lang)}
              </span>
            ))}
          </div>
          {district.rivers.damsLakes.length > 0 && (
            <div className="text-xs text-[var(--atlas-ink)]">
              <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Projects & Lakes: ' : 'बाँध एवं झीलें: '}
              </span>
              {district.rivers.damsLakes.map((d) => loc(d, lang)).join(' · ')}
            </div>
          )}
          <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">{district.rivers.note[lang]}</p>
          {renderMediaStrip('rivers')}
        </div>
      ),
    },
    {
      id: 'minerals',
      title: {
        en: 'Minerals, Power & Research Institutes',
        hi: 'खनिज, विद्युत संयंत्र एवं शोध संस्थान',
      },
      icon: <Pickaxe className="w-4 h-4" />,
      accent: '#B45309',
      hasContent:
        district.minerals.minerals.length > 0 ||
        district.minerals.powerPlants.length > 0 ||
        district.minerals.institutes.length > 0,
      content: (
        <div className="space-y-2">
          {district.minerals.minerals.length > 0 && (
            <div>
              <span className="text-[10px] font-mono-data uppercase text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Minerals' : 'खनिज संपदा'}
              </span>
              <div className="mt-1 flex flex-wrap gap-1">
                {district.minerals.minerals.map((m) => (
                  <span
                    key={m}
                    className="px-2 py-0.5 rounded text-xs bg-amber-100 text-amber-950 border border-amber-400/85 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45 font-medium"
                  >
                    {loc(m, lang)}
                  </span>
                ))}
              </div>
            </div>
          )}
          {district.minerals.powerPlants.length > 0 && (
            <div>
              <span className="text-[10px] font-mono-data uppercase text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Power Plants' : 'विद्युत परियोजनाएँ'}
              </span>
              <ul className="mt-0.5 space-y-0.5 text-xs text-[var(--atlas-ink)] list-disc list-inside">
                {district.minerals.powerPlants.map((p) => (
                  <li key={p}>{loc(p, lang)}</li>
                ))}
              </ul>
            </div>
          )}
          {district.minerals.institutes.length > 0 && (
            <div>
              <span className="text-[10px] font-mono-data uppercase text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Key Institutes & Hubs' : 'प्रमुख शोध संस्थान'}
              </span>
              <ul className="mt-0.5 space-y-0.5 text-xs text-[var(--atlas-ink)] list-disc list-inside">
                {district.minerals.institutes.map((i) => (
                  <li key={i}>{loc(i, lang)}</li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">{district.minerals.note[lang]}</p>
          {renderMediaStrip('minerals')}
        </div>
      ),
    },
    {
      id: 'census',
      title: { en: 'Census 2011, Tribes & Admin', hi: 'जनगणना २०११, जनजाति एवं प्रशासन' },
      icon: <BarChart3 className="w-4 h-4" />,
      accent: '#6D28D9',
      hasContent: true,
      content: (
        <div className="space-y-1.5">
          {district.census.extremes.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {district.census.extremes.map((ex) => (
                <span
                  key={ex}
                  className="px-2 py-0.5 rounded text-xs font-semibold bg-violet-100 text-violet-950 border border-violet-300/85 dark:bg-violet-500/20 dark:text-violet-200 dark:border-violet-400/45"
                >
                  {loc(ex, lang)}
                </span>
              ))}
            </div>
          )}
          {district.census.tribes.length > 0 && (
            <div className="text-xs text-[var(--atlas-ink)]">
              <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Scheduled Tribes (ST): ' : 'प्रमुख जनजातियाँ: '}
              </span>
              {district.census.tribes.map((t) => loc(t, lang)).join(', ')}
            </div>
          )}
          <p className="text-xs text-[var(--atlas-ink-muted)] leading-relaxed">{district.census.note[lang]}</p>
        </div>
      ),
    },
  ];

  const sortedSections = [...sections]
    .filter((s) => s.hasContent || s.id === activeLayer || s.id === spyglassLayer)
    .sort((a, b) => {
      if (a.id === activeLayer) return -1;
      if (b.id === activeLayer) return 1;
      if (spyglassLayer && a.id === spyglassLayer) return -1;
      if (spyglassLayer && b.id === spyglassLayer) return 1;
      return 0;
    });

  return (
    <div
      style={{ '--drawer-w': `${drawerWidth}px` } as React.CSSProperties}
      className="animate-slide-in relative h-full w-[88vw] max-w-[360px] md:max-w-none md:w-[var(--drawer-w)] shrink-0 flex bg-[var(--atlas-surface)] shadow-2xl overflow-hidden"
    >
      {/* Left-Edge Desktop Resize Handle */}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={lang === 'en' ? 'Resize district panel' : 'ज़िला पैनल की चौड़ाई बदलें'}
        onPointerDown={startResize}
        onDoubleClick={resetWidth}
        title={
          lang === 'en'
            ? 'Drag to resize · Double-click to reset'
            : 'चौड़ाई बदलने हेतु खींचें · रीसेट हेतु दो बार क्लिक करें'
        }
        className={`hidden md:flex items-center justify-center w-2 shrink-0 cursor-col-resize border-l transition-colors select-none group ${
          isDragging
            ? 'bg-[var(--atlas-gold)]/30 border-[var(--atlas-gold)]'
            : 'border-[var(--atlas-border-strong)] hover:bg-[var(--atlas-gold)]/20'
        }`}
      >
        <div
          className={`w-[2px] h-10 rounded-full transition-colors ${
            isDragging
              ? 'bg-[var(--atlas-gold)]'
              : 'bg-[var(--atlas-border-strong)] group-hover:bg-[var(--atlas-gold)]'
          }`}
        />
      </div>

      {/* Drawer Inner Body */}
      <aside className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
        {/* Ornate Royal Masthead */}
        <div className="px-4 pt-3.5 pb-3 border-b border-[var(--atlas-border-strong)]/60 bg-gradient-to-b from-[var(--atlas-gold-soft)]/50 to-transparent">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h2 className="font-serif-display text-xl font-bold tracking-tight text-[var(--atlas-ink)] leading-tight truncate">
                {displayDistrictName}
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-mono-data">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--atlas-surface-2)] text-[var(--atlas-ink)] border border-[var(--atlas-border-strong)]/60 font-medium">
                  <MapPin className="w-3 h-3 text-[var(--atlas-gold-ink)]" />
                  {locDivision(district.division, lang)}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[var(--atlas-surface-2)] text-[var(--atlas-ink-muted)] border border-[var(--atlas-border)]">
                  {locRegion(district.region, lang)} · {locDialect(district.cultureProfile.dialect, lang)}
                </span>
                {district.hq && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-950 border border-amber-400/85 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45 font-semibold">
                    <Building2 className="w-3 h-3 shrink-0" />
                    {lang === 'en' ? `HQ: ${district.hq}` : `मुख्यालय: ${loc(district.hq, 'hi')}`}
                  </span>
                )}
                {district.industry.isDefenceNode && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#9E2A2B] text-[#F5D061] font-semibold">
                    {lang === 'en' ? 'UPDIC' : 'रक्षा नोड'}
                  </span>
                )}
                {district.industry.intlAirport && (
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 border border-amber-400/85 text-amber-950 dark:bg-amber-500/20 dark:border-amber-400/45 dark:text-amber-200 font-semibold">
                    {lang === 'en' ? 'Intl Airport' : 'अंतरराष्ट्रीय हवाई अड्डा'}
                  </span>
                )}
                {district.census.ncr && (
                  <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-950 border border-blue-300/85 dark:bg-blue-500/20 dark:text-blue-200 dark:border-blue-400/45 font-semibold">
                    {lang === 'en' ? 'NCR' : 'एनसीआर'}
                  </span>
                )}
                {district.extremeDirection && (
                  <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-950 border border-red-400/85 dark:bg-red-500/20 dark:text-red-200 dark:border-red-400/45 font-semibold">
                    {locExtremeDir(district.extremeDirection, lang)}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[var(--atlas-ink-muted)] hover:bg-[var(--atlas-surface-2)] hover:text-[var(--atlas-ink)] transition-colors cursor-pointer shrink-0"
              aria-label={lang === 'en' ? 'Close district panel' : 'ज़िला पैनल बंद करें'}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* High-Yield PCS One-Liner Strip */}
          <div className="mt-3 p-2.5 rounded-xl bg-[var(--atlas-accent-soft)] border border-[var(--atlas-gold)]/55">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="inline-flex items-center gap-1 font-mono-data text-[10px] font-bold uppercase tracking-wider text-[var(--atlas-accent)]">
                <Zap className="w-3 h-3" />
                {lang === 'en' ? 'PCS High-Yield Seal' : 'पीसीएस उच्च-उपयोगी सारांश'}
              </span>
              <span className="font-mono-data text-[10px] text-[var(--atlas-gold-ink)]">
                {'★'.repeat(district.pyqHits)}
                {'☆'.repeat(5 - district.pyqHits)}
              </span>
            </div>
            <p className="text-xs font-medium leading-relaxed text-[var(--atlas-ink)]">
              {district.pcsHighYield[lang]}
            </p>
          </div>

          {/* Mastery Tracker Controls */}
          <div className={`mt-3 grid gap-1.5 ${drawerWidth < 385 ? 'grid-cols-2' : 'grid-cols-4'}`}>
            {MASTERY_OPTIONS.map((opt) => {
              const active = currentLevel === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => onSetMastery(district.id, opt.id)}
                  className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                    active
                      ? opt.activeCls
                      : 'border-[var(--atlas-border-strong)]/60 text-[var(--atlas-ink-muted)] hover:bg-[var(--atlas-surface-2)] hover:text-[var(--atlas-ink)]'
                  }`}
                >
                  {opt.icon}
                  <span className="truncate">{locMastery(opt.id, lang)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Famous Places + Layer Cards */}
        <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3">
          {/* === DEDICATED FAMOUS PLACES IN {DISTRICT} SHOWCASE === */}
          <div className="rounded-xl border border-[var(--atlas-gold)]/60 bg-gradient-to-br from-[var(--atlas-gold-soft)]/55 via-[var(--atlas-surface)] to-[var(--atlas-surface-2)]/40 p-3 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="p-1.5 rounded-lg bg-[#8A6114] text-white dark:bg-[var(--atlas-gold)] dark:text-[#1E1610] shrink-0">
                  <Camera className="w-3.5 h-3.5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--atlas-ink)] truncate">
                    {lang === 'en'
                      ? `Famous Places in ${district.name}`
                      : `${district.hiName} के प्रमुख दर्शनीय स्थल`}
                  </h3>
                  <p className="text-[10px] text-[var(--atlas-ink-subtle)]">
                    {lang === 'en'
                      ? 'Click any photo to expand 4× in area'
                      : '४× बड़ा देखने हेतु किसी भी चित्र पर क्लिक करें'}
                  </p>
                </div>
              </div>
              <span className="font-mono-data text-[10px] px-1.5 py-0.5 rounded bg-[var(--atlas-surface)] border border-[var(--atlas-border-strong)] text-[var(--atlas-gold-ink)] font-bold shrink-0">
                {famousPlaces.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 items-start">
              {famousPlaces.map((place) => {
                const cap = loc(place.label, lang);
                const tag = place.tag ? loc(place.tag, lang) : undefined;
                return (
                  <ExpandablePhoto
                    key={place.label}
                    src={place.src}
                    alt={`${cap} — ${displayDistrictName}`}
                    caption={cap}
                    badge={tag}
                    fallbackQuery={place.query}
                    size="md"
                    lang={lang}
                  />
                );
              })}
            </div>
          </div>

          {/* === LAYER DOSSIER CARDS === */}
          {sortedSections.map((sec) => {
            const isFocused = sec.id === activeLayer;
            const isSpyglassFocused = !isFocused && sec.id === spyglassLayer;
            return (
              <div
                key={sec.id}
                className={`rounded-xl border p-3 transition-all ${
                  isFocused
                    ? 'border-[var(--atlas-gold)] bg-[var(--atlas-surface)] shadow-xs ring-1 ring-[var(--atlas-gold)]/30'
                    : isSpyglassFocused
                    ? 'border-[var(--atlas-gold)]/55 bg-[var(--atlas-gold-soft)]/35'
                    : 'border-[var(--atlas-border)] bg-[var(--atlas-bg)]/55'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="p-1.5 rounded-lg text-white shrink-0"
                      style={{ backgroundColor: sec.accent }}
                    >
                      {sec.icon}
                    </span>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-[var(--atlas-ink)] truncate">
                      {sec.title[lang]}
                    </h3>
                  </div>
                  {isFocused && (
                    <span className="shrink-0 font-mono-data text-[9px] uppercase px-1.5 py-0.5 rounded bg-red-100 text-red-950 border border-red-300 dark:bg-[var(--atlas-accent-soft)] dark:text-[var(--atlas-accent)] dark:border-transparent font-bold">
                      {lang === 'en' ? 'Active' : 'सक्रिय'}
                    </span>
                  )}
                  {isSpyglassFocused && (
                    <span className="shrink-0 font-mono-data text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 dark:bg-[var(--atlas-gold-soft)] dark:text-[var(--atlas-gold-ink)] font-bold">
                      {lang === 'en' ? 'Lens' : 'लेंस'}
                    </span>
                  )}
                </div>
                {sec.hasContent ? (
                  sec.content
                ) : (
                  <p className="text-xs italic text-[var(--atlas-ink-subtle)]">
                    {lang === 'en'
                      ? 'No special entry under this layer.'
                      : 'इस परत के अंतर्गत कोई विशेष प्रविष्टि नहीं है।'}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        {matchingPyqCount > 0 && (
          <div className="p-3 border-t border-[var(--atlas-border)] bg-[var(--atlas-surface)]">
            <button
              onClick={() => onLaunchDistrictQuiz(district.id)}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[var(--atlas-accent)] to-[#761E1F] text-white border border-[var(--atlas-gold)]/50 hover:opacity-95 font-semibold text-xs flex items-center justify-center gap-2 transition-opacity cursor-pointer shadow-xs"
            >
              <Zap className="w-3.5 h-3.5 text-[#F5D061] shrink-0" />
              <span className="truncate">
                {lang === 'en'
                  ? `Practice ${matchingPyqCount} UPPSC PYQ${matchingPyqCount > 1 ? 's' : ''} Linked to ${district.name}`
                  : `${district.hiName} से जुड़े ${matchingPyqCount} विगत प्रश्नों का अभ्यास करें`}
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
