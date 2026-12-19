import React from 'react';
import { ClockSettings, ClockStyle } from '../types/launcher';
import { argbToHex, argbToRgba } from '../utils/color';
import { getFontFamilyCss } from '../utils/fonts';

const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];
const KANJI_NUM = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];

function toRoman(num: number): string {
  if (num <= 0) return 'N';
  const table: [number, string][] = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let n = num;
  let out = '';
  for (const [v, s] of table) {
    while (n >= v) {
      out += s;
      n -= v;
    }
  }
  return out;
}

function toWords(n: number): string {
  if (n === 0) return "o'clock";
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return o === 0 ? TENS[t] : `${TENS[t]} ${ONES[o]}`;
}

function toKanji(n: number): string {
  if (n <= 10) return KANJI_NUM[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return `${t > 1 ? KANJI_NUM[t] : ''}十${o > 0 ? KANJI_NUM[o] : ''}`;
}

function formatParts(now: Date, use24h: boolean) {
  const rawH = now.getHours();
  const h = use24h ? rawH : rawH % 12 || 12;
  const m = now.getMinutes();
  const s = now.getSeconds();
  const hh = String(h).padStart(2, '0');
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  const ampm = rawH >= 12 ? 'PM' : 'AM';
  const dateStr = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const dayStr = now.toLocaleDateString(undefined, { weekday: 'long' });
  return { rawH, h, m, s, hh, mm, ss, ampm, dateStr, dayStr };
}

function AnalogDial({
  style,
  now,
  color,
  accent,
  size,
}: {
  style: ClockStyle;
  now: Date;
  color: string;
  accent: string;
  size: number;
}) {
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();
  const hourDeg = h * 30 + m * 0.5;
  const minDeg = m * 6 + s * 0.1;
  const secDeg = s * 6;
  const dim = Math.max(96, Math.min(200, size * 3.8));
  const isSquare = style === ClockStyle.ANALOG_SQUARE_TANK;
  const isSwiss = style === ClockStyle.ANALOG_SWISS_RAILWAY;
  const isBauhaus = style === ClockStyle.ANALOG_BAUHAUS;
  const isSunburst = style === ClockStyle.ANALOG_SUNBURST;
  const isDive = style === ClockStyle.ANALOG_DIVE_BEZEL;
  const isRoman = style === ClockStyle.ANALOG_ROMAN_CLASSIC;
  const isNoHands = style === ClockStyle.ANALOG_NO_HANDS_ORBIT;

  return (
    <svg width={dim} height={dim} viewBox="0 0 120 120" className="drop-shadow-lg">
      {isSquare ? (
        <rect x="8" y="8" width="104" height="104" rx="18" fill="rgba(12,14,18,0.42)" stroke={color} strokeWidth="2" />
      ) : (
        <circle
          cx="60"
          cy="60"
          r="54"
          fill={isSunburst ? 'rgba(245,158,11,0.14)' : 'rgba(12,14,18,0.34)'}
          stroke={isDive ? accent : color}
          strokeWidth={isDive ? '4' : '1.6'}
          strokeOpacity="0.85"
        />
      )}
      {style === ClockStyle.ANALOG_CHRONOGRAPH && (
        <>
          <circle cx="42" cy="68" r="13" fill="none" stroke={color} strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="78" cy="68" r="13" fill="none" stroke={color} strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="60" cy="40" r="11" fill="none" stroke={accent} strokeOpacity="0.65" strokeWidth="1" />
        </>
      )}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        const r1 = i % 3 === 0 ? 41 : 45;
        const r2 = 50;
        if (style === ClockStyle.ANALOG_DOT_INDEX) {
          return <circle key={i} cx={60 + Math.cos(a) * 46} cy={60 + Math.sin(a) * 46} r={i % 3 === 0 ? 2.8 : 1.5} fill={i % 3 === 0 ? accent : color} />;
        }
        return (
          <line
            key={i}
            x1={60 + Math.cos(a) * r1}
            y1={60 + Math.sin(a) * r1}
            x2={60 + Math.cos(a) * r2}
            y2={60 + Math.sin(a) * r2}
            stroke={isBauhaus && i % 3 === 0 ? accent : color}
            strokeWidth={i % 3 === 0 ? (isSwiss ? 3.2 : 2) : 1}
            strokeLinecap="round"
          />
        );
      })}
      {isRoman && (
        <>
          <text x="60" y="25" textAnchor="middle" fontSize="9" fill={color} fontFamily="Georgia, serif">XII</text>
          <text x="95" y="63" textAnchor="middle" fontSize="9" fill={color} fontFamily="Georgia, serif">III</text>
          <text x="60" y="102" textAnchor="middle" fontSize="9" fill={color} fontFamily="Georgia, serif">VI</text>
          <text x="25" y="63" textAnchor="middle" fontSize="9" fill={color} fontFamily="Georgia, serif">IX</text>
        </>
      )}
      {isNoHands ? (
        <>
          <circle cx={60 + Math.cos(((hourDeg - 90) * Math.PI) / 180) * 28} cy={60 + Math.sin(((hourDeg - 90) * Math.PI) / 180) * 28} r="5.5" fill={color} />
          <circle cx={60 + Math.cos(((minDeg - 90) * Math.PI) / 180) * 40} cy={60 + Math.sin(((minDeg - 90) * Math.PI) / 180) * 40} r="4" fill={accent} />
        </>
      ) : (
        <>
          <line x1="60" y1="60" x2="60" y2="33" stroke={color} strokeWidth={isSwiss ? '4' : '3'} strokeLinecap="round" transform={`rotate(${hourDeg} 60 60)`} />
          <line x1="60" y1="60" x2="60" y2="20" stroke={color} strokeWidth={isSwiss ? '2.8' : '2'} strokeLinecap="round" transform={`rotate(${minDeg} 60 60)`} />
          <line x1="60" y1="68" x2="60" y2="18" stroke={isSwiss ? '#EF4444' : accent} strokeWidth="1.4" strokeLinecap="round" transform={`rotate(${secDeg} 60 60)`} />
          {isSwiss && (
            <circle cx="60" cy="24" r="3.6" fill="#EF4444" transform={`rotate(${secDeg} 60 60)`} />
          )}
          <circle cx="60" cy="60" r="3.2" fill={isSwiss ? '#EF4444' : accent} />
        </>
      )}
    </svg>
  );
}

