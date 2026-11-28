import React, { useMemo, useState } from 'react';
import {
  Images,
  Search,
  Sparkles,
  Landmark,
  UtensilsCrossed,
  Award,
  Music,
  Trees,
} from 'lucide-react';
import { DISTRICTS, DISTRICTS_BY_ID } from '../data/districts';
import { ALL_DIVISIONS } from '../data/layers';
import { getAllGalleryItems, type GalleryCategory } from '../data/mediaCatalog';
import { loc, locDivision } from '../utils/i18n';
import { ExpandablePhoto } from './ExpandablePhoto';
import type { Language, LayerId } from '../types';

interface VisualGalleryViewProps {
  lang: Language;
  onInspectOnMap: (districtId: string, layer?: LayerId) => void;
}

const CATEGORY_TABS: {
  id: 'all' | GalleryCategory;
  label: { en: string; hi: string };
  icon: React.ReactNode;
}[] = [
  { id: 'all', label: { en: 'All Visuals', hi: 'सभी चित्र' }, icon: <Images className="w-3.5 h-3.5" /> },
  { id: 'places', label: { en: 'Famous Places', hi: 'प्रसिद्ध दर्शनीय स्थल' }, icon: <Landmark className="w-3.5 h-3.5" /> },
  { id: 'odoc', label: { en: 'ODOC 2026 Cuisines', hi: 'एक ज़िला व्यंजन २०२६' }, icon: <UtensilsCrossed className="w-3.5 h-3.5" /> },
  { id: 'gi_odop', label: { en: 'GI Tags & ODOP', hi: 'जीआई टैग एवं ओडीओपी' }, icon: <Award className="w-3.5 h-3.5" /> },
  { id: 'culture_history', label: { en: 'Culture, Gharanas & 1857', hi: 'संस्कृति, घराने एवं १८५७' }, icon: <Music className="w-3.5 h-3.5" /> },
  { id: 'wildlife_geo', label: { en: 'Wildlife & Ramsar', hi: 'वन्यजीव एवं रामसर स्थल' }, icon: <Trees className="w-3.5 h-3.5" /> },
];

function categoryToLayer(cat: GalleryCategory): LayerId {
  switch (cat) {
    case 'odoc':
      return 'odoc';
    case 'gi_odop':
      return 'gi';
    case 'culture_history':
      return 'culture';
    case 'wildlife_geo':
      return 'wildlife';
    default:
      return 'heritage';
  }
}

export const VisualGalleryView: React.FC<VisualGalleryViewProps> = ({
  lang,
  onInspectOnMap,
}) => {
  const [category, setCategory] = useState<'all' | GalleryCategory>('all');
  const [division, setDivision] = useState<string>('all');
  const [query, setQuery] = useState('');

  const allItems = useMemo(() => getAllGalleryItems(DISTRICTS), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (division !== 'all' && item.division !== division) return false;
      if (!q) return true;
      const d = DISTRICTS_BY_ID[item.districtId];
      return (
        item.label.toLowerCase().includes(q) ||
        loc(item.label, 'hi').toLowerCase().includes(q) ||
        item.districtName.toLowerCase().includes(q) ||
        (d?.hiName || '').toLowerCase().includes(q) ||
        item.division.toLowerCase().includes(q) ||
        (item.tag || '').toLowerCase().includes(q)
      );
    });
  }, [allItems, category, division, query]);

  return (
    <div className="h-full flex flex-col overflow-hidden bg-[var(--atlas-bg)]">
      {/* Header */}
      <div className="px-4 sm:px-6 py-3.5 border-b border-[var(--atlas-border-strong)]/60 bg-[var(--atlas-surface)] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-royal text-base sm:text-lg font-bold text-[var(--atlas-ink)] tracking-wide">
              {lang === 'en' ? 'ROYAL VISUAL GALLERY · 75 DISTRICTS' : 'शाही चित्र दीर्घा · ७५ जनपद दर्शिका'}
            </h2>
            <span className="font-mono-data text-[10px] px-2 py-0.5 rounded-full bg-amber-100 border border-amber-400/85 text-amber-950 dark:bg-amber-500/20 dark:border-amber-400/45 dark:text-amber-200 font-bold">
              {filtered.length} {lang === 'en' ? 'Photos' : 'चित्र'}
            </span>
          </div>
          <p className="text-[11px] text-[var(--atlas-ink-muted)] flex items-center gap-1.5 mt-0.5">
            <Sparkles className="w-3 h-3 text-[var(--atlas-gold-ink)]" />
            {lang === 'en'
              ? 'Normalized thumbnails across all 75 districts — click any photo to smoothly expand 4× in area.'
              : 'सभी ७५ ज़िलों की मानकीकृत छवियाँ — किसी भी चित्र को ४× बड़ा देखने हेतु क्लिक करें।'}
          </p>
        </div>

        {/* Search + Division Filter */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--atlas-ink-subtle)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'en' ? 'Filter place, dish, GI, craft...' : 'स्थल, व्यंजन, जीआई, शिल्प खोजें...'
              }
              className="w-52 sm:w-64 pl-8 pr-3 py-1.5 rounded-lg border border-[var(--atlas-border-strong)] bg-[var(--atlas-bg)] text-xs text-[var(--atlas-ink)] placeholder:text-[var(--atlas-ink-subtle)] focus:outline-none focus:border-[var(--atlas-gold)]"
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
        </div>
      </div>

      {/* Category Pills */}
      <div className="px-4 sm:px-6 py-2.5 border-b border-[var(--atlas-border)] bg-[var(--atlas-bg)]/80 flex items-center gap-1.5 overflow-x-auto">
        {CATEGORY_TABS.map((tab) => {
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCategory(tab.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                active
                  ? 'bg-[var(--atlas-accent)] text-white border-[var(--atlas-accent)] shadow-xs'
                  : 'bg-[var(--atlas-surface)] text-[var(--atlas-ink-muted)] border-[var(--atlas-border-strong)]/60 hover:border-[var(--atlas-gold)] hover:text-[var(--atlas-ink)]'
              }`}
            >
              {tab.icon}
              <span>{tab.label[lang]}</span>
            </button>
          );
        })}
      </div>

      {/* Normalized Mosaic Grid */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-sm text-[var(--atlas-ink-subtle)]">
            {lang === 'en' ? 'No visual entries match your filter.' : 'आपके फ़िल्टर से मेल खाती कोई छवि नहीं मिली।'}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto flex flex-wrap gap-3 items-start content-start">
            {filtered.map((item) => {
              const distObj = DISTRICTS_BY_ID[item.districtId];
              const distDisplay = lang === 'en' ? item.districtName : distObj?.hiName || loc(item.districtName, 'hi');
              const labelDisplay = loc(item.label, lang);
              const tagDisplay = item.tag ? loc(item.tag, lang) : undefined;
              return (
                <ExpandablePhoto
                  key={item.id}
                  src={item.src}
                  alt={`${labelDisplay} — ${distDisplay}`}
                  caption={`${labelDisplay} · ${distDisplay}`}
                  badge={tagDisplay}
                  fallbackQuery={item.query}
                  size="lg"
                  districtLabel={distDisplay}
                  lang={lang}
                  onInspectDistrict={() =>
                    onInspectOnMap(item.districtId, categoryToLayer(item.category))
                  }
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
