export interface GesturePoint {
  x: number;
  y: number;
}

const RESAMPLE_COUNT = 48;
const SQUARE_SIZE = 250;
const DIAGONAL = Math.hypot(SQUARE_SIZE, SQUARE_SIZE);
const HALF_DIAGONAL = 0.5 * DIAGONAL;
const ANGLE_RANGE = (45 * Math.PI) / 180;
const ANGLE_PRECISION = (2 * Math.PI) / 180;
const PHI = 0.5 * (-1 + Math.sqrt(5));

function distance(a: GesturePoint, b: GesturePoint): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function pathLength(points: GesturePoint[]): number {
  let d = 0;
  for (let i = 1; i < points.length; i++) {
    d += distance(points[i - 1], points[i]);
  }
  return d;
}

function centroid(points: GesturePoint[]): GesturePoint {
  let x = 0;
  let y = 0;
  for (const p of points) {
    x += p.x;
    y += p.y;
  }
  return { x: x / points.length, y: y / points.length };
}

function indicativeAngle(points: GesturePoint[]): number {
  const c = centroid(points);
  return Math.atan2(c.y - points[0].y, c.x - points[0].x);
}

function rotateBy(points: GesturePoint[], radians: number): GesturePoint[] {
  const c = centroid(points);
  const cosA = Math.cos(radians);
  const sinA = Math.sin(radians);
  return points.map((p) => {
    const dx = p.x - c.x;
    const dy = p.y - c.y;
    return {
      x: dx * cosA - dy * sinA + c.x,
      y: dx * sinA + dy * cosA + c.y,
    };
  });
}

function scaleTo(points: GesturePoint[], size: number): GesturePoint[] {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y);
    maxY = Math.max(maxY, p.y);
  }
  const w = Math.max(1, maxX - minX);
  const h = Math.max(1, maxY - minY);
  return points.map((p) => ({
    x: p.x * (size / w),
    y: p.y * (size / h),
  }));
}

function translateTo(points: GesturePoint[], target: GesturePoint): GesturePoint[] {
  const c = centroid(points);
  return points.map((p) => ({
    x: p.x + target.x - c.x,
    y: p.y + target.y - c.y,
  }));
}

function resample(points: GesturePoint[], n: number): GesturePoint[] {
  const src = points.map((p) => ({ ...p }));
  const total = pathLength(src);
  if (total <= 1e-4) return src.slice(0, n);
  const interval = total / (n - 1);
  let accumulated = 0;
  const out: GesturePoint[] = [src[0]];
  let i = 1;
  while (i < src.length) {
    const d = distance(src[i - 1], src[i]);
    if (accumulated + d >= interval && d > 1e-4) {
      const ratio = (interval - accumulated) / d;
      const q: GesturePoint = {
        x: src[i - 1].x + ratio * (src[i].x - src[i - 1].x),
        y: src[i - 1].y + ratio * (src[i].y - src[i - 1].y),
      };
      out.push(q);
      src.splice(i, 0, q);
      accumulated = 0;
    } else {
      accumulated += d;
    }
    i++;
  }
  while (out.length < n) out.push(src[src.length - 1]);
  return out.slice(0, n);
}

function pathDistance(a: GesturePoint[], b: GesturePoint[]): number {
  const count = Math.min(a.length, b.length);
  if (count === 0) return Infinity;
  let sum = 0;
  for (let i = 0; i < count; i++) {
    sum += distance(a[i], b[i]);
  }
  return sum / count;
}

function distanceAtBestAngle(
  points: GesturePoint[],
  template: GesturePoint[],
  aStart: number,
  bStart: number,
  threshold: number,
): number {
  let a = aStart;
  let b = bStart;
  let x1 = PHI * a + (1 - PHI) * b;
  let f1 = pathDistance(rotateBy(points, x1), template);
  let x2 = (1 - PHI) * a + PHI * b;
  let f2 = pathDistance(rotateBy(points, x2), template);
  while (Math.abs(b - a) > threshold) {
    if (f1 < f2) {
      b = x2;
      x2 = x1;
      f2 = f1;
      x1 = PHI * a + (1 - PHI) * b;
      f1 = pathDistance(rotateBy(points, x1), template);
    } else {
      a = x1;
      x1 = x2;
      f1 = f2;
      x2 = (1 - PHI) * a + PHI * b;
      f2 = pathDistance(rotateBy(points, x2), template);
    }
  }
  return Math.min(f1, f2);
}

export function normalizeGesture(rawPoints: GesturePoint[]): GesturePoint[] {
  if (rawPoints.length < 4) return [];
  const resampled = resample(rawPoints, RESAMPLE_COUNT);
  const angle = indicativeAngle(resampled);
  const rotated = rotateBy(resampled, -angle);
  const scaled = scaleTo(rotated, SQUARE_SIZE);
  return translateTo(scaled, { x: 0, y: 0 });
}

export function matchGestureScore(
  candidateRaw: GesturePoint[],
  templateNormalized: GesturePoint[],
): number {
  if (candidateRaw.length < 4 || templateNormalized.length < 4) return 0;
  const candidate = normalizeGesture(candidateRaw);
  if (candidate.length === 0) return 0;
  const d = distanceAtBestAngle(candidate, templateNormalized, -ANGLE_RANGE, ANGLE_RANGE, ANGLE_PRECISION);
  return Math.max(0, Math.min(1, 1 - d / HALF_DIAGONAL));
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  const arr = new Uint8Array(hex.length / 2);
  for (let i = 0; i < arr.length; i++) {
    arr[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return arr;
}

export async function hashPinSecure(pin: string): Promise<string> {
  const iterations = 100000;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    keyMaterial,
    256,
  );
  return `v2$${iterations}$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(bits))}`;
}

export async function verifyPin(pin: string, stored: string): Promise<boolean> {
  if (!stored || !pin) return false;
  if (stored.startsWith('v2$')) {
    const parts = stored.split('$');
    if (parts.length !== 4) return false;
    const iterations = parseInt(parts[1], 10);
    const saltHex = parts[2];
    const expectedHex = parts[3];
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(pin), 'PBKDF2', false, [
      'deriveBits',
    ]);
    const saltBytes = hexToBytes(saltHex);
    const saltBuffer = saltBytes.buffer.slice(saltBytes.byteOffset, saltBytes.byteOffset + saltBytes.byteLength) as ArrayBuffer;
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: saltBuffer, iterations, hash: 'SHA-256' },
      keyMaterial,
      256,
    );
    const actualHex = bytesToHex(new Uint8Array(bits));
    if (actualHex.length !== expectedHex.length) return false;
    let diff = 0;
    for (let i = 0; i < actualHex.length; i++) {
      diff |= actualHex.charCodeAt(i) ^ expectedHex.charCodeAt(i);
    }
    return diff === 0;
  }
  // Legacy v1 SHA-256 compatibility
  const enc = new TextEncoder();
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(`rapids_recovery_v1::${pin}`));
  return bytesToHex(new Uint8Array(digest)) === stored;
}
