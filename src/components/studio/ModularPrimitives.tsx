import React from 'react';
import {
  ButtonShapePreset,
  CardModule,
  EffectsModule,
  ShapeModule,
  StudioConfig,
} from '../../types/studio';
import { getFontFamilyCss } from '../../utils/fonts';

export function hexToRgba(color: string, alpha: number): string {
  const clamped = Math.max(0, Math.min(1, alpha));
  if (!color) return `rgba(20, 22, 26, ${clamped})`;
  if (color.startsWith('rgba(') || color.startsWith('rgb(')) {
    const parts = color.match(/[\d.]+/g);
    if (parts && parts.length >= 3) {
      return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, ${clamped})`;
    }
    return color;
  }
  const clean = color.replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return `rgba(${r}, ${g}, ${b}, ${clamped})`;
  }
  if (clean.length >= 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${clamped})`;
  }
  return color;
}

export function getBackgroundStyle(config: StudioConfig): React.CSSProperties {
  const bg = config.background;
  const base = hexToRgba(bg.baseColor, bg.opacity);
  const second = hexToRgba(bg.secondaryColor, Math.min(1, bg.opacity + 0.04));
  const pat = Math.max(0, Math.min(1, bg.patternStrength));
  const patColor = bg.isLight ? `rgba(15,23,42,${0.08 * pat + 0.02})` : `rgba(255,255,255,${0.07 * pat + 0.02})`;

  const style: React.CSSProperties = {
    backgroundColor: base,
    color: config.typography.inkColor,
    fontFamily: getFontFamilyCss(config.typography.bodyFont),
  };

  if (bg.blurPx > 0) {
    style.backdropFilter = `blur(${bg.blurPx}px)`;
    style.WebkitBackdropFilter = `blur(${bg.blurPx}px)`;
  }

  switch (bg.mode) {
    case 'gradient':
      style.backgroundImage = `linear-gradient(160deg, ${base} 0%, ${second} 100%)`;
      break;
    case 'layered':
      style.backgroundImage = `linear-gradient(180deg, ${hexToRgba(bg.overlayColor, bg.opacity * 0.65)} 0%, ${base} 38%, ${second} 100%)`;
      break;
    case 'glass':
      style.backgroundImage = `radial-gradient(circle at 18% 12%, ${hexToRgba(bg.accentTint, 0.16)} 0%, transparent 45%), linear-gradient(180deg, ${hexToRgba(bg.baseColor, bg.opacity * 0.85)} 0%, ${hexToRgba(bg.secondaryColor, bg.opacity * 0.9)} 100%)`;
      break;
    case 'dot-grid':
      style.backgroundImage = `radial-gradient(${patColor} 1.15px, transparent 1.15px)`;
      style.backgroundSize = '18px 18px';
      break;
    case 'wireframe':
      style.backgroundImage = `linear-gradient(to right, ${patColor} 1px, transparent 1px), linear-gradient(to bottom, ${patColor} 1px, transparent 1px)`;
      style.backgroundSize = '28px 28px';
      break;
    case 'paper':
      style.backgroundImage = `radial-gradient(${patColor} 0.75px, transparent 0.75px), linear-gradient(180deg, ${base} 0%, ${second} 100%)`;
      style.backgroundSize = '14px 14px, 100% 100%';
      break;
    case 'duotone':
      style.backgroundImage = `linear-gradient(135deg, ${base} 0%, ${base} 48%, ${second} 100%)`;
      break;
    case 'editorial-rule':
      style.backgroundImage = `repeating-linear-gradient(180deg, transparent, transparent 39px, ${patColor} 39px, ${patColor} 40px)`;
      break;
    case 'radial-glow':
      style.backgroundImage = `radial-gradient(circle at 50% 0%, ${hexToRgba(bg.accentTint, 0.24)} 0%, transparent 52%), radial-gradient(circle at 90% 90%, ${hexToRgba(bg.secondaryColor, 0.9)} 0%, ${base} 60%)`;
      break;
    case 'split-tone':
      style.backgroundImage = `linear-gradient(90deg, ${base} 0%, ${base} 64%, ${second} 64%, ${second} 100%)`;
      break;
    case 'scanline':
      style.backgroundImage = `repeating-linear-gradient(0deg, ${hexToRgba('#000000', 0.22 * pat)} 0px, ${hexToRgba('#000000', 0.22 * pat)} 1px, transparent 1px, transparent 4px)`;
      break;
    default:
      break;
  }

  return style;
}

