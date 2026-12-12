import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video",
};

const TILE_GREEN = "#2C6E48";
const INK = "#0f0f0f";

const NODES = [
  { cx: 190, cy: 125, label: "1" },
  { cx: 505, cy: 220, label: "2" },
  { cx: 605, cy: 345, label: "3" },
  { cx: 725, cy: 480, label: "4" },
];

export default function VideoPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f1ed] p-3 sm:p-5">
      <svg
        viewBox="0 0 1000 600"
        className="h-auto w-full max-w-[1200px]"
        role="img"
        aria-label="Achievement path through four numbered milestones"
      >
        {/* journey track — runs underneath the nodes */}
        <path
          d="M 190 125
             C 300 122, 440 135, 470 175
             C 485 195, 497 205, 505 220
             C 512 260, 508 300, 530 318
             C 552 336, 578 340, 605 345
             C 645 360, 665 395, 685 425
             C 697 445, 710 465, 725 480"
          fill="none"
          stroke={TILE_GREEN}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* milestones — white fill covers the track underneath */}
        {NODES.map((node) => (
          <g key={node.label}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="38"
              fill="white"
              stroke={TILE_GREEN}
              strokeWidth="3"
            />
            <text
              x={node.cx}
              y={node.cy}
              textAnchor="middle"
              dominantBaseline="central"
              fill={INK}
              fontSize="32"
              className="font-display"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </main>
  );
}
