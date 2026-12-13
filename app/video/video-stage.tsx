"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const INK = "#0f0f0f";
const GREEN_DARK = "#2C6E48";
const GREEN = "#4c956c";
const TRACK_BASE = "#d3d3d3";
const CREAM = "#f3eccd";

const DRAW_START = 0.2;
const DRAW_DURATION = 1.6;

const NODES = [
  // fallback delays — real timings are measured off the path below
  { cx: 110, cy: 120, fill: GREEN_DARK, delay: "0.9s" },
  { cx: 882, cy: 128, fill: GREEN, delay: "1.25s" },
  { cx: 118, cy: 308, fill: GREEN_DARK, delay: "1.6s" },
  { cx: 890, cy: 480, fill: GREEN, delay: "1.95s" },
];

// same trophy as the achievement toast
const TROPHY_D =
  "M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85ZM297.92-526.5v-151.08h-94.69v40q0 41.66 26.89 72.6 26.88 30.94 67.8 38.48Zm270.85 93.77q36.58-36.49 36.58-88.85v-235.19h-250.7v235.19q0 52.36 36.52 88.85 36.52 36.5 88.77 36.5 52.25 0 88.83-36.5Zm93.31-93.77q40.92-7.54 67.8-38.48 26.89-30.94 26.89-72.6v-40h-94.69v151.08ZM480-576.5Z";

// zigzag snake: right, drop, left, drop, right — all runs share edges 180 / 820
// lead drops from the top edge, run-out exits through the bottom edge
const LEAD_D = "M 110 30 L 110 120";
const MAIN_D =
  "M 110 120 L 862 120 Q 890 120 890 148 L 890 272 Q 890 300 862 300 L 138 300 Q 110 300 110 328 L 110 452 Q 110 480 138 480 L 890 480";
const DRAW_D = `${LEAD_D} L 862 120 Q 890 120 890 148 L 890 272 Q 890 300 862 300 L 138 300 Q 110 300 110 328 L 110 452 Q 110 480 138 480 L 890 480`;
const TAIL_D = "M 890 480 L 890 570";

export function VideoStage() {
  const [run, setRun] = useState(0);
  const trackRef = useRef<SVGPathElement>(null);
  const [timing, setTiming] = useState({
    nodes: NODES.map((n) => n.delay),
    tail: "1.2s",
    tailReveal: "1.5s",
  });

  // pop each trophy the moment the thread reaches it
  useLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const total = el.getTotalLength();
    const arrivals = NODES.map((n) => {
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
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "r" || e.key === "R") setRun((r) => r + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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
        aria-label="Achievement path through four trophy milestones. Press R to replay."
      >
        <g key={run}>
          <defs>
            <linearGradient
              id="vd-tail-green"
              gradientUnits="userSpaceOnUse"
              x1="890"
              y1="480"
              x2="890"
              y2="570"
            >
              <stop offset="0" stopColor={INK} />
              <stop offset="1" stopColor={INK} stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="vd-tail-base"
              gradientUnits="userSpaceOnUse"
              x1="890"
              y1="480"
              x2="890"
              y2="570"
            >
              <stop offset="0" stopColor={TRACK_BASE} />
              <stop offset="1" stopColor={TRACK_BASE} stopOpacity="0" />
            </linearGradient>
          <linearGradient
              id="vd-lead-base"
              gradientUnits="userSpaceOnUse"
              x1="110"
              y1="30"
              x2="110"
              y2="120"
            >
              <stop offset="0" stopColor={TRACK_BASE} stopOpacity="0" />
              <stop offset="1" stopColor={TRACK_BASE} />
            </linearGradient>
          </defs>
          {/* base track */}
          <path
            d={LEAD_D}
            fill="none"
            stroke="url(#vd-lead-base)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d={MAIN_D}
            fill="none"
            stroke={TRACK_BASE}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* progress overlay — draws itself in */}
          <path
            d={DRAW_D}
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
              d={TAIL_D}
              fill="none"
              stroke="url(#vd-tail-base)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d={TAIL_D}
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
          {NODES.map((node, i) => (
            <g key={`${run}-${i}`} className="vd-node" style={{ animationDelay: timing.nodes[i] }}>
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
    </>
  );
}
