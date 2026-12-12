import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video",
};

const GREEN_DARK = "#2C6E48";
const GREEN = "#4c956c";
const TRACK_BASE = "#e5e5e5";
const CREAM = "#f3eccd";

const NODES = [
  { cx: 190, cy: 125, label: "1", fill: GREEN_DARK, delay: "0.9s" },
  { cx: 505, cy: 220, label: "2", fill: GREEN, delay: "1.25s" },
  { cx: 605, cy: 345, label: "3", fill: GREEN_DARK, delay: "1.6s" },
  { cx: 725, cy: 480, label: "4", fill: GREEN, delay: "1.95s" },
];

const TRACK_D =
  "M 190 125 C 300 122, 440 135, 470 175 C 485 195, 497 205, 505 220 C 512 260, 508 305, 530 322 C 552 340, 578 341, 605 345 C 645 352, 665 390, 685 422 C 697 444, 710 464, 725 480";

export default function VideoPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f1ed] p-4 sm:p-8">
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
        @keyframes vd-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes vd-pop {
          to { opacity: 1; transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .vd-progress { animation: none; stroke-dashoffset: 0; }
          .vd-node { animation: none; opacity: 1; transform: none; }
        }
      `}</style>

      <div className="w-full max-w-[1000px] rounded-[18px] bg-white p-4 shadow-[0px_1px_2px_rgba(0,0,0,0.04),0px_8px_24px_rgba(0,0,0,0.04)] sm:p-8">
        <svg
          viewBox="0 0 1000 600"
          className="h-auto w-full"
          role="img"
          aria-label="Achievement path through four numbered milestones"
        >
          {/* base track */}
          <path
            d={TRACK_D}
            fill="none"
            stroke={TRACK_BASE}
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* progress overlay — draws itself in */}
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
          {/* milestones */}
          {NODES.map((node) => (
            <g key={node.label} className="vd-node" style={{ animationDelay: node.delay }}>
              <circle cx={node.cx} cy={node.cy} r="48" fill={node.fill} opacity="0.12" />
              <circle cx={node.cx} cy={node.cy} r="32" fill={node.fill} stroke="white" strokeWidth="4" />
              <text
                x={node.cx}
                y={node.cy}
                textAnchor="middle"
                dominantBaseline="central"
                fill={CREAM}
                fontSize="30"
                className="font-display"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </main>
  );
}
