import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

/* ------------------------------------------------------------------ */
/*  Palette (light, precision-tech)                                    */
/* ------------------------------------------------------------------ */

export const INK = '#0E1116';
export const GRAPHITE = '#2B3038';
export const MUTED = '#5B6470';
export const ACCENT = '#1A5FD0';
export const PAPER = '#F4F5F7';

/** Resting fill of the wordmark: graphite to near-black. */
export const WORDMARK_GRADIENT =
  'linear-gradient(180deg, #4A505A 0%, #2B3038 38%, #15181D 72%, #0A0B0D 100%)';

/* ------------------------------------------------------------------ */
/*  Full-hero background textures (CSS)                                */
/* ------------------------------------------------------------------ */

const noiseSvg = (opacity: number, freq = 0.9) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'>` +
      `<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/>` +
      `<feColorMatrix values='0 0 0 0 0.05  0 0 0 0 0.1  0 0 0 0 0.2  0 0 0 1 0'/></filter>` +
      `<rect width='100%' height='100%' filter='url(#n)' opacity='${opacity}'/></svg>`,
  )}")`;

const grid = (major: string, minor: string, dot: string) => ({
  backgroundImage: [
    // registration dots at major intersections
    `radial-gradient(circle at 0.5px 0.5px, ${dot} 1.5px, transparent 2px)`,
    `repeating-linear-gradient(0deg, ${major} 0 1px, transparent 1px 120px)`,
    `repeating-linear-gradient(90deg, ${major} 0 1px, transparent 1px 120px)`,
    `repeating-linear-gradient(0deg, ${minor} 0 1px, transparent 1px 24px)`,
    `repeating-linear-gradient(90deg, ${minor} 0 1px, transparent 1px 24px)`,
  ].join(', '),
  backgroundSize: '120px 120px, auto, auto, auto, auto',
});

/** Base background grid: low opacity, always visible. */
export const BACKDROP_GRID = grid('rgba(14,17,22,0.10)', 'rgba(14,17,22,0.05)', 'rgba(14,17,22,0.28)');

/** Tinted grid shown only inside the cursor glow. */
export const BACKDROP_GRID_LIT = grid('rgba(26,95,208,0.26)', 'rgba(26,95,208,0.13)', 'rgba(26,95,208,0.6)');

export const BACKDROP_GRAIN = {
  backgroundImage: noiseSvg(0.35, 0.8),
  backgroundSize: '180px 180px',
};

/* ------------------------------------------------------------------ */
/*  Capability check: fine pointer + hover + >= md + motion allowed    */
/* ------------------------------------------------------------------ */

const FX_QUERY =
  '(hover: hover) and (pointer: fine) and (min-width: 768px) and (prefers-reduced-motion: no-preference)';

