import React, { useState, useEffect } from 'react';
import { Maximize2, Minimize2, MapPin, Image as ImageIcon } from 'lucide-react';
import type { Language } from '../types';

export interface ExpandablePhotoProps {
  src: string;
  alt: string;
  caption?: string;
  badge?: string;
  fallbackQuery?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onInspectDistrict?: () => void;
  districtLabel?: string;
  lang?: Language;
}

const SIZE_DIMENSIONS: Record<
  NonNullable<ExpandablePhotoProps['size']>,
  { w: number; h: number }
> = {
  xs: { w: 52, h: 39 },
  sm: { w: 86, h: 64 },
  md: { w: 108, h: 81 },
  lg: { w: 148, h: 111 },
};

const fallbackCache = new Map<string, string>();

const BAD_FILENAME_RE =
  /(\.svg|\.pdf|\.tif|\.djvu|map|locator|location_of|in_Uttar_Pradesh|logo|flag|emblem|seal|coat_of_arms|diagram|chart|\bgraph\b|signature|stamp|icon|wordmark)/i;

async function fetchCommonsFallback(query: string): Promise<string | null> {
  if (!query.trim()) return null;
  if (fallbackCache.has(query)) {
    return fallbackCache.get(query) || null;
  }
  try {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      query
    )}&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=500&format=json&origin=*`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {}) as Array<{
      title?: string;
      imageinfo?: Array<{ thumburl?: string; url?: string; mime?: string; width?: number; height?: number }>;
    }>;
    for (const p of pages) {
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!/^image\/(jpeg|png|webp)$/i.test(info.mime || '')) continue;
      const candidate = (info.thumburl || info.url || '').split('?')[0];
      if (!candidate || BAD_FILENAME_RE.test(p.title || '') || BAD_FILENAME_RE.test(candidate)) continue;
      if ((info.width || 0) < 240 || (info.height || 0) < 160) continue;
      fallbackCache.set(query, candidate);
      return candidate;
    }
  } catch {
    // ignore offline errors
  }
  fallbackCache.set(query, '');
  return null;
}

export const ExpandablePhoto: React.FC<ExpandablePhotoProps> = ({
  src,
  alt,
  caption,
  badge,
  fallbackQuery,
  size = 'sm',
  onInspectDistrict,
  districtLabel,
  lang = 'en',
}) => {
  const [expanded, setExpanded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const [triedFallback, setTriedFallback] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
    setErrored(false);
    setTriedFallback(false);
  }, [src]);

  const dims = SIZE_DIMENSIONS[size];
  // Doubling width & height yields an exact 4.0x larger area (2W * 2H = 4 * W * H)
  const width = expanded ? dims.w * 2 : dims.w;
  const height = expanded ? dims.h * 2 : dims.h;

  const handleImageError = async () => {
    if (!triedFallback) {
      setTriedFallback(true);
      const next = await fetchCommonsFallback(fallbackQuery || alt);
      if (next && next !== currentSrc) {
        setCurrentSrc(next);
        return;
      }
    }
    setErrored(true);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        setExpanded((v) => !v);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          setExpanded((v) => !v);
        }
      }}
      title={
        expanded
          ? lang === 'en'
            ? 'Click to shrink back (1×)'
            : 'छोटा करने हेतु क्लिक करें (१×)'
          : lang === 'en'
          ? 'Click to expand 4× area'
          : '४× बड़ा देखने हेतु क्लिक करें'
      }
      style={{
        width: `${width}px`,
        height: `${height}px`,
        transition:
          'width 360ms cubic-bezier(0.22, 1, 0.36, 1), height 360ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 260ms ease, border-color 220ms ease',
      }}
      className={`group relative shrink-0 rounded-xl overflow-hidden cursor-pointer select-none border ${
        expanded
          ? 'border-2 border-[var(--atlas-gold)] shadow-2xl z-20 ring-2 ring-[var(--atlas-gold)]/30'
          : 'border-[var(--atlas-border-strong)]/70 hover:border-[var(--atlas-gold)] shadow-xs'
      } bg-[var(--atlas-surface-2)]`}
    >
      {/* Shimmer backdrop while loading */}
      {!loaded && !errored && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[var(--atlas-surface-2)] via-[var(--atlas-gold-soft)] to-[var(--atlas-surface-2)]" />
      )}

      {!errored && currentSrc ? (
        <img
          src={currentSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={handleImageError}
          className={`w-full h-full object-cover object-center transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-1.5 text-center bg-gradient-to-br from-[var(--atlas-accent)]/20 via-[var(--atlas-surface-2)] to-[var(--atlas-gold-soft)]">
          <ImageIcon className="w-4 h-4 text-[var(--atlas-gold-ink)] opacity-80 mb-0.5" />
          <span className="font-royal text-[8px] font-bold text-[var(--atlas-ink-muted)] line-clamp-2 leading-tight">
            {caption || alt}
          </span>
        </div>
      )}

      {/* Subtle top-left badge */}
      {badge && size !== 'xs' && (
        <span
          className={`absolute top-1 left-1 px-1.5 py-0.5 rounded font-mono-data font-bold uppercase tracking-tight bg-black/75 text-[#F5D061] border border-[#D4AF37]/50 backdrop-blur-xs ${
            expanded ? 'text-[9px]' : 'text-[7.5px]'
          }`}
        >
          {badge}
        </span>
      )}

      {/* Top-right 4x / 1x indicator */}
      <span
        className={`absolute top-1 right-1 p-1 rounded-md bg-black/65 text-white backdrop-blur-xs transition-opacity ${
          expanded ? 'opacity-95' : 'opacity-0 group-hover:opacity-90'
        }`}
      >
        {expanded ? <Minimize2 className="w-3 h-3 text-[#F5D061]" /> : <Maximize2 className="w-2.5 h-2.5" />}
      </span>

      {/* Bottom caption scrim */}
      {caption && size !== 'xs' && (
        <div
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-2 ${
            expanded ? 'pt-6 pb-2' : 'pt-4 pb-1'
          }`}
        >
          <p
            className={`font-medium text-white leading-tight ${
              expanded ? 'text-[11px] line-clamp-2' : 'text-[9px] truncate'
            }`}
          >
            {caption}
          </p>
          {expanded && onInspectDistrict && districtLabel && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onInspectDistrict();
              }}
              className="mt-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F5D061] text-[#1E1610] text-[9px] font-bold hover:brightness-105 cursor-pointer"
            >
              <MapPin className="w-2.5 h-2.5" />
              {districtLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
