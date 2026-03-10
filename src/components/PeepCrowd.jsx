import { useState, useEffect, useRef } from "react";

/**
 * PeepCrowd — random crowd of peeps anchored to the bottom of the container.
 *
 * File location : src/components/PeepCrowd.jsx
 * Images        : src/assets/peep/peep1.png … peep30.png
 *
 * Usage in hero.jsx:
 *   import PeepCrowd from "../components/PeepCrowd";
 *   <div style={{ position: "relative", height: "100vh" }}>
 *     ... your hero text ...
 *     <PeepCrowd />
 *   </div>
 */

// ── Import all peep images via Vite glob ──────────────────────────────────────
const peepModules = import.meta.glob("../assets/peep/*.png", { eager: true });

const ALL_PEEPS = Object.keys(peepModules)
  .sort((a, b) => {
    const n = (s) => parseInt(s.match(/(\d+)\.png$/)?.[1] ?? "0", 10);
    return n(a) - n(b);
  })
  .map((k) => peepModules[k].default);

// ── Seeded random helpers (so SSR-safe and stable per-mount) ──────────────────
function rand(min, max) {
  return Math.random() * (max - min) + min;
}
function randInt(min, max) {
  return Math.floor(rand(min, max + 1));
}
function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

// ── Build the crowd ───────────────────────────────────────────────────────────
function buildCrowd(peeps, count) {
  if (!peeps.length) return [];

  return Array.from({ length: count }, (_, i) => {
    // Depth: 0 = farthest back (small, dim, slow), 1 = closest (large, bright, fast)
    // Weight towards back so there are more small peeps (realistic crowd perspective)
    const depth = Math.pow(Math.random(), 0.55); // skewed towards 0

    // Size based on depth
    const h = Math.round(250 + depth * 200);     // 80px (back) → 240px (front)
    const w = Math.round(h * 0.6);

    // Horizontal start: spread across full width + some overflow on each side
    const startX = rand(-8, 100);               // percent of container width

    // Vertical position: bottom-anchored.
    // depth=1 (front) → bottomPct≈0   → glued to the ground
    // depth=0 (back)  → bottomPct≈42  → lifted ~42% up the container
    // Each layer in between is proportionally raised, like stadium seating.
    // Small rand() jitter (±2%) keeps it from looking like a rigid grid.
    const bottomPct = (1 - depth) * 42 + rand(-2, 2);

    // Scroll speed: front peeps drift faster (parallax)
    const driftSpeed  = rand(35, 65) * (2.5 + depth * 1.0); // px/s
    const driftDir    = Math.random() > 0.5 ? 1 : -1;       // left or right

    // Bob amount: subtle vertical float
    const bobAmp      = rand(3, 10);            // px
    const bobDuration = rand(0.5, 0.8);         // seconds

    // Visual
    const brightness  = 0.45 + depth * 0.6;    // 0.45 → 1.05
    const zIndex      = Math.round(depth * 30) + 1;

    return {
      id: i,
      src: pick(peeps),
      h, w,
      startX,
      bottomPct,
      driftSpeed,
      driftDir,
      bobAmp,
      bobDuration,
      bobDelay: rand(0, bobDuration),
      brightness,
      zIndex,
      depth,
    };
  });
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function PeepCrowd({
  count = 100,               // total peep instances
  containerHeight = "100vh", // height of the crowd area
  backgroundColor = "transparent",
}) {
  const [crowd]     = useState(() => buildCrowd(ALL_PEEPS, count));
  const containerRef = useRef(null);
  const posRef      = useRef(crowd.map((p) => p.startX));       // current X% for each peep
  const frameRef    = useRef(null);
  const lastTimeRef = useRef(null);
  const elemsRef    = useRef([]);

  // Animate via requestAnimationFrame — no React re-renders, buttery smooth
  useEffect(() => {
    if (!crowd.length) return;

    function tick(ts) {
      if (!lastTimeRef.current) lastTimeRef.current = ts;
      const dt = Math.min((ts - lastTimeRef.current) / 1000, 0.05); // seconds, capped
      lastTimeRef.current = ts;

      const containerW = containerRef.current?.offsetWidth ?? window.innerWidth;

      crowd.forEach((p, i) => {
        const el = elemsRef.current[i];
        if (!el) return;

        // Drift horizontally
        posRef.current[i] += (p.driftSpeed * p.driftDir * dt * 100) / containerW;

        // Wrap: when fully off-screen, teleport to the other side
        const widthPct = (p.w / containerW) * 100;
        if (posRef.current[i] > 105)  posRef.current[i] = -widthPct - 2;
        if (posRef.current[i] < -widthPct - 5) posRef.current[i] = 105;

        el.style.left = `${posRef.current[i]}%`;

        // Bob vertically via sine wave (replaces CSS animation)
        const bobY = Math.sin((ts / 1000 / p.bobDuration + p.bobDelay) * Math.PI * 1.8) * p.bobAmp;
        // Flip horizontally when moving left so peep always faces its direction
        const flipX = p.driftDir === -1 ? -1 : 1;
        el.style.transform = `scaleX(${flipX}) translateY(${bobY.toFixed(2)}px)`;
      });

      frameRef.current = requestAnimationFrame(tick);
    }

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [crowd]);

  if (ALL_PEEPS.length === 0) {
    return (
      <div style={{ color: "red", padding: 16, fontFamily: "monospace" }}>
        ⚠️ No images found in <code>src/assets/peep/</code>. Name them{" "}
        <code>peep1.png</code>, <code>peep2.png</code>, …
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{
        position:        "absolute",
        bottom:          -100,
        left:            0,
        width:           "100%",
        height:          containerHeight,
        overflow:        "hidden",
        backgroundColor,
        pointerEvents:   "none",
        // Fade: top of crowd fades into background, edges fade out
        WebkitMaskImage: `
          linear-gradient(
            to bottom,
            transparent 0%,
            black 28%,
            black 100%
          ),
          linear-gradient(
            to right,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          )
        `,
        WebkitMaskComposite: "destination-in",
        maskImage: `
          linear-gradient(to bottom, transparent 0%, black 28%, black 100%),
          linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)
        `,
        maskComposite: "intersect",
      }}
    >
      {crowd.map((p, i) => (
        <img
          key={p.id}
          ref={(el) => (elemsRef.current[i] = el)}
          src={p.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            position:    "absolute",
            bottom:      `${p.bottomPct}%`,
            left:        `${p.startX}%`,
            height:      p.h,
            width:       p.w,
            objectFit:   "contain",
            objectPosition: "bottom center",
            userSelect:  "none",
            pointerEvents: "none",
            filter:      `brightness(${p.brightness})`,
            zIndex:      p.zIndex,

          }}
        />
      ))}
    </div>
  );
}