export function getCardShadow(card: CardModule, effects: EffectsModule, isLight: boolean): string {
  const intensity = Math.max(0, Math.min(1, effects.shadowIntensity));
  if (card.layout === 'offset-shadow') {
    const px = Math.max(3, Math.round(card.elevation * 2));
    return `${px}px ${px}px 0px ${card.borderColor}`;
  }
  if (card.layout === 'minimal-open' || card.elevation <= 0 || intensity <= 0.02) {
    return 'none';
  }
  const y = 3 + card.elevation * 4;
  const blur = 10 + card.elevation * 8;
  const alpha = (isLight ? 0.14 : 0.42) * intensity;
  return `0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha.toFixed(2)})`;
}

export function getClipPathForShape(shape: ButtonShapePreset | string, size = 10): string | undefined {
  if (shape === 'chamfer') {
    return `polygon(${size}px 0, 100% 0, 100% calc(100% - ${size}px), calc(100% - ${size}px) 100%, 0 100%, 0 ${size}px)`;
  }
  return undefined;
}

export function getControlRadius(shape: ButtonShapePreset, shapeMod: ShapeModule): string {
  switch (shape) {
    case 'pill':
      return '999px';
    case 'square':
      return '2px';
    case 'squircle':
      return `${Math.min(18, Math.max(10, shapeMod.controlRadiusPx === 999 ? 14 : shapeMod.controlRadiusPx))}px`;
    case 'chamfer':
      return '0px';
    default:
      return `${Math.min(16, Math.max(6, shapeMod.controlRadiusPx === 999 ? 10 : shapeMod.controlRadiusPx))}px`;
  }
}

export function getCardStyle(config: StudioConfig, elevated = false): React.CSSProperties {
  const { card, effects, background, shape } = config;
  const isChamfer = card.layout === 'chamfer';
  const fill = elevated ? card.elevatedColor : card.fillColor;
  const baseRadius = card.layout === 'editorial-ruled' ? 0 : Math.min(card.cornerRadiusPx, shape.cardRadiusPx + 8);
  const style: React.CSSProperties = {
    backgroundColor:
      card.layout === 'minimal-open'
        ? hexToRgba(fill, card.opacity * 0.42)
        : hexToRgba(fill, card.opacity),
    borderRadius: isChamfer ? 0 : `${baseRadius}px`,
    padding: `${Math.round(card.paddingPx * shape.spacingScale)}px`,
    boxShadow: getCardShadow(card, effects, background.isLight),
    clipPath: isChamfer ? getClipPathForShape('chamfer', 12) : undefined,
    transition: `transform ${effects.durationMs}ms cubic-bezier(0.16, 1, 0.3, 1), background-color ${effects.durationMs}ms ease, border-color ${effects.durationMs}ms ease, box-shadow ${effects.durationMs}ms ease`,
  };

  if (card.layout === 'glass-frost' || card.layout === 'pill-island' || card.layout === 'layered-stack') {
    const blur = Math.max(effects.blurPx, background.blurPx);
    if (blur > 0) {
      style.backdropFilter = `blur(${Math.min(28, blur)}px)`;
      style.WebkitBackdropFilter = `blur(${Math.min(28, blur)}px)`;
    }
  }

  if (card.layout === 'editorial-ruled') {
    style.borderTop = `${card.borderWidthPx}px solid ${card.borderColor}`;
    style.borderBottom = `${card.borderWidthPx}px solid ${card.borderColor}`;
  } else if (card.layout === 'minimal-open') {
    style.borderBottom = `${Math.max(1, card.borderWidthPx)}px solid ${card.borderColor}`;
  } else if (card.borderWidthPx > 0) {
    style.border = `${card.borderWidthPx}px solid ${card.borderColor}`;
  }

  if (card.layout === 'notch') {
    style.borderTop = `${Math.max(2, card.borderWidthPx + 1)}px solid ${config.button.fillColor}`;
  }

  return style;
}

