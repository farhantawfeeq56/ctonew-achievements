"use client";

import { useEffect, useState } from "react";

const GREEN_DARK = "#2C6E48";
const GREEN = "#4c956c";
const TRACK_BASE = "#d3d3d3";
const CREAM = "#f3eccd";

const NODES = [
  { cx: 190, cy: 125, fill: GREEN_DARK, delay: "0.9s" },
  { cx: 505, cy: 220, fill: GREEN, delay: "1.25s" },
  { cx: 605, cy: 345, fill: GREEN_DARK, delay: "1.6s" },
  { cx: 725, cy: 480, fill: GREEN, delay: "1.95s" },
];

// same trophy as the achievement toast
const TROPHY_D =
  "M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85ZM297.92-526.5v-151.08h-94.69v40q0 41.66 26.89 72.6 26.88 30.94 67.8 38.48Zm270.85 93.77q36.58-36.49 36.58-88.85v-235.19h-250.7v235.19q0 52.36 36.52 88.85 36.52 36.5 88.77 36.5 52.25 0 88.83-36.5Zm93.31-93.77q40.92-7.54 67.8-38.48 26.89-30.94 26.89-72.6v-40h-94.69v151.08ZM480-576.5Z";

const TRACK_D =
  "M 190 125 C 300 122, 440 135, 470 175 C 485 195, 497 205, 505 220 C 512 260, 508 305, 530 322 C 552 340, 578 341, 605 345 C 645 352, 665 390, 685 422 C 697 444, 710 464, 725 480";

const VARIANTS = [
  { n: 1, label: "Solid" },
  { n: 2, label: "Dashed" },
  { n: 3, label: "Dots" },
  { n: 4, label: "Ribbon" },
  { n: 5, label: "March" },
];

function Track({ v }: { v: number }) {
  const base = (
    <path
      d={TRACK_D}
      fill="none"
      stroke={TRACK_BASE}
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
  switch (v) {
    case 2:
      return (
        <path
          d={TRACK_D}
          fill="none"
          stroke={GREEN_DARK}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="16 12"
          className="vd-fade"
        />
      );
    case 3:
      return (
        <path
          d={TRACK_D}
          fill="none"
          stroke={GREEN}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="0.1 18"
          className="vd-fade"
        />
      );
    case 4:
      return (
        <>
          <path
            d={TRACK_D}
            fill="none"
            stroke={GREEN_DARK}
            strokeOpacity="0.14"
            strokeWidth="26"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={TRACK_D}
            fill="none"
            stroke={GREEN_DARK}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className="vd-progress"
          />
        </>
      );
    case 5:
      return (
        <>
          {base}
          <path
            d={TRACK_D}
            fill="none"
            stroke={GREEN_DARK}
            strokeWidth="8"
            strokeLinecap="round"
            className="vd-march"
          />
        </>
      );
    case 1:
    default:
      return (
        <>
          {base}
          <path
            d={TRACK_D}
            fill="none"
            stroke={GREEN_DARK}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className="vd-progress"
          />
        </>
      );
  }
}

export function PathVariants() {
  const [v, setV] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 5) setV(n);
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
          animation: vd-draw 1.4s 0.2s ease-out forwards;
        }
        .vd-node {
          opacity: 0;
          transform: scale(0.4);
          transform-box: fill-box;
          transform-origin: center;
          animation: vd-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .vd-fade {
          opacity: 0;
          animation: vd-fadein 0.8s 0.2s ease-out forwards;
        }
        .vd-march {
          stroke-dasharray: 12 10;
          animation: vd-march 0.5s linear infinite;
        }
        @keyframes vd-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes vd-pop {
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes vd-fadein {
          to { opacity: 1; }
        }
        @keyframes vd-march {
          to { stroke-dashoffset: -22; }
        }
        @media (prefers-reduced-motion: reduce) {
          .vd-progress { animation: none; stroke-dashoffset: 0; }
          .vd-node { animation: none; opacity: 1; transform: none; }
          .vd-fade { animation: none; opacity: 1; }
          .vd-march { animation: none; }
        }
      `}</style>

      <svg
        viewBox="0 0 1000 600"
        className="h-auto w-full max-w-[1200px]"
        role="img"
        aria-label={`Achievement path variant ${v}: ${VARIANTS[v - 1].label}`}
      >
        <g key={v}>
          <Track v={v} />
        </g>
        {NODES.map((node, i) => (
          <g key={`${v}-${i}`} className="vd-node" style={{ animationDelay: node.delay }}>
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
      </svg>

      {/* floating variant switcher */}
      <div
        role="group"
        aria-label="Path design variants"
        className="fixed right-4 bottom-4 z-50 flex gap-1 rounded-full bg-white p-1 shadow-[0px_1px_2px_rgba(0,0,0,0.08),0px_8px_24px_rgba(0,0,0,0.12)]"
      >
        {VARIANTS.map((item) => (
          <button
            key={item.n}
            type="button"
            title={`${item.n}: ${item.label}`}
            aria-label={`Variant ${item.n}: ${item.label}`}
            aria-pressed={v === item.n}
            onClick={() => setV(item.n)}
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition ${
              v === item.n
                ? "bg-[#2C6E48] text-[#f3eccd]"
                : "text-[#6b6b6b] hover:bg-[#f3f1ed]"
            }`}
          >
            {item.n}
          </button>
        ))}
      </div>
    </>
  );
}
