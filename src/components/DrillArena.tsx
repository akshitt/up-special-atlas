import React, { useState, useMemo, useEffect } from 'react';
import {
  Crosshair,
  FileQuestion,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Flame,
  Trophy,
  MapPin,
  Filter,
  GitCompareArrows,
} from 'lucide-react';
import { DISTRICTS, DISTRICTS_BY_ID } from '../data/districts';
import { LAYERS } from '../data/layers';
import { PYQ_QUESTIONS, MATCH_QUESTIONS, buildMapDrillPrompts } from '../data/pyqs';
import { getDistrictFamousPlaces, getDistrictLayerMedia } from '../data/mediaCatalog';
import { loc, locExamYear } from '../utils/i18n';
import { useResizableWidth } from '../utils/useResizableWidth';
import { ExpandablePhoto } from './ExpandablePhoto';
import { UPMap } from './UPMap';
import type { Language, LayerId, MasteryStats, Theme } from '../types';

interface DrillArenaProps {
  lang: Language;
  theme: Theme;
  masteryMap: Record<string, MasteryStats>;
  onRecordResult: (districtIds: string[], isCorrect: boolean) => void;
  onInspectOnMap: (districtId: string, layer?: LayerId) => void;
  initialSubMode?: 'map' | 'pyq' | 'match';
  initialDistrictFilter?: string | null;
  initialOnlyWeak?: boolean;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PAIR_BADGES = [
  { letter: { en: 'A', hi: 'अ' }, cls: 'bg-[#9E2A2B] text-white border-[#9E2A2B]' },
  { letter: { en: 'B', hi: 'ब' }, cls: 'bg-[#8A6114] text-white border-[#8A6114]' },
  { letter: { en: 'C', hi: 'स' }, cls: 'bg-[#1D6F8A] text-white border-[#1D6F8A]' },
  { letter: { en: 'D', hi: 'द' }, cls: 'bg-[#6D28D9] text-white border-[#6D28D9]' },
];

export const DrillArena: React.FC<DrillArenaProps> = ({
  lang,
  theme,
  masteryMap,
  onRecordResult,
  onInspectOnMap,
  initialSubMode = 'map',
  initialDistrictFilter = null,
  initialOnlyWeak = false,
}) => {
  const [subMode, setSubMode] = useState<'map' | 'pyq' | 'match'>(initialSubMode);
  const [layerFilter, setLayerFilter] = useState<string>(initialOnlyWeak ? 'weak' : 'all');
  const [districtFilter, setDistrictFilter] = useState<string | null>(initialDistrictFilter);

  // Default desktop sidebar width reduced by 25%: 400px -> 300px
  const {
    width: drillWidth,
    isDragging,
    startResize,
    resetWidth,
  } = useResizableWidth({
    storageKey: 'up_atlas_drill_rail_w_v1',
    defaultWidth: 300,
    minWidth: 240,
    maxWidth: 520,
    direction: 'left-rail',
  });

  useEffect(() => {
    setSubMode(initialSubMode);
  }, [initialSubMode]);

  useEffect(() => {
    if (initialDistrictFilter) {
      setDistrictFilter(initialDistrictFilter);
      setSubMode('pyq');
    }
  }, [initialDistrictFilter]);

  useEffect(() => {
    if (initialOnlyWeak) {
      setLayerFilter('weak');
      setSubMode('map');
    }
  }, [initialOnlyWeak]);

  // === SUBMODE 1: MAP DRILL STATE ===
  const allMapPrompts = useMemo(() => buildMapDrillPrompts(DISTRICTS), []);
  const [mapQueue, setMapQueue] = useState(() => shuffleArray(allMapPrompts));
  const [mapIdx, setMapIdx] = useState(0);
  const [mapFeedback, setMapFeedback] = useState<{
    clickedId: string;
    correctIds: string[];
    isCorrect: boolean;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [mapScore, setMapScore] = useState({ correct: 0, total: 0, streak: 0, bestStreak: 0 });

  useEffect(() => {
    let filtered = allMapPrompts;
    if (layerFilter === 'weak') {
      const weakFiltered = allMapPrompts.filter((p) =>
        p.targetDistrictIds.some((id) => {
          const lvl = masteryMap[id]?.level || 'unseen';
          return lvl === 'weak' || lvl === 'unseen';
        })
      );
      filtered = weakFiltered.length > 0 ? weakFiltered : allMapPrompts;
    } else if (layerFilter !== 'all') {
      filtered = allMapPrompts.filter((p) => p.layer === layerFilter);
    }
    setMapQueue(shuffleArray(filtered.length > 0 ? filtered : allMapPrompts));
    setMapIdx(0);
    setMapFeedback(null);
    setShowHint(false);
  }, [layerFilter, allMapPrompts]);

  const currentMapPrompt = mapQueue[mapIdx % Math.max(1, mapQueue.length)];

  const handleMapClick = (clickedId: string) => {
    if (!currentMapPrompt || mapFeedback) return;
    const isCorrect = currentMapPrompt.targetDistrictIds.includes(clickedId);
    setMapFeedback({
      clickedId,
      correctIds: currentMapPrompt.targetDistrictIds,
      isCorrect,
    });
    onRecordResult(currentMapPrompt.targetDistrictIds, isCorrect);
    setMapScore((prev) => {
      const nextStreak = isCorrect ? prev.streak + 1 : 0;
      return {
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1,
        streak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      };
    });
  };

  const handleNextMapPrompt = () => {
    setMapFeedback(null);
    setShowHint(false);
    setMapIdx((prev) => (prev + 1) % mapQueue.length);
  };

  // === SUBMODE 2: PYQ MCQ STATE ===
  const filteredPyqs = useMemo(() => {
    let list = PYQ_QUESTIONS;
    if (districtFilter) {
      list = list.filter((q) => q.districtIds.includes(districtFilter));
    } else if (layerFilter !== 'all' && layerFilter !== 'weak') {
      list = list.filter((q) => q.layer === layerFilter);
    }
    return list.length > 0 ? list : PYQ_QUESTIONS;
  }, [layerFilter, districtFilter]);

  const [pyqIdx, setPyqIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [pyqScore, setPyqScore] = useState({ correct: 0, total: 0, streak: 0 });

  useEffect(() => {
    setPyqIdx(0);
    setSelectedOption(null);
  }, [layerFilter, districtFilter]);

  const currentPyq = filteredPyqs[pyqIdx % Math.max(1, filteredPyqs.length)];

  const handleSelectOption = (idx: number) => {
    if (selectedOption !== null || !currentPyq) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentPyq.correctIndex;
    onRecordResult(currentPyq.districtIds.slice(0, 2), isCorrect);
    setPyqScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
      streak: isCorrect ? prev.streak + 1 : 0,
    }));
  };