export function getHeadingStyle(config: StudioConfig, sizeMultiplier = 1): React.CSSProperties {
  const t = config.typography;
  return {
    fontFamily: getFontFamilyCss(t.displayFont),
    fontWeight: t.headingWeight,
    letterSpacing: `${t.letterSpacingEm}em`,
    lineHeight: Math.max(1.1, t.lineHeight - 0.15),
    textAlign: t.align,
    color: t.inkColor,
    textTransform: t.headingCase === 'upper' ? 'uppercase' : t.headingCase === 'title' ? 'capitalize' : 'none',
    fontSize: `${Math.round(16 * t.scale * sizeMultiplier)}px`,
  };
}

export function getBodyStyle(config: StudioConfig, muted = false, sizePx = 13): React.CSSProperties {
  const t = config.typography;
  return {
    fontFamily: getFontFamilyCss(t.bodyFont),
    fontWeight: t.bodyWeight,
    lineHeight: t.lineHeight,
    color: muted ? t.mutedColor : t.inkColor,
    fontSize: `${Math.round(sizePx * t.scale)}px`,
  };
}

export function getMonoStyle(config: StudioConfig, sizePx = 11): React.CSSProperties {
  return {
    fontFamily: getFontFamilyCss(config.typography.monoFont),
    fontVariantNumeric: 'tabular-nums',
    fontSize: `${sizePx}px`,
  };
}

