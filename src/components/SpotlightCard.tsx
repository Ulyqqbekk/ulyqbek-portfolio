import React, { useRef } from 'react';
import type { DeckMode } from '../types/portfolio';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: DeckMode;
  children: React.ReactNode;
}

const ACCENT_CLASS: Record<DeckMode, string> = {
  defense: 'cnc-card-defense',
  automation: 'cnc-card-auto',
  offense: 'cnc-card-offense',
};

export function SpotlightCard({
  accent = 'defense',
  className = '',
  children,
  onMouseMove,
  ...rest
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`cnc-card ${ACCENT_CLASS[accent]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
