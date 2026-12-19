import React, { useEffect, useRef, useState } from 'react';
import { ClockOrientation, ClockOrientationMeta, ClockSettings, ClockStyle } from '../types/launcher';
import { ClockFace } from './ClockFamilies';

interface HomeClockViewProps {
  clock: ClockSettings;
  arrangeMode: boolean;
  onMove: (xFraction: number, yFraction: number) => void;
  onTap?: () => void;
}

export const HomeClockView: React.FC<HomeClockViewProps> = ({ clock, arrangeMode, onMove, onTap }) => {
  const [now, setNow] = useState(() => new Date());
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  useEffect(() => {
    const ms = clock.animateSeconds || clock.style.startsWith('ANALOG_') ? 1000 : 15000;
    const id = window.setInterval(() => setNow(new Date()), ms);
    return () => window.clearInterval(id);
  }, [clock.animateSeconds, clock.style]);

  if (clock.style === ClockStyle.NONE) return null;

  const deg = ClockOrientationMeta[clock.orientation]?.degrees ?? 0;
  const centered = clock.xFraction >= 0.35 && clock.xFraction <= 0.65;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!arrangeMode) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: clock.xFraction,
      origY: clock.yFraction,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!arrangeMode || !dragRef.current) return;
    const parent = e.currentTarget.parentElement;
    if (!parent) return;
    const dx = (e.clientX - dragRef.current.startX) / parent.clientWidth;
    const dy = (e.clientY - dragRef.current.startY) / parent.clientHeight;
    onMove(
      Math.max(0.04, Math.min(0.9, dragRef.current.origX + dx)),
      Math.max(0.06, Math.min(0.75, dragRef.current.origY + dy)),
    );
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onClick={(e) => {
        if (!arrangeMode && onTap) {
          e.stopPropagation();
          onTap();
        }
      }}
      className={`absolute z-20 select-none transition-shadow ${
        arrangeMode ? 'cursor-grab rounded-2xl ring-2 ring-dashed ring-[#C5F135]/80 p-2 active:cursor-grabbing' : 'cursor-pointer'
      }`}
      style={{
        left: `${clock.xFraction * 100}%`,
        top: `${clock.yFraction * 100}%`,
        transform: `translate(${centered ? '-50%' : '0'}, 0) rotate(${deg}deg)`,
        transformOrigin: 'center center',
      }}
    >
      <div className={clock.orientation === ClockOrientation.STACKED ? 'scale-95' : ''}>
        <ClockFace clock={clock} now={now} />
      </div>
    </div>
  );
};
