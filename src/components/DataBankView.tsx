import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Printer,
  MapPin,
  Table2,
  BookMarked,
  ArrowUpDown,
} from 'lucide-react';
import { DISTRICTS } from '../data/districts';
import { ALL_DIVISIONS, UP_EXTREMES_CHEATSHEET } from '../data/layers';
import { getDistrictFamousPlaces, getDistrictLayerMedia } from '../data/mediaCatalog';
import { loc, locDialect, locDivision, locDivisionShort } from '../utils/i18n';
import { ExpandablePhoto } from './ExpandablePhoto';
import type { Language, LayerId, MasteryStats } from '../types';

interface DataBankViewProps {
  lang: Language;
  masteryMap: Record<string, MasteryStats>;
  onInspectOnMap: (districtId: string, layer?: LayerId) => void;
}

export const DataBankView: React.FC<DataBankViewProps> = ({
  lang,
  masteryMap,
  onInspectOnMap,
}) => {
  const [tab, setTab] = useState<'table' | 'cheatsheet'>('table');
  const [query, setQuery] = useState('');
  const [division, setDivision] = useState<string>('all');
  const [quickFilter, setQuickFilter] = useState<string>('all');
  const [sortAsc, setSortAsc] = useState(true);

  const filteredDistricts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISTRICTS.filter((d) => {
      if (division !== 'all' && d.division !== division) return false;
      if (quickFilter === 'odoc' && !d.odoc.isIconicCluster) return false;
      if (quickFilter === 'defence' && !d.industry.isDefenceNode) return false;
      if (
        quickFilter === 'culture' &&
        !d.cultureProfile.isCulturalHub &&
        d.cultureProfile.gharanas.length === 0
      )
        return false;
      if (quickFilter === 'revolt' && !d.heritage.revolt1857) return false;
      if (quickFilter === 'gi' && d.giTags.length === 0) return false;
      if (quickFilter === 'ramsar' && d.ramsar.length === 0) return false;
      if (quickFilter === 'wildlife' && d.wildlife.length === 0) return false;
      if (quickFilter === 'nepal' && !d.borders.includes('Nepal')) return false;
      if (quickFilter === 'hq' && !d.hq) return false;
      if (quickFilter === 'weak' && (masteryMap[d.id]?.level || 'unseen') !== 'weak') return false;

      if (!q) return true;
      const haystack = [
        d.name,
        d.hiName,
        d.hq || '',
        d.hq ? loc(d.hq, 'hi') : '',
        d.division,
        loc(d.division, 'hi'),
        d.region,
        d.odop.product,
        d.odop.hiProduct,
        d.odoc.dish,
        d.odoc.hiDish,
        (d.odoc.secondaryDishes || []).join(' '),
        d.industry.parks.join(' '),
        d.industry.psus.join(' '),
        d.industry.expressways.join(' '),
        d.industry.intlAirport || '',
        d.industry.isDefenceNode ? 'defence corridor updic रक्षा गलियारा' : '',
        d.cultureProfile.dialect,
        d.cultureProfile.gharanas.join(' '),
        d.cultureProfile.folkArts.join(' '),
        d.cultureProfile.sahitya.join(' '),
        d.heritage.revolt1857 || '',
        d.giTags.join(' '),
        d.giTags.map((g) => loc(g, 'hi')).join(' '),
        d.ramsar.map((r) => r.name).join(' '),
        d.wildlife.map((w) => w.name).join(' '),
        d.borders.join(' '),
        d.rivers.rivers.join(' '),
        d.rivers.damsLakes.join(' '),
        d.minerals.minerals.join(' '),
        d.minerals.institutes.join(' '),
        d.heritage.sites.join(' '),
        d.heritage.fairs.join(' '),
        d.census.extremes.join(' '),
        d.census.tribes.join(' '),
        d.pcsHighYield.en,
        d.pcsHighYield.hi,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }).sort((a, b) =>
      sortAsc
        ? (lang === 'en' ? a.name.localeCompare(b.name) : a.hiName.localeCompare(b.hiName))
        : lang === 'en'
        ? b.name.localeCompare(a.name)
        : b.hiName.localeCompare(a.hiName)
    );
  }, [query, division, quickFilter, sortAsc, masteryMap, lang]);

  const handleExportCsv = () => {
    const headers =
      lang === 'en'
        ? [
            'District',
            'HQ (if diff)',
            'Division',
            'Dialect',
            'ODOP',
            'ODOC 2026 Cuisine',
            'Industry / Defence / Parks',
            'Culture / Gharanas / Folk / 1857',
            'GI Tags',
            'Ramsar & Wildlife',
            'Borders',
            'PCS High-Yield Summary',
          ]
        : [
            'ज़िला',
            'मुख्यालय',
            'मंडल',
            'बोली',
            'ओडीओपी उत्पाद',
            'एक ज़िला व्यंजन २०२६',
            'उद्योग एवं गलियारे',
            'संस्कृति, घराने एवं १८५७',
            'जीआई टैग',
            'रामसर एवं वन्यजीव',
            'सीमावर्ती क्षेत्र',
            'पीसीएस सारांश',
          ];

    const escapeCsv = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const rows = filteredDistricts.map((d) => {
      const distName = lang === 'en' ? d.name : d.hiName;
      const hqName = lang === 'en' ? d.hq || d.name : d.hq ? loc(d.hq, 'hi') : d.hiName;
      return [
        distName,
        hqName,
        locDivisionShort(d.division, lang),
        locDialect(d.cultureProfile.dialect, lang),
        lang === 'en' ? d.odop.product : d.odop.hiProduct,
        lang === 'en'
          ? `${d.odoc.dish}${d.odoc.giFood ? ' [GI]' : ''}`
          : `${d.odoc.hiDish}${d.odoc.giFood ? ' [जीआई]' : ''}`,
        [
          d.industry.isDefenceNode ? (lang === 'en' ? 'UPDIC Defence Node' : 'यूपीडीआईसी रक्षा नोड') : '',
          d.industry.intlAirport ? loc(d.industry.intlAirport, lang) : '',
          ...d.industry.parks.map((p) => loc(p, lang)),
          ...d.industry.psus.map((p) => loc(p, lang)),
        ]
          .filter(Boolean)
          .join('; '),
        [
          ...d.cultureProfile.gharanas.map((g) => loc(g, lang)),
          ...d.cultureProfile.folkArts.map((f) => loc(f, lang)),
          ...d.cultureProfile.sahitya.map((s) => loc(s, lang)),
          d.heritage.revolt1857 ? loc(d.heritage.revolt1857, lang) : '',
        ]
          .filter(Boolean)
          .join('; '),
        d.giTags.map((g) => loc(g, lang)).join('; '),
        [
          ...d.ramsar.map((r) => `${loc(r.name, lang)} (${r.year})`),
          ...d.wildlife.map((w) => loc(w.name, lang)),
        ].join('; '),
        d.borders.length
          ? d.borders.map((b) => loc(b, lang)).join('; ')
          : lang === 'en'
          ? 'Interior'
          : 'आंतरिक ज़िला',
        d.pcsHighYield[lang],
      ]
        .map(escapeCsv)
        .join(',');
    });
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `up-special-atlas-${filteredDistricts.length}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const quickFilters = [
    { id: 'all', label: { en: 'All (75)', hi: 'सभी (७५)' } },
    { id: 'odoc', label: { en: 'ODOC Iconic', hi: 'प्रमुख व्यंजन' } },
    { id: 'defence', label: { en: 'Defence (6)', hi: 'रक्षा (६)' } },
    { id: 'culture', label: { en: 'Culture / Gharana', hi: 'संस्कृति / घराने' } },
    { id: 'revolt', label: { en: '1857 Revolt', hi: '१८५७ क्रांति' } },
    { id: 'gi', label: { en: 'GI Tags', hi: 'जीआई टैग' } },
    { id: 'ramsar', label: { en: 'Ramsar', hi: 'रामसर' } },
    { id: 'wildlife', label: { en: 'Wildlife', hi: 'वन्यजीव' } },
    { id: 'nepal', label: { en: 'Nepal (7)', hi: 'नेपाल (७)' } },
    { id: 'hq', label: { en: 'Diff HQ', hi: 'भिन्न मुख्यालय' } },
    { id: 'weak', label: { en: 'Weak Only', hi: 'केवल कमज़ोर' } },
  ];

  return (
    <div className="h-full flex flex-col overflow-hidden bg-[var(--atlas-bg)]">
      {/* Header Bar */}
      <div className="px-4 sm:px-6 py-3 border-b border-[var(--atlas-border)] bg-[var(--atlas-surface)] flex flex-wrap items-center justify-between gap-3 no-print">
        <div className="inline-flex rounded-xl p-1 bg-[var(--atlas-surface-2)] border border-[var(--atlas-border-strong)]/60">
          <button
            onClick={() => setTab('table')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              tab === 'table'
                ? 'bg-[var(--atlas-surface)] text-[var(--atlas-ink)] shadow-xs border border-[var(--atlas-gold)]/45'
                : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
            }`}
          >
            <Table2 className="w-3.5 h-3.5 text-[var(--atlas-accent)]" />
            {lang === 'en' ? '75-District Master Table' : '७५ ज़िला मुख्य तालिका'}
          </button>
          <button
            onClick={() => setTab('cheatsheet')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              tab === 'cheatsheet'
                ? 'bg-[var(--atlas-surface)] text-[var(--atlas-ink)] shadow-xs border border-[var(--atlas-gold)]/45'
                : 'text-[var(--atlas-ink-muted)] hover:text-[var(--atlas-ink)]'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5 text-[var(--atlas-gold-ink)]" />
            {lang === 'en' ? 'PCS Superlatives & Cheat-Sheet' : 'पीसीएस शीर्ष तथ्य सारिणी'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {tab === 'table' && (
            <button
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] hover:bg-[var(--atlas-surface-2)] text-[var(--atlas-ink)] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[var(--atlas-gold-ink)]" />
              {lang === 'en' ? `CSV (${filteredDistricts.length})` : `सीएसवी (${filteredDistricts.length})`}
            </button>
          )}
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--atlas-ink)] text-[var(--atlas-surface)] hover:opacity-90 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            {lang === 'en' ? 'Print Sheet' : 'प्रिंट करें'}
          </button>
        </div>
      </div>

      {tab === 'table' ? (
        <>
          {/* Search & Filters */}
          <div className="px-4 sm:px-6 py-3 border-b border-[var(--atlas-border)] bg-[var(--atlas-bg)] flex flex-wrap items-center gap-2.5 no-print">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--atlas-ink-subtle)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Search district, ODOP, ODOC dish, PSU, gharana, 1857, Ramsar...'
                    : 'ज़िला, उत्पाद, व्यंजन, उपक्रम, घराने, १८५७ या रामसर खोजें...'
                }
                className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] text-xs text-[var(--atlas-ink)] placeholder:text-[var(--atlas-ink-subtle)] focus:outline-none focus:border-[var(--atlas-gold)]"
              />
            </div>

            <select
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-surface)] text-xs font-medium text-[var(--atlas-ink)] cursor-pointer"
            >
              <option value="all">{lang === 'en' ? 'All 18 Divisions' : 'सभी १८ मंडल'}</option>
              {ALL_DIVISIONS.map((div) => (
                <option key={div} value={div}>
                  {locDivision(div, lang)}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-1">
              {quickFilters.map((qf) => (
                <button
                  key={qf.id}
                  onClick={() => setQuickFilter(qf.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                    quickFilter === qf.id
                      ? 'bg-[var(--atlas-accent)] text-white border-[var(--atlas-accent)]'
                      : 'bg-[var(--atlas-surface)] text-[var(--atlas-ink-muted)] border-[var(--atlas-border)] hover:border-[var(--atlas-border-strong)]'
                  }`}
                >
                  {qf.label[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Data Table */}
          <div className="flex-1 overflow-auto px-4 sm:px-6 py-4">
            <div className="rounded-xl border border-[var(--atlas-border-strong)]/70 bg-[var(--atlas-surface)] overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--atlas-border)] bg-[var(--atlas-surface-2)]/80 font-mono-data text-[10px] uppercase tracking-wider text-[var(--atlas-ink-muted)]">
                    <th className="py-2.5 px-3.5">
                      <button
                        onClick={() => setSortAsc((v) => !v)}
                        className="inline-flex items-center gap-1 hover:text-[var(--atlas-ink)] cursor-pointer"
                      >
                        {lang === 'en' ? 'District' : 'ज़िला'} <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Visuals (4×)' : 'चित्र (४×)'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Division / Dialect' : 'मंडल / बोली'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'ODOP & ODOC 2026' : 'उत्पाद एवं व्यंजन'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Industry & Corridors' : 'उद्योग एवं गलियारे'}</th>
                    <th className="py-2.5 px-3">{lang === 'en' ? 'Culture / 1857 / Eco' : 'संस्कृति / १८५७ / पर्यावरण'}</th>
                    <th className="py-2.5 px-3.5">{lang === 'en' ? 'PCS High-Yield Capsule' : 'पीसीएस मुख्य सारांश'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--atlas-border)] text-xs">
                  {filteredDistricts.map((d) => {
                    const lvl = masteryMap[d.id]?.level || 'unseen';
                    const dotColor =
                      lvl === 'mastered'
                        ? 'bg-emerald-600'
                        : lvl === 'learning'
                        ? 'bg-amber-600'
                        : lvl === 'weak'
                        ? 'bg-red-600'
                        : 'bg-stone-400 dark:bg-slate-600';
                    const distName = lang === 'en' ? d.name : d.hiName;
                    return (
                      <tr
                        key={d.id}
                        onClick={() => onInspectOnMap(d.id)}
                        className="hover:bg-[var(--atlas-surface-2)]/55 transition-colors cursor-pointer group"
                      >
                        <td className="py-2.5 px-3.5 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} title={lvl} />
                            <div className="font-semibold text-[var(--atlas-ink)] group-hover:text-[var(--atlas-accent)] flex items-center gap-1">
                              {distName}
                              <MapPin className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-3">
                          <div className="flex items-center gap-1.5">
                            {(() => {
                              const place = getDistrictFamousPlaces(d)[0];
                              const foodOrCraft =
                                (d.odoc.isIconicCluster
                                  ? getDistrictLayerMedia(d, 'odoc')[0]
                                  : getDistrictLayerMedia(d, 'odop')[0]) ||
                                getDistrictLayerMedia(d, 'odop')[0];
                              return (
                                <>
                                  {place && (
                                    <ExpandablePhoto
                                      src={place.src}
                                      alt={loc(place.label, lang)}
                                      caption={loc(place.label, lang)}
                                      fallbackQuery={place.query}
                                      size="xs"
                                      lang={lang}
                                    />
                                  )}
                                  {foodOrCraft && (
                                    <ExpandablePhoto
                                      src={foodOrCraft.src}
                                      alt={loc(foodOrCraft.label, lang)}
                                      caption={loc(foodOrCraft.label, lang)}
                                      fallbackQuery={foodOrCraft.query}
                                      size="xs"
                                      lang={lang}
                                    />
                                  )}
                                </>
                              );
                            })()}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          <div className="font-medium text-[var(--atlas-ink)]">
                            {locDivisionShort(d.division, lang)}
                          </div>
                          <div className="text-[10px] text-[var(--atlas-ink-subtle)]">
                            {locDialect(d.cultureProfile.dialect, lang)}
                          </div>
                          {d.hq && (
                            <span className="inline-block mt-0.5 font-mono-data text-[10px] px-1.5 py-0.2 rounded bg-amber-100 text-amber-950 border border-amber-400/80 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45 font-semibold">
                              {lang === 'en' ? `HQ: ${d.hq}` : `मुख्यालय: ${loc(d.hq, 'hi')}`}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 max-w-[205px]">
                          <div className="font-semibold text-[var(--atlas-ink)]">
                            {lang === 'en' ? d.odop.product : d.odop.hiProduct}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-1">
                            <span
                              className={`px-1.5 py-0.5 rounded text-[10px] font-medium border ${
                                d.odoc.isIconicCluster
                                  ? 'bg-orange-100 text-orange-950 border-orange-400/80 dark:bg-orange-500/20 dark:text-orange-200 dark:border-orange-400/45'
                                  : 'bg-[var(--atlas-surface-2)] text-[var(--atlas-ink-muted)] border-[var(--atlas-border)]'
                              }`}
                            >
                              {lang === 'en'
                                ? `ODOC: ${d.odoc.dish}`
                                : `व्यंजन: ${d.odoc.hiDish}`}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3 max-w-[205px]">
                          <div className="flex flex-wrap gap-1">
                            {d.industry.isDefenceNode && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#9E2A2B] text-[#F5D061]">
                                {lang === 'en' ? 'UPDIC Node' : 'रक्षा नोड'}
                              </span>
                            )}
                            {d.industry.intlAirport && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-950 border border-amber-400/80 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/45">
                                {lang === 'en' ? 'Intl Airport' : 'अंतरराष्ट्रीय हवाई अड्डा'}
                              </span>
                            )}
                            {d.industry.parks.slice(0, 1).map((p) => (
                              <span
                                key={p}
                                className="px-1.5 py-0.5 rounded text-[10px] bg-sky-100 text-sky-950 border border-sky-300/80 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/45"
                              >
                                {loc(p.split(' (')[0], lang)}
                              </span>
                            ))}
                            {d.industry.psus.slice(0, 1).map((p) => (
                              <span
                                key={p}
                                className="px-1.5 py-0.5 rounded text-[10px] bg-stone-200/80 text-stone-900 border border-stone-300 dark:bg-slate-700/60 dark:text-slate-200 dark:border-slate-600"
                              >
                                {loc(p.split(' (')[0], lang)}
                              </span>
                            ))}
                            {!d.industry.isDefenceNode &&
                              !d.industry.intlAirport &&
                              d.industry.parks.length === 0 &&
                              d.industry.psus.length === 0 && (
                                <span className="text-[var(--atlas-ink-subtle)]">—</span>
                              )}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 max-w-[220px]">
                          <div className="flex flex-wrap gap-1">
                            {d.cultureProfile.gharanas.slice(0, 1).map((g) => (
                              <span
                                key={g}
                                className="px-1.5 py-0.5 rounded text-[10px] bg-fuchsia-100 text-fuchsia-950 border border-fuchsia-300/80 dark:bg-fuchsia-500/20 dark:text-fuchsia-200 dark:border-fuchsia-400/45 font-medium"
                              >
                                {loc(g.split(' (')[0], lang)}
                              </span>
                            ))}
                            {d.heritage.revolt1857 && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] bg-red-100 text-red-950 border border-red-300/80 dark:bg-red-500/20 dark:text-red-200 dark:border-red-400/45 font-medium">
                                {lang === 'en' ? '1857: ' : '१८५७: '}
                                {loc(d.heritage.revolt1857.split(' (')[0], lang)}
                              </span>
                            )}
                            {d.ramsar.map((r) => (
                              <span
                                key={r.name}
                                className="px-1.5 py-0.5 rounded text-[10px] bg-sky-100 text-sky-950 border border-sky-300/80 dark:bg-sky-500/20 dark:text-sky-200 dark:border-sky-400/45 font-semibold"
                              >
                                {lang === 'en' ? 'Ramsar: ' : 'रामसर: '}
                                {loc(r.name.split(' (')[0], lang)}
                              </span>
                            ))}
                            {d.wildlife.slice(0, 1).map((w) => (
                              <span
                                key={w.name}
                                className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-950 border border-emerald-300/80 dark:bg-emerald-500/20 dark:text-emerald-200 dark:border-emerald-400/45 font-medium"
                              >
                                {loc(w.name.split(' (')[0], lang)}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-2.5 px-3.5 max-w-[280px] text-[var(--atlas-ink-muted)] leading-snug">
                          {d.pcsHighYield[lang]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* PCS Superlatives & Static GK Cheat-Sheet */
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {UP_EXTREMES_CHEATSHEET.map((block) => (
              <div
                key={block.category.en}
                className="rounded-2xl border border-[var(--atlas-border-strong)]/75 bg-[var(--atlas-surface)] p-5 shadow-xs"
              >
                <h3 className="font-serif-display text-base font-bold text-[var(--atlas-ink)] pb-2.5 mb-3 border-b border-[var(--atlas-gold)]/35">
                  {block.category[lang]}
                </h3>
                <div className="space-y-2.5">
                  {block.items.map((item) => (
                    <div
                      key={item.metric.en}
                      onClick={() => item.districtId && onInspectOnMap(item.districtId)}
                      className={`flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs pb-2 border-b border-[var(--atlas-border)]/50 last:border-b-0 last:pb-0 ${
                        item.districtId ? 'cursor-pointer hover:text-[var(--atlas-accent)] group' : ''
                      }`}
                    >
                      <span className="text-[var(--atlas-ink-muted)] font-medium">{item.metric[lang]}</span>
                      <span className="font-semibold text-[var(--atlas-ink)] group-hover:text-[var(--atlas-accent)] sm:text-right inline-flex items-center gap-1">
                        {item.value[lang]}
                        {item.districtId && <MapPin className="w-3 h-3 shrink-0 opacity-60 group-hover:opacity-100" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