interface ModularButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  config: StudioConfig;
  tone?: 'primary' | 'secondary' | 'ghost';
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const ModularButton: React.FC<ModularButtonProps> = ({
  config,
  tone = 'primary',
  icon,
  children,
  className = '',
  style,
  ...rest
}) => {
  const b = config.button;
  const padClass =
    b.size === 'compact'
      ? 'px-3 py-1.5 text-[11px] min-h-[34px]'
      : b.size === 'large'
        ? 'px-5 py-2.5 text-sm min-h-[46px]'
        : 'px-4 py-2 text-xs min-h-[40px]';

  const variantStyle: React.CSSProperties = {
    borderRadius: getControlRadius(b.shape, config.shape),
    clipPath: getClipPathForShape(b.shape, 8),
    opacity: b.opacity,
    fontFamily: getFontFamilyCss(config.typography.bodyFont),
    transition: `transform ${config.effects.durationMs}ms cubic-bezier(0.16, 1, 0.3, 1), background-color ${config.effects.durationMs}ms ease, opacity ${config.effects.durationMs}ms ease`,
  };

  if (tone === 'primary') {
    if (b.variant === 'outlined' || b.variant === 'sharp-tab') {
      variantStyle.backgroundColor = 'transparent';
      variantStyle.border = `1.5px solid ${b.fillColor}`;
      variantStyle.color = config.background.isLight ? b.fillColor : b.fillColor;
    } else if (b.variant === 'tonal') {
      variantStyle.backgroundColor = hexToRgba(b.fillColor, 0.18);
      variantStyle.border = `1px solid ${hexToRgba(b.fillColor, 0.38)}`;
      variantStyle.color = config.background.isLight ? config.typography.inkColor : b.fillColor;
    } else if (b.variant === 'ghost') {
      variantStyle.backgroundColor = 'transparent';
      variantStyle.color = b.fillColor;
    } else if (b.variant === 'underline') {
      variantStyle.backgroundColor = 'transparent';
      variantStyle.borderRadius = '0px';
      variantStyle.borderBottom = `2px solid ${b.fillColor}`;
      variantStyle.color = config.typography.inkColor;
    } else if (b.variant === 'brutal-offset') {
      variantStyle.backgroundColor = b.fillColor;
      variantStyle.color = b.textColor;
      variantStyle.border = `2px solid ${config.typography.inkColor}`;
      variantStyle.boxShadow = `3px 3px 0px ${config.typography.inkColor}`;
    } else {
      variantStyle.backgroundColor = b.fillColor;
      variantStyle.color = b.textColor;
    }
  } else if (tone === 'secondary') {
    variantStyle.backgroundColor = hexToRgba(config.card.elevatedColor, Math.min(1, config.card.opacity));
    variantStyle.border = `1px solid ${config.card.borderColor}`;
    variantStyle.color = config.typography.inkColor;
  } else {
    variantStyle.backgroundColor = 'transparent';
    variantStyle.color = config.typography.mutedColor;
  }

  const iconOnly = b.iconPlacement === 'icon-only' && icon;

  return (
    <button
      type="button"
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-95 disabled:opacity-40 ${
        b.iconPlacement === 'top' ? 'flex-col py-2' : ''
      } ${padClass} ${className}`}
      style={{ ...variantStyle, ...style }}
      {...rest}
    >
      {icon && b.iconPlacement !== 'end' && icon}
      {!iconOnly && children}
      {icon && b.iconPlacement === 'end' && icon}
    </button>
  );
};

interface ModularClockProps {
  config: StudioConfig;
  now: Date;
  compact?: boolean;
  onClick?: () => void;
}

function toWordTime(now: Date): string {
  const words = [
    'twelve', 'one', 'two', 'three', 'four', 'five',
    'six', 'seven', 'eight', 'nine', 'ten', 'eleven',
  ];
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  if (m < 5) return `${words[h]} o'clock`;
  if (m < 12) return `five past ${words[h]}`;
  if (m < 20) return `quarter past ${words[h]}`;
  if (m < 28) return `twenty past ${words[h]}`;
  if (m < 35) return `half past ${words[h]}`;
  if (m < 42) return `twenty to ${words[(h + 1) % 12]}`;
  if (m < 52) return `quarter to ${words[(h + 1) % 12]}`;
  return `almost ${words[(h + 1) % 12]}`;
}

export const ModularClock: React.FC<ModularClockProps> = ({ config, now, compact = false, onClick }) => {
  const c = config.clock;
  const scale = compact ? 0.72 : 1;
  const fontSize = Math.round(c.sizePx * scale);
  const hoursRaw = now.getHours();
  const displayH = c.use24Hour ? String(hoursRaw).padStart(2, '0') : String(hoursRaw % 12 || 12).padStart(2, '0');
  const displayM = String(now.getMinutes()).padStart(2, '0');
  const displayS = String(now.getSeconds()).padStart(2, '0');
  const ampm = c.use24Hour ? '' : hoursRaw >= 12 ? 'PM' : 'AM';
  const dateStr = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const fontCss = getFontFamilyCss(c.font);
  const monoCss = getFontFamilyCss(config.typography.monoFont);

  const surfaceStyle: React.CSSProperties = {
    padding: c.surface === 'none' ? '2px 0' : `${Math.round(c.paddingPx * scale)}px`,
    borderRadius: c.surface === 'pill' ? '999px' : `${c.radiusPx}px`,
    textAlign: c.align,
    display: 'flex',
    flexDirection: 'column',
    alignItems: c.align === 'center' ? 'center' : c.align === 'right' ? 'flex-end' : 'flex-start',
    cursor: onClick ? 'pointer' : 'default',
  };

  if (c.surface === 'card' || c.surface === 'pill') {
    surfaceStyle.backgroundColor = hexToRgba(config.card.fillColor, Math.max(0.55, config.card.opacity));
    surfaceStyle.border = `1px solid ${config.card.borderColor}`;
  } else if (c.surface === 'bordered') {
    surfaceStyle.border = `${Math.max(1, config.card.borderWidthPx)}px solid ${config.card.borderColor}`;
    surfaceStyle.backgroundColor = hexToRgba(config.card.fillColor, 0.35);
  } else if (c.surface === 'split-band') {
    surfaceStyle.borderTop = `2px solid ${c.accentColor}`;
    surfaceStyle.borderBottom = `1px solid ${config.card.borderColor}`;
    surfaceStyle.backgroundColor = hexToRgba(config.card.elevatedColor, 0.5);
  } else if (c.surface === 'badge') {
    surfaceStyle.backgroundColor = c.accentColor;
    surfaceStyle.color = config.button.textColor;
  }

  const ink = c.surface === 'badge' ? config.button.textColor : c.color;
  const mutedInk = c.surface === 'badge' ? hexToRgba(config.button.textColor, 0.78) : config.typography.mutedColor;

  const renderDial = () => {
    const hAngle = ((hoursRaw % 12) + now.getMinutes() / 60) * 30;
    const mAngle = (now.getMinutes() + now.getSeconds() / 60) * 6;
    const sAngle = now.getSeconds() * 6;
    const d = compact ? 54 : 74;
    return (
      <div className="flex items-center gap-3">
        <svg width={d} height={d} viewBox="0 0 80 80" className="shrink-0">
          <circle cx="40" cy="40" r="36" fill="none" stroke={config.card.borderColor} strokeWidth="2" />
          {[0, 90, 180, 270].map((deg) => (
            <line
              key={deg}
              x1="40"
              y1="9"
              x2="40"
              y2="14"
              stroke={ink}
              strokeWidth="2"
              transform={`rotate(${deg} 40 40)`}
            />
          ))}
          <line x1="40" y1="40" x2="40" y2="21" stroke={ink} strokeWidth="3" strokeLinecap="round" transform={`rotate(${hAngle} 40 40)`} />
          <line x1="40" y1="40" x2="40" y2="14" stroke={ink} strokeWidth="2" strokeLinecap="round" transform={`rotate(${mAngle} 40 40)`} />
          {c.showSeconds && (
            <line x1="40" y1="44" x2="40" y2="12" stroke={c.accentColor} strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${sAngle} 40 40)`} />
          )}
          <circle cx="40" cy="40" r="2.5" fill={c.accentColor} />
        </svg>
        <div className="min-w-0">
          <div className="tabular-nums font-bold leading-none" style={{ fontFamily: fontCss, fontSize: `${Math.round(fontSize * 0.72)}px`, color: ink }}>
            {displayH}:{displayM}
          </div>
          {c.showDate && (
            <div className="mt-1 text-[11px]" style={{ color: mutedInk }}>
              {dateStr} {ampm}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={surfaceStyle} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
      {c.style === 'analog-dial' && renderDial()}

      {c.style === 'split-flap' && (
        <div className="flex flex-col" style={{ alignItems: surfaceStyle.alignItems }}>
          <div className="flex items-center gap-1.5 tabular-nums">
            {[displayH[0], displayH[1], ':', displayM[0], displayM[1]].map((ch, i) =>
              ch === ':' ? (
                <span key={i} className="font-bold" style={{ color: c.accentColor, fontSize: `${Math.round(fontSize * 0.8)}px` }}>
                  :
                </span>
              ) : (
                <span
                  key={i}
                  className="inline-flex items-center justify-center border font-bold"
                  style={{
                    fontFamily: monoCss,
                    fontSize: `${Math.round(fontSize * 0.75)}px`,
                    width: `${Math.round(fontSize * 0.72)}px`,
                    height: `${Math.round(fontSize * 0.98)}px`,
                    borderRadius: '3px',
                    backgroundColor: config.background.isLight ? '#181816' : '#0D0D0C',
                    color: '#F5F0DC',
                    borderColor: config.card.borderColor,
                  }}
                >
                  {ch}
                </span>
              ),
            )}
            {c.showSeconds && (
              <span className="ml-1 self-end pb-1 tabular-nums text-[11px]" style={{ fontFamily: monoCss, color: c.accentColor }}>
                {displayS}
              </span>
            )}
          </div>
          {c.showDate && <div className="mt-1.5 text-[11px]" style={{ fontFamily: monoCss, color: mutedInk }}>{dateStr}</div>}
        </div>
      )}

      {c.style === 'editorial-stacked' && (
        <div className="flex flex-col leading-[0.9]" style={{ alignItems: surfaceStyle.alignItems }}>
          <span className="tabular-nums font-bold" style={{ fontFamily: fontCss, fontSize: `${fontSize}px`, color: ink }}>
            {displayH}
          </span>
          <span className="tabular-nums font-bold" style={{ fontFamily: fontCss, fontSize: `${fontSize}px`, color: c.accentColor }}>
            {displayM}
          </span>
          {c.showDate && (
            <span className="mt-1.5 text-[11px]" style={{ color: mutedInk }}>
              {dateStr}{c.showSeconds ? ` · ${displayS}s` : ''}
            </span>
          )}
        </div>
      )}

      {c.style === 'orbit-ring' && (
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center" style={{ width: compact ? 54 : 70, height: compact ? 54 : 70 }}>
            <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
              <circle cx="40" cy="40" r="34" fill="none" stroke={config.card.borderColor} strokeWidth="4" />
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke={c.accentColor}
                strokeWidth="4"
                strokeDasharray={`${Math.round((now.getMinutes() / 60) * 213)} 213`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute tabular-nums text-[12px] font-bold" style={{ fontFamily: monoCss, color: ink }}>
              {displayH}:{displayM}
            </span>
          </div>
          {c.showDate && (
            <div className="text-left">
              <div className="text-xs font-semibold" style={{ color: ink }}>{dateStr}</div>
              <div className="text-[11px] tabular-nums" style={{ color: mutedInk }}>
                {Math.round(((hoursRaw * 60 + now.getMinutes()) / 1440) * 100)}% of day
              </div>
            </div>
          )}
        </div>
      )}

      {c.style === 'word-prose' && (
        <div>
          <div className="capitalize leading-tight" style={{ fontFamily: fontCss, fontSize: `${Math.round(fontSize * 0.85)}px`, color: ink }}>
            It is {toWordTime(now)}.
          </div>
          {c.showDate && <div className="mt-1 text-[11px]" style={{ color: mutedInk }}>{dateStr}</div>}
        </div>
      )}

      {c.style === 'bento-quad' && (
        <div className="grid grid-cols-2 gap-1.5">
          <div className="rounded-xl px-2.5 py-1.5 text-center tabular-nums font-bold" style={{ backgroundColor: c.accentColor, color: config.button.textColor, fontFamily: fontCss, fontSize: `${Math.round(fontSize * 0.7)}px` }}>
            {displayH}
          </div>
          <div className="rounded-xl border px-2.5 py-1.5 text-center tabular-nums font-bold" style={{ borderColor: config.card.borderColor, backgroundColor: hexToRgba(config.card.elevatedColor, 0.7), color: ink, fontFamily: fontCss, fontSize: `${Math.round(fontSize * 0.7)}px` }}>
            {displayM}
          </div>
          {c.showDate && (
            <div className="col-span-2 text-center text-[10px]" style={{ color: mutedInk }}>
              {dateStr}{c.showSeconds ? ` · ${displayS}` : ''}
            </div>
          )}
        </div>
      )}

      {c.style === 'brutalist-box' && (
        <div
          className="inline-flex flex-col border-2 px-3 py-1.5"
          style={{ borderColor: ink, boxShadow: `3px 3px 0px ${c.accentColor}`, backgroundColor: config.card.fillColor }}
        >
          <div className="tabular-nums font-extrabold leading-none" style={{ fontFamily: fontCss, fontSize: `${fontSize}px`, color: ink }}>
            {displayH}:{displayM}
          </div>
          {c.showDate && (
            <div className="mt-1 text-[10px] font-bold uppercase tracking-wider" style={{ fontFamily: monoCss, color: c.accentColor }}>
              {dateStr}
            </div>
          )}
        </div>
      )}

      {c.style === 'mono-hud' && (
        <div style={{ fontFamily: monoCss }}>
          <div className="flex items-baseline gap-2 tabular-nums leading-none">
            <span className="font-bold" style={{ fontSize: `${fontSize}px`, color: ink }}>
              {displayH}:{displayM}
            </span>
            {c.showSeconds && <span className="text-xs font-semibold" style={{ color: c.accentColor }}>:{displayS}</span>}
          </div>
          {c.showDate && (
            <div className="mt-1 text-[11px]" style={{ color: mutedInk }}>
              {dateStr} · {c.use24Hour ? '24H' : ampm}
            </div>
          )}
        </div>
      )}

      {c.style === 'swiss-split' && (
        <div>
          <div className="flex items-baseline gap-1.5 tabular-nums leading-none">
            <span className="font-bold" style={{ fontFamily: fontCss, fontSize: `${fontSize}px`, color: ink }}>
              {displayH}
            </span>
            <span className="font-light" style={{ fontFamily: fontCss, fontSize: `${Math.round(fontSize * 0.85)}px`, color: c.accentColor }}>
              {displayM}
            </span>
            {c.showSeconds && <span className="text-xs" style={{ fontFamily: monoCss, color: mutedInk }}>{displayS}</span>}
            {!c.use24Hour && <span className="text-[11px] font-medium" style={{ color: mutedInk }}>{ampm}</span>}
          </div>
          {c.showDate && <div className="mt-1 text-[11px]" style={{ color: mutedInk }}>{dateStr}</div>}
        </div>
      )}

      {c.style === 'minimal-inline' && (
        <div className="flex items-baseline gap-2.5">
          <span className="tabular-nums font-semibold leading-none" style={{ fontFamily: fontCss, fontSize: `${fontSize}px`, color: ink }}>
            {displayH}:{displayM}
            {c.showSeconds ? `:${displayS}` : ''}
          </span>
          {c.showDate && <span className="text-[11px]" style={{ color: mutedInk }}>{dateStr}</span>}
        </div>
      )}
    </div>
  );
};
