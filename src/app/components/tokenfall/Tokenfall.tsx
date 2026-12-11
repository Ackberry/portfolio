"use client";

import { useEffect, useRef } from "react";
import { buildAtlas, type Atlas } from "./atlas";
import { CORPUS, charsetFor } from "./corpus";
import { Field, metricsFor, type Metrics } from "./field";
import { FIELD_BG } from "./palette";
import { neighborColors } from "./neighborColors";
import { PINNED_GLYPHS, pinnedLayout, type PinnedCell } from "./pinnedLayout";
import { createTileTiming, RAIN_BUILD_SECONDS } from "./tileTiming";
import { mulberry32 } from "./rng";

const STEP = 1 / 60;
/** A backgrounded tab must not come back to a thousand-step catch-up. */
const MAX_FRAME_MS = 50;

export interface TokenfallProps {
  className?: string;
  /** Seed for the falling glyphs and their colors. */
  seed?: number;
  /** Host source to make the field out of. Defaults to the bundled corpus. */
  corpus?: string;
  /** §5.3 seam: drive this from scroll velocity, clamped 0.6–2.2. */
  speedMultiplier?: number;
  onMeasure?: (metrics: Metrics) => void;
  onReveal?: () => void;
}

export default function Tokenfall({
  className,
  seed = 0x9e3779b9,
  corpus = CORPUS,
  speedMultiplier = 1,
  onMeasure,
  onReveal,
}: TokenfallProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef(speedMultiplier);
  speedRef.current = speedMultiplier;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const chars = charsetFor(corpus + PINNED_GLYPHS);
    const timing = createTileTiming();

    let dpr = 1;
    let atlas: Atlas | null = null;
    let field: Field | null = null;
    let arrivals = new Float32Array();
    let pinned: (PinnedCell & { at: number })[] = [];
    let activePins: PinnedCell[] = [];
    let nearbyColors = new Map<number, number[]>();
    let neighborsDirty = true;
    let revealed = false;
    let mobile = false;
    /** Glyph char code → atlas column. Built once; the loop never does lookups
     *  by string. */
    const codeToCol = new Int16Array(65536).fill(-1);
    for (let i = 0; i < chars.length; i++) codeToCol[chars.charCodeAt(i)] = i;

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const nextDpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const m = metricsFor(w, h);
      const nextMobile = w < 640;

      canvas.width = Math.round(w * nextDpr);
      canvas.height = Math.round(h * nextDpr);
      ctx.setTransform(nextDpr, 0, 0, nextDpr, 0, 0);

      // The atlas is rebuilt on DPR change or a breakpoint crossing. Nothing
      // else touches it — it is the one expensive object here.
      if (!atlas || nextDpr !== dpr || nextMobile !== mobile) {
        atlas = buildAtlas(chars, m.cellW, m.cellH, nextDpr);
        dpr = nextDpr;
        mobile = nextMobile;
      }

      if (!field || m.cols !== field.m.cols || m.rows !== field.m.rows) {
        arrivals = timing.rain(m.cols * m.rows);
      }
      if (!field) field = new Field(m, corpus, mulberry32(seed));
      else field.resize(m);
      pinned = timing.pattern(pinnedLayout(m).cells);
      neighborsDirty = true;
      onMeasure?.(m);
    };

    const render = () => {
      if (!field || !atlas) return;
      const m = field.m;
      const instant = motionPreference.matches;
      const age = field.age;
      const buildingRain = !instant && age < RAIN_BUILD_SECONDS;
      if (!revealed || neighborsDirty) {
        const nextPins = revealed || instant ? pinned : pinned.filter(cell => age >= cell.at);
        if (neighborsDirty || nextPins.length !== activePins.length) {
          activePins = nextPins;
          nearbyColors = neighborColors(m, activePins);
          neighborsDirty = false;
        }
      }
      ctx.fillStyle = FIELD_BG;
      ctx.fillRect(0, 0, m.w, m.h);

      const sheet = atlas.canvas;
      const { tw, th } = atlas;

      for (const c of field.cols) {
        const a = instant ? 1 : c.alpha;
        if (a <= 0.01) continue;
        ctx.globalAlpha = a;
        const x = c.index * m.cellW;
        for (let row = 0; row < m.rows; row++) {
          const index = row * m.cols + c.index;
          if (!c.live[row] || (buildingRain && age < arrivals[index])) continue;
          const col = codeToCol[c.glyphs[row]];
          if (col < 0) continue;
          const original = c.colors[row];
          const tile = nearbyColors.get(index)?.[original] ?? original;
          ctx.drawImage(
            sheet,
            col * tw,
            tile * th,
            tw,
            th,
            x,
            row * m.cellH,
            m.cellW,
            m.cellH,
          );
        }
      }

      ctx.globalAlpha = 1;
      for (const p of field.particles) {
        if (!p.live) continue;
        const col = codeToCol[p.glyph];
        if (col < 0) continue;
        ctx.drawImage(sheet, col * tw, p.tile * th, tw, th, p.x, p.y, m.cellW, m.cellH);
      }

      for (const cell of activePins) {
        const col = codeToCol[cell.glyph.charCodeAt(0)];
        if (col < 0) continue;
        ctx.drawImage(
          sheet,
          col * tw,
          cell.tile * th,
          tw,
          th,
          cell.column * m.cellW,
          cell.row * m.cellH,
          m.cellW,
          m.cellH,
        );
      }
      if (!revealed && activePins.length === pinned.length) {
        revealed = true;
        onReveal?.();
      }
    };

    measure();
    render();

    let raf = 0;
    let last = 0;
    let acc = 0;
    let running = false;
    let onScreen = false;
    let hidden = document.hidden;

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(MAX_FRAME_MS, now - last) : 16;
      last = now;
      acc += dt / 1000;
      const mult = Math.max(0.6, Math.min(2.2, speedRef.current));
      while (acc >= STEP) {
        field?.simulate(STEP, mult);
        acc -= STEP;
      }
      render();
      if (running) raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      const should = onScreen && !hidden && !motionPreference.matches;
      if (should === running) return;
      running = should;
      if (should) {
        last = 0;
        acc = 0;
        raf = requestAnimationFrame(frame);
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      (es) => {
        onScreen = es.some((e) => e.isIntersecting);
        sync();
      },
      { rootMargin: "0px" },
    );
    io.observe(canvas);

    const onVis = () => {
      hidden = document.hidden;
      sync();
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      field?.setViscosity(e.clientX - rect.left);
    };
    const onLeave = () => field?.setViscosity(null);
    const onDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      field?.toggleFreeze(e.clientX - rect.left);
    };

    const onMotionChange = () => {
      sync();
      render();
    };
    const ro = new ResizeObserver(() => {
      measure();
      render();
    });
    ro.observe(canvas);
    motionPreference.addEventListener("change", onMotionChange);

    document.addEventListener("visibilitychange", onVis);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);

    return () => {
      running = false;
      motionPreference.removeEventListener("change", onMotionChange);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, [seed, corpus, onMeasure, onReveal]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      role="presentation"
      tabIndex={-1}
      className={className}
      style={{ background: FIELD_BG }}
    />
  );
}
