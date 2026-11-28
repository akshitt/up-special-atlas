import React, { useState, useEffect, useMemo } from 'react';
import {
  Map as MapIcon,
  Crosshair,
  Table2,
  Activity,
  Sun,
  Moon,
  Search,
  Shuffle,
  Award,
  Star,
  Droplets,
  Trees,
  Globe2,
  Waves,
  Pickaxe,
  Landmark,
  BarChart3,
  Flame,
  PanelLeftClose,
  PanelLeftOpen,
  Compass,
  Factory,
  UtensilsCrossed,
  Music,
  Crown,
  Images,
} from 'lucide-react';
import { DISTRICTS, DISTRICTS_BY_ID } from './data/districts';
import { LAYERS, LAYER_FOLIOS, ALL_DIVISIONS } from './data/layers';
import { PYQ_QUESTIONS } from './data/pyqs';
import { UPMap } from './components/UPMap';
import { DistrictDrawer } from './components/DistrictDrawer';
import { DrillArena } from './components/DrillArena';
import { DataBankView } from './components/DataBankView';
import { MasteryDashboard } from './components/MasteryDashboard';
import { VisualGalleryView } from './components/VisualGalleryView';
import { CommandPalette } from './components/CommandPalette';
import { locDivision } from './utils/i18n';
import { useResizableWidth } from './utils/useResizableWidth';
import type {
  Language,
  LayerId,
  MasteryLevel,
  MasteryStats,
  OverlayId,
  StudyMode,
  Theme,
} from './types';

const STORAGE_MASTERY_KEY = 'up_atlas_pcs_mastery_v1';
const STORAGE_LANG_KEY = 'up_atlas_pcs_lang_v1';
const STORAGE_THEME_KEY = 'up_atlas_theme_v2';

const LAYER_ICONS: Record<LayerId, React.ReactNode> = {
  odop: <Award className="w-3.5 h-3.5" />,
  industry: <Factory className="w-3.5 h-3.5" />,
  gi: <Star className="w-3.5 h-3.5" />,
  odoc: <UtensilsCrossed className="w-3.5 h-3.5" />,
  culture: <Music className="w-3.5 h-3.5" />,
  heritage: <Landmark className="w-3.5 h-3.5" />,
  ramsar: <Droplets className="w-3.5 h-3.5" />,
  wildlife: <Trees className="w-3.5 h-3.5" />,
  rivers: <Waves className="w-3.5 h-3.5" />,
  minerals: <Pickaxe className="w-3.5 h-3.5" />,
  borders: <Globe2 className="w-3.5 h-3.5" />,
  census: <BarChart3 className="w-3.5 h-3.5" />,
  mastery: <Flame className="w-3.5 h-3.5" />,
};

