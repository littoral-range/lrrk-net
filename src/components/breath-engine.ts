type NodeEntry = { el: HTMLElement; seed: number; amp: number };

const REGISTRY = new Set<NodeEntry>();

export function registerBreath(el: HTMLElement, seed: number, amp = 1) {
  const entry = { el, seed, amp };
  REGISTRY.add(entry);
  return () => REGISTRY.delete(entry);
}

// Deterministic-ish hash -> 0..1
function hash(n: number) {
  const x = Math.sin(n) * 10000;
  return x - Math.floor(x);
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

// Smooth value noise (1D)
function noise1d(x: number) {
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return lerp(hash(i), hash(i + 1), u);
}

export function startBreathLoop() {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  if (prefersReduced) return () => {};

  let raf = 0;
  let lastTick = 0;

  const tick = (tms: number) => {
    raf = requestAnimationFrame(tick);

    // throttle updates to keep it calm (≈12fps)
    if (tms - lastTick < 80) return;
    lastTick = tms;

    const t = tms * 0.001;

    // Global halftone “zoom” drift (subtle)
    const ht1 = 9 + noise1d(t * 0.35) * 4;
    const ht2 = 16 + noise1d(100 + t * 0.22) * 6;
    const ht3 = 32 + noise1d(200 + t * 0.17) * 10;
    document.documentElement.style.setProperty("--ht1", `${ht1.toFixed(2)}px`);
    document.documentElement.style.setProperty("--ht2", `${ht2.toFixed(2)}px`);
    document.documentElement.style.setProperty("--ht3", `${ht3.toFixed(2)}px`);

    // Per-node micro drift (non-repeating feel)
    for (const { el, seed, amp } of REGISTRY) {
      const nx = noise1d(seed + t * 0.55) - 0.5;
      const ny = noise1d(seed * 2 + t * 0.48) - 0.5;
      const nr = noise1d(seed * 3 + t * 0.28) - 0.5;

      const px = nx * 6 * amp; // <— amplitude kept low
      const py = ny * 5 * amp;
      const deg = nr * 0.6 * amp;

      el.style.setProperty("--bx", `${px.toFixed(2)}px`);
      el.style.setProperty("--by", `${py.toFixed(2)}px`);
      el.style.setProperty("--br", `${deg.toFixed(2)}deg`);
    }
  };

  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}
