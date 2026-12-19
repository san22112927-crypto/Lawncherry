export function argbToHex(argb: number): string {
  const rgb = (argb >>> 0) & 0xffffff;
  return `#${rgb.toString(16).padStart(6, '0')}`;
}

export function hexToArgb(hex: string, alpha = 1): number {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const rgb = parseInt(full, 16) || 0;
  const a = Math.max(0, Math.min(255, Math.round(alpha * 255)));
  return ((a << 24) | rgb) >>> 0;
}

export function argbToRgba(argb: number, alphaOverride?: number): string {
  const u = argb >>> 0;
  const a = alphaOverride !== undefined ? alphaOverride : ((u >>> 24) & 0xff) / 255;
  const r = (u >>> 16) & 0xff;
  const g = (u >>> 8) & 0xff;
  const b = u & 0xff;
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, a)).toFixed(3)})`;
}

export function getLuminance(argb: number): number {
  const u = argb >>> 0;
  const r = ((u >>> 16) & 0xff) / 255;
  const g = ((u >>> 8) & 0xff) / 255;
  const b = (u & 0xff) / 255;
  const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function isLightColor(argb: number): boolean {
  return getLuminance(argb) > 0.52;
}

export function contrastInk(argb: number): string {
  return isLightColor(argb) ? '#101214' : '#F5F5F4';
}

export function withAlpha(hexOrArgb: string | number, alpha: number): string {
  if (typeof hexOrArgb === 'number') {
    return argbToRgba(hexOrArgb, alpha);
  }
  return argbToRgba(hexToArgb(hexOrArgb, 1), alpha);
}