export default function App() {
  const [mode, setMode] = useState<StudyMode>('explore');
  const [layer, setLayer] = useState<LayerId>('odop');
  const [subFilter, setSubFilter] = useState<string | null>(null);
  const [divisionFilter, setDivisionFilter] = useState<string | null>(null);
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768 ? 'Varanasi' : null
  );
  const [railOpen, setRailOpen] = useState<boolean>(true);

  // Adjustable Left Vertical Folio Rail (-25% default: 266px -> 200px)
  const {
    width: railWidth,
    isDragging: isRailDragging,
    startResize: startRailResize,
    resetWidth: resetRailWidth,
  } = useResizableWidth({
    storageKey: 'up_atlas_left_rail_w_v1',
    defaultWidth: 200,
    minWidth: 160,
    maxWidth: 380,
    direction: 'left-rail',
  });

  // Stackable Vector Overlays & Royal Brass Spyglass Lens
  const [activeOverlays, setActiveOverlays] = useState<OverlayId[]>(['rivers']);
  const [spyglassEnabled, setSpyglassEnabled] = useState<boolean>(false);
  const [spyglassLayer, setSpyglassLayer] = useState<Exclude<LayerId, 'mastery'>>('odoc');
  const [flyToTarget, setFlyToTarget] = useState<{ districtId: string; nonce: number } | null>(null);

  // Ctrl+K Royal Omnibar
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);

  // Drill routing props
  const [drillInitSubMode, setDrillInitSubMode] = useState<'map' | 'pyq' | 'match'>('map');
  const [drillInitDistrict, setDrillInitDistrict] = useState<string | null>(null);
  const [drillInitWeak, setDrillInitWeak] = useState<boolean>(false);

  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [masteryMap, setMasteryMap] = useState<Record<string, MasteryStats>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_MASTERY_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_MASTERY_KEY, JSON.stringify(masteryMap));
  }, [masteryMap]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (!isTyping && !paletteOpen && mode === 'explore' && e.key.toLowerCase() === 'l') {
        setSpyglassEnabled((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [paletteOpen, mode]);

  const handleToggleOverlay = (id: OverlayId) => {
    setActiveOverlays((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSetMastery = (districtId: string, level: MasteryLevel) => {
    setMasteryMap((prev) => ({
      ...prev,
      [districtId]: {
        correctCount: prev[districtId]?.correctCount || 0,
        wrongCount: prev[districtId]?.wrongCount || 0,
        level,
        lastStudied: Date.now(),
      },
    }));
  };

  const handleRecordDrillResult = (districtIds: string[], isCorrect: boolean) => {
    setMasteryMap((prev) => {
      const next = { ...prev };
      districtIds.forEach((id) => {
        const cur = next[id] || { level: 'unseen' as MasteryLevel, correctCount: 0, wrongCount: 0 };
        const correctCount = cur.correctCount + (isCorrect ? 1 : 0);
        const wrongCount = cur.wrongCount + (isCorrect ? 0 : 1);
        let level: MasteryLevel = cur.level;
        if (isCorrect) {
          level =
            cur.level === 'learning' || cur.level === 'mastered' || correctCount >= 2
              ? 'mastered'
              : 'learning';
        } else {
          level = 'weak';
        }
        next[id] = { level, correctCount, wrongCount, lastStudied: Date.now() };
      });
      return next;
    });
  };

  const handleResetMastery = () => {
    if (
      window.confirm(
        lang === 'en'
          ? 'Reset all 75-district mastery progress?'
          : 'क्या आप सभी ७५ ज़िलों की दक्षता प्रगति रीसेट करना चाहते हैं?'
      )
    ) {
      setMasteryMap({});
    }
  };

  const handleInspectOnMap = (districtId: string, targetLayer?: LayerId, fly = true) => {
    if (targetLayer) {
      setLayer(targetLayer);
      setSubFilter(null);
    }
    setDivisionFilter(null);
    setSelectedDistrictId(districtId);
    setMode('explore');
    if (fly) {
      setFlyToTarget({ districtId, nonce: Date.now() });
    }
  };

  const handleInspectDivision = (division: string) => {
    setDivisionFilter(division);
    setLayer('census');
    setSubFilter('mandals');
    setSelectedDistrictId(null);
    setMode('explore');
  };

  const handleLaunchDistrictQuiz = (districtId: string) => {
    setDrillInitDistrict(districtId);
    setDrillInitSubMode('pyq');
    setDrillInitWeak(false);
    setMode('drill');
  };

  const handleStartWeakDrill = () => {
    setDrillInitDistrict(null);
    setDrillInitSubMode('map');
    setDrillInitWeak(true);
    setMode('drill');
  };

  const handlePickRandomHighYield = () => {
    const highYield = DISTRICTS.filter((d) => d.pyqHits >= 5);
    const pool = highYield.length ? highYield : DISTRICTS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSelectedDistrictId(pick.id);
    setDivisionFilter(null);
    setFlyToTarget({ districtId: pick.id, nonce: Date.now() });
  };

  const activeLayerMeta = LAYERS.find((l) => l.id === layer) || LAYERS[0];
  const selectedDistrict = selectedDistrictId ? DISTRICTS_BY_ID[selectedDistrictId] : null;
  const matchingPyqCount = selectedDistrict
    ? PYQ_QUESTIONS.filter((q) => q.districtIds.includes(selectedDistrict.id)).length
    : 0;

  const masteredCount = useMemo(
    () => Object.values(masteryMap).filter((m) => m.level === 'mastered').length,
    [masteryMap]
  );

  const layerCounts = useMemo<Record<LayerId, number>>(
    () => ({
      odop: 75,
      industry: DISTRICTS.filter(
        (d) =>
          Boolean(d.industry.isDefenceNode) ||
          Boolean(d.industry.intlAirport) ||
          d.industry.parks.length > 0 ||
          d.industry.psus.length > 0
      ).length,
      gi: DISTRICTS.filter((d) => d.giTags.length > 0).length,
      odoc: DISTRICTS.filter((d) => d.odoc.isIconicCluster).length,
      culture: DISTRICTS.filter(
        (d) =>
          d.cultureProfile.isCulturalHub ||
          d.cultureProfile.gharanas.length > 0 ||
          d.heritage.fairs.length > 0
      ).length,
      heritage: DISTRICTS.filter(
        (d) => Boolean(d.heritage.mahajanapada) || Boolean(d.heritage.revolt1857)
      ).length,
      ramsar: 14,
      wildlife: DISTRICTS.filter((d) => d.wildlife.length > 0).length,
      borders: DISTRICTS.filter((d) => d.borders.length > 0).length,
      rivers: DISTRICTS.filter((d) => d.rivers.damsLakes.length > 0).length,
      minerals: DISTRICTS.filter(
        (d) =>
          d.minerals.minerals.length > 0 ||
          d.minerals.powerPlants.length > 0 ||
          d.minerals.institutes.length > 0
      ).length,
      census: DISTRICTS.filter(
        (d) => d.census.extremes.length > 0 || d.census.tribes.length > 0 || Boolean(d.hq)
      ).length,
      mastery: masteredCount,
    }),
    [masteredCount]
  );

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[var(--atlas-bg)] text-[var(--atlas-ink)]">
      {/* Top Imperial Gold Filigree Rule */}
      <div className="h-[2px] w-full royal-gold-rule shrink-0 no-print" />

      {/* === ROYAL ILLUMINATED MASTHEAD === */}
      <header className="h-14 shrink-0 px-3.5 sm:px-5 border-b border-[var(--atlas-border-strong)]/70 bg-[var(--atlas-surface)] flex items-center justify-between gap-3 z-30 no-print">
        {/* Royal Brand Crest */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--atlas-accent)] to-[#6E1A1B] text-[#F5D061] border border-[var(--atlas-gold)]/70 flex items-center justify-center shadow-sm shrink-0">
            <Crown className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-2">
              <h1 className="font-royal text-sm sm:text-base font-bold tracking-wide text-[var(--atlas-ink)] truncate">
                {lang === 'en' ? 'UP SPECIAL · ROYAL ATLAS' : 'उत्तर प्रदेश विशेष · शाही मानचित्रावली'}
              </h1>
              <span className="hidden md:inline-block font-mono-data text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-100 border border-amber-400/80 text-amber-950 dark:bg-amber-500/20 dark:border-amber-400/45 dark:text-amber-200 font-bold">
                {lang === 'en' ? 'PCS · 75' : 'पीसीएस · ७५'}
              </span>
            </div>
            <p className="hidden sm:block text-[10px] text-[var(--atlas-ink-subtle)] truncate">
              {lang === 'en'
                ? 'Illuminated 75-District Cartography · Industry · ODOC 2026 · Culture'
                : '७५ जनपद मानचित्रण · उद्योग · एक ज़िला व्यंजन २०२६ · संस्कृति एवं परीक्षा प्रश्न'}
            </p>
          </div>
        </div>

        {/* Center Primary Mode Navigation */}
        <nav className="flex items-center gap-1 bg-[var(--atlas-surface-2)]/90 p-1 rounded-xl border border-[var(--atlas-border-strong)]/60">
          {[
            { id: 'explore' as StudyMode, icon: <MapIcon className="w-3.5 h-3.5" />, label: { en: 'Atlas Map', hi: 'मानचित्र' } },
            { id: 'gallery' as StudyMode, icon: <Images className="w-3.5 h-3.5" />, label: { en: 'Visual Gallery', hi: 'चित्र दीर्घा' } },
            { id: 'drill' as StudyMode, icon: <Crosshair className="w-3.5 h-3.5" />, label: { en: 'Drill & PYQ', hi: 'अभ्यास व प्रश्न' } },
            { id: 'databank' as StudyMode, icon: <Table2 className="w-3.5 h-3.5" />, label: { en: 'Data Bank', hi: 'डेटा बैंक' } },
            { id: 'mastery' as StudyMode, icon: <Activity className="w-3.5 h-3.5" />, label: { en: 'Mastery', hi: 'दक्षता' } },
          ].map((nav) => {
            const active = mode === nav.id;
            return (
              <button
                key={nav.id}
                onClick={() => {
                  setMode(nav.id);
                  if (nav.id === 'drill') setDrillInitWeak(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--atlas-surface)] text-[var(--atlas-ink)] shadow-xs border border-[var(--atlas-gold)]/45'
                    : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
                }`}
              >
                <span className={active ? 'text-[var(--atlas-accent)]' : ''}>{nav.icon}</span>
                <span className="hidden md:inline">{nav.label[lang]}</span>
                {nav.id === 'mastery' && masteredCount > 0 && (
                  <span className="hidden lg:inline font-mono-data text-[10px] px-1.5 rounded-full bg-emerald-100 text-emerald-950 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/45">
                    {masteredCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Omnibar, Pure English / Pure Devanagari Toggle, Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setPaletteOpen(true)}
            className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-bg)] hover:border-[var(--atlas-gold)] text-xs text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)] transition-colors cursor-pointer"
            title={lang === 'en' ? 'Open Command Search (Ctrl+K)' : 'त्वरित खोज खोलें'}
          >
            <Search className="w-3.5 h-3.5 text-[var(--atlas-gold-ink)]" />
            <span className="hidden lg:inline text-[11px]">
              {lang === 'en' ? 'Search dishes, nodes, PYQs...' : 'व्यंजन, घराने, प्रश्न खोजें...'}
            </span>
            {lang === 'en' && (
              <kbd className="hidden sm:inline font-mono-data text-[10px] px-1.5 py-0.2 rounded bg-[var(--atlas-surface-2)] border border-[var(--atlas-border)] text-[var(--atlas-ink-subtle)]">
                Ctrl+K
              </kbd>
            )}
          </button>

          {/* Clean English / हिन्दी Language Toggle */}
          <div
            className="inline-flex rounded-lg p-0.5 border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface-2)]"
            role="group"
            aria-label={lang === 'en' ? 'Language toggle' : 'भाषा चयन'}
          >
            <button
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[var(--atlas-accent)] text-white shadow-xs'
                  : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('hi')}
              className={`px-2 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer ${
                lang === 'hi'
                  ? 'bg-[var(--atlas-accent)] text-white shadow-xs'
                  : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
              }`}
            >
              हिन्दी
            </button>
          </div>

          {/* Parchment / Imperial Obsidian Theme Toggle */}
          <button
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            title={
              theme === 'light'
                ? lang === 'en'
                  ? 'Switch to Dark Mode'
                  : 'डार्क मोड में बदलें'
                : lang === 'en'
                ? 'Switch to Parchment Light Mode'
                : 'लाइट मोड में बदलें'
            }
            className="p-2 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-bg)] text-[var(--atlas-gold-ink)] hover:border-[var(--atlas-gold)] transition-colors cursor-pointer"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* === MAIN WORKSPACE === */}
      <main className="flex-1 flex overflow-hidden relative">
        {mode === 'explore' && (
          <>
            {/* Left Collapsible & Resizable Layer Rail (-25% default width: 200px) */}
            <aside
              style={{ width: railOpen ? `${railWidth}px` : '48px' }}
              className={`shrink-0 bg-[var(--atlas-surface)] flex flex-col z-20 no-print ${
                isRailDragging ? 'transition-none' : 'transition-[width] duration-200'
              }`}
            >
              <div className="px-2.5 py-2.5 border-b border-[var(--atlas-border)] flex items-center justify-between gap-1.5">
                {railOpen && (
                  <span className="font-royal text-[10px] uppercase tracking-wider font-bold text-[var(--atlas-gold-ink)] flex items-center gap-1.5 truncate">
                    <Compass className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {lang === 'en' ? 'Atlas Layers (13)' : 'मानचित्र परतें (१३)'}
                    </span>
                  </span>
                )}
                <button
                  onClick={() => setRailOpen((v) => !v)}
                  className="p-1.5 rounded-lg text-[var(--atlas-ink-muted)] hover:bg-[var(--atlas-surface-2)] hover:text-[var(--atlas-ink)] cursor-pointer shrink-0 mx-auto"
                  title={
                    railOpen
                      ? lang === 'en'
                        ? 'Collapse Layer Panel'
                        : 'परत पैनल समेटें'
                      : lang === 'en'
                      ? 'Expand Layer Panel'
                      : 'परत पैनल फैलाएँ'
                  }
                >
                  {railOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
                </button>
              </div>

              {/* Categorized 4 Folios */}
              <div className="flex-1 overflow-y-auto px-1.5 py-2 space-y-2.5">
                {LAYER_FOLIOS.map((folio) => {
                  const folioLayers = LAYERS.filter((l) => l.folio === folio.id);
                  return (
                    <div key={folio.id} className="space-y-1">
                      {railOpen ? (
                        <div className="px-1.5 pt-1 pb-0.5 flex items-center gap-1">
                          <span className="font-royal text-[9px] font-bold text-[var(--atlas-gold-ink)] shrink-0">
                            {folio.numeral}.
                          </span>
                          <span className="font-mono-data text-[9px] uppercase tracking-wide font-bold text-[var(--atlas-ink-subtle)] truncate">
                            {folio.title[lang]}
                          </span>
                        </div>
                      ) : (
                        <div className="h-px bg-[var(--atlas-border)] mx-2 my-1" />
                      )}

                      {folioLayers.map((l) => {
                        const active = layer === l.id;
                        return (
                          <button
                            key={l.id}
                            onClick={() => {
                              setLayer(l.id);
                              setSubFilter(null);
                            }}
                            title={!railOpen ? l.label[lang] : l.description[lang]}
                            className={`w-full flex items-center gap-2 px-1.5 py-1.5 rounded-xl text-left transition-all cursor-pointer border ${
                              active
                                ? 'bg-[var(--atlas-surface-2)] border-[var(--atlas-gold)]/70 shadow-xs'
                                : 'border-transparent hover:bg-[var(--atlas-surface-2)]/55'
                            }`}
                          >
                            <span
                              className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-transform"
                              style={{
                                backgroundColor: active ? l.accent : l.accentBg,
                                color: active ? '#FFFFFF' : l.accent,
                              }}
                            >
                              {LAYER_ICONS[l.id]}
                            </span>
                            {railOpen && (
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span
                                    className={`text-[11px] font-semibold truncate ${
                                      active ? 'text-[var(--atlas-ink)]' : 'text-[var(--atlas-ink-muted)]'
                                    }`}
                                  >
                                    {l.shortLabel[lang]}
                                  </span>
                                  <span className="font-mono-data text-[10px] text-[var(--atlas-ink-subtle)] shrink-0">
                                    {l.id === 'mastery' ? `${layerCounts[l.id]}/75` : layerCounts[l.id]}
                                  </span>
                                </div>
                                {active && (
                                  <p className="mt-0.5 text-[10px] leading-snug text-[var(--atlas-ink-subtle)] line-clamp-2">
                                    {l.description[lang]}
                                  </p>
                                )}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Division Isolate & Random High-Yield Picker */}
              {railOpen && (
                <div className="p-2.5 border-t border-[var(--atlas-border)] space-y-2 bg-[var(--atlas-bg)]/55">
                  <div>
                    <label className="block font-mono-data text-[9px] uppercase tracking-wider text-[var(--atlas-ink-subtle)] mb-1 truncate">
                      {lang === 'en' ? 'Isolate Division (18)' : 'मंडल फ़िल्टर (१८)'}
                    </label>
                    <select
                      value={divisionFilter || ''}
                      onChange={(e) => setDivisionFilter(e.target.value || null)}
                      className="w-full px-2 py-1.5 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] text-[11px] font-medium text-[var(--atlas-ink)] cursor-pointer"
                    >
                      <option value="">
                        {lang === 'en' ? 'All 18 Divisions (75)' : 'सभी १८ मंडल (७५)'}
                      </option>
                      {ALL_DIVISIONS.map((div) => (
                        <option key={div} value={div}>
                          {locDivision(div, lang)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={handlePickRandomHighYield}
                    className="w-full py-1.5 px-2 rounded-lg border border-[var(--atlas-gold)]/55 bg-[var(--atlas-surface)] hover:bg-[var(--atlas-gold-soft)] text-[11px] font-semibold text-[var(--atlas-ink)] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5 text-[var(--atlas-accent)] shrink-0" />
                    <span className="truncate">
                      {lang === 'en' ? 'Random High-Yield' : 'महत्त्वपूर्ण ज़िला चुनें'}
                    </span>
                  </button>
                </div>
              )}
            </aside>

            {/* Left Rail Vertical Resize Handle */}
            {railOpen ? (
              <div
                role="separator"
                aria-orientation="vertical"
                aria-label={lang === 'en' ? 'Resize layer sidebar' : 'परत पैनल की चौड़ाई बदलें'}
                onPointerDown={startRailResize}
                onDoubleClick={resetRailWidth}
                title={
                  lang === 'en'
                    ? 'Drag to resize · Double-click to reset'
                    : 'चौड़ाई बदलने हेतु खींचें · रीसेट हेतु दो बार क्लिक करें'
                }
                className={`hidden sm:flex items-center justify-center w-2 shrink-0 cursor-col-resize border-r z-20 no-print select-none group bg-[var(--atlas-surface)] transition-colors ${
                  isRailDragging
                    ? 'bg-[var(--atlas-gold)]/30 border-[var(--atlas-gold)]'
                    : 'border-[var(--atlas-border-strong)]/60 hover:bg-[var(--atlas-gold)]/20'
                }`}
              >
                <div
                  className={`w-[2px] h-10 rounded-full transition-colors ${
                    isRailDragging
                      ? 'bg-[var(--atlas-gold)]'
                      : 'bg-[var(--atlas-border-strong)] group-hover:bg-[var(--atlas-gold)]'
                  }`}
                />
              </div>
            ) : (
              <div className="w-px shrink-0 bg-[var(--atlas-border-strong)]/60 z-20 no-print" />
            )}

            {/* Center Full-Bleed Cartographic Map */}
            <div className="flex-1 relative min-w-0 flex flex-col">
              {/* Active Layer Strip */}
              <div className="px-4 py-1.5 border-b border-[var(--atlas-border)] bg-[var(--atlas-surface)]/85 backdrop-blur-sm flex items-center justify-between gap-2 flex-wrap z-10">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 ring-2 ring-[var(--atlas-gold)]/40"
                    style={{ backgroundColor: activeLayerMeta.accent }}
                  />
                  <span className="font-serif-display font-bold text-sm text-[var(--atlas-ink)] shrink-0">
                    {activeLayerMeta.label[lang]}
                  </span>
                  <span className="hidden lg:inline text-xs text-[var(--atlas-ink-subtle)] truncate min-w-0">
                    — {activeLayerMeta.description[lang]}
                  </span>
                </div>
                {divisionFilter && (
                  <button
                    onClick={() => setDivisionFilter(null)}
                    className="font-mono-data text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--atlas-accent)] text-white cursor-pointer"
                  >
                    {locDivision(divisionFilter, lang)} ×
                  </button>
                )}
              </div>

              <div className="flex-1 relative min-h-0">
                <UPMap
                  layer={layer}
                  lang={lang}
                  theme={theme}
                  selectedDistrictId={selectedDistrictId}
                  onSelectDistrict={(id) => setSelectedDistrictId(id)}
                  divisionFilter={divisionFilter}
                  subFilter={subFilter}
                  onSubFilterChange={setSubFilter}
                  masteryMap={masteryMap}
                  activeOverlays={activeOverlays}
                  onToggleOverlay={handleToggleOverlay}
                  spyglassEnabled={spyglassEnabled}
                  onToggleSpyglass={() => setSpyglassEnabled((v) => !v)}
                  spyglassLayer={spyglassLayer}
                  onSpyglassLayerChange={setSpyglassLayer}
                  flyToTarget={flyToTarget}
                />
              </div>
            </div>

            {/* Right Resizable District Dossier Drawer */}
            {selectedDistrict && (
              <div className="fixed inset-y-14 right-0 z-30 md:static md:inset-auto flex">
                <DistrictDrawer
                  district={selectedDistrict}
                  lang={lang}
                  activeLayer={layer}
                  spyglassLayer={spyglassEnabled ? spyglassLayer : undefined}
                  mastery={masteryMap[selectedDistrict.id]}
                  onSetMastery={handleSetMastery}
                  onClose={() => setSelectedDistrictId(null)}
                  onLaunchDistrictQuiz={handleLaunchDistrictQuiz}
                  matchingPyqCount={matchingPyqCount}
                />
              </div>
            )}
          </>
        )}

        {mode === 'gallery' && (
          <div className="flex-1 overflow-hidden">
            <VisualGalleryView
              lang={lang}
              onInspectOnMap={(id, l) => handleInspectOnMap(id, l, true)}
            />
          </div>
        )}

        {mode === 'drill' && (
          <div className="flex-1 overflow-hidden">
            <DrillArena
              lang={lang}
              theme={theme}
              masteryMap={masteryMap}
              onRecordResult={handleRecordDrillResult}
              onInspectOnMap={(id, l) => handleInspectOnMap(id, l, true)}
              initialSubMode={drillInitSubMode}
              initialDistrictFilter={drillInitDistrict}
              initialOnlyWeak={drillInitWeak}
            />
          </div>
        )}

        {mode === 'databank' && (
          <div className="flex-1 overflow-hidden">
            <DataBankView
              lang={lang}
              masteryMap={masteryMap}
              onInspectOnMap={(id, l) => handleInspectOnMap(id, l, true)}
            />
          </div>
        )}

        {mode === 'mastery' && (
          <div className="flex-1 overflow-hidden">
            <MasteryDashboard
              lang={lang}
              masteryMap={masteryMap}
              onResetMastery={handleResetMastery}
              onStartWeakDrill={handleStartWeakDrill}
              onInspectOnMap={(id, l) => handleInspectOnMap(id, l, true)}
              onInspectDivision={handleInspectDivision}
            />
          </div>
        )}
      </main>

      {/* === CTRL+K ROYAL OMNIBAR === */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        onSelectDistrict={(id, targetLayer) => handleInspectOnMap(id, targetLayer, true)}
        onSelectLayer={(l) => {
          setLayer(l);
          setSubFilter(null);
          setMode('explore');
        }}
        onToggleOverlay={(ov) => {
          handleToggleOverlay(ov);
          setMode('explore');
        }}
        onJumpToPyqDistrict={(id) => handleLaunchDistrictQuiz(id)}
      />
    </div>
  );
}
