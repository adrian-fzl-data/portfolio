/**
 * Deterministic data for the hero figure (scatter + fitted curve + band).
 * Seeded so server and client agree and the OG image matches the page.
 */
export const FIG = { w: 640, h: 440, left: 52, right: 620, top: 20, bottom: 388 };

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fit = (x: number) => 0.16 + 0.68 / (1 + Math.exp(-8.5 * (x - 0.46))) + 0.035 * Math.sin(9 * x);
const spread = (x: number) => 0.045 + 0.07 * Math.exp(-Math.pow((x - 0.5) / 0.22, 2)) + 0.02 * x;

const px = (x: number) => FIG.left + x * (FIG.right - FIG.left);
const py = (y: number) => FIG.bottom - y * (FIG.bottom - FIG.top);
const r1 = (n: number) => Math.round(n * 10) / 10;

const rand = mulberry32(2024);
const gauss = () => {
  const u = Math.max(rand(), 1e-6);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
};

export const points = Array.from({ length: 54 }, (_, i) => {
  const x = 0.03 + (0.94 * (i + rand() * 0.8)) / 54;
  const y = Math.min(0.97, Math.max(0.03, fit(x) + gauss() * spread(x) * 1.15));
  return { x: r1(px(x)), y: r1(py(y)), fx: r1(px(x)), fy: r1(py(fit(x))) };
});

const xs = Array.from({ length: 90 }, (_, i) => i / 89);
export const curvePath = xs.map((x, i) => `${i ? "L" : "M"}${r1(px(x))} ${r1(py(fit(x)))}`).join("");
export const bandPath =
  xs.map((x, i) => `${i ? "L" : "M"}${r1(px(x))} ${r1(py(Math.min(1, fit(x) + spread(x) * 1.65)))}`).join("") +
  [...xs]
    .reverse()
    .map((x) => `L${r1(px(x))} ${r1(py(Math.max(0, fit(x) - spread(x) * 1.65)))}`)
    .join("") +
  "Z";

export const xTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({ x: r1(px(t)), label: t.toFixed(2).replace(/0$/, "") }));
export const yTicks = [0, 0.5, 1].map((t) => ({ y: r1(py(t)), label: String(t) }));
