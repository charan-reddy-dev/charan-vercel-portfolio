"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/lib/motion";

// Razorpay AI-Builders style decode: the portrait's luminance, sampled on a 7×9px cell grid,
// re-rendered as flowing binary/alphanumeric glyphs.
const CELL_W = 7;
const CELL_H = 9;
const GLYPHS = ["0", "1", "0", "1", "A", "F", "9", "X", "/", "<", ">"];
const FPS = 24;
const LENS_RADIUS = 135;
const SWEEP_MS = 1200;
const INK = "#05070d";
const AZURE = "#3b82f6";
const CYAN = "#38bdf8";
const EMERALD = "#10b981";

const smooth = (x: number) => {
  const t = Math.min(Math.max(x, 0), 1);
  return t * t * (3 - 2 * t);
};

// The intro sweep plays once per page load, not on every Motion toggle.
let swept = false;

type Props = {
  /** Lock the whole portrait into full code mode. */
  matrix: boolean;
};

/**
 * Canvas overlay that must be rendered inside the portrait's clipping container, next to its <img>
 * and before the bottom gradient overlays (so it inherits the arch clip and the obsidian fade).
 * Modes: ambient edge shimmer + cursor decode lens (default), full matrix (`matrix`), and a one-off
 * top-to-bottom decode sweep deferred until the page is idle. Throttled to 24fps and paused when the
 * tab is hidden, the hero is off-screen, or motion is off.
 */