  const handleNextPyq = () => {
    setSelectedOption(null);
    setPyqIdx((prev) => (prev + 1) % filteredPyqs.length);
  };

  // === SUBMODE 3: MATCH LIST-I & LIST-II MATRIX STATE ===
  const filteredMatches = useMemo(() => {
    let list = MATCH_QUESTIONS;
    if (layerFilter !== 'all' && layerFilter !== 'weak') {
      const sub = list.filter((m) => m.layer === layerFilter);
      if (sub.length > 0) list = sub;
    }
    return list;
  }, [layerFilter]);

  const [matchIdx, setMatchIdx] = useState(0);
  const [activeLeftIdx, setActiveLeftIdx] = useState<number | null>(0);
  const [userPairs, setUserPairs] = useState<Record<number, number>>({});
  const [matchSubmitted, setMatchSubmitted] = useState(false);
  const [matchScore, setMatchScore] = useState({ correct: 0, total: 0, streak: 0 });

  useEffect(() => {
    setMatchIdx(0);
    setUserPairs({});
    setMatchSubmitted(false);
    setActiveLeftIdx(0);
  }, [layerFilter]);

  const currentMatch = filteredMatches[matchIdx % Math.max(1, filteredMatches.length)];

  const shuffledRightOrder = useMemo(() => {
    if (!currentMatch) return [0, 1, 2, 3];
    const arr = shuffleArray([0, 1, 2, 3]);
    if (arr.every((v, i) => v === i)) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  }, [currentMatch]);

  const handleSelectRight = (rightOrigIdx: number) => {
    if (matchSubmitted) return;
    let targetLeft = activeLeftIdx;
    if (targetLeft === null) {
      const firstEmpty = [0, 1, 2, 3].find((i) => userPairs[i] === undefined);
      targetLeft = firstEmpty ?? 0;
    }

    setUserPairs((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(next)) {
        if (next[Number(k)] === rightOrigIdx) {
          delete next[Number(k)];
        }
      }
      next[targetLeft!] = rightOrigIdx;
      return next;
    });