export const ClockFace: React.FC<{ clock: ClockSettings; now: Date }> = ({ clock, now }) => {
  const { h, m, s, hh, mm, ss, ampm, dateStr, dayStr, rawH } = formatParts(now, clock.use24Hour);
  const color = argbToHex(clock.colorArgb);
  const accent = argbToHex(clock.accentColorArgb);
  const fontFamily = getFontFamilyCss(clock.font);
  const size = clock.sizeSp;
  const shadow = clock.shadowEnabled ? '0 6px 24px rgba(0,0,0,0.48)' : 'none';
  const baseStyle: React.CSSProperties = {
    color,
    fontFamily,
    fontWeight: clock.fontWeight,
    letterSpacing: `${clock.letterSpacingSp}em`,
    textShadow: shadow,
    opacity: clock.alpha,
  };

  if (clock.style === ClockStyle.NONE) return null;

  // Analog family (16 styles)
  if (clock.style.startsWith('ANALOG_')) {
    return (
      <div className="flex flex-col items-center gap-2">
        <AnalogDial style={clock.style} now={now} color={color} accent={accent} size={size} />
        {clock.showDate && (
          <span className="text-[11px] uppercase tracking-[0.18em] opacity-80" style={{ color, fontFamily }}>
            {dateStr}
          </span>
        )}
      </div>
    );
  }

  // Split-Flap / Solari / Mechanical Hardware
  if (
    clock.style === ClockStyle.SPLIT_FLAP_FLIP ||
    clock.style === ClockStyle.SOLARI_BOARD ||
    clock.style === ClockStyle.MECHANICAL_ODOMETER ||
    clock.style === ClockStyle.CASSETTE_COUNTER ||
    clock.style === ClockStyle.NIXIE_TUBE_GLOW ||
    clock.style === ClockStyle.VFD_CYAN_TUBE ||
    clock.style === ClockStyle.SEVEN_SEGMENT_LED ||
    clock.style === ClockStyle.FOURTEEN_SEGMENT_ALPHANUM ||
    clock.style === ClockStyle.EINK_INK_SLAB
  ) {
    const isNixie = clock.style === ClockStyle.NIXIE_TUBE_GLOW;
    const isVfd = clock.style === ClockStyle.VFD_CYAN_TUBE;
    const isEink = clock.style === ClockStyle.EINK_INK_SLAB;
    const digitColor = isNixie ? '#FF9A3C' : isVfd ? '#22D3EE' : isEink ? '#111214' : color;
    const tileBg = isEink ? '#F3F2ED' : isNixie ? 'rgba(30,14,4,0.86)' : 'rgba(18,20,24,0.86)';
    return (
      <div className="flex flex-col gap-1.5" style={baseStyle}>
        <div className="flex items-center gap-1.5 tabular-nums">
          {[hh, mm].map((pair, idx) => (
            <React.Fragment key={idx}>
              <div
                className="relative flex items-center justify-center rounded-xl border border-white/15 px-3 py-1.5 shadow-lg"
                style={{
                  backgroundColor: tileBg,
                  fontSize: size * 0.92,
                  lineHeight: 1,
                  color: digitColor,
                  textShadow: isNixie ? '0 0 14px rgba(255,140,40,0.85)' : isVfd ? '0 0 14px rgba(34,211,238,0.7)' : 'none',
                }}
              >
                {pair}
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/45" />
              </div>
              {idx === 0 && <span style={{ fontSize: size * 0.65, color: accent }}>:</span>}
            </React.Fragment>
          ))}
          {clock.animateSeconds && (
            <span className="ml-1 rounded-lg bg-white/10 px-1.5 py-0.5 text-xs tabular-nums" style={{ color: accent }}>
              {ss}
            </span>
          )}
        </div>
        {clock.showDate && (
          <span className="text-[11px] uppercase tracking-[0.18em] opacity-75">{dateStr}</span>
        )}
      </div>
    );
  }

  // Binary, Hex, Code, Telemetry HUD family
  if (clock.style === ClockStyle.BINARY_MATRIX_DOTS || clock.style === ClockStyle.ABACUS_BEADS) {
    const cols = [Math.floor(rawH / 10), rawH % 10, Math.floor(m / 10), m % 10];
    return (
      <div className="flex flex-col gap-2" style={baseStyle}>
        <div className="flex gap-2.5 rounded-2xl border border-white/15 bg-black/40 p-3 backdrop-blur-md">
          {cols.map((digit, ci) => (
            <div key={ci} className="flex flex-col gap-1.5">
              {[8, 4, 2, 1].map((bit) => {
                const on = (digit & bit) !== 0;
                return (
                  <div
                    key={bit}
                    className="h-3.5 w-3.5 rounded-full transition-colors"
                    style={{
                      backgroundColor: on ? accent : 'rgba(255,255,255,0.12)',
                      boxShadow: on ? `0 0 10px ${accent}` : 'none',
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <span className="text-[11px] tabular-nums opacity-75">
          {hh}:{mm} · {dateStr}
        </span>
      </div>
    );
  }

  if (clock.style === ClockStyle.TERMINAL_BASH_PROMPT) {
    return (
      <div
        className="rounded-2xl border border-white/15 bg-black/55 px-4 py-3 font-mono text-xs backdrop-blur-md"
        style={{ color, textShadow: shadow }}
      >
        <div style={{ color: accent }}>$ lawncher --now</div>
        <div className="mt-1 tabular-nums" style={{ fontSize: size * 0.78, lineHeight: 1.05 }}>
          {hh}:{mm}:{ss}
        </div>
        {clock.showDate && <div className="mt-1 opacity-70">{dateStr}</div>}
      </div>
    );
  }

  if (clock.style === ClockStyle.JSON_OBJECT_CLOCK) {
    return (
      <div className="rounded-2xl border border-white/15 bg-black/55 px-4 py-3 font-mono text-xs leading-relaxed backdrop-blur-md" style={{ color }}>
        <div className="opacity-60">{'{'}</div>
        <div className="pl-3">
          <span style={{ color: accent }}>"time"</span>: <span className="tabular-nums">"{hh}:{mm}"</span>,
        </div>
        <div className="pl-3">
          <span style={{ color: accent }}>"date"</span>: "{dateStr}"
        </div>
        <div className="opacity-60">{'}'}</div>
      </div>
    );
  }

  if (clock.style === ClockStyle.HEXADECIMAL_TIME) {
    return (
      <div className="flex flex-col gap-1" style={baseStyle}>
        <div className="tabular-nums" style={{ fontSize: size * 0.9, lineHeight: 1 }}>
          <span style={{ color: accent }}>0x</span>
          {rawH.toString(16).toUpperCase().padStart(2, '0')}
          <span className="opacity-45">:</span>
          {m.toString(16).toUpperCase().padStart(2, '0')}
        </div>
        <span className="text-[11px] uppercase tracking-[0.16em] opacity-75">
          {hh}:{mm} · {dateStr}
        </span>
      </div>
    );
  }

  if (clock.style === ClockStyle.F1_PIT_TELEMETRY || clock.style === ClockStyle.FUTURISTIC_HUD || clock.style === ClockStyle.CYBER_BRACKET_VISOR || clock.style === ClockStyle.FLIGHT_ALTIMETER || clock.style === ClockStyle.UTC_ZULU_DISPATCH) {
    return (
      <div className="rounded-2xl border border-white/15 bg-black/42 px-4 py-2.5 backdrop-blur-md" style={baseStyle}>
        <div className="flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: accent }}>
          <span>{clock.style === ClockStyle.F1_PIT_TELEMETRY ? 'PIT TELEMETRY' : clock.style === ClockStyle.UTC_ZULU_DISPATCH ? 'UTC ZULU' : 'TIME HUD'}</span>
          <span>{dateStr}</span>
        </div>
        <div className="mt-0.5 flex items-baseline gap-2 tabular-nums leading-none" style={{ fontSize: size }}>
          <span>{hh}:{mm}</span>
          <span className="text-sm font-semibold opacity-75" style={{ color: accent }}>:{ss}</span>
        </div>
      </div>
    );
  }

  // Orbital / Progress Ring family
  if (
    clock.style === ClockStyle.ORBIT_RING ||
    clock.style === ClockStyle.CHRONO_KINETIC ||
    clock.style === ClockStyle.POMODORO_RING_60 ||
    clock.style === ClockStyle.CONCENTRIC_HALO ||
    clock.style === ClockStyle.LUNAR_PHASE_DIAL ||
    clock.style === ClockStyle.ECLIPSE_CORONA ||
    clock.style === ClockStyle.RADAR_SONAR_SWEEP
  ) {
    const dim = Math.max(118, Math.min(200, size * 4.1));
    const r = 48;
    const circ = 2 * Math.PI * r;
    const progress = (m + s / 60) / 60;
    return (
      <div className="relative flex items-center justify-center" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
          <circle cx="60" cy="60" r={r} fill="rgba(12,14,18,0.34)" stroke="rgba(255,255,255,0.16)" strokeWidth="4" />
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={accent}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - progress)}
          />
          {clock.style === ClockStyle.CONCENTRIC_HALO && (
            <circle
              cx="60"
              cy="60"
              r="38"
              fill="none"
              stroke={color}
              strokeOpacity="0.4"
              strokeWidth="2"
              strokeDasharray={2 * Math.PI * 38}
              strokeDashoffset={2 * Math.PI * 38 * (1 - (rawH % 12) / 12)}
            />
          )}
        </svg>
        <div className="flex flex-col items-center tabular-nums" style={baseStyle}>
          <span style={{ fontSize: Math.max(22, size * 0.72), lineHeight: 1 }}>
            {hh}:{mm}
          </span>
          {clock.showDate && (
            <span className="mt-1 text-[10px] uppercase tracking-[0.16em] opacity-75">{dateStr}</span>
          )}
        </div>
      </div>
    );
  }

  // Day progress bar / Hourglass
  if (clock.style === ClockStyle.DAY_PROGRESS_BAR || clock.style === ClockStyle.HOURGLASS_SAND_BAR || clock.style === ClockStyle.THERMOMETER_COLUMN) {
    const pct = ((rawH * 60 + m) / 1440) * 100;
    return (
      <div className="min-w-[190px] rounded-2xl border border-white/15 bg-black/38 px-4 py-3 backdrop-blur-md" style={baseStyle}>
        <div className="flex items-baseline justify-between tabular-nums">
          <span style={{ fontSize: size * 0.88, lineHeight: 1 }}>{hh}:{mm}</span>
          <span className="text-[11px] font-semibold" style={{ color: accent }}>{Math.round(pct)}%</span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: accent }} />
        </div>
        {clock.showDate && <div className="mt-1.5 text-[10px] uppercase tracking-[0.16em] opacity-75">{dateStr}</div>}
      </div>
    );
  }

  // Word / Prose / Kanji / Roman family
  if (
    clock.style === ClockStyle.WORD_CLOCK ||
    clock.style === ClockStyle.WORD_MATRIX_GRID ||
    clock.style === ClockStyle.POETIC_TIME_OF_DAY ||
    clock.style === ClockStyle.FUZZY_QUARTER_PAST
  ) {
    const hourWord = ONES[(rawH % 12) || 12];
    const text =
      clock.style === ClockStyle.POETIC_TIME_OF_DAY
        ? rawH < 6
          ? 'quiet night'
          : rawH < 12
            ? 'soft morning'
            : rawH < 17
              ? 'bright afternoon'
              : rawH < 21
                ? 'golden evening'
                : 'late night'
        : clock.style === ClockStyle.FUZZY_QUARTER_PAST
          ? m < 10
            ? `${hourWord} o'clock`
            : m < 25
              ? `quarter past ${hourWord}`
              : m < 40
                ? `half past ${hourWord}`
                : `almost ${ONES[((rawH + 1) % 12) || 12]}`
          : `${hourWord} ${toWords(m)}`;
    return (
      <div className="flex flex-col gap-1" style={baseStyle}>
        <div className="max-w-[260px] capitalize leading-[1.06]" style={{ fontSize: Math.max(24, size * 0.92) }}>
          {text}
        </div>
        {clock.showDate && <span className="text-xs opacity-75">{dateStr}</span>}
      </div>
    );
  }

  if (clock.style === ClockStyle.ROMAN_NUMERAL_DIGITAL) {
    return (
      <div className="flex flex-col gap-1" style={baseStyle}>
        <div style={{ fontSize: size * 0.95, lineHeight: 1 }}>
          {toRoman(h)}<span style={{ color: accent }}> : </span>{m === 0 ? 'O' : toRoman(m)}
        </div>
        {clock.showDate && <span className="text-[11px] uppercase tracking-[0.2em] opacity-75">{dateStr}</span>}
      </div>
    );
  }

  if (clock.style === ClockStyle.JAPANESE_KANJI_TIME) {
    return (
      <div className="flex flex-col gap-1" style={baseStyle}>
        <div style={{ fontSize: size * 0.88, lineHeight: 1.05 }}>
          {toKanji(h)}時{m === 0 ? '' : `${toKanji(m)}分`}
        </div>
        {clock.showDate && <span className="text-[11px] opacity-75">{hh}:{mm} · {dateStr}</span>}
      </div>
    );
  }

  // Console & Bento Pills
  if (
    clock.style === ClockStyle.PILL_CAPSULE ||
    clock.style === ClockStyle.PS5_FLOATING_PILL ||
    clock.style === ClockStyle.STEAM_FPS_COUNTER ||
    clock.style === ClockStyle.MAC_MENU_BAR_TIME ||
    clock.style === ClockStyle.XBOX_BLADE_COUNTER ||
    clock.style === ClockStyle.FLOATING_RIBBON_TAG
  ) {
    return (
      <div
        className="inline-flex items-center gap-3 rounded-full border border-white/18 bg-black/42 px-4 py-2 backdrop-blur-xl"
        style={baseStyle}
      >
        <span className="tabular-nums leading-none" style={{ fontSize: Math.max(18, size * 0.72) }}>
          {hh}:{mm}
        </span>
        {clock.showDate && (
          <>
            <span className="h-3.5 w-px bg-white/25" />
            <span className="text-xs font-medium opacity-80">{dateStr}</span>
          </>
        )}
      </div>
    );
  }

  if (clock.style === ClockStyle.GEOMETRIC_GRID || clock.style === ClockStyle.FROSTED_BENTO_QUAD || clock.style === ClockStyle.GLASS_MORPHIC_SPLIT || clock.style === ClockStyle.PILL_STACK_VERTICAL) {
    return (
      <div className="flex items-stretch gap-2" style={baseStyle}>
        <div className="rounded-2xl border border-white/16 bg-white/[0.08] px-3.5 py-2.5 backdrop-blur-xl tabular-nums" style={{ fontSize: size, lineHeight: 1 }}>
          {hh}
        </div>
        <div
          className="rounded-2xl border px-3.5 py-2.5 backdrop-blur-xl tabular-nums"
          style={{
            fontSize: size,
            lineHeight: 1,
            backgroundColor: argbToRgba(clock.accentColorArgb, 0.22),
            borderColor: argbToRgba(clock.accentColorArgb, 0.45),
          }}
        >
          {mm}
        </div>
      </div>
    );
  }

  if (clock.style === ClockStyle.BRUTALIST_BOX_STAMP || clock.style === ClockStyle.DOUBLE_BORDER_FRAME || clock.style === ClockStyle.CARD_STAMP_POSTAGE || clock.style === ClockStyle.TYPEWRITER_SLIP) {
    return (
      <div
        className="rounded-md bg-black/40 px-4 py-2.5 backdrop-blur-md"
        style={{
          ...baseStyle,
          border: clock.style === ClockStyle.DOUBLE_BORDER_FRAME ? `3px double ${color}` : `2.5px solid ${accent}`,
        }}
      >
        <div className="tabular-nums leading-none" style={{ fontSize: size }}>
          {hh}:{mm}
        </div>
        {clock.showDate && <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>{dayStr} · {dateStr}</div>}
      </div>
    );
  }

  // Swiss / Editorial / Default Typography Styles
  if (clock.style === ClockStyle.EDITORIAL_STACKED || clock.style === ClockStyle.ULTRA_CONDENSED_TOWER || clock.style === ClockStyle.OFFSET_ASYMMETRIC) {
    return (
      <div className="flex flex-col leading-[0.86] tabular-nums" style={baseStyle}>
        <span style={{ fontSize: size * 1.38 }}>{hh}</span>
        <span style={{ fontSize: size * 1.38, color: accent, paddingLeft: clock.style === ClockStyle.OFFSET_ASYMMETRIC ? '0.35em' : 0 }}>
          {mm}
        </span>
        {clock.showDate && (
          <span className="mt-2 text-xs uppercase tracking-[0.18em] opacity-80">{dateStr}</span>
        )}
      </div>
    );
  }

  if (clock.style === ClockStyle.SWISS_SPLIT || clock.style === ClockStyle.DUAL_TONE_HERO || clock.style === ClockStyle.SWISS_RAILWAY_BADGE) {
    return (
      <div className="flex flex-col gap-1" style={baseStyle}>
        <div className="flex items-baseline gap-1.5 leading-none tabular-nums">
          <span style={{ fontSize: size * 1.24 }}>{hh}</span>
          <span style={{ fontSize: size * 1.24, color: accent }}>{mm}</span>
          {!clock.use24Hour && <span className="ml-1 text-xs font-semibold opacity-75">{ampm}</span>}
        </div>
        {clock.showDate && <span className="text-xs font-medium uppercase tracking-[0.16em] opacity-80">{dayStr}, {dateStr}</span>}
      </div>
    );
  }

  if (clock.style === ClockStyle.OUTLINE_HOLLOW) {
    return (
      <div className="flex flex-col gap-1" style={{ ...baseStyle, WebkitTextStroke: `1.8px ${color}`, color: 'transparent' }}>
        <div className="leading-none tabular-nums" style={{ fontSize: size * 1.35 }}>
          {hh}:{mm}
        </div>
        {clock.showDate && (
          <span className="text-xs uppercase tracking-[0.18em]" style={{ color, WebkitTextStroke: '0px' }}>
            {dateStr}
          </span>
        )}
      </div>
    );
  }

  if (clock.style === ClockStyle.VERTICAL_RAIL || clock.style === ClockStyle.EDITORIAL_BYLINE) {
    return (
      <div className="flex items-center gap-3" style={baseStyle}>
        <div className="h-16 w-[2px] rounded-full" style={{ backgroundColor: accent }} />
        <div className="flex flex-col tabular-nums leading-none">
          <span style={{ fontSize: size * 0.96 }}>{hh}</span>
          <span className="opacity-75" style={{ fontSize: size * 0.96 }}>{mm}</span>
        </div>
      </div>
    );
  }

  if (clock.style === ClockStyle.GIANT_WATERMARK) {
    return (
      <div className="select-none tabular-nums leading-none opacity-45" style={{ ...baseStyle, fontSize: size * 2.1 }}>
        {hh}:{mm}
      </div>
    );
  }

  if (clock.style === ClockStyle.DOT_MATRIX) {
    return (
      <div className="flex flex-col gap-1" style={{ ...baseStyle, fontFamily: getFontFamilyCss('DOT_GOTHIC_16') }}>
        <div className="tabular-nums leading-none tracking-[0.06em]" style={{ fontSize: size * 1.15 }}>
          {hh}<span style={{ color: accent }}>:</span>{mm}
        </div>
        {clock.showDate && <span className="text-[11px] uppercase tracking-[0.2em] opacity-75">{dateStr}</span>}
      </div>
    );
  }

  // Fallback for remaining Minimal / Serif / Editorial / Sketch styles
  return (
    <div className="flex flex-col gap-0.5" style={baseStyle}>
      <div className="flex items-baseline gap-1.5 leading-none tabular-nums" style={{ fontSize: clock.style === ClockStyle.SERIF_DISPLAY ? size * 1.2 : size }}>
        <span>{hh}:{mm}</span>
        {clock.animateSeconds && <span className="text-sm opacity-75" style={{ color: accent }}>{ss}</span>}
        {!clock.use24Hour && <span className="text-xs font-medium opacity-70">{ampm}</span>}
      </div>
      {clock.showDate && (
        <span className="text-xs font-medium opacity-80" style={{ letterSpacing: '0.06em' }}>
          {dateStr}
        </span>
      )}
    </div>
  );
};
