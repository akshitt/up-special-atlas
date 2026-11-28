import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Circle,
  Crosshair,
  RotateCcw,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { DISTRICTS, DISTRICTS_BY_DIVISION } from '../data/districts';
import { ALL_DIVISIONS } from '../data/layers';
import { locDivision, locMastery } from '../utils/i18n';
import type { Language, LayerId, MasteryStats } from '../types';

interface MasteryDashboardProps {
  lang: Language;
  masteryMap: Record<string, MasteryStats>;
  onResetMastery: () => void;
  onStartWeakDrill: () => void;
  onInspectOnMap: (districtId: string, layer?: LayerId) => void;
  onInspectDivision: (division: string) => void;
}

export const MasteryDashboard: React.FC<MasteryDashboardProps> = ({
  lang,
  masteryMap,
  onResetMastery,
  onStartWeakDrill,
  onInspectOnMap,
  onInspectDivision,
}) => {
  const counts = { mastered: 0, learning: 0, weak: 0, unseen: 0 };
  let totalCorrect = 0;
  let totalWrong = 0;

  DISTRICTS.forEach((d) => {
    const stat = masteryMap[d.id];
    const lvl = stat?.level || 'unseen';
    counts[lvl]++;
    totalCorrect += stat?.correctCount || 0;
    totalWrong += stat?.wrongCount || 0;
  });

  const masteredPct = Math.round((counts.mastered / DISTRICTS.length) * 100);
  const accuracy =
    totalCorrect + totalWrong > 0
      ? Math.round((totalCorrect / (totalCorrect + totalWrong)) * 100)
      : 0;

  // Priority revision queue: Weak districts first, then high-PYQ unseen districts
  const priorityDistricts = [...DISTRICTS]
    .sort((a, b) => {
      const rank = { weak: 0, learning: 1, unseen: 2, mastered: 3 };
      const ra = rank[masteryMap[a.id]?.level || 'unseen'];
      const rb = rank[masteryMap[b.id]?.level || 'unseen'];
      if (ra !== rb) return ra - rb;
      return b.pyqHits - a.pyqHits;
    })
    .slice(0, 12);

  return (
    <div className="h-full overflow-y-auto px-4 sm:px-6 py-6 bg-[var(--atlas-bg)]">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Hero Stats */}
        <div className="rounded-2xl border border-[var(--atlas-border)] bg-[var(--atlas-surface)] p-5 sm:p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Circular Progress Ring */}
            <div className="relative w-20 h-20 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="var(--atlas-surface-2)"
                  strokeWidth="3.2"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="3.2"
                  strokeDasharray={`${masteredPct}, 100`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono-data text-lg font-bold text-[var(--atlas-ink)]">
                  {masteredPct}%
                </span>
              </div>
            </div>

            <div>
              <h2 className="font-serif-display text-2xl font-bold text-[var(--atlas-ink)]">
                {lang === 'en' ? '75-District PCS Mastery Tracker' : '७५ ज़िला पीसीएस दक्षता सूचक'}
              </h2>
              <p className="mt-1 text-xs text-[var(--atlas-ink-muted)] max-w-lg">
                {lang === 'en'
                  ? 'Your progress is saved locally in your browser. Mark districts inside the Atlas or practice Map Drills to fill your Mastery Heatmap.'
                  : 'आपकी तैयारी ब्राउज़र में स्वतः सहेजी जाती है। मानचित्र में स्थिति अंकित करें या मानचित्र अभ्यास खेलकर अपना दक्षता मानचित्र भरें।'}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <button
                  onClick={onStartWeakDrill}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--atlas-accent)] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  {lang === 'en' ? 'Drill Weak & Unseen Districts' : 'कमज़ोर एवं अपठित ज़िलों का अभ्यास'}
                </button>
                <button
                  onClick={() => onInspectOnMap('Lucknow', 'mastery')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] text-[var(--atlas-ink)] text-xs font-semibold hover:bg-[var(--atlas-surface-2)] cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                  {lang === 'en' ? 'Open Mastery Heatmap' : 'दक्षता मानचित्र खोलें'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end md:self-center">
            <div className="text-right">
              <div className="font-mono-data text-[10px] uppercase text-[var(--atlas-ink-subtle)]">
                {lang === 'en' ? 'Drill Accuracy' : 'अभ्यास सटीकता'}
              </div>
              <div className="font-mono-data text-2xl font-bold text-[var(--atlas-ink)]">
                {accuracy}%
              </div>
              <div className="font-mono-data text-[10px] text-[var(--atlas-ink-subtle)]">
                {totalCorrect} ✓ · {totalWrong} ✗
              </div>
            </div>
            <button
              onClick={onResetMastery}
              title={lang === 'en' ? 'Reset local progress' : 'स्थानीय प्रगति रीसेट करें'}
              className="p-2 rounded-lg border border-[var(--atlas-border)] text-[var(--atlas-ink-subtle)] hover:text-red-700 dark:hover:text-red-400 hover:border-red-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Status Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: { en: 'Mastered', hi: 'सिद्ध' }, val: counts.mastered, icon: <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />, bar: 'bg-emerald-600' },
            { label: { en: 'Learning', hi: 'अध्ययनरत' }, val: counts.learning, icon: <BookOpen className="w-4 h-4 text-amber-700 dark:text-amber-400" />, bar: 'bg-amber-600' },
            { label: { en: 'Weak / Revise', hi: 'कमज़ोर / दोहराएँ' }, val: counts.weak, icon: <AlertTriangle className="w-4 h-4 text-red-700 dark:text-red-400" />, bar: 'bg-red-600' },
            { label: { en: 'Unseen', hi: 'अपठित' }, val: counts.unseen, icon: <Circle className="w-4 h-4 text-stone-500 dark:text-stone-400" />, bar: 'bg-stone-500' },
          ].map((c) => (
            <div
              key={c.label.en}
              className="rounded-xl border border-[var(--atlas-border)] bg-[var(--atlas-surface)] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--atlas-ink-muted)]">{c.label[lang]}</span>
                {c.icon}
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-mono-data text-2xl font-bold text-[var(--atlas-ink)]">{c.val}</span>
                <span className="font-mono-data text-xs text-[var(--atlas-ink-subtle)]">/ 75</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-[var(--atlas-surface-2)] overflow-hidden">
                <div className={`h-full rounded-full ${c.bar}`} style={{ width: `${(c.val / 75) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Two Column: Priority Revision + 18 Divisions Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Priority Revision Queue */}
          <div className="lg:col-span-5 rounded-2xl border border-[var(--atlas-border)] bg-[var(--atlas-surface)] p-5">
            <h3 className="font-serif-display text-base font-bold text-[var(--atlas-ink)] mb-1">
              {lang === 'en' ? 'Priority Revision Queue' : 'प्राथमिक पुनरावृत्ति सूची'}
            </h3>
            <p className="text-xs text-[var(--atlas-ink-subtle)] mb-3.5">
              {lang === 'en'
                ? 'Weak & high-PYQ districts ranked first — click any to study on the map.'
                : 'कमज़ोर एवं सर्वाधिक परीक्षा-उपयोगी ज़िले शीर्ष पर हैं — मानचित्र पर देखने हेतु क्लिक करें।'}
            </p>
            <div className="space-y-2">
              {priorityDistricts.map((d) => {
                const lvl = masteryMap[d.id]?.level || 'unseen';
                return (
                  <button
                    key={d.id}
                    onClick={() => onInspectOnMap(d.id)}
                    className="w-full text-left p-2.5 rounded-xl border border-[var(--atlas-border)] hover:border-[var(--atlas-accent)] bg-[var(--atlas-bg)]/50 transition-all flex items-start justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[var(--atlas-ink)]">
                          {lang === 'en' ? d.name : d.hiName}
                        </span>
                        <span className="text-[10px] text-[var(--atlas-ink-subtle)]">
                          · {locDivision(d.division, lang)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--atlas-ink-muted)] truncate">
                        {d.pcsHighYield[lang]}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 font-mono-data text-[10px] uppercase px-1.5 py-0.5 rounded font-semibold border ${
                        lvl === 'weak'
                          ? 'bg-red-100 text-red-950 border-red-400/85 dark:bg-red-500/20 dark:text-red-200 dark:border-red-400/45'
                          : lvl === 'learning'
                          ? 'bg-amber-100 text-amber-950 border-amber-400/85 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45'
                          : lvl === 'mastered'
                          ? 'bg-emerald-100 text-emerald-950 border-emerald-400/85 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/45'
                          : 'bg-stone-200/90 text-stone-900 border-stone-400 dark:bg-stone-500/25 dark:text-stone-100 dark:border-stone-400/50'
                      }`}
                    >
                      {locMastery(lvl, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 18 Divisions Breakdown */}
          <div className="lg:col-span-7 rounded-2xl border border-[var(--atlas-border)] bg-[var(--atlas-surface)] p-5">
            <h3 className="font-serif-display text-base font-bold text-[var(--atlas-ink)] mb-1">
              {lang === 'en' ? 'Mastery by 18 Divisions' : '१८ मंडलों के अनुसार दक्षता'}
            </h3>
            <p className="text-xs text-[var(--atlas-ink-subtle)] mb-3.5">
              {lang === 'en'
                ? 'Click any Division to filter and focus on its districts on the Atlas map.'
                : 'किसी भी मंडल पर क्लिक करके उसके ज़िलों को मानचित्र पर पृथक रूप से देखें।'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ALL_DIVISIONS.map((div) => {
                const dists = DISTRICTS_BY_DIVISION[div] || [];
                const mastered = dists.filter((d) => masteryMap[d.id]?.level === 'mastered').length;
                const learning = dists.filter((d) => masteryMap[d.id]?.level === 'learning').length;
                const weak = dists.filter((d) => masteryMap[d.id]?.level === 'weak').length;
                return (
                  <button
                    key={div}
                    onClick={() => onInspectDivision(div)}
                    className="text-left p-3 rounded-xl border border-[var(--atlas-border)] hover:border-[var(--atlas-accent)] bg-[var(--atlas-bg)]/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--atlas-ink)] group-hover:text-[var(--atlas-accent)] inline-flex items-center gap-1">
                        {locDivision(div, lang)}
                        <MapPin className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                      </span>
                      <span className="font-mono-data text-[10px] text-[var(--atlas-ink-subtle)]">
                        {mastered}/{dists.length}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 rounded-full bg-[var(--atlas-surface-2)] overflow-hidden flex">
                      <div className="h-full bg-emerald-600" style={{ width: `${(mastered / dists.length) * 100}%` }} />
                      <div className="h-full bg-amber-600" style={{ width: `${(learning / dists.length) * 100}%` }} />
                      <div className="h-full bg-red-600" style={{ width: `${(weak / dists.length) * 100}%` }} />
                    </div>
                    <div className="mt-1.5 text-[10px] text-[var(--atlas-ink-subtle)] truncate">
                      {dists.map((d) => (lang === 'en' ? d.name : d.hiName)).join(', ')}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