export default function PortraitMatrix({ matrix }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const matrixRef = useRef(matrix);
  const kickRef = useRef<() => void>(() => {});
  const motion = useMotion();

  useEffect(() => {
    matrixRef.current = matrix;
    kickRef.current();
  }, [matrix]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const img = host?.querySelector("img");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !img || !ctx) return;

    let disposed = false;
    let ready = false;
    let visible = true;
    let frame = 0;
    let last = 0;
    let idle = 0;
    let cancelIdle = () => {};
    let resizeFrame = 0;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let dpr = 1;
    let font = "";
    let lum = new Float32Array(0);
    let weight = new Float32Array(0);
    let bg = new Uint8Array(0);
    let edge = new Uint8Array(0);
    let glyph = new Uint8Array(0);
    let tone = new Uint8Array(0);
    let mix = matrixRef.current ? 1 : 0;
    let sweepStart = -1;
    const lens = { x: 0, y: 0, tx: 0, ty: 0, k: 0, on: false };

    // Dark cells stay binary; brighter cells widen the pool to letters and symbols.
    const pick = (i: number) => {
      const pool = Math.min(GLYPHS.length, 4 + Math.round(lum[i] * (GLYPHS.length - 4)));
      return Math.floor(Math.random() * pool);
    };

    const sample = () => {
      w = host.clientWidth;
      h = host.clientHeight;
      if (!w || !h || !img.naturalWidth) return false;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / CELL_W);
      rows = Math.ceil(h / CELL_H);

      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return false;
      octx.drawImage(img, 0, 0, cols, rows);
      const data = octx.getImageData(0, 0, cols, rows).data;

      const n = cols * rows;
      lum = new Float32Array(n);
      weight = new Float32Array(n);
      bg = new Uint8Array(n);
      edge = new Uint8Array(n);
      glyph = new Uint8Array(n);
      tone = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        lum[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        // The studio backdrop is a bright, blue-dominant field; everything else is the subject.
        bg[i] = b > r + 25 && b > g + 5 && lum[i] > 0.4 ? 1 : 0;
        glyph[i] = pick(i);
      }
      for (let i = 0; i < n; i++) {
        const c = i % cols;
        const self = bg[i];
        edge[i] =
          (c > 0 && bg[i - 1] !== self) ||
          (c < cols - 1 && bg[i + 1] !== self) ||
          (i >= cols && bg[i - cols] !== self) ||
          (i + cols < n && bg[i + cols] !== self)
            ? 1
            : 0;
        weight[i] = bg[i] ? 0.18 : 0.3 + lum[i] * 0.7;
        tone[i] = !bg[i] && Math.random() < 0.035 ? 2 : lum[i] > 0.55 ? 1 : 0;
      }

      const family = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains").trim();
      font = `600 9px ${family ? `${family}, ` : ""}ui-monospace, monospace`;
      return true;
    };

    let ks = new Float32Array(0);

    const draw = (now: number, animate: boolean) => {
      const n = cols * rows;
      if (ks.length !== n) ks = new Float32Array(n);
      const t = now / 1000;
      const target = matrixRef.current ? 1 : 0;

      if (animate) {
        mix += (target - mix) * 0.22;
        if (Math.abs(target - mix) < 0.01) mix = target;
        lens.x += (lens.tx - lens.x) * 0.35;
        lens.y += (lens.ty - lens.y) * 0.35;
        lens.k += ((lens.on ? 1 : 0) - lens.k) * 0.2;
        const flips = (n * 0.07) | 0;
        for (let f = 0; f < flips; f++) {
          const i = (Math.random() * n) | 0;
          glyph[i] = pick(i);
        }
      } else {
        mix = target;
        lens.k = 0;
      }

      const band = Math.max(rows * 0.12, 4);
      let sweepRow = Number.NaN;
      if (sweepStart >= 0) {
        const p = (now - sweepStart) / SWEEP_MS;
        if (p >= 1) sweepStart = -1;
        else sweepRow = -band + (rows + 2 * band) * smooth(p);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Pass 1: per-cell intensity, and dissolve the photo underneath decoded cells.
      const r2 = LENS_RADIUS * LENS_RADIUS;
      ctx.fillStyle = INK;
      for (let i = 0; i < n; i++) {
        const c = i % cols;
        const row = (i / cols) | 0;
        let cover = mix;
        if (lens.k > 0.01) {
          const dx = c * CELL_W + CELL_W / 2 - lens.x;
          const dy = row * CELL_H + CELL_H / 2 - lens.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) cover = Math.max(cover, lens.k * smooth(1 - Math.sqrt(d2) / LENS_RADIUS));
        }
        if (!Number.isNaN(sweepRow)) {
          const d = Math.abs(row - sweepRow);
          if (d < band) cover = Math.max(cover, smooth(1 - d / band));
        }
        let k = cover;
        if (animate && edge[i]) {
          // Diagonal shimmer plus falling data streams along the silhouette.
          const wave = 0.5 + 0.5 * Math.sin(c * 0.35 + row * 0.55 - t * 2.4);
          const stream = (row + c * 7.3 + t * 14) % 22 < 2.5 ? 0.5 : 0;
          k = Math.max(k, wave ** 5 * 0.6, stream);
        }
        ks[i] = k;
        if (cover > 0.02) {
          ctx.globalAlpha = cover * 0.92;
          ctx.fillRect(c * CELL_W, row * CELL_H, CELL_W, CELL_H);
        }
      }

      // Pass 2: glyphs, batched by colour to minimise fillStyle switches.
      ctx.font = font;
      ctx.textBaseline = "top";
      const colors = [AZURE, CYAN, EMERALD];
      for (let tn = 0; tn < 3; tn++) {
        ctx.fillStyle = colors[tn];
        for (let i = 0; i < n; i++) {
          if (ks[i] < 0.03 || tone[i] !== tn) continue;
          ctx.globalAlpha = Math.min(ks[i] * weight[i], 1);
          ctx.fillText(GLYPHS[glyph[i]], (i % cols) * CELL_W + 1, ((i / cols) | 0) * CELL_H);
        }
      }
      ctx.globalAlpha = 1;
    };

    const running = () => ready && motion && visible && !document.hidden;

    const loop = (now: number) => {
      frame = 0;
      if (!running()) return;
      frame = requestAnimationFrame(loop);
      if (now - last < 1000 / FPS) return;
      last = now;
      draw(now, true);
    };

    const kick = () => {
      if (!ready) return;
      if (running()) {
        if (!frame) frame = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        draw(performance.now(), false);
      }
    };
    kickRef.current = kick;

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scale = w / (rect.width || 1);
      lens.tx = (e.clientX - rect.left) * scale;
      lens.ty = (e.clientY - rect.top) * scale;
      if (lens.k < 0.02) {
        lens.x = lens.tx;
        lens.y = lens.ty;
      }
      lens.on = true;
    };
    const onLeave = () => {
      lens.on = false;
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(host);
    document.addEventListener("visibilitychange", kick);

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        if (ready && sample()) kick();
      });
    });
    ro.observe(host);

    const start = async () => {
      await img.decode().catch(() => {});
      if (disposed || !sample()) return;
      ready = true;
      if (motion && !swept) {
        swept = true;
        sweepStart = performance.now();
      }
      kick();
    };
    // Deferred past first paint and page load so it never competes with LCP.
    const defer = () => {
      if (window.requestIdleCallback) {
        idle = window.requestIdleCallback(() => void start(), { timeout: 1500 });
        cancelIdle = () => window.cancelIdleCallback(idle);
      } else {
        idle = window.setTimeout(() => void start(), 600);
        cancelIdle = () => clearTimeout(idle);
      }
    };
    if (document.readyState === "complete") defer();
    else window.addEventListener("load", defer, { once: true });

    return () => {
      disposed = true;
      kickRef.current = () => {};
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      cancelIdle();
      window.removeEventListener("load", defer);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", kick);
      io.disconnect();
      ro.disconnect();
    };
  }, [motion]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