    const nextUnmapped = [0, 1, 2, 3].find(
      (i) => i !== targetLeft && (userPairs[i] === undefined || userPairs[i] === rightOrigIdx)
    );
    setActiveLeftIdx(nextUnmapped ?? null);
  };

  const handleSubmitMatch = () => {
    if (!currentMatch || matchSubmitted || Object.keys(userPairs).length < 4) return;
    setMatchSubmitted(true);
    const allCorrect = [0, 1, 2, 3].every((i) => userPairs[i] === i);
    onRecordResult(
      currentMatch.pairs.map((p) => p.districtId),
      allCorrect
    );
    setMatchScore((prev) => ({
      correct: prev.correct + (allCorrect ? 1 : 0),
      total: prev.total + 1,
      streak: allCorrect ? prev.streak + 1 : 0,
    }));
  };

  const handleNextMatch = () => {
    setMatchSubmitted(false);
    setUserPairs({});
    setActiveLeftIdx(0);
    setMatchIdx((prev) => (prev + 1) % filteredMatches.length);
  };

  const filterChips = [
    { id: 'all', label: { en: 'All Topics', hi: 'सभी विषय' } },
    ...(subMode === 'map'
      ? [{ id: 'weak', label: { en: 'Weak / Unseen', hi: 'कमज़ोर / अपठित' } }]
      : []),
    ...LAYERS.filter((l) => l.id !== 'mastery').map((l) => ({
      id: l.id,
      label: l.shortLabel,
    })),
  ];

  const getLayerShort = (id: LayerId) => {
    const found = LAYERS.find((l) => l.id === id);
    return found ? found.shortLabel[lang] : loc(id, lang);
  };

  const activeScore =
    subMode === 'map' ? mapScore : subMode === 'pyq' ? pyqScore : matchScore;

  return (
    <div className="h-full flex flex-col overflow-hidden bg-[var(--atlas-bg)]">
      {/* Top Sub-Mode & Score Bar */}
      <div className="px-4 sm:px-6 py-3 border-b border-[var(--atlas-border)] bg-[var(--atlas-surface)] flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl p-1 bg-[var(--atlas-surface-2)] border border-[var(--atlas-border-strong)]/60">
          <button
            onClick={() => {
              setSubMode('map');
              setDistrictFilter(null);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              subMode === 'map'
                ? 'bg-[var(--atlas-surface)] text-[var(--atlas-ink)] shadow-xs border border-[var(--atlas-gold)]/45'
                : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5 text-[var(--atlas-accent)]" />
            {lang === 'en' ? 'Pin District (Map)' : 'ज़िला चिह्नित करें'}
          </button>
          <button
            onClick={() => setSubMode('pyq')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              subMode === 'pyq'
                ? 'bg-[var(--atlas-surface)] text-[var(--atlas-ink)] shadow-xs border border-[var(--atlas-gold)]/45'
                : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
            }`}
          >
            <FileQuestion className="w-3.5 h-3.5 text-[var(--atlas-accent)]" />
            {lang === 'en'
              ? `UPPSC PYQ (${PYQ_QUESTIONS.length})`
              : `विगत परीक्षा प्रश्न (${PYQ_QUESTIONS.length})`}
          </button>
          <button
            onClick={() => {
              setSubMode('match');
              setDistrictFilter(null);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              subMode === 'match'
                ? 'bg-[var(--atlas-surface)] text-[var(--atlas-ink)] shadow-xs border border-[var(--atlas-gold)]/45'
                : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
            }`}
          >
            <GitCompareArrows className="w-3.5 h-3.5 text-[var(--atlas-gold-ink)]" />
            {lang === 'en'
              ? `Match List-I & II (${MATCH_QUESTIONS.length})`
              : `सूची मिलान (${MATCH_QUESTIONS.length})`}
          </button>
        </div>

        {/* Live Session Stats */}
        <div className="flex items-center gap-3 text-xs font-mono-data">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--atlas-surface-2)] border border-[var(--atlas-border)]">
            <Trophy className="w-3.5 h-3.5 text-[var(--atlas-gold-ink)]" />
            <span className="font-semibold text-[var(--atlas-ink)]">
              {activeScore.correct}/{activeScore.total}
            </span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-100 border border-orange-400/85 text-orange-950 dark:bg-orange-500/20 dark:border-orange-400/45 dark:text-orange-200 font-semibold">
            <Flame className="w-3.5 h-3.5 text-orange-700 dark:text-orange-300" />
            <span>{activeScore.streak}</span>
          </div>
        </div>
      </div>

      {/* Topic Filter Strip */}
      <div className="px-4 sm:px-6 py-2 border-b border-[var(--atlas-border)] bg-[var(--atlas-bg)] flex items-center gap-1.5 overflow-x-auto">
        <Filter className="w-3.5 h-3.5 text-[var(--atlas-ink-subtle)] shrink-0 mr-1" />
        {districtFilter && (
          <button
            onClick={() => setDistrictFilter(null)}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--atlas-accent)] text-white cursor-pointer"
          >
            {lang === 'en' ? districtFilter : DISTRICTS_BY_ID[districtFilter]?.hiName || loc(districtFilter, 'hi')} ×
          </button>
        )}
        {filterChips.map((chip) => {
          const active = !districtFilter && layerFilter === chip.id;
          return (
            <button
              key={chip.id}
              onClick={() => {
                setDistrictFilter(null);
                setLayerFilter(chip.id);
              }}
              className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all cursor-pointer ${
                active
                  ? 'bg-[var(--atlas-ink)] text-[var(--atlas-surface)] border-[var(--atlas-ink)]'
                  : 'bg-[var(--atlas-surface)] text-[var(--atlas-ink-muted)] border-[var(--atlas-border)] hover:border-[var(--atlas-border-strong)]'
              }`}
            >
              {chip.label[lang]}
            </button>
          );
        })}
      </div>

      {/* === SUBMODE A: PIN THE DISTRICT MAP DRILL === */}
      {subMode === 'map' && currentMapPrompt && (
        <div
          style={{ '--drill-w': `${drillWidth}px` } as React.CSSProperties}
          className="flex-1 flex flex-col lg:flex-row overflow-hidden"
        >
          <div className="w-full lg:w-[var(--drill-w)] shrink-0 border-b lg:border-b-0 bg-[var(--atlas-surface)] p-4 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono-data text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-red-100 text-red-950 border border-red-300 dark:bg-[var(--atlas-accent-soft)] dark:text-[var(--atlas-accent)] dark:border-transparent font-bold">
                  {lang === 'en'
                    ? `${getLayerShort(currentMapPrompt.layer)} DRILL`
                    : `${getLayerShort(currentMapPrompt.layer)} अभ्यास`}
                </span>
                <span className="font-mono-data text-[11px] text-[var(--atlas-ink-subtle)]">
                  {lang === 'en' ? 'Q' : 'प्र.'} {(mapIdx % mapQueue.length) + 1} / {mapQueue.length}
                </span>
              </div>

              <h3 className="font-serif-display text-base sm:text-lg font-semibold text-[var(--atlas-ink)] leading-snug">
                {currentMapPrompt.prompt[lang]}
              </h3>

              <p className="mt-2 text-xs text-[var(--atlas-ink-subtle)]">
                {lang === 'en'
                  ? 'Click directly on the target district on the map of Uttar Pradesh.'
                  : 'उत्तर प्रदेश के मानचित्र पर सीधे सही ज़िले पर क्लिक करें।'}
              </p>

              {!mapFeedback && (
                <div className="mt-4">
                  {!showHint ? (
                    <button
                      onClick={() => setShowHint(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--atlas-border-strong)] bg-[var(--atlas-bg)] text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)] transition-colors cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      {lang === 'en' ? 'Need a Hint?' : 'संकेत देखें'}
                    </button>
                  ) : (
                    <div className="p-3 rounded-xl bg-amber-100 border border-amber-400/85 text-xs text-amber-950 dark:bg-amber-500/20 dark:border-amber-400/45 dark:text-amber-100">
                      <span className="font-bold">{lang === 'en' ? 'Hint: ' : 'संकेत: '}</span>
                      {currentMapPrompt.hint[lang]}
                    </div>
                  )}
                </div>
              )}

              {mapFeedback && (
                <div
                  className={`mt-4 p-3.5 rounded-xl border ${
                    mapFeedback.isCorrect
                      ? 'bg-emerald-100/85 border-emerald-400/85 dark:bg-emerald-500/15 dark:border-emerald-400/40'
                      : 'bg-red-100/85 border-red-400/85 dark:bg-red-500/15 dark:border-red-400/40'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    {mapFeedback.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-300 shrink-0" />
                        <span className="text-emerald-950 dark:text-emerald-200">
                          {lang === 'en' ? 'Spot On!' : 'बिल्कुल सही!'}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-700 dark:text-red-300 shrink-0" />
                        <span className="text-red-950 dark:text-red-200">
                          {lang === 'en'
                            ? `You clicked ${mapFeedback.clickedId}`
                            : `आपने ${DISTRICTS_BY_ID[mapFeedback.clickedId]?.hiName || loc(mapFeedback.clickedId, 'hi')} पर क्लिक किया`}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="mt-2 text-xs text-[var(--atlas-ink)]">
                    <span className="font-semibold text-[var(--atlas-ink-subtle)]">
                      {lang === 'en' ? 'Correct District: ' : 'सही ज़िला: '}
                    </span>
                    <span className="font-bold text-emerald-800 dark:text-emerald-300">
                      {mapFeedback.correctIds
                        .map((id) =>
                          lang === 'en' ? id : DISTRICTS_BY_ID[id]?.hiName || loc(id, 'hi')
                        )
                        .join(', ')}
                    </span>
                  </div>

                  <p className="mt-2 pt-2 border-t border-[var(--atlas-border)] text-xs leading-relaxed text-[var(--atlas-ink-muted)]">
                    {currentMapPrompt.fact[lang]}
                  </p>

                  {(() => {
                    const targetDist = DISTRICTS_BY_ID[mapFeedback.correctIds[0]];
                    if (!targetDist) return null;
                    const pics = [
                      ...getDistrictLayerMedia(targetDist, currentMapPrompt.layer).slice(0, 1),
                      ...getDistrictFamousPlaces(targetDist).slice(0, 1),
                    ];
                    return (
                      <div className="mt-2.5 flex flex-wrap gap-2 items-start">
                        {pics.map((p) => {
                          const cap = loc(p.label, lang);
                          return (
                            <ExpandablePhoto
                              key={`map-fb-${p.label}`}
                              src={p.src}
                              alt={cap}
                              caption={cap}
                              badge={p.tag ? loc(p.tag, lang) : undefined}
                              fallbackQuery={p.query}
                              size="sm"
                              lang={lang}
                            />
                          );
                        })}
                      </div>
                    );
                  })()}

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      onClick={handleNextMapPrompt}
                      className="flex-1 py-2 px-3 rounded-lg bg-[var(--atlas-ink)] text-[var(--atlas-surface)] text-xs font-semibold flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
                    >
                      {lang === 'en' ? 'Next District' : 'अगला प्रश्न'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onInspectOnMap(mapFeedback.correctIds[0], currentMapPrompt.layer)}
                      className="py-2 px-3 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] text-[var(--atlas-ink)] text-xs font-semibold hover:bg-[var(--atlas-surface-2)] cursor-pointer"
                    >
                      {lang === 'en' ? 'Full Card' : 'पूरा विवरण'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--atlas-border)] flex items-center justify-between text-xs text-[var(--atlas-ink-subtle)]">
              <span>
                {lang === 'en' ? 'Auto-updates Mastery Heatmap' : 'दक्षता मानचित्र स्वतः अद्यतन होता है'}
              </span>
              <button
                onClick={() => {
                  setMapQueue(shuffleArray(mapQueue));
                  setMapIdx(0);
                  setMapFeedback(null);
                  setShowHint(false);
                }}
                className="inline-flex items-center gap-1 font-semibold text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> {lang === 'en' ? 'Shuffle' : 'मिलाएँ'}
              </button>
            </div>
          </div>

          {/* Resizable Handle between Drill Sidebar & Map */}
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label={lang === 'en' ? 'Resize drill prompt sidebar' : 'अभ्यास पैनल की चौड़ाई बदलें'}
            onPointerDown={startResize}
            onDoubleClick={resetWidth}
            title={
              lang === 'en'
                ? 'Drag to resize · Double-click to reset'
                : 'चौड़ाई बदलने हेतु खींचें · रीसेट हेतु दो बार क्लिक करें'
            }
            className={`hidden lg:flex items-center justify-center w-2 shrink-0 cursor-col-resize border-r transition-colors select-none group bg-[var(--atlas-surface)] ${
              isDragging
                ? 'bg-[var(--atlas-gold)]/30 border-[var(--atlas-gold)]'
                : 'border-[var(--atlas-border)] hover:bg-[var(--atlas-gold)]/20'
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

          <div className="flex-1 min-h-[380px] relative">
            <UPMap
              layer={currentMapPrompt.layer}
              lang={lang}
              theme={theme}
              selectedDistrictId={null}
              onSelectDistrict={handleMapClick}
              divisionFilter={null}
              subFilter={null}
              onSubFilterChange={() => {}}
              masteryMap={masteryMap}
              drillMode={true}
              drillFeedback={mapFeedback}
              drillHintDistrictId={null}
            />
          </div>
        </div>
      )}

      {/* === SUBMODE B: UPPSC PCS PRELIMS PYQ RAPID-FIRE === */}
      {subMode === 'pyq' && currentPyq && (
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          <div className="max-w-2xl mx-auto">
            <div className="rounded-2xl border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[var(--atlas-border)] bg-[var(--atlas-surface-2)]/60 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="font-mono-data text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[var(--atlas-accent)] text-white">
                    {locExamYear(currentPyq.year, lang)}
                  </span>
                  <span className="font-mono-data text-[11px] uppercase px-2 py-0.5 rounded-md bg-[var(--atlas-surface)] border border-[var(--atlas-border)] text-[var(--atlas-ink-muted)]">
                    {getLayerShort(currentPyq.layer)}
                  </span>
                </div>
                <span className="font-mono-data text-xs text-[var(--atlas-ink-subtle)]">
                  {lang === 'en'
                    ? `Question ${(pyqIdx % filteredPyqs.length) + 1} of ${filteredPyqs.length}`
                    : `प्रश्न ${(pyqIdx % filteredPyqs.length) + 1} / ${filteredPyqs.length}`}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[var(--atlas-ink)] leading-relaxed">
                  {currentPyq.question[lang]}
                </h3>

                <div className="mt-5 space-y-2.5">
                  {currentPyq.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isAnswer = idx === currentPyq.correctIndex;
                    const revealed = selectedOption !== null;
                    const optionLetter = lang === 'en' ? String.fromCharCode(65 + idx) : ['अ', 'ब', 'स', 'द'][idx];

                    let cls =
                      'border-[var(--atlas-border)] bg-[var(--atlas-bg)]/60 hover:bg-[var(--atlas-surface-2)] text-[var(--atlas-ink)]';
                    if (revealed) {
                      if (isAnswer) {
                        cls =
                          'border-emerald-500 bg-emerald-100 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-200 ring-1 ring-emerald-500/40';
                      } else if (isPicked && !isAnswer) {
                        cls =
                          'border-red-500 bg-red-100 text-red-950 dark:bg-red-500/20 dark:text-red-200';
                      } else {
                        cls = 'border-[var(--atlas-border)] opacity-55 text-[var(--atlas-ink-muted)]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        disabled={revealed}
                        className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center gap-3 ${
                          revealed ? 'cursor-default' : 'cursor-pointer'
                        } ${cls}`}
                      >
                        <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center font-mono-data text-xs font-bold shrink-0">
                          {optionLetter}
                        </span>
                        <span className="text-sm font-medium flex-1">{opt[lang]}</span>
                        {revealed && isAnswer && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                        )}
                        {revealed && isPicked && !isAnswer && (
                          <XCircle className="w-4 h-4 text-red-700 dark:text-red-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-5 p-4 rounded-xl bg-[var(--atlas-surface-2)] border border-[var(--atlas-border-strong)]">
                    <div className="font-mono-data text-[10px] uppercase tracking-wider font-bold text-[var(--atlas-accent)] mb-1">
                      {lang === 'en' ? 'PCS Exam Explanation' : 'परीक्षा व्याख्या'}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--atlas-ink)]">
                      {currentPyq.explanation[lang]}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2 items-start">
                      {currentPyq.districtIds.slice(0, 3).map((dId) => {
                        const d = DISTRICTS_BY_ID[dId];
                        if (!d) return null;
                        const item =
                          getDistrictLayerMedia(d, currentPyq.layer)[0] ||
                          getDistrictFamousPlaces(d)[0];
                        if (!item) return null;
                        const cap = `${lang === 'en' ? d.name : d.hiName}: ${loc(item.label, lang)}`;
                        return (
                          <ExpandablePhoto
                            key={`pyq-pic-${dId}`}
                            src={item.src}
                            alt={cap}
                            caption={cap}
                            badge={item.tag ? loc(item.tag, lang) : undefined}
                            fallbackQuery={item.query}
                            size="sm"
                            lang={lang}
                          />
                        );
                      })}
                    </div>

                    <div className="mt-3 pt-3 border-t border-[var(--atlas-border)] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-[var(--atlas-ink-subtle)]">
                          {lang === 'en' ? 'Inspect on Map:' : 'मानचित्र पर देखें:'}
                        </span>
                        {currentPyq.districtIds.slice(0, 4).map((dId) => (
                          <button
                            key={dId}
                            onClick={() => onInspectOnMap(dId, currentPyq.layer)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--atlas-surface)] border border-[var(--atlas-border)] hover:border-[var(--atlas-gold)] text-[var(--atlas-ink)] cursor-pointer"
                          >
                            <MapPin className="w-3 h-3 text-[var(--atlas-accent)]" />
                            {lang === 'en' ? dId : DISTRICTS_BY_ID[dId]?.hiName || loc(dId, 'hi')}
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={handleNextPyq}
                        className="px-4 py-2 rounded-xl bg-[var(--atlas-ink)] text-[var(--atlas-surface)] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
                      >
                        {lang === 'en' ? 'Next PYQ' : 'अगला प्रश्न'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* === SUBMODE C: MATCH LIST-I & LIST-II (4x4 UPPSC MATRIX) === */}
      {subMode === 'match' && currentMatch && (
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] shadow-sm overflow-hidden">
              {/* Header */}
              <div className="px-6 py-4 border-b border-[var(--atlas-border)] bg-[var(--atlas-surface-2)]/60 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="font-mono-data text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#8A6114] text-white dark:bg-[var(--atlas-gold)] dark:text-[#1E1610]">
                    {locExamYear(currentMatch.year, lang)}
                  </span>
                  <span className="font-mono-data text-[11px] uppercase px-2 py-0.5 rounded-md bg-[var(--atlas-surface)] border border-[var(--atlas-border)] text-[var(--atlas-ink-muted)]">
                    {getLayerShort(currentMatch.layer)}
                  </span>
                </div>
                <span className="font-mono-data text-xs text-[var(--atlas-ink-subtle)]">
                  {lang === 'en'
                    ? `Set ${(matchIdx % filteredMatches.length) + 1} of ${filteredMatches.length}`
                    : `सेट ${(matchIdx % filteredMatches.length) + 1} / ${filteredMatches.length}`}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[var(--atlas-ink)]">
                  {currentMatch.title[lang]}
                </h3>
                <p className="mt-1 text-xs text-[var(--atlas-ink-subtle)]">
                  {lang === 'en'
                    ? 'Select an item from List-I (A–D), then click its matching item in List-II (1–4).'
                    : 'सूची-१ (अ–द) में से एक मद चुनें तथा सूची-२ (१–४) में उसके सही युग्म पर क्लिक करें।'}
                </p>

                {/* 2-Column 4x4 Interactive Pairing Grid */}
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* List-I */}
                  <div className="space-y-2.5">
                    <div className="font-mono-data text-[10px] uppercase tracking-wider font-bold text-[var(--atlas-gold-ink)] px-1">
                      {currentMatch.listALabel[lang]}
                    </div>
                    {currentMatch.pairs.map((pair, leftIdx) => {
                      const isActive = !matchSubmitted && activeLeftIdx === leftIdx;
                      const assignedRightOrig = userPairs[leftIdx];
                      const isPairCorrect = matchSubmitted && assignedRightOrig === leftIdx;
                      const isPairWrong = matchSubmitted && assignedRightOrig !== leftIdx;
                      const badge = PAIR_BADGES[leftIdx];

                      return (
                        <button
                          key={leftIdx}
                          onClick={() => !matchSubmitted && setActiveLeftIdx(leftIdx)}
                          disabled={matchSubmitted}
                          className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3 ${
                            matchSubmitted
                              ? isPairCorrect
                                ? 'border-emerald-500 bg-emerald-100/80 dark:bg-emerald-500/15'
                                : 'border-red-500 bg-red-100/80 dark:bg-red-500/15'
                              : isActive
                              ? 'border-[var(--atlas-gold)] bg-[var(--atlas-gold-soft)] ring-2 ring-[var(--atlas-gold)]/30 cursor-pointer'
                              : 'border-[var(--atlas-border)] bg-[var(--atlas-bg)]/60 hover:border-[var(--atlas-border-strong)] cursor-pointer'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg font-mono-data text-xs font-bold flex items-center justify-center shrink-0 border ${badge.cls}`}
                          >
                            {badge.letter[lang]}
                          </span>
                          <span className="text-sm font-semibold text-[var(--atlas-ink)] flex-1">
                            {pair.left[lang]}
                          </span>
                          {assignedRightOrig !== undefined && !matchSubmitted && (
                            <span className="font-mono-data text-[10px] px-2 py-0.5 rounded bg-[var(--atlas-surface)] border border-[var(--atlas-border-strong)] text-[var(--atlas-ink-muted)]">
                              → {shuffledRightOrder.indexOf(assignedRightOrig) + 1}
                            </span>
                          )}
                          {matchSubmitted && isPairCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                          )}
                          {matchSubmitted && isPairWrong && (
                            <span className="font-mono-data text-[10px] font-bold text-red-900 dark:text-red-200">
                              ✓ {pair.right[lang]}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* List-II */}
                  <div className="space-y-2.5">
                    <div className="font-mono-data text-[10px] uppercase tracking-wider font-bold text-[var(--atlas-accent)] px-1">
                      {currentMatch.listBLabel[lang]}
                    </div>
                    {shuffledRightOrder.map((origIdx, displayPos) => {
                      const rightPair = currentMatch.pairs[origIdx];
                      const linkedLeftStr = Object.entries(userPairs).find(
                        ([, rVal]) => rVal === origIdx
                      )?.[0];
                      const linkedLeftIdx = linkedLeftStr !== undefined ? Number(linkedLeftStr) : null;
                      const linkedBadge = linkedLeftIdx !== null ? PAIR_BADGES[linkedLeftIdx] : null;

                      return (
                        <button
                          key={origIdx}
                          onClick={() => handleSelectRight(origIdx)}
                          disabled={matchSubmitted}
                          className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center gap-3 ${
                            matchSubmitted
                              ? linkedLeftIdx === origIdx
                                ? 'border-emerald-500 bg-emerald-100/80 dark:bg-emerald-500/15'
                                : 'border-[var(--atlas-border)] bg-[var(--atlas-bg)]/40 opacity-85'
                              : linkedBadge
                              ? 'border-[var(--atlas-border-strong)] bg-[var(--atlas-surface-2)] cursor-pointer'
                              : 'border-[var(--atlas-border)] bg-[var(--atlas-bg)]/60 hover:border-[var(--atlas-gold)] cursor-pointer'
                          }`}
                        >
                          <span className="w-7 h-7 rounded-lg font-mono-data text-xs font-bold flex items-center justify-center shrink-0 border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] text-[var(--atlas-ink-muted)]">
                            {displayPos + 1}
                          </span>
                          <span className="text-sm font-semibold text-[var(--atlas-ink)] flex-1">
                            {rightPair.right[lang]}
                          </span>
                          {linkedBadge && (
                            <span
                              className={`px-2 py-0.5 rounded-md font-mono-data text-[11px] font-bold border ${linkedBadge.cls}`}
                            >
                              {linkedBadge.letter[lang]}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit / Reset Controls */}
                {!matchSubmitted ? (
                  <div className="mt-5 flex items-center justify-between gap-3 flex-wrap">
                    <button
                      onClick={() => {
                        setUserPairs({});
                        setActiveLeftIdx(0);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--atlas-border)] text-xs font-semibold text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      {lang === 'en' ? 'Clear Pairs' : 'युग्म हटाएँ'}
                    </button>
                    <button
                      onClick={handleSubmitMatch}
                      disabled={Object.keys(userPairs).length < 4}
                      className="px-5 py-2.5 rounded-xl bg-[var(--atlas-accent)] text-white text-xs font-bold disabled:opacity-40 hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      {lang === 'en'
                        ? `Verify 4×4 Match (${Object.keys(userPairs).length}/4)`
                        : `४×४ मिलान जाँचें (${Object.keys(userPairs).length}/४)`}
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 p-4 rounded-xl bg-[var(--atlas-surface-2)] border border-[var(--atlas-border-strong)]">
                    <div className="flex items-center gap-2 mb-1.5">
                      {[0, 1, 2, 3].every((i) => userPairs[i] === i) ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                          <CheckCircle2 className="w-4 h-4" />
                          {lang === 'en' ? '4/4 Perfect UPPSC Match!' : '४/४ पूर्णतः सही मिलान!'}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-800 dark:text-red-300">
                          <XCircle className="w-4 h-4" />
                          {lang === 'en'
                            ? `${[0, 1, 2, 3].filter((i) => userPairs[i] === i).length}/4 Matched — Review pairs above`
                            : `${[0, 1, 2, 3].filter((i) => userPairs[i] === i).length}/४ सही — ऊपर सही मिलान देखें`}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--atlas-ink)]">
                      {currentMatch.explanation[lang]}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2 items-start">
                      {currentMatch.pairs.map((p) => {
                        const d = DISTRICTS_BY_ID[p.districtId];
                        if (!d) return null;
                        const item =
                          getDistrictLayerMedia(d, currentMatch.layer)[0] ||
                          getDistrictFamousPlaces(d)[0];
                        if (!item) return null;
                        const cap = `${lang === 'en' ? d.name : d.hiName}: ${p.left[lang]}`;
                        return (
                          <ExpandablePhoto
                            key={`match-pic-${p.districtId}`}
                            src={item.src}
                            alt={cap}
                            caption={cap}
                            badge={item.tag ? loc(item.tag, lang) : undefined}
                            fallbackQuery={item.query}
                            size="sm"
                            lang={lang}
                          />
                        );
                      })}
                    </div>
                    <div className="mt-3 pt-3 border-t border-[var(--atlas-border)] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-[var(--atlas-ink-subtle)]">
                          {lang === 'en' ? 'Inspect on Map:' : 'मानचित्र पर देखें:'}
                        </span>
                        {currentMatch.pairs.map((p) => (
                          <button
                            key={p.districtId}
                            onClick={() => onInspectOnMap(p.districtId, currentMatch.layer)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--atlas-surface)] border border-[var(--atlas-border)] hover:border-[var(--atlas-gold)] text-[var(--atlas-ink)] cursor-pointer"
                          >
                            <MapPin className="w-3 h-3 text-[var(--atlas-accent)]" />
                            {lang === 'en'
                              ? p.districtId
                              : DISTRICTS_BY_ID[p.districtId]?.hiName || loc(p.districtId, 'hi')}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={handleNextMatch}
                        className="px-4 py-2 rounded-xl bg-[var(--atlas-ink)] text-[var(--atlas-surface)] text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
                      >
                        {lang === 'en' ? 'Next Match Set' : 'अगला मिलान सेट'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
