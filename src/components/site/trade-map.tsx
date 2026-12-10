import { useState } from "react";
import dots from "@/data/map-dots.json";
import { useLanguage } from "./language";
import { Button } from "@/components/ui/button";
import { d } from "@/lib/motion";
const routes = [
  "M626 312 Q535 188 660 158",
  "M626 312 Q690 248 718 332",
  "M660 158 Q785 169 718 332",
];
const particles = [
  { path: routes[0], dur: "5s", begin: "0s", r: 3 },
  { path: routes[0], dur: "5s", begin: "2.5s", r: 2, reverse: true },
  { path: routes[1], dur: "4s", begin: "0.6s", r: 3 },
  { path: routes[2], dur: "6s", begin: "1.2s", r: 2.5 },
  { path: routes[2], dur: "6s", begin: "4s", r: 2, reverse: true },
];
const locations = [
  { x: 626, y: 312 },
  { x: 660, y: 158 },
  { x: 718, y: 332 },
  { x: 475, y: 127 },
];
export function TradeMap({ interactive = false }: { interactive?: boolean }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(0);
  return (
    <div className={`trade-map ${interactive ? "interactive-map" : ""}`}>
      <svg viewBox="0 0 1000 530" role="img" aria-label={t.mapLabel}>
        <defs>
          <radialGradient id="map-halo">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity=".14" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </radialGradient>
          <filter id="route-glow">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <ellipse cx="635" cy="260" rx="320" ry="245" fill="url(#map-halo)" />
        <g className="map-land">
          {dots.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.35" />
          ))}
        </g>
        <g className="map-route-glow">
          <path d="M626 312 Q535 188 660 158 M626 312 Q690 248 718 332 M660 158 Q785 169 718 332" />
        </g>
        <g className="map-routes">
          {routes.map((r, i) => (
            <path key={r} className="route-draw" pathLength={1} d={r} style={d(300 + i * 250)} />
          ))}
          <path className="future-route" d="M626 312 Q415 262 475 127" />
        </g>
        {particles.map((p, i) => (
          <circle key={i} className="route-particle" r={p.r}>
            <animateMotion
              dur={p.dur}
              begin={p.begin}
              repeatCount="indefinite"
              path={p.path}
              keyPoints={p.reverse ? "1;0" : "0;1"}
              keyTimes="0;1"
              calcMode="linear"
            />
          </circle>
        ))}
        <circle className="route-particle future-particle" r="2">
          <animateMotion dur="7s" repeatCount="indefinite" path="M626 312 Q415 262 475 127" />
        </circle>
        {locations.map((loc, i) => (
          <g key={i} className={i === 3 ? "future-node" : "map-node"}>
            <circle cx={loc.x} cy={loc.y} r={i === 0 ? 19 : 11} className="node-ring" />
            <circle
              cx={loc.x}
              cy={loc.y}
              r={i === 0 ? 19 : 11}
              className="node-ping"
              style={d(i * 600)}
            />
            <circle cx={loc.x} cy={loc.y} r={i === 0 ? 6 : 4} />
            <text x={loc.x + (i === 0 ? -85 : 15)} y={loc.y + (i === 0 ? 38 : -8)}>
              {t.regions[i]?.[0]?.toUpperCase()}
            </text>
            {i === 3 && (
              <text className="map-small" x={loc.x + 15} y={loc.y + 11}>
                {t.soon}
              </text>
            )}
            {i === 0 && (
              <text className="map-small" x={loc.x - 40} y={loc.y + 56}>
                {t.hub}
              </text>
            )}
          </g>
        ))}
        <g className="map-coordinate">
          <text x="870" y="485">
            03° N · 101° E
          </text>
          <text x="28" y="485">
            {t.mapCaption}
          </text>
        </g>
      </svg>
      <div className="map-legend">
        <span>
          <i />
          {t.active}
        </span>
        <span>
          <i className="future" />
          {t.soon}
        </span>
      </div>
      {interactive && (
        <>
          <div className="region-tabs">
            {t.regions.map((r, i) => (
              <Button
                key={r[0]}
                variant={selected === i ? "default" : "outline"}
                onClick={() => setSelected(i)}
              >
                {r[0]}
              </Button>
            ))}
          </div>
          <div className="region-detail" key={selected}>
            <span className="eyebrow">{t.regions[selected]?.[1]}</span>
            <h3>{t.regions[selected]?.[0]}</h3>
            <p>{t.regions[selected]?.[2]}</p>
          </div>
        </>
      )}
    </div>
  );
}
