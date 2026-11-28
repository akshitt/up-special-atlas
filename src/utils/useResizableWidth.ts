import { useState, useCallback, useEffect, useRef } from 'react';

interface UseResizableWidthOptions {
  /** localStorage key under which the user's preferred sidebar width is persisted. */
  storageKey: string;
  /** Default pixel width (set to 75% of original mockup dimensions across vertical rails). */
  defaultWidth: number;
  minWidth: number;
  maxWidth: number;
  /** 'left-rail' widens when dragging right; 'right-drawer' widens when dragging left. */
  direction: 'left-rail' | 'right-drawer';
}

/**
 * Smooth pointer-drag width controller with localStorage persistence,
 * clamped bounds, and double-click reset support.
 */
export function useResizableWidth({
  storageKey,
  defaultWidth,
  minWidth,
  maxWidth,
  direction,
}: UseResizableWidthOptions) {
  const [width, setWidth] = useState<number>(() => {
    if (typeof window === 'undefined') return defaultWidth;
    try {
      const saved = Number(localStorage.getItem(storageKey));
      if (Number.isFinite(saved) && saved >= minWidth && saved <= maxWidth) {
        return Math.round(saved);
      }
    } catch {
      // Ignore storage access failures in private browsing modes
    }
    return defaultWidth;
  });

  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(width);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, String(width));
    } catch {
      // Ignore storage quota errors
    }
  }, [storageKey, width]);

  useEffect(() => {
    if (!isDragging) return;

    const prevCursor = document.body.style.cursor;
    const prevSelect = document.body.style.userSelect;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onPointerMove = (e: PointerEvent) => {
      const delta = e.clientX - startXRef.current;
      const raw =
        direction === 'left-rail'
          ? startWidthRef.current + delta
          : startWidthRef.current - delta;
      setWidth(Math.round(Math.min(maxWidth, Math.max(minWidth, raw))));
    };

    const stopDrag = () => setIsDragging(false);

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);

    return () => {
      document.body.style.cursor = prevCursor;
      document.body.style.userSelect = prevSelect;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopDrag);
      window.removeEventListener('pointercancel', stopDrag);
    };
  }, [isDragging, direction, minWidth, maxWidth]);

  const startResize = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      startXRef.current = e.clientX;
      startWidthRef.current = width;
      setIsDragging(true);
    },
    [width]
  );

  const resetWidth = useCallback(() => {
    setWidth(defaultWidth);
  }, [defaultWidth]);

  return {
    width,
    isDragging,
    startResize,
    resetWidth,
  };
}
