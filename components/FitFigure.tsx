import { FIG, bandPath, curvePath, points, xTicks, yTicks } from "@/lib/figure";

/** Hero figure. Pure SVG + CSS: zero client JS. The draw-in lives in globals.css (.fig-*). */
export function FitFigure({ alt }: { alt: string }) {
  return (
    <svg
      viewBox={`0 0 ${FIG.w} ${FIG.h}`}
      role="img"
      aria-label={alt}
      className="fig block h-auto w-full overflow-visible"
    >
      <g className="fig-grid" stroke="var(--rule)" strokeWidth="1">
        {yTicks.map((t) => (
          <line key={t.label} x1={FIG.left} x2={FIG.right} y1={t.y} y2={t.y} />
        ))}
      </g>
      <g stroke="var(--ink)" strokeWidth="1" fill="none">
        <path d={`M${FIG.left} ${FIG.top}V${FIG.bottom}H${FIG.right}`} />
        {xTicks.map((t) => (
          <path key={t.label} d={`M${t.x} ${FIG.bottom}v6`} />
        ))}
        {yTicks.map((t) => (
          <path key={t.label} d={`M${FIG.left} ${t.y}h-6`} />
        ))}
      </g>
      <g fontFamily="var(--font-jbmono)" fontSize="14" fill="var(--muted)" aria-hidden="true">
        {xTicks.map((t) => (
          <text key={t.label} x={t.x} y={FIG.bottom + 24} textAnchor="middle">
            {t.label}
          </text>
        ))}
        {yTicks.map((t) => (
          <text key={t.label} x={FIG.left - 14} y={t.y + 4} textAnchor="end">
            {t.label}
          </text>
        ))}
        <text x={FIG.right} y={FIG.bottom + 46} textAnchor="end" fontStyle="normal">
          x
        </text>
        <text x={FIG.left + 10} y={FIG.top + 4} textAnchor="start">
          y
        </text>
      </g>

      <path d={bandPath} className="fig-band" fill="var(--accent)" />

      <g className="fig-resid" stroke="var(--accent)" strokeWidth="1">
        {points.map((p, i) => (
          <line key={i} x1={p.x} x2={p.fx} y1={p.y} y2={p.fy} style={{ ["--i" as string]: i }} />
        ))}
      </g>

      <g fill="var(--ink)">
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3.4" className="fig-dot" style={{ ["--i" as string]: i }} />
        ))}
      </g>

      <path
        d={curvePath}
        pathLength={1}
        className="fig-curve"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
