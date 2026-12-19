import React, { useRef } from 'react';
import { Disc3, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { ButtonShape, LauncherUiSurface, MediaPlaybackState, MusicPlayerMode, MusicPlayerSettings } from '../types/launcher';
import { argbToHex, argbToRgba } from '../utils/color';
import { getFontFamilyCss } from '../utils/fonts';

interface MusicPlayerCardProps {
  settings: MusicPlayerSettings;
  media: MediaPlaybackState;
  surface: LauncherUiSurface;
  arrangeMode?: boolean;
  inline?: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (posMs: number) => void;
  onMove?: (xFraction: number, yFraction: number) => void;
}

function fmtMs(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export const MusicPlayerCard: React.FC<MusicPlayerCardProps> = ({
  settings,
  media,
  surface,
  arrangeMode = false,
  inline = false,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onMove,
}) => {
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);

  if (!inline && (!settings.enabled || (!media.isActive && !settings.alwaysShowWhenIdle))) return null;

  const isAlt = surface === LauncherUiSurface.ALTERNATIVE_UI;
  const accent = isAlt ? '#C5F135' : argbToHex(settings.accentColorArgb);
  const inkOnAccent = isAlt ? '#101214' : '#0B0C0E';
  const radius =
    settings.shape === ButtonShape.PILL
      ? 999
      : settings.shape === ButtonShape.CIRCLE
        ? 36
        : settings.shape === ButtonShape.DIAMOND
          ? 12
          : isAlt
            ? 28
            : 22;
  const pct = media.durationMs > 0 ? Math.min(100, (media.positionMs / media.durationMs) * 100) : 0;
  const isExpanded = settings.mode === MusicPlayerMode.EXPANDED || inline;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!arrangeMode || inline || !onMove) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: settings.xFraction, oy: settings.yFraction };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!arrangeMode || !dragRef.current || !onMove) return;
    const parent = e.currentTarget.parentElement;
    if (!parent) return;
    onMove(
      Math.max(0.25, Math.min(0.75, dragRef.current.ox + (e.clientX - dragRef.current.sx) / parent.clientWidth)),
      Math.max(0.18, Math.min(0.9, dragRef.current.oy + (e.clientY - dragRef.current.sy) / parent.clientHeight)),
    );
  };

  const cardBody = (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => {
        dragRef.current = null;
      }}
      className={`border border-white/14 shadow-2xl backdrop-blur-xl transition-all ${
        arrangeMode ? 'cursor-grab ring-2 ring-dashed ring-[#C5F135]' : ''
      }`}
      style={{
        borderRadius: radius,
        backgroundColor: isAlt ? 'rgba(28, 31, 34, 0.94)' : argbToRgba(settings.backgroundColorArgb, settings.backgroundAlpha),
        color: isAlt ? '#F4F5F2' : argbToHex(settings.textColorArgb),
        fontFamily: getFontFamilyCss(settings.font),
        padding: isExpanded ? '16px 18px' : '11px 14px',
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10"
          style={{ backgroundColor: `${accent}24`, color: accent }}
        >
          <Disc3 size={22} className={media.isPlaying ? 'animate-spin' : ''} style={{ animationDuration: '4s' }} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold">{media.title}</div>
          <div className="truncate text-xs opacity-65">
            {media.artist} · {media.album}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full opacity-80 transition hover:bg-white/10 hover:opacity-100"
            aria-label="Previous track"
          >
            <SkipBack size={15} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full transition active:scale-95"
            style={{ backgroundColor: accent, color: inkOnAccent }}
            aria-label={media.isPlaying ? 'Pause' : 'Play'}
          >
            {media.isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" className="ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full opacity-80 transition hover:bg-white/10 hover:opacity-100"
            aria-label="Next track"
          >
            <SkipForward size={15} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-3">
          <input
            type="range"
            min={0}
            max={media.durationMs || 1}
            value={media.positionMs}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-white"
            style={{ accentColor: accent }}
            aria-label="Seek track"
          />
          <div className="mt-1 flex justify-between text-[10px] font-medium tabular-nums opacity-60">
            <span>{fmtMs(media.positionMs)}</span>
            <span>{fmtMs(media.durationMs)}</span>
          </div>
        </div>
      )}
      {!isExpanded && (
        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/12">
          <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: accent }} />
        </div>
      )}
    </div>
  );

  if (inline) return cardBody;

  return (
    <div
      className="pointer-events-auto absolute z-20"
      style={{
        left: `${settings.xFraction * 100}%`,
        top: `${settings.yFraction * 100}%`,
        width: `${Math.min(92, Math.max(56, settings.widthFraction * 100))}%`,
        maxWidth: 420,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {cardBody}
    </div>
  );
};
