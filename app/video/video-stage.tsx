"use client";

import { useLayoutEffect, useRef, useState } from "react";

const INK = "#0f0f0f";
const GREEN_DARK = "#2C6E48";
const GREEN = "#4c956c";
const TRACK_BASE = "#d3d3d3";
const CREAM = "#f3eccd";

const DRAW_START = 0.2;
const DRAW_DURATION = 1.6;

type Pt = { cx: number; cy: number; fill: string };

type Variant = {
  id: string;
  label: string;
  leadD: string;
  mainD: string;
  tailD: string;
  leadFade: [number, number, number, number]; // transparent -> solid
  tailFade: [number, number, number, number]; // solid -> transparent
  nodes: Pt[];
};

const VARIANTS: Variant[] = [
  {
    // v1 — existing zigzag, untouched
    id: "zigzag",
    label: "Zigzag",
    leadD: "M 110 30 L 110 120",
    mainD:
      "M 110 120 L 862 120 Q 890 120 890 148 L 890 272 Q 890 300 862 300 L 138 300 Q 110 300 110 328 L 110 452 Q 110 480 138 480 L 890 480",
    tailD: "M 890 480 L 890 570",
    leadFade: [110, 30, 110, 120],
    tailFade: [890, 480, 890, 570],
    nodes: [
      { cx: 110, cy: 120, fill: GREEN_DARK },
      { cx: 882, cy: 128, fill: GREEN },
      { cx: 118, cy: 308, fill: GREEN_DARK },
      { cx: 890, cy: 480, fill: GREEN },
    ],
  },
  {
    // v2 — bumpy wave: smooth alternating peaks/valleys, no straight runs
    id: "bumps",
    label: "Bumps",
    leadD: "M 20 300 L 80 300",
    mainD:
      "M 80 300 C 140 300 140 190 200 190 C 260 190 260 410 320 410 C 380 410 380 190 440 190 C 500 190 500 410 560 410 C 620 410 620 190 680 190 C 740 190 740 410 800 410 C 860 410 870 300 920 300",
    tailD: "M 920 300 L 980 300",
    leadFade: [20, 300, 80, 300],
    tailFade: [920, 300, 980, 300],
    nodes: [
      { cx: 200, cy: 190, fill: GREEN_DARK },
      { cx: 320, cy: 410, fill: GREEN },
      { cx: 680, cy: 190, fill: GREEN_DARK },
      { cx: 800, cy: 410, fill: GREEN },
    ],
  },
  {
    // v3 — staircase steps climbing right
    id: "steps",
    label: "Steps",
    leadD: "M 20 480 L 80 480",
    mainD:
      "M 80 480 L 280 480 Q 300 480 300 460 L 300 380 Q 300 360 320 360 L 480 360 Q 500 360 500 340 L 500 260 Q 500 240 520 240 L 680 240 Q 700 240 700 220 L 700 140 Q 700 120 720 120 L 920 120",
    tailD: "M 920 120 L 980 120",
    leadFade: [20, 480, 80, 480],
    tailFade: [920, 120, 980, 120],
    nodes: [
      { cx: 180, cy: 480, fill: GREEN_DARK },
      { cx: 400, cy: 360, fill: GREEN },
      { cx: 600, cy: 240, fill: GREEN_DARK },
      { cx: 820, cy: 120, fill: GREEN },
    ],
  },
  {
    // v4 — horseshoe U: down the left, across the bottom, up the right
    id: "uturn",
    label: "U-turn",
    leadD: "M 150 20 L 150 80",
    mainD:
      "M 150 80 L 150 450 Q 150 480 180 480 L 820 480 Q 850 480 850 450 L 850 80",
    tailD: "M 850 80 L 850 20",
    leadFade: [150, 20, 150, 80],
    tailFade: [850, 80, 850, 20],
    nodes: [
      { cx: 150, cy: 250, fill: GREEN_DARK },
      { cx: 400, cy: 480, fill: GREEN },
      { cx: 600, cy: 480, fill: GREEN_DARK },
      { cx: 850, cy: 250, fill: GREEN },
    ],
  },
  {
    // v5 — valley V: dip to bottom-center, rise back up
    id: "valley",
    label: "Valley",
    leadD: "M 34 81 L 80 120",
    mainD: "M 80 120 L 470 450 Q 500 480 530 450 L 920 120",
    tailD: "M 920 120 L 966 81",
    leadFade: [34, 81, 80, 120],
    tailFade: [920, 120, 966, 81],
    nodes: [
      { cx: 200, cy: 222, fill: GREEN_DARK },
      { cx: 350, cy: 348, fill: GREEN },
      { cx: 650, cy: 348, fill: GREEN_DARK },
      { cx: 800, cy: 222, fill: GREEN },
    ],
  },
];

// same trophy as the achievement toast
const TROPHY_D =
  "M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85ZM297.92-526.5v-151.08h-94.69v40q0 41.66 26.89 72.6 26.88 30.94 67.8 38.48Zm270.85 93.77q36.58-36.49 36.58-88.85v-235.19h-250.7v235.19q0 52.36 36.52 88.85 36.52 36.5 88.77 36.5 52.25 0 88.83-36.5Zm93.31-93.77q40.92-7.54 67.8-38.48 26.89-30.94 26.89-72.6v-40h-94.69v151.08ZM480-576.5Z";

