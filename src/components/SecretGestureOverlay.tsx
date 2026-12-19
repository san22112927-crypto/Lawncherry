import React, { useRef, useState } from 'react';
import { Lock, X } from 'lucide-react';
import { GesturePoint } from '../utils/unistroke';

interface SecretGesturePadProps {
  title: string;
  subtitle: string;
  accentColor: string;
  showTrail?: boolean;
  onComplete: (points: GesturePoint[]) => boolean | void;
  onCancel: () => void;
  onUsePin?: () => void;
}

export const SecretGesturePad: React.FC<SecretGesturePadProps> = ({
  title,
  subtitle,
  accentColor,
  showTrail = true,
  onComplete,
  onCancel,
  onUsePin,
}) => {
  const [points, setPoints] = useState<GesturePoint[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const drawingRef = useRef(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const toLocal = (clientX: number, clientY: number): GesturePoint => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const handleDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    setFeedback(null);
    setPoints([toLocal(e.clientX, e.clientY)]);
  };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drawingRef.current) return;
    setPoints((prev) => [...prev, toLocal(e.clientX, e.clientY)]);
  };

  const handleUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (points.length < 6) {
      setFeedback('Draw a longer single stroke');
      return;
    }
    const result = onComplete(points);
    if (result === false) {
      setFeedback('No match — try again');
      setTimeout(() => setPoints([]), 380);
    }
  };

  const pathD =
    points.length > 1
      ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
      : '';

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/80 p-5 backdrop-blur-xl">
      <div className="w-full max-w-sm rounded-[28px] border border-white/15 bg-[#14161A] p-5 shadow-2xl">
        <div className="mb-3 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Lock size={15} style={{ color: accentColor }} />
              {title}
            </div>
            <p className="mt-0.5 text-xs text-white/55">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white/80"
          >
            <X size={15} />
          </button>
        </div>

        <div
          ref={boxRef}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          className="relative h-64 w-full touch-none overflow-hidden rounded-2xl border border-dashed border-white/20 bg-black/45"
        >
          {points.length === 0 && (
            <div className="pointer-events-none flex h-full items-center justify-center text-xs text-white/35">
              Draw one continuous symbol here
            </div>
          )}
          {showTrail && pathD && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full">
              <path
                d={pathD}
                fill="none"
                stroke={accentColor}
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0 0 8px ${accentColor})` }}
              />
            </svg>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs">
          <span className={feedback ? 'text-amber-300' : 'text-white/45'}>
            {feedback || 'Single-stroke $1 gesture matcher'}
          </span>
          {onUsePin && (
            <button type="button" onClick={onUsePin} className="font-semibold text-white/85 underline underline-offset-4">
              Use PIN
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
