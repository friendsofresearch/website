"use client";

import { useEffect, useRef } from "react";

/*
 * Interactive neural network for the hero.
 * - Neurons (soma + branching dendrites) are linked by curved axons.
 * - Neurons fire spontaneously; a spike travels down each axon and depolarises the next neuron,
 *   which fires once it crosses threshold (with a refractory period), so activity cascades.
 * - Moving the pointer near neurons excites them; a click or tap fires a burst at that spot.
 * Static parts are pre-rendered to an offscreen canvas; only spikes and glows draw per frame.
 * Pauses when off-screen or the tab is hidden. Renders a still frame under reduced motion.
 */

type Neuron = { x: number; y: number; r: number; v: number; refr: number; flash: number; edges: number[] };
type Edge = { a: number; b: number; cx: number; cy: number; len: number };
type Spike = { e: number; fwd: boolean; t: number };

type Palette = { line: string; dend: string; soma: string; core: string; glow: [number, number, number]; spike: string };

const LIGHT: Palette = {
  line: "rgba(11,111,206,0.2)",
  dend: "rgba(11,111,206,0.3)",
  soma: "rgba(11,111,206,0.55)",
  core: "#0b6fce",
  glow: [11, 111, 206],
  spike: "#0858a8",
};
const DARK: Palette = {
  line: "rgba(111,178,245,0.2)",
  dend: "rgba(111,178,245,0.3)",
  soma: "rgba(170,212,255,0.75)",
  core: "#d8ecff",
  glow: [70, 160, 255],
  spike: "#e6f3ff",
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function bez(p0: number, c: number, p1: number, t: number) {
  const u = 1 - t;
  return u * u * p0 + 2 * u * t * c + t * t * p1;
}

export function NeuronField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const darkMq = window.matchMedia("(prefers-color-scheme: dark)");
    let pal = darkMq.matches ? DARK : LIGHT;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let neurons: Neuron[] = [];
    let edges: Edge[] = [];
    const spikes: Spike[] = [];
    const staticLayer = document.createElement("canvas");
    const pointer = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let last = 0;
    let visible = true;

    // ---------- build ----------
    function build() {
      const rect = canvas!.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);

      const target = Math.round(Math.min(110, Math.max(26, (w * h) / 13000)));
      const minDist = Math.sqrt((w * h) / target) * 0.62;
      neurons = [];
      let tries = 0;
      while (neurons.length < target && tries < target * 40) {
        tries++;
        const x = rand(-20, w + 20);
        const y = rand(-20, h + 20);
        if (neurons.every((n) => (n.x - x) ** 2 + (n.y - y) ** 2 > minDist * minDist)) {
          neurons.push({ x, y, r: rand(2.4, 4.8), v: rand(0, 0.4), refr: 0, flash: 0, edges: [] });
        }
      }

      // Connect each neuron to up to 3 near neighbours with a gently curved axon.
      edges = [];
      spikes.length = 0; // old spikes point at old edges
      const seen = new Set<string>();
      const maxD = minDist * 2.3;
      neurons.forEach((n, i) => {
        const near = neurons
          .map((m, j) => ({ j, d: Math.hypot(m.x - n.x, m.y - n.y) }))
          .filter((o) => o.j !== i && o.d < maxD)
          .sort((p, q) => p.d - q.d)
          .slice(0, 3);
        for (const { j, d } of near) {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (seen.has(key)) continue;
          seen.add(key);
          const m = neurons[j];
          const bend = rand(-0.28, 0.28) * d;
          const nx = -(m.y - n.y) / d;
          const ny = (m.x - n.x) / d;
          const e = edges.length;
          edges.push({ a: i, b: j, cx: (n.x + m.x) / 2 + nx * bend, cy: (n.y + m.y) / 2 + ny * bend, len: d * 1.08 });
          n.edges.push(e);
          m.edges.push(e);
        }
      });

      drawStatic();
    }

    function drawStatic() {
      staticLayer.width = canvas!.width;
      staticLayer.height = canvas!.height;
      const s = staticLayer.getContext("2d")!;
      s.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.lineCap = "round";

      // Axons
      s.strokeStyle = pal.line;
      s.lineWidth = 1;
      for (const e of edges) {
        const a = neurons[e.a];
        const b = neurons[e.b];
        s.beginPath();
        s.moveTo(a.x, a.y);
        s.quadraticCurveTo(e.cx, e.cy, b.x, b.y);
        s.stroke();
      }

      // Dendrites: a few short branching arbours per soma
      s.strokeStyle = pal.dend;
      for (const n of neurons) {
        const count = 3 + Math.floor(Math.random() * 3);
        for (let k = 0; k < count; k++) {
          const ang = (k / count) * Math.PI * 2 + rand(-0.5, 0.5);
          const len = n.r * rand(4, 8);
          const ex = n.x + Math.cos(ang) * len;
          const ey = n.y + Math.sin(ang) * len;
          s.lineWidth = 0.9;
          s.beginPath();
          s.moveTo(n.x, n.y);
          s.quadraticCurveTo(n.x + Math.cos(ang + 0.3) * len * 0.5, n.y + Math.sin(ang + 0.3) * len * 0.5, ex, ey);
          s.stroke();
          // one fork
          const fa = ang + rand(-0.8, 0.8);
          s.lineWidth = 0.6;
          s.beginPath();
          s.moveTo(ex, ey);
          s.lineTo(ex + Math.cos(fa) * len * 0.5, ey + Math.sin(fa) * len * 0.5);
          s.stroke();
        }
        s.fillStyle = pal.soma;
        s.beginPath();
        s.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        s.fill();
      }
    }

    // ---------- dynamics ----------
    function fire(i: number, strength = 1) {
      const n = neurons[i];
      if (!n || n.refr > 0) return;
      n.v = 0;
      n.refr = 0.9;
      n.flash = strength;
      for (const e of n.edges) {
        if (spikes.length > 420) break;
        spikes.push({ e, fwd: edges[e].a === i, t: 0 });
      }
    }

    function step(dt: number) {
      for (let i = 0; i < neurons.length; i++) {
        const n = neurons[i];
        n.v *= 1 - Math.min(1, dt * 1.2);
        n.refr -= dt;
        n.flash = Math.max(0, n.flash - dt * 1.8);
        if (pointer.active) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < 150) n.v += dt * 2.4 * (1 - d / 150);
        }
        if (Math.random() < dt * 0.06) fire(i, 0.7);
        if (n.v >= 1) fire(i);
      }
      const speed = 230; // px per second along the axon
      for (let k = spikes.length - 1; k >= 0; k--) {
        const s = spikes[k];
        s.t += (dt * speed) / edges[s.e].len;
        if (s.t >= 1) {
          const e = edges[s.e];
          const target = neurons[s.fwd ? e.b : e.a];
          target.v += 0.48;
          spikes.splice(k, 1);
        }
      }
    }

    // ---------- render ----------
    function draw() {
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      ctx!.drawImage(staticLayer, 0, 0);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const [gr, gg, gb] = pal.glow;

      // Pointer halo
      if (pointer.active) {
        const g = ctx!.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 150);
        g.addColorStop(0, `rgba(${gr},${gg},${gb},0.10)`);
        g.addColorStop(1, `rgba(${gr},${gg},${gb},0)`);
        ctx!.fillStyle = g;
        ctx!.fillRect(pointer.x - 150, pointer.y - 150, 300, 300);
      }

      // Lit axons + travelling spikes
      ctx!.lineCap = "round";
      for (const s of spikes) {
        const e = edges[s.e];
        const a = neurons[s.fwd ? e.a : e.b];
        const b = neurons[s.fwd ? e.b : e.a];
        const at = (t: number) => [bez(a.x, e.cx, b.x, t), bez(a.y, e.cy, b.y, t)] as const;
        // tail
        const t0 = Math.max(0, s.t - 0.16);
        ctx!.strokeStyle = `rgba(${gr},${gg},${gb},0.55)`;
        ctx!.lineWidth = 1.6;
        ctx!.beginPath();
        let [px, py] = at(t0);
        ctx!.moveTo(px, py);
        for (let t = t0 + 0.04; t <= s.t; t += 0.04) {
          [px, py] = at(t);
          ctx!.lineTo(px, py);
        }
        const [hx, hy] = at(s.t);
        ctx!.lineTo(hx, hy);
        ctx!.stroke();
        // head
        ctx!.fillStyle = pal.spike;
        ctx!.beginPath();
        ctx!.arc(hx, hy, 1.9, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Soma glow: charge (v) and firing flash
      for (const n of neurons) {
        const lvl = Math.max(n.flash, Math.min(1, n.v) * 0.45);
        if (lvl < 0.04) continue;
        const R = n.r * (3 + 7 * n.flash);
        const g = ctx!.createRadialGradient(n.x, n.y, 0, n.x, n.y, R);
        g.addColorStop(0, `rgba(${gr},${gg},${gb},${0.55 * lvl})`);
        g.addColorStop(1, `rgba(${gr},${gg},${gb},0)`);
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, R, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = pal.core;
        ctx!.globalAlpha = 0.4 + 0.6 * lvl;
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, n.r * (1 + 0.35 * n.flash), 0, Math.PI * 2);
        ctx!.fill();
        ctx!.globalAlpha = 1;
      }
    }

    function loop(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(loop);
    }

    function start() {
      if (reduce || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    // ---------- events ----------
    const toLocal = (e: PointerEvent) => {
      const r = canvas!.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, inside: e.clientY >= r.top && e.clientY <= r.bottom && e.clientX >= r.left && e.clientX <= r.right };
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.active = p.inside && e.pointerType === "mouse";
    };
    const onLeave = () => (pointer.active = false);
    const onDown = (e: PointerEvent) => {
      const p = toLocal(e);
      if (!p.inside || (e.target as Element)?.closest?.("a,button,summary,input")) return;
      // Burst: fire the 4 nearest neurons
      neurons
        .map((n, i) => ({ i, d: Math.hypot(n.x - p.x, n.y - p.y) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 4)
        .forEach(({ i }) => {
          neurons[i].refr = 0;
          fire(i, 1);
        });
    };

    const ro = new ResizeObserver(() => {
      build();
      if (reduce) {
        // Still frame with a few neurons lit, so the hero isn't flat.
        neurons.forEach((n, i) => (n.flash = i % 7 === 0 ? 0.8 : 0));
        draw();
      }
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    const onTheme = () => {
      pal = darkMq.matches ? DARK : LIGHT;
      drawStatic();
      if (reduce) draw();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    darkMq.addEventListener("change", onTheme);

    // Opening cascade: a few neurons fire in sequence so the hero comes alive immediately.
    const kick = reduce
      ? []
      : [200, 700, 1300].map((ms) =>
          window.setTimeout(() => {
            const i = Math.floor(Math.random() * neurons.length);
            fire(i, 1);
          }, ms),
        );

    start();

    return () => {
      stop();
      kick.forEach(clearTimeout);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      darkMq.removeEventListener("change", onTheme);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`block size-full ${className}`} />;
}
