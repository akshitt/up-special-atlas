import React from 'react';
import type { Language } from '../types';

interface ResizeHandleProps {
  /** Which border edge carries the subtle divider line. */
  edge: 'left' | 'right';
  isDragging: boolean;
  onPointerDown: (e: React.PointerEvent) => void;
  onDoubleClick: () => void;
  lang: Language;
  label: string;
  /** Responsive visibility classes (e.g. "hidden md:flex" or "hidden lg:flex z-20"). */
  className?: string;
}

/**
 * Vertical col-resize handle shared across the Left Layer Rail,
 * Right District Dossier Drawer, and Map Drill Prompt Sidebar.
 */
export const ResizeHandle: React.FC<ResizeHandleProps> = ({
  edge,
  isDragging,
  onPointerDown,
  onDoubleClick,
  lang,
  label,
  className = '',
}) => {
  const borderCls = edge === 'left' ? 'border-l' : 'border-r';
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      onPointerDown={onPointerDown}
      onDoubleClick={onDoubleClick}
      title={
        lang === 'en'
          ? 'Drag to resize · Double-click to reset'
          : 'चौड़ाई बदलने हेतु खींचें · रीसेट हेतु दो बार क्लिक करें'
      }
      className={`items-center justify-center w-2 shrink-0 cursor-col-resize ${borderCls} transition-colors select-none group bg-[var(--atlas-surface)] ${
        isDragging
          ? 'bg-[var(--atlas-gold)]/30 border-[var(--atlas-gold)]'
          : 'border-[var(--atlas-border-strong)]/70 hover:bg-[var(--atlas-gold)]/20'
      } ${className}`}
    >
      <div
        className={`w-[2px] h-10 rounded-full transition-colors ${
          isDragging
            ? 'bg-[var(--atlas-gold)]'
            : 'bg-[var(--atlas-border-strong)] group-hover:bg-[var(--atlas-gold)]'
        }`}
      />
    </div>
  );
};
