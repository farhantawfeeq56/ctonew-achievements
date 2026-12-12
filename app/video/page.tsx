import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Video",
};

const PURPLE = "#5e2b97";

export default function VideoPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-3 sm:p-5">
      <svg
        viewBox="0 0 1000 600"
        className="h-auto w-full max-w-[1200px]"
        role="img"
        aria-label="Sketch: wavy line through four circles, corner to corner"
      >
        {/* frame */}
        <rect
          x="3"
          y="3"
          width="994"
          height="594"
          rx="12"
          fill="white"
          stroke={PURPLE}
          strokeWidth="2.5"
        />
        {/* wobbly path, runs underneath the circles */}
        <path
          d="M 12 12
             C 22 35, 32 60, 48 80
             C 64 100, 90 112, 120 119
             C 140 123, 165 124, 190 125
             C 230 126, 270 124, 310 122
             C 350 120, 385 128, 410 148
             C 435 168, 460 185, 485 200
             C 495 208, 500 214, 505 220
             C 510 235, 508 250, 506 265
             C 504 285, 500 305, 512 318
             C 524 330, 550 333, 575 336
             C 585 337, 595 341, 605 345
             C 625 352, 640 365, 655 385
             C 670 405, 685 430, 700 452
             C 708 464, 716 472, 725 480
             C 745 483, 765 482, 785 484
             C 810 486, 830 490, 850 498
             C 870 506, 885 520, 900 535
             C 920 552, 950 565, 988 588"
          fill="none"
          stroke={PURPLE}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* nodes — white fill covers the line so it meets the edges */}
        <circle cx="190" cy="125" r="38" fill="white" stroke={PURPLE} strokeWidth="2.5" />
        <circle cx="505" cy="220" r="38" fill="white" stroke={PURPLE} strokeWidth="2.5" />
        <circle cx="605" cy="345" r="38" fill="white" stroke={PURPLE} strokeWidth="2.5" />
        <circle cx="725" cy="480" r="38" fill="white" stroke={PURPLE} strokeWidth="2.5" />
      </svg>
    </main>
  );
}