export function useCursorFxEnabled(): boolean {
  const [enabled, setEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(FX_QUERY).matches,
  );
  useEffect(() => {
    const mql = window.matchMedia(FX_QUERY);
    const onChange = () => setEnabled(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return enabled;
}

/* ------------------------------------------------------------------ */
/*  Canvas texture tiles (built once per devicePixelRatio)             */
/* ------------------------------------------------------------------ */

const GRID_TILE = 48; // css px; major line every tile, minor every 8px

function makeGridPattern(ctx: CanvasRenderingContext2D, dpr: number): CanvasPattern | null {
  const size = Math.round(GRID_TILE * dpr);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  if (!g) return null;
  const line = Math.max(1, Math.round(dpr * 0.75));
  const step = size / 6;
  g.fillStyle = 'rgba(26,95,208,0.32)';
  for (let i = 1; i < 6; i++) {
    const p = Math.round(i * step);
    g.fillRect(p, 0, line, size);
    g.fillRect(0, p, size, line);
  }
  g.fillStyle = 'rgba(26,95,208,0.75)';
  g.fillRect(0, 0, line, size);
  g.fillRect(0, 0, size, line);
  // small crosshair at the major intersection
  g.fillStyle = 'rgba(14,17,22,0.55)';
  const arm = Math.round(4 * dpr);
  g.fillRect(-arm, 0, arm * 2 + line, line);
  g.fillRect(size - arm, 0, arm, line);
  g.fillRect(0, size - arm, line, arm);
  g.fillRect(0, 0, line, arm + line);
  g.fillRect(0, 0, arm + line, line);
  const pat = ctx.createPattern(c, 'repeat');
  pat?.setTransform(new DOMMatrix().scale(1 / dpr));
  return pat;
}

function makeNoisePattern(ctx: CanvasRenderingContext2D): CanvasPattern | null {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  if (!g) return null;
  const img = g.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random();
    img.data[i] = 20;
    img.data[i + 1] = 40;
    img.data[i + 2] = 80;
    img.data[i + 3] = v > 0.5 ? Math.round((v - 0.5) * 70) : 0;
  }
  g.putImageData(img, 0, 0);
  return ctx.createPattern(c, 'repeat');
}

/* ------------------------------------------------------------------ */
/*  Engine: free-floating ink trail over the hero + lazy bg glow       */
/* ------------------------------------------------------------------ */

type Pt = { x: number; y: number };
type TrailPt = Pt & { t: number };

const TRAIL_TTL = 700; // ms a point lives before it has fully faded
const MAX_POINTS = 30; // history buffer length
const MIN_STEP = 1.5; // px the smoothed head must move before a new point is pushed
const HEAD_EASE = 0.24; // smoothed head chasing the raw cursor (inertia)
const GLOW_EASE = 0.05; // background glow is lazier still
const STROKE_EM = 0.135; // max trail width as a fraction of font size (~one Bebas stem)
const SUBDIV = 5; // catmull-rom subdivisions per history segment

// ---- stroke rendering style ------------------------------------------
const MASK_SCALE = 0.5; // trail masks are rendered at half CSS resolution (they get blurred anyway)
const FEATHER_PX = 9; // gaussian feather on the stroke edge, in CSS px
const CORE_FEATHER_PX = 5; // tighter blur on the dense inner core
const CORE_WIDTH = 0.45; // core width relative to the stroke
const JITTER = 0.3; // +/- fraction of width variation along each edge

/** Frame-rate independent lerp factor. */
const ease = (k: number, dt: number) => 1 - Math.pow(1 - k, dt / 16.667);

const smoothstep = (x: number) => x * x * (3 - 2 * x);

/** Deterministic 1D value noise in [-1, 1]; stable per point so edges don't flicker. */
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};
const valueNoise = (x: number) => {
  const i = Math.floor(x);
  const f = smoothstep(x - i);
  return hash(i) * (1 - f) + hash(i + 1) * f;
};
/** Two octaves of smoothed noise keyed on a point's timestamp. */
const edgeJitter = (t: number, seed: number) =>
  0.7 * valueNoise(t / 85 + seed) + 0.3 * valueNoise(t / 28 + seed * 3.1);

/** Does this browser apply CanvasRenderingContext2D.filter? (Older Safari ignores it.) */
function canvasFilterSupported(): boolean {
  const c = document.createElement('canvas');
  c.width = c.height = 5;
  const g = c.getContext('2d');
  if (!g || typeof g.filter !== 'string') return false;
  g.filter = 'blur(1px)';
  g.fillRect(2, 2, 1, 1);
  return g.getImageData(0, 0, 1, 1).data[3] > 0 || g.getImageData(1, 2, 1, 1).data[3] > 0;
}

/** Gaussian-blur `src` into `dst` (same size). Falls back to the shadowBlur trick. */
function blurInto(dst: CanvasRenderingContext2D, src: HTMLCanvasElement, radius: number, useFilter: boolean) {
  dst.setTransform(1, 0, 0, 1, 0, 0);
  dst.globalCompositeOperation = 'source-over';
  dst.clearRect(0, 0, dst.canvas.width, dst.canvas.height);
  if (useFilter) {
    dst.filter = `blur(${radius}px)`;
    dst.drawImage(src, 0, 0);
    dst.filter = 'none';
  } else {
    // draw the shape off-canvas and keep only its (blurred) shadow
    const off = src.width + 64;
    dst.shadowColor = '#000';
    dst.shadowBlur = radius * 2;
    dst.shadowOffsetX = off;
    dst.drawImage(src, -off, 0);
    dst.shadowColor = 'transparent';
    dst.shadowBlur = 0;
    dst.shadowOffsetX = 0;
  }
}

function makeLayer(): [HTMLCanvasElement, CanvasRenderingContext2D] | null {
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  return g ? [c, g] : null;
}

function catmullRom(pts: TrailPt[]): TrailPt[] {
  if (pts.length < 3) return pts.slice();
  const out: TrailPt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    for (let s = 0; s < SUBDIV; s++) {
      const u = s / SUBDIV;
      const u2 = u * u;
      const u3 = u2 * u;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
      out.push({
        x: f(p0.x, p1.x, p2.x, p3.x),
        y: f(p0.y, p1.y, p2.y, p3.y),
        t: p1.t + (p2.t - p1.t) * u,
      });
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

interface Options {
  enabled: boolean;
  cursorPos: Pt;
  sectionRef: RefObject<HTMLElement | null>;
  wordRef: RefObject<HTMLElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  glowRef: RefObject<HTMLElement | null>;
}

export function usePrecisionCursorFx({
  enabled,
  cursorPos,
  sectionRef,
  wordRef,
  canvasRef,
  glowRef,
}: Options) {
  const target = useRef<Pt | null>(null);
  const pointerInside = useRef(false);
  const kick = useRef<() => void>(() => {});

  // Latest cursor position comes from the hero's existing mousemove listener.
  useEffect(() => {
    if (cursorPos.x < 0) return;
    target.current = { x: cursorPos.x, y: cursorPos.y };
    pointerInside.current = true;
    kick.current();
  }, [cursorPos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const word = wordRef.current;
    const section = sectionRef.current;
    if (!enabled || !canvas || !word || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // ---- geometry: canvas spans the whole hero; stroke width keys off the wordmark
    let dpr = 1;
    let cssW = 0;
    let cssH = 0;
    let maxHalf = 8;
    let gridPat: CanvasPattern | null = null;
    let noisePat: CanvasPattern | null = null;
    let patDpr = 0;
    let baseGrad: CanvasGradient | null = null;

    // offscreen low-res layers: raw stroke, feathered stroke, raw core, feathered core, tinted core
    const layers = [makeLayer(), makeLayer(), makeLayer(), makeLayer(), makeLayer()];
    if (layers.some((l) => !l)) return;
    const [[bodyRaw, bodyRawCtx], [body, bodyCtx], [coreRaw, coreRawCtx], [core, coreCtx], [tint, tintCtx]] =
      layers as [HTMLCanvasElement, CanvasRenderingContext2D][];
    const useFilter = canvasFilterSupported();

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = rect.width;
      cssH = rect.height;
      canvas.width = Math.max(1, Math.round(cssW * dpr));
      canvas.height = Math.max(1, Math.round(cssH * dpr));
      prevBox = null;

      // keep the trail roughly one letter-stroke thick at every breakpoint
      maxHalf = (parseFloat(getComputedStyle(word).fontSize) * STROKE_EM) / 2;

      const mw = Math.max(1, Math.ceil(cssW * MASK_SCALE));
      const mh = Math.max(1, Math.ceil(cssH * MASK_SCALE));
      for (const c of [bodyRaw, body, coreRaw, core, tint]) {
        c.width = mw;
        c.height = mh;
      }

      if (patDpr !== dpr) {
        gridPat = makeGridPattern(ctx, dpr);
        noisePat = makeNoisePattern(ctx);
        patDpr = dpr;
      }
      baseGrad = ctx.createLinearGradient(0, 0, 0, cssH);
      baseGrad.addColorStop(0, '#F1F5FA');
      baseGrad.addColorStop(0.55, '#D6E1ED');
      baseGrad.addColorStop(1, '#B7C8DA');
      kick.current();
    };

    // ---- animation state ---------------------------------------------
    const pts: TrailPt[] = [];
    let head: Pt | null = null;
    let lastPushed: Pt | null = null;
    type Box = { x: number; y: number; w: number; h: number };
    let prevBox: Box | null = null;
    let glow: Pt | null = null;
    let glowStrength = 0;
    let raf = 0;
    let last = 0;

    const drawTrail = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      if (prevBox) ctx.clearRect(prevBox.x, prevBox.y, prevBox.w, prevBox.h);
      prevBox = null;
      if (!pts.length) return;

      const curve = catmullRom(pts);
      const n = curve.length;
      const life = (p: TrailPt) => Math.max(0, 1 - (now - p.t) / TRAIL_TTL);

      // ---- (1) build the stroke outline -----------------------------------
      // Opacity = age life x position along the buffer (head ~1, oldest point 0),
      // width = taper x per-edge smoothed jitter for an irregular brush edge.
      const L: Pt[] = [];
      const R: Pt[] = [];
      const Lc: Pt[] = [];
      const Rc: Pt[] = [];
      const A: number[] = [];
      for (let i = 0; i < n; i++) {
        const p = curve[i];
        const a = curve[Math.max(0, i - 1)];
        const b = curve[Math.min(n - 1, i + 1)];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        dx /= len;
        dy /= len;
        const f = life(p);
        const along = n > 1 ? i / (n - 1) : 1; // 0 = oldest, 1 = newest
        const taper = Math.min(1, (i + 1) / (n * 0.35));
        const hw = maxHalf * Math.pow(f, 0.6) * (0.25 + 0.75 * taper);
        const wl = hw * (1 + JITTER * edgeJitter(p.t, 1.7));
        const wr = hw * (1 + JITTER * edgeJitter(p.t, 9.3));
        L.push({ x: p.x - dy * wl, y: p.y + dx * wl });
        R.push({ x: p.x + dy * wr, y: p.y - dx * wr });
        // core sits slightly off-centre too, like uneven ink load
        const off = hw * 0.18 * edgeJitter(p.t, 4.2);
        const wc = hw * CORE_WIDTH;
        Lc.push({ x: p.x - dy * (wc + off), y: p.y + dx * (wc + off) });
        Rc.push({ x: p.x + dy * (wc - off), y: p.y - dx * (wc - off) });
        A.push(Math.pow(f, 0.85) * Math.pow(along, 0.8));
      }

      // bounds of the stroke plus room for the feather; every main-canvas op is limited to this
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const q of [...L, ...R]) {
        if (q.x < x0) x0 = q.x;
        if (q.y < y0) y0 = q.y;
        if (q.x > x1) x1 = q.x;
        if (q.y > y1) y1 = q.y;
      }
      const tipPt = curve[n - 1];
      x0 = Math.min(x0, tipPt.x - maxHalf);
      y0 = Math.min(y0, tipPt.y - maxHalf);
      x1 = Math.max(x1, tipPt.x + maxHalf);
      y1 = Math.max(y1, tipPt.y + maxHalf);
      const pad = FEATHER_PX * 3 + 4;
      const bx = Math.max(0, Math.floor(x0 - pad));
      const by = Math.max(0, Math.floor(y0 - pad));
      const box: Box = {
        x: bx,
        y: by,
        w: Math.min(cssW, Math.ceil(x1 + pad)) - bx,
        h: Math.min(cssH, Math.ceil(y1 + pad)) - by,
      };
      if (box.w <= 0 || box.h <= 0) return;
      prevBox = box;

      const paintStrip = (g: CanvasRenderingContext2D, l: Pt[], r: Pt[], gain: number, nibR: number) => {
        g.setTransform(MASK_SCALE, 0, 0, MASK_SCALE, 0, 0);
        g.globalCompositeOperation = 'source-over';
        g.clearRect(0, 0, cssW, cssH);
        for (let i = 0; i < n - 1; i++) {
          const alpha = ((A[i] + A[i + 1]) / 2) * gain;
          if (alpha <= 0.01) continue;
          g.fillStyle = `rgba(0,0,0,${alpha.toFixed(3)})`;
          g.beginPath();
          g.moveTo(l[i].x, l[i].y);
          g.lineTo(l[i + 1].x, l[i + 1].y);
          g.lineTo(r[i + 1].x, r[i + 1].y);
          g.lineTo(r[i].x, r[i].y);
          g.closePath();
          g.fill();
        }
        const tip = curve[n - 1];
        const tipF = life(tip);
        if (tipF > 0.01 && A[n - 1] > 0.01) {
          g.fillStyle = `rgba(0,0,0,${(A[n - 1] * gain).toFixed(3)})`;
          g.beginPath();
          g.arc(tip.x, tip.y, nibR * Math.pow(tipF, 0.6), 0, Math.PI * 2);
          g.fill();
        }
      };

      // body + dense core, each feathered with a gaussian blur (at half resolution)
      paintStrip(bodyRawCtx, L, R, 1, maxHalf);
      paintStrip(coreRawCtx, Lc, Rc, 0.9, maxHalf * CORE_WIDTH);
      blurInto(bodyCtx, bodyRaw, FEATHER_PX * MASK_SCALE, useFilter);
      blurInto(coreCtx, coreRaw, CORE_FEATHER_PX * MASK_SCALE, useFilter);

      // ---- (2) soft mask onto the main canvas -----------------------------
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(
        body,
        box.x * MASK_SCALE, box.y * MASK_SCALE, box.w * MASK_SCALE, box.h * MASK_SCALE,
        box.x, box.y, box.w, box.h,
      );
      // grainy dissolve so the feathered edge breaks up like dry ink rather than a clean fade
      if (noisePat) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = noisePat;
        ctx.fillRect(box.x, box.y, box.w, box.h);
      }

      // ---- (3) texture with tonal depth -----------------------------------
      // light steel base everywhere the stroke is...
      ctx.globalCompositeOperation = 'source-in';
      if (baseGrad) {
        ctx.fillStyle = baseGrad;
        ctx.fillRect(box.x, box.y, box.w, box.h);
      }
      // ...a deeper blueprint ink tone where the core is dense...
      tintCtx.setTransform(1, 0, 0, 1, 0, 0);
      tintCtx.globalCompositeOperation = 'source-over';
      tintCtx.clearRect(0, 0, tint.width, tint.height);
      tintCtx.drawImage(core, 0, 0);
      tintCtx.globalCompositeOperation = 'source-in';
      tintCtx.fillStyle = 'rgba(52, 86, 140, 0.62)';
      tintCtx.fillRect(0, 0, tint.width, tint.height);
      ctx.globalCompositeOperation = 'source-atop';
      ctx.drawImage(
        tint,
        box.x * MASK_SCALE, box.y * MASK_SCALE, box.w * MASK_SCALE, box.h * MASK_SCALE,
        box.x, box.y, box.w, box.h,
      );
      // ...then the grid and grain over both tones
      if (gridPat) {
        ctx.fillStyle = gridPat;
        ctx.fillRect(box.x, box.y, box.w, box.h);
      }
      if (noisePat) {
        ctx.fillStyle = noisePat;
        ctx.fillRect(box.x, box.y, box.w, box.h);
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    const frame = (now: number) => {
      const dt = Math.min(64, last ? now - last : 16.667);
      last = now;
      const t = target.current;
      if (!t) {
        raf = 0;
        return;
      }

      const sRect = section.getBoundingClientRect();
      const cRect = canvas.getBoundingClientRect();
      const inSection =
        pointerInside.current &&
        t.x >= sRect.left && t.x <= sRect.right && t.y >= sRect.top && t.y <= sRect.bottom;

      // smoothed head (inertia)
      if (!head) head = { ...t };
      const kh = ease(HEAD_EASE, dt);
      head.x += (t.x - head.x) * kh;
      head.y += (t.y - head.y) * kh;
      const headLag = Math.abs(t.x - head.x) + Math.abs(t.y - head.y);

      // push into the history buffer (canvas-local coords), drop the oldest
      if (inSection) {
        const lx = head.x - cRect.left;
        const ly = head.y - cRect.top;
        // compare against the last *pushed* point (survives expiry) so a resting
        // cursor never re-seeds the trail once it has faded
        if (!lastPushed || Math.hypot(lx - lastPushed.x, ly - lastPushed.y) >= MIN_STEP) {
          pts.push({ x: lx, y: ly, t: now });
          if (pts.length > MAX_POINTS) pts.shift();
          lastPushed = { x: lx, y: ly };
        }
      }
      while (pts.length && now - pts[0].t > TRAIL_TTL) pts.shift();

      drawTrail(now);

      // background glow
      let glowMotion = 0;
      const glowEl = glowRef.current;
      if (glowEl) {
        if (!glow) glow = { ...t };
        const kg = ease(GLOW_EASE, dt);
        glowMotion += Math.abs(t.x - glow.x) + Math.abs(t.y - glow.y);
        glow.x += (t.x - glow.x) * kg;
        glow.y += (t.y - glow.y) * kg;
        const goal = inSection ? 1 : 0;
        glowStrength += (goal - glowStrength) * ease(0.05, dt);
        glowMotion += Math.abs(goal - glowStrength) * 100;
        glowEl.style.setProperty('--gx', `${(glow.x - sRect.left).toFixed(1)}px`);
        glowEl.style.setProperty('--gy', `${(glow.y - sRect.top).toFixed(1)}px`);
        glowEl.style.opacity = glowStrength.toFixed(3);
      }

      // sleep when the trail is gone and everything has settled
      if (!pts.length && headLag < 0.3 && glowMotion < 0.4) {
        raf = 0;
        last = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    kick.current = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onLeave = () => {
      pointerInside.current = false;
      kick.current();
    };
    const onScroll = () => kick.current();

    const ro = new ResizeObserver(measure);
    ro.observe(canvas);
    ro.observe(word);
    measure();
    document.fonts?.ready.then(measure).catch(() => {});

    section.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      kick.current = () => {};
      ro.disconnect();
      section.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [enabled, sectionRef, wordRef, canvasRef, glowRef]);
}
