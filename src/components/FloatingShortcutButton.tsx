import React, { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import {
  ButtonShape,
  FloatingActionLabel,
  FloatingButtonSettings,
  FloatingGestureSlot,
  VisualEffectStyle,
} from '../types/launcher';
import { argbToHex, argbToRgba } from '../utils/color';

interface FloatingShortcutButtonProps {
  settings: FloatingButtonSettings;
  arrangeMode: boolean;
  onMove: (xFraction: number, yFraction: number) => void;
  onTriggerSlot: (slot: FloatingGestureSlot) => void;
}

function getShapeClass(shape: ButtonShape): string {
  switch (shape) {
    case ButtonShape.CIRCLE:
      return 'rounded-full';
    case ButtonShape.PILL:
      return 'rounded-full px-5';
    case ButtonShape.DIAMOND:
      return 'rounded-xl rotate-45';
    default:
      return 'rounded-[20px]';
  }
}

export const FloatingShortcutButton: React.FC<FloatingShortcutButtonProps> = ({
  settings,
  arrangeMode,
  onMove,
  onTriggerSlot,
}) => {
  const startRef = useRef<{ x: number; y: number; origX: number; origY: number } | null>(null);
  const longPressTimer = useRef<number | null>(null);
  const tapTimer = useRef<number | null>(null);
  const tapCount = useRef(0);
  const [hudLabel, setHudLabel] = useState<string | null>(null);
  const [offset, setOffset] = useState({ dx: 0, dy: 0 });
  const didSlide = useRef(false);
  const didLongPress = useRef(false);

  if (!settings.enabled) return null;

  const bgHex = argbToHex(settings.colorArgb);
  const iconHex = argbToHex(settings.iconColorArgb);

  const clearTimers = () => {
    if (longPressTimer.current) {
      window.clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    didSlide.current = false;
    didLongPress.current = false;
    startRef.current = {
      x: e.clientX,
      y: e.clientY,
      origX: settings.xFraction,
      origY: settings.yFraction,
    };

    if (!arrangeMode) {
      longPressTimer.current = window.setTimeout(() => {
        didLongPress.current = true;
        onTriggerSlot(FloatingGestureSlot.LONG_PRESS);
        setHudLabel(null);
      }, 480);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!startRef.current) return;
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;

    if (arrangeMode) {
      const parent = e.currentTarget.parentElement;
      if (!parent) return;
      onMove(
        Math.max(0.08, Math.min(0.92, startRef.current.origX + dx / parent.clientWidth)),
        Math.max(0.1, Math.min(0.94, startRef.current.origY + dy / parent.clientHeight)),
      );
      return;
    }

    const dist = Math.hypot(dx, dy);
    if (dist > 18) {
      clearTimers();
      didSlide.current = true;
      const clamp = 28;
      setOffset({ dx: Math.max(-clamp, Math.min(clamp, dx * 0.45)), dy: Math.max(-clamp, Math.min(clamp, dy * 0.45)) });
      const slot =
        Math.abs(dx) > Math.abs(dy)
          ? dx < 0
            ? FloatingGestureSlot.SWIPE_LEFT
            : FloatingGestureSlot.SWIPE_RIGHT
          : dy < 0
            ? FloatingGestureSlot.SWIPE_UP
            : FloatingGestureSlot.SWIPE_DOWN;
      const binding = settings.bindings[slot];
      setHudLabel(binding ? binding.customLabel || FloatingActionLabel[binding.actionType] : null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    clearTimers();
    const start = startRef.current;
    startRef.current = null;
    setOffset({ dx: 0, dy: 0 });
    setHudLabel(null);

    if (arrangeMode || !start || didLongPress.current) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (didSlide.current && Math.hypot(dx, dy) > 26) {
      const slot =
        Math.abs(dx) > Math.abs(dy)
          ? dx < 0
            ? FloatingGestureSlot.SWIPE_LEFT
            : FloatingGestureSlot.SWIPE_RIGHT
          : dy < 0
            ? FloatingGestureSlot.SWIPE_UP
            : FloatingGestureSlot.SWIPE_DOWN;
      onTriggerSlot(slot);
      return;
    }

    // Handle single / double / triple tap
    tapCount.current += 1;
    if (tapTimer.current) window.clearTimeout(tapTimer.current);
    if (tapCount.current === 3) {
      tapCount.current = 0;
      onTriggerSlot(FloatingGestureSlot.TRIPLE_TAP);
      return;
    }
    tapTimer.current = window.setTimeout(() => {
      const count = tapCount.current;
      tapCount.current = 0;
      if (count === 2) {
        onTriggerSlot(FloatingGestureSlot.DOUBLE_TAP);
      } else {
        onTriggerSlot(FloatingGestureSlot.SINGLE_TAP);
      }
    }, 220);
  };

  const size = settings.sizeDp;
  const effectStyle: React.CSSProperties =
    settings.effect === VisualEffectStyle.GLOW
      ? { boxShadow: `0 0 26px ${argbToRgba(settings.colorArgb, 0.55)}` }
      : settings.effect === VisualEffectStyle.RING
        ? { boxShadow: `0 0 0 2px ${argbToRgba(settings.colorArgb, 0.45)}` }
        : settings.shadowEnabled
          ? { boxShadow: '0 10px 30px rgba(0,0,0,0.45)' }
          : {};

  return (
    <div
      className="pointer-events-auto absolute z-30 select-none"
      style={{
        left: `${settings.xFraction * 100}%`,
        top: `${settings.yFraction * 100}%`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {hudLabel && (
        <div className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-black/80 px-3 py-1 text-[11px] font-semibold text-white shadow-xl backdrop-blur-xl">
          {hudLabel}
        </div>
      )}
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Quick launch floating shortcut"
        className={`flex touch-none items-center justify-center transition-transform duration-150 active:scale-95 ${getShapeClass(settings.shape)} ${
          arrangeMode ? 'cursor-grab ring-2 ring-dashed ring-[#C5F135]' : 'cursor-pointer'
        }`}
        style={{
          width: settings.shape === ButtonShape.PILL ? size + 16 : size,
          height: size,
          backgroundColor: argbToRgba(settings.colorArgb, settings.alpha),
          color: iconHex,
          backdropFilter: settings.effect === VisualEffectStyle.FROST ? 'blur(16px)' : undefined,
          transform: `translate(${offset.dx}px, ${offset.dy}px)${settings.shape === ButtonShape.DIAMOND ? ' rotate(45deg)' : ''}`,
          border: `1px solid ${bgHex === '#FFFFFF' ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.22)'}`,
          ...effectStyle,
        }}
      >
        <Plus
          size={Math.round(size * 0.42)}
          strokeWidth={2.4}
          className={settings.shape === ButtonShape.DIAMOND ? '-rotate-45' : ''}
        />
      </button>
    </div>
  );
};
