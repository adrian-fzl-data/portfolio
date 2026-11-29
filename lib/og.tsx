import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { FIG, curvePath, points } from "@/lib/figure";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const PAPER = "#f4f0e6";
const INK = "#1b1914";
const MUTED = "#665e51";
const ACCENT = "#b03820";

const font = (f: string) => fs.readFileSync(path.join(process.cwd(), "assets", "fonts", f));

/** Shared Open Graph card: same paper, ink and fitted-curve motif as the site. */
export function renderOg({ kicker, title, italic }: { kicker: string; title: string; italic?: string }) {
  const long = title.length > 28;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
          color: INK,
          padding: 64,
          fontFamily: "Fraunces",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 700 }}>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, color: MUTED, letterSpacing: 2 }}>
            {kicker.toUpperCase()}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: long ? 78 : 112, lineHeight: 0.98, letterSpacing: -3 }}>
            <div style={{ display: "flex" }}>{title}</div>
            {italic && (
              <div style={{ display: "flex", fontStyle: "italic", color: ACCENT, fontFamily: "Fraunces Italic" }}>{italic}</div>
            )}
          </div>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 22, color: MUTED }}>
            Data Science and Engineering · University of Oviedo
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "flex-end" }}>
          <svg width="440" height="302" viewBox={`0 0 ${FIG.w} ${FIG.h}`}>
            <path d={`M${FIG.left} ${FIG.top}V${FIG.bottom}H${FIG.right}`} stroke={INK} strokeWidth="2" fill="none" />
            {points.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="5" fill={INK} />
            ))}
            <path d={curvePath} stroke={ACCENT} strokeWidth="5" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Fraunces", data: font("fraunces-display.ttf"), style: "normal" },
        { name: "Fraunces Italic", data: font("fraunces-display-italic.ttf"), style: "italic" },
        { name: "JetBrains Mono", data: font("jetbrains-mono.ttf"), style: "normal" },
      ],
    },
  );
}
