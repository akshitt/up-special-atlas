import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  X,
  Compass,
  Layers,
  MapPin,
  FileQuestion,
  Sparkles,
  CornerDownLeft,
} from 'lucide-react';
import { DISTRICTS, DISTRICTS_BY_ID } from '../data/districts';
import { LAYERS } from '../data/layers';
import { VECTOR_OVERLAYS } from '../data/vectors';
import { PYQ_QUESTIONS } from '../data/pyqs';
import { loc, locDivision, locExamYear } from '../utils/i18n';
import type { Language, LayerId, OverlayId } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  onSelectDistrict: (districtId: string, targetLayer?: LayerId) => void;
  onSelectLayer: (layerId: LayerId) => void;
  onToggleOverlay: (overlayId: OverlayId) => void;
  onJumpToPyqDistrict: (districtId: string) => void;
}

interface PaletteItem {
  id: string;
  kind: 'layer' | 'overlay' | 'district' | 'pyq';
  title: string;
  subtitle: string;
  badge: string;
  onExecute: () => void;
}

function detectMatchingLayer(
  d: (typeof DISTRICTS)[number],
  q: string,
  lang: Language
): { layer: LayerId; reason: string } {
  if (!q) return { layer: 'odop', reason: lang === 'en' ? d.odop.product : d.odop.hiProduct };
  if (
    d.odoc.dish.toLowerCase().includes(q) ||
    d.odoc.hiDish.toLowerCase().includes(q) ||
    (d.odoc.secondaryDishes || []).some((s) => s.toLowerCase().includes(q) || loc(s, 'hi').toLowerCase().includes(q))
  ) {
    return {
      layer: 'odoc',
      reason: lang === 'en' ? `ODOC: ${d.odoc.dish}` : `व्यंजन: ${d.odoc.hiDish}`,
    };
  }
  if (
    d.industry.parks.some((p) => p.toLowerCase().includes(q) || loc(p, 'hi').toLowerCase().includes(q)) ||
    d.industry.psus.some((p) => p.toLowerCase().includes(q) || loc(p, 'hi').toLowerCase().includes(q)) ||
    d.industry.expressways.some((e) => e.toLowerCase().includes(q) || loc(e, 'hi').toLowerCase().includes(q)) ||
    (d.industry.intlAirport && d.industry.intlAirport.toLowerCase().includes(q)) ||
    (d.industry.isDefenceNode && ('defence corridor'.includes(q) || 'रक्षा'.includes(q)))
  ) {
    return {
      layer: 'industry',
      reason: lang === 'en' ? `Industry: ${d.industry.note.en}` : `उद्योग: ${d.industry.note.hi}`,
    };
  }
  if (
    d.cultureProfile.gharanas.some((g) => g.toLowerCase().includes(q) || loc(g, 'hi').toLowerCase().includes(q)) ||
    d.cultureProfile.folkArts.some((f) => f.toLowerCase().includes(q) || loc(f, 'hi').toLowerCase().includes(q)) ||
    d.cultureProfile.sahitya.some((s) => s.toLowerCase().includes(q) || loc(s, 'hi').toLowerCase().includes(q)) ||
    d.heritage.fairs.some((f) => f.toLowerCase().includes(q) || loc(f, 'hi').toLowerCase().includes(q))
  ) {
    const pick =
      d.cultureProfile.gharanas[0] ||
      d.cultureProfile.folkArts[0] ||
      d.cultureProfile.sahitya[0] ||
      d.heritage.fairs[0];
    return {
      layer: 'culture',
      reason: lang === 'en' ? `Culture: ${pick}` : `संस्कृति: ${loc(pick, 'hi')}`,
    };
  }
  if (
    (d.heritage.revolt1857 && (d.heritage.revolt1857.toLowerCase().includes(q) || loc(d.heritage.revolt1857, 'hi').toLowerCase().includes(q))) ||
    (d.heritage.mahajanapada && (d.heritage.mahajanapada.toLowerCase().includes(q) || loc(d.heritage.mahajanapada, 'hi').toLowerCase().includes(q))) ||
    d.heritage.sites.some((s) => s.toLowerCase().includes(q) || loc(s, 'hi').toLowerCase().includes(q))
  ) {
    const pick = d.heritage.revolt1857 || d.heritage.mahajanapada || d.heritage.sites[0];
    return {
      layer: 'heritage',
      reason: lang === 'en' ? `History: ${pick}` : `इतिहास: ${loc(pick, 'hi')}`,
    };
  }
  if (d.giTags.some((g) => g.toLowerCase().includes(q) || loc(g, 'hi').toLowerCase().includes(q))) {
    return {
      layer: 'gi',
      reason: lang === 'en' ? `GI: ${d.giTags.join(', ')}` : `जीआई: ${d.giTags.map((g) => loc(g, 'hi')).join(', ')}`,
    };
  }
  if (d.ramsar.some((r) => r.name.toLowerCase().includes(q) || loc(r.name, 'hi').toLowerCase().includes(q))) {
    return {
      layer: 'ramsar',
      reason:
        lang === 'en'
          ? `Ramsar: ${d.ramsar.map((r) => r.name).join(', ')}`
          : `रामसर: ${d.ramsar.map((r) => loc(r.name, 'hi')).join(', ')}`,
    };
  }
  if (d.wildlife.some((w) => w.name.toLowerCase().includes(q) || loc(w.name, 'hi').toLowerCase().includes(q))) {
    return {
      layer: 'wildlife',
      reason:
        lang === 'en'
          ? `Wildlife: ${d.wildlife.map((w) => w.name).join(', ')}`
          : `वन्यजीव: ${d.wildlife.map((w) => loc(w.name, 'hi')).join(', ')}`,
    };
  }
  if (
    d.minerals.minerals.some((m) => m.toLowerCase().includes(q) || loc(m, 'hi').toLowerCase().includes(q)) ||
    d.minerals.institutes.some((i) => i.toLowerCase().includes(q) || loc(i, 'hi').toLowerCase().includes(q)) ||
    d.minerals.powerPlants.some((p) => p.toLowerCase().includes(q) || loc(p, 'hi').toLowerCase().includes(q))
  ) {
    return {
      layer: 'minerals',
      reason: lang === 'en' ? `Minerals/Inst: ${d.minerals.note.en}` : `खनिज/संस्थान: ${d.minerals.note.hi}`,
    };
  }
  if (
    d.rivers.rivers.some((r) => r.toLowerCase().includes(q) || loc(r, 'hi').toLowerCase().includes(q)) ||
    d.rivers.damsLakes.some((l) => l.toLowerCase().includes(q) || loc(l, 'hi').toLowerCase().includes(q))
  ) {
    return {
      layer: 'rivers',
      reason:
        lang === 'en'
          ? `Rivers: ${d.rivers.rivers.join(', ')}`
          : `नदियाँ: ${d.rivers.rivers.map((r) => loc(r, 'hi')).join(', ')}`,
    };
  }
  return { layer: 'odop', reason: d.pcsHighYield[lang] };
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  lang,
  onSelectDistrict,
  onSelectLayer,
  onToggleOverlay,
  onJumpToPyqDistrict,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    const items: PaletteItem[] = [];

    // 1. Layers
    LAYERS.forEach((l) => {
      if (
        !q ||
        l.label.en.toLowerCase().includes(q) ||
        l.label.hi.toLowerCase().includes(q) ||
        l.shortLabel.en.toLowerCase().includes(q) ||
        l.shortLabel.hi.toLowerCase().includes(q) ||
        l.description.en.toLowerCase().includes(q) ||
        l.description.hi.toLowerCase().includes(q)
      ) {
        if (q || l.id === 'industry' || l.id === 'odoc' || l.id === 'culture') {
          items.push({
            id: `layer-${l.id}`,
            kind: 'layer',
            title: l.label[lang],
            subtitle: l.description[lang],
            badge: lang === 'en' ? 'LAYER' : 'परत',
            onExecute: () => {
              onSelectLayer(l.id);
              onClose();
            },
          });
        }
      }
    });

    // 2. Vector Overlays
    if (q) {
      VECTOR_OVERLAYS.forEach((ov) => {
        if (
          ov.label.en.toLowerCase().includes(q) ||
          ov.label.hi.toLowerCase().includes(q) ||
          ov.shortLabel.en.toLowerCase().includes(q) ||
          ov.shortLabel.hi.toLowerCase().includes(q)
        ) {
          items.push({
            id: `overlay-${ov.id}`,
            kind: 'overlay',
            title: ov.label[lang],
            subtitle: lang === 'en' ? 'Toggle floating map vector overlay' : 'मानचित्र वेक्टर आवरण चालू/बंद करें',
            badge: lang === 'en' ? 'OVERLAY' : 'आवरण',
            onExecute: () => {
              onToggleOverlay(ov.id);
              onClose();
            },
          });
        }
      });
    }

    // 3. All 75 Districts deep search (bilingual matching always enabled)
    const distMatches = DISTRICTS.filter((d) => {
      if (!q) return d.pyqHits >= 5;
      const hay = [
        d.name,
        d.hiName,
        d.hq || '',
        d.hq ? loc(d.hq, 'hi') : '',
        d.division,
        loc(d.division, 'hi'),
        d.odop.product,
        d.odop.hiProduct,
        d.odoc.dish,
        d.odoc.hiDish,
        (d.odoc.secondaryDishes || []).join(' '),
        d.giTags.join(' '),
        d.giTags.map((g) => loc(g, 'hi')).join(' '),
        d.industry.parks.join(' '),
        d.industry.psus.join(' '),
        d.industry.expressways.join(' '),
        d.industry.intlAirport || '',
        d.industry.isDefenceNode ? 'defence corridor updic रक्षा गलियारा' : '',
        d.cultureProfile.dialect,
        d.cultureProfile.gharanas.join(' '),
        d.cultureProfile.folkArts.join(' '),
        d.cultureProfile.sahitya.join(' '),
        d.heritage.mahajanapada || '',
        d.heritage.revolt1857 || '',
        d.heritage.sites.join(' '),
        d.heritage.fairs.join(' '),
        d.ramsar.map((r) => r.name).join(' '),
        d.wildlife.map((w) => w.name).join(' '),
        d.minerals.minerals.join(' '),
        d.minerals.institutes.join(' '),
        d.minerals.powerPlants.join(' '),
        d.rivers.rivers.join(' '),
        d.rivers.damsLakes.join(' '),
        d.census.extremes.join(' '),
        d.census.tribes.join(' '),
        d.pcsHighYield.en,
        d.pcsHighYield.hi,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, q ? 12 : 6);

    distMatches.forEach((d) => {
      const matched = detectMatchingLayer(d, q, lang);
      const titleName = lang === 'en' ? d.name : d.hiName;
      const hqPart = d.hq
        ? lang === 'en'
          ? ` · HQ: ${d.hq}`
          : ` · मुख्यालय: ${loc(d.hq, 'hi')}`
        : '';
      items.push({
        id: `dist-${d.id}`,
        kind: 'district',
        title: `${titleName}${hqPart}`,
        subtitle: matched.reason,
        badge: locDivision(d.division, lang),
        onExecute: () => {
          onSelectDistrict(d.id, q ? matched.layer : undefined);
          onClose();
        },
      });
    });

    // 4. PYQs
    if (q.length >= 2) {
      PYQ_QUESTIONS.filter(
        (pq) =>
          pq.question.en.toLowerCase().includes(q) ||
          pq.question.hi.toLowerCase().includes(q) ||
          pq.explanation.en.toLowerCase().includes(q) ||
          pq.explanation.hi.toLowerCase().includes(q)
      )
        .slice(0, 4)
        .forEach((pq) => {
          const distList = pq.districtIds
            .map((id) => (lang === 'en' ? id : DISTRICTS_BY_ID[id]?.hiName || loc(id, 'hi')))
            .join(', ');
          items.push({
            id: `pyq-${pq.id}`,
            kind: 'pyq',
            title: pq.question[lang],
            subtitle: `${locExamYear(pq.year, lang)} · ${distList}`,
            badge: lang === 'en' ? 'PYQ' : 'प्रश्न',
            onExecute: () => {
              if (pq.districtIds[0]) onJumpToPyqDistrict(pq.districtIds[0]);
              onClose();
            },
          });
        });
    }

    return items.slice(0, 18);
  }, [query, lang, onSelectDistrict, onSelectLayer, onToggleOverlay, onJumpToPyqDistrict, onClose]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      results[activeIdx].onExecute();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/55 backdrop-blur-xs"
      onMouseDown={onClose}
    >
      <div
        className="animate-modal-pop w-full max-w-2xl rounded-2xl border-2 border-[var(--atlas-gold)]/70 bg-[var(--atlas-surface)] shadow-2xl overflow-hidden"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="h-1 w-full royal-gold-rule" />
        {/* Search Input Header */}
        <div className="px-4 py-3.5 border-b border-[var(--atlas-border)] flex items-center gap-3">
          <Compass className="w-5 h-5 text-[var(--atlas-gold-ink)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search districts, ODOC dishes, Defence nodes, Gharanas, 1857 leaders, Ramsar, PYQs...'
                : 'ज़िला, व्यंजन, रक्षा नोड, घराने, १८५७ नायक, रामसर अथवा प्रश्न खोजें...'
            }
            className="flex-1 bg-transparent text-sm font-medium text-[var(--atlas-ink)] placeholder:text-[var(--atlas-ink-subtle)] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-md text-[var(--atlas-ink-subtle)] hover:text-[var(--atlas-ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="font-mono-data text-[10px] px-2 py-1 rounded border border-[var(--atlas-border)] text-[var(--atlas-ink-subtle)] hover:text-[var(--atlas-ink)] cursor-pointer"
          >
            {lang === 'en' ? 'ESC' : 'बंद'}
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[58vh] overflow-y-auto divide-y divide-[var(--atlas-border)]/60">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[var(--atlas-ink-subtle)]">
              <Search className="w-6 h-6 mx-auto mb-2 opacity-40" />
              {lang === 'en'
                ? 'No matching district, dish, gharana, or PYQ found.'
                : 'कोई मिलता-जुलता ज़िला, व्यंजन, घराना अथवा प्रश्न नहीं मिला।'}
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === activeIdx;
              const icon =
                item.kind === 'layer' ? (
                  <Layers className="w-4 h-4 text-[var(--atlas-gold-ink)]" />
                ) : item.kind === 'overlay' ? (
                  <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                ) : item.kind === 'pyq' ? (
                  <FileQuestion className="w-4 h-4 text-[var(--atlas-accent)]" />
                ) : (
                  <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                );

              return (
                <button
                  key={item.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={item.onExecute}
                  className={`w-full text-left px-4 py-2.5 flex items-center gap-3 transition-colors cursor-pointer ${
                    active ? 'bg-[var(--atlas-gold-soft)]' : 'hover:bg-[var(--atlas-surface-2)]/60'
                  }`}
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--atlas-surface-2)] border border-[var(--atlas-border)] flex items-center justify-center shrink-0">
                    {icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-[var(--atlas-ink)] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[var(--atlas-ink-muted)] truncate">
                      {item.subtitle}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono-data text-[9px] uppercase px-2 py-0.5 rounded bg-[var(--atlas-surface-2)] border border-[var(--atlas-border)] text-[var(--atlas-ink-muted)] font-semibold">
                    {item.badge}
                  </span>
                  {active && <CornerDownLeft className="w-3.5 h-3.5 text-[var(--atlas-gold-ink)] shrink-0" />}
                </button>
              );
            })
          )}
        </div>

        {/* Footer Tip */}
        <div className="px-4 py-2 border-t border-[var(--atlas-border)] bg-[var(--atlas-bg)]/60 flex items-center justify-between text-[10px] font-mono-data text-[var(--atlas-ink-subtle)]">
          <span>
            {lang === 'en'
              ? '↑↓ Navigate · ↵ Select · Automatically switches to matching Atlas Layer'
              : '↑↓ नेविगेट · ↵ चुनें · स्वतः संबंधित मानचित्र परत पर ले जाता है'}
          </span>
          <span>{lang === 'en' ? 'Ctrl+K / ⌘K' : 'कंट्रोल+के'}</span>
        </div>
      </div>
    </div>
  );
};
