import React, { useRef, useState } from 'react';
import { AlphabetLayout, AlphabetNavSettings, AlphabetPosition } from '../types/launcher';
import { argbToHex, argbToRgba } from '../utils/color';
import { getFontFamilyCss } from '../utils/fonts';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

interface AlphabetIndexBarProps {
  settings: AlphabetNavSettings;
  availableLetters?: Set<string>;
  onSelectLetter: (letter: string) => void;
  onScrubEnd?: () => void;
  compact?: boolean;
}

export const AlphabetIndexBar: React.FC<AlphabetIndexBarProps> = ({
  settings,
  availableLetters,
  onSelectLetter,
  onScrubEnd,
  compact = false,
}) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [scrubY, setScrubY] = useState<number | null>(null);

  if (!settings.enabled) return null;

  const pickAt = (clientY: number) => {
    const el = railRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const frac = Math.max(0, Math.min(0.999, (clientY - rect.top) / Math.max(1, rect.height)));
    const idx = Math.floor(frac * LETTERS.length);
    const letter = LETTERS[idx];
    setActiveLetter(letter);
    setScrubY(clientY - rect.top);
    onSelectLetter(letter);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    pickAt(e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeLetter === null) return;
    pickAt(e.clientY);
  };

  const handlePointerUp = () => {
    if (activeLetter !== null) {
      setActiveLetter(null);
      setScrubY(null);
      onScrubEnd?.();
    }
  };

  const isLeft = settings.position === AlphabetPosition.LEFT;
  const activeHex = argbToHex(settings.activeColorArgb);
  const baseHex = argbToHex(settings.colorArgb);
  const fontFamily = getFontFamilyCss(settings.font);

  return (
    <div
      className={`pointer-events-auto absolute top-1/2 z-30 -translate-y-1/2 select-none ${
        isLeft ? 'left-1.5 sm:left-2.5' : 'right-1.5 sm:right-2.5'
      }`}
    >
      <div
        ref={railRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="flex cursor-pointer touch-none flex-col items-center justify-between rounded-full py-2 px-1.5 transition-colors"
        style={{
          height: compact ? '62vh' : '74vh',
          maxHeight: 560,
          minHeight: 320,
          backgroundColor: argbToRgba(settings.backgroundColorArgb, settings.backgroundAlpha),
          backdropFilter: settings.backgroundAlpha > 0.05 ? 'blur(12px)' : undefined,
          opacity: settings.opacity,
        }}
      >
        {LETTERS.map((letter, idx) => {
          const isActive = activeLetter === letter;
          const hasApps = !availableLetters || availableLetters.has(letter);
          const norm = idx / (LETTERS.length - 1) - 0.5;
          const arcOffset =
            settings.layout === AlphabetLayout.CIRCULAR
              ? (1 - Math.abs(norm) * 2) * (isLeft ? 10 : -10)
              : settings.layout === AlphabetLayout.OVAL
                ? Math.cos(norm * Math.PI) * (isLeft ? 6 : -6)
                : 0;

          let waveOffset = 0;
          let scale = 1;
          if (activeLetter && settings.animateSelection) {
            const activeIdx = LETTERS.indexOf(activeLetter);
            const dist = Math.abs(idx - activeIdx);
            if (dist < 4) {
              const power = 1 - dist / 4;
              waveOffset = (isLeft ? 1 : -1) * power * 18;
              scale = 1 + power * 0.45;
            }
          }

          return (
            <button
              key={letter}
              type="button"
              tabIndex={-1}
              className="flex items-center justify-center leading-none transition-transform duration-75"
              style={{
                fontFamily,
                fontSize: settings.letterSizeSp,
                fontWeight: isActive ? 800 : settings.fontWeight,
                color: isActive ? activeHex : baseHex,
                opacity: isActive ? 1 : hasApps ? 0.92 : 0.36,
                transform: `translateX(${arcOffset + waveOffset}px) scale(${scale})`,
                textShadow: settings.shadowEnabled ? '0 1px 4px rgba(0,0,0,0.65)' : 'none',
                filter: isActive && settings.glowEnabled ? `drop-shadow(0 0 6px ${activeHex})` : undefined,
              }}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {activeLetter && scrubY !== null && (
        <div
          className={`pointer-events-none absolute top-0 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-black/75 text-xl font-bold shadow-2xl backdrop-blur-xl ${
            isLeft ? 'left-14' : 'right-14'
          }`}
          style={{
            top: Math.max(8, scrubY - 24),
            color: activeHex,
            fontFamily,
          }}
        >
          {activeLetter}
        </div>
      )}
    </div>
  );
};