export function VideoStage() {
  const [variantIdx, setVariantIdx] = useState(0);
  const [run, setRun] = useState(0);
  const trackRef = useRef<SVGPathElement>(null);
  const variant = VARIANTS[variantIdx];
  const drawD = `${variant.leadD} ${variant.mainD.slice(1)}`;
  const [timing, setTiming] = useState({
    nodes: variant.nodes.map(() => "1s"),
    tail: "1.2s",
    tailReveal: "1.5s",
  });

  // pop each trophy the moment the thread reaches it
  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = el.getTotalLength();
    const arrivals = variant.nodes.map((n) => {
      let best = 0;
      let bestD = Infinity;
      for (let l = 0; l <= total; l += 2) {
        const p = el.getPointAtLength(l);
        const d = (p.x - n.cx) ** 2 + (p.y - n.cy) ** 2;
        if (d < bestD) {
          bestD = d;
          best = l;
        }
      }
      return DRAW_START + (best / total) * DRAW_DURATION;
    });
    const last = arrivals[arrivals.length - 1];
    setTiming({
      nodes: arrivals.map((at) => `${Math.max(0.05, at - 0.15).toFixed(2)}s`),
      // tail grows out of the last trophy only once the thread gets there
      tail: `${Math.max(0, last - 0.05).toFixed(2)}s`,
      tailReveal: `${Math.max(0, last - 0.15).toFixed(2)}s`,
    });
  }, [variant]);

  useLayoutEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= VARIANTS.length) {
        setVariantIdx(n - 1);
        setRun((r) => r + 1);
      } else if (e.key === "r" || e.key === "R") {
        setRun((r) => r + 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [lfX1, lfY1, lfX2, lfY2] = variant.leadFade;
  const [tfX1, tfY1, tfX2, tfY2] = variant.tailFade;

  return (
    <>
      <style>{`
        .vd-progress {
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          animation: vd-draw 1.6s 0.2s linear forwards;
        }
        .vd-node {
          opacity: 0;
          transform: scale(0.4);
          transform-box: fill-box;
          transform-origin: center;
          animation: vd-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .vd-tailgroup {
          opacity: 0;
          animation: vd-fadein 0.4s ease-out forwards;
        }
        @keyframes vd-fadein {
          to { opacity: 1; }
        }
        @keyframes vd-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes vd-pop {
          to { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .vd-progress { animation: none; stroke-dashoffset: 0; }
          .vd-node { animation: none; opacity: 1; transform: none; }
          .vd-tailgroup { animation: none; opacity: 1; }
        }
      `}</style>

      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label={`Achievement path (${variant.label}) through four trophy milestones. Keys 1 to ${VARIANTS.length} switch layouts, R replays.`}
      >
        <g key={`${variantIdx}-${run}`}>
          <defs>
            <linearGradient
              id="vd-tail-green"
              gradientUnits="userSpaceOnUse"
              x1={tfX1}
              y1={tfY1}
              x2={tfX2}
              y2={tfY2}
            >
              <stop offset="0" stopColor={INK} />
              <stop offset="1" stopColor={INK} stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="vd-tail-base"
              gradientUnits="userSpaceOnUse"
              x1={tfX1}
              y1={tfY1}
              x2={tfX2}
              y2={tfY2}
            >
              <stop offset="0" stopColor={TRACK_BASE} />
              <stop offset="1" stopColor={TRACK_BASE} stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="vd-lead-base"
              gradientUnits="userSpaceOnUse"
              x1={lfX1}
              y1={lfY1}
              x2={lfX2}
              y2={lfY2}
            >
              <stop offset="0" stopColor={TRACK_BASE} stopOpacity="0" />
              <stop offset="1" stopColor={TRACK_BASE} />
            </linearGradient>
          </defs>
          {/* base track */}
          <path
            d={variant.leadD}
            fill="none"
            stroke="url(#vd-lead-base)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d={variant.mainD}
            fill="none"
            stroke={TRACK_BASE}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* progress overlay — draws itself in */}
          <path
            d={drawD}
            fill="none"
            stroke={INK}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            ref={trackRef}
            className="vd-progress"
          />
          {/* run-out tail — hidden until the thread arrives, then draws out */}
          <g className="vd-tailgroup" style={{ animationDelay: timing.tailReveal }}>
            <path
              d={variant.tailD}
              fill="none"
              stroke="url(#vd-tail-base)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d={variant.tailD}
              fill="none"
              stroke="url(#vd-tail-green)"
              strokeWidth="8"
              strokeLinecap="round"
              pathLength={1}
              className="vd-progress"
              style={{ animationDelay: timing.tail, animationDuration: "0.6s" }}
            />
          </g>
          {/* milestones */}
          {variant.nodes.map((node, i) => (
            <g key={`${variantIdx}-${run}-${i}`} className="vd-node" style={{ animationDelay: timing.nodes[i] }}>
              <circle cx={node.cx} cy={node.cy} r="48" fill={node.fill} opacity="0.12" />
              <circle cx={node.cx} cy={node.cy} r="32" fill={node.fill} stroke="white" strokeWidth="4" />
              <svg
                x={node.cx - 17}
                y={node.cy - 17}
                width="34"
                height="34"
                viewBox="0 -960 960 960"
                aria-hidden="true"
              >
                <path d={TROPHY_D} fill={CREAM} />
              </svg>
            </g>
          ))}
        </g>
      </svg>

      {/* variant switcher */}
      <div className="fixed right-6 bottom-6 z-10 flex items-center gap-1 rounded-full border border-white/10 bg-black/85 p-1 shadow-xl backdrop-blur">
        {VARIANTS.map((v, i) => (
          <button
            key={v.id}
            type="button"
            onClick={() => {
              setVariantIdx(i);
              setRun((r) => r + 1);
            }}
            title={`${v.label} (${i + 1})`}
            aria-pressed={i === variantIdx}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              i === variantIdx
                ? "bg-white text-black"
                : "text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            {i + 1} · {v.label}
          </button>
        ))}
      </div>
    </>
  );
}
