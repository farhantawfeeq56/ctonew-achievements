"use client";

import { useCallback, useEffect, useState } from "react";
import { AchievementsSidebar } from "../hidden-secrets/preview/_components/achievements-sidebar";

const TROPHY_PATH =
  "M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85ZM297.92-526.5v-151.08h-94.69v40q0 41.66 26.89 72.6 26.88 30.94 67.8 38.48Zm270.85 93.77q36.58-36.49 36.58-88.85v-235.19h-250.7v235.19q0 52.36 36.52 88.85 36.52 36.5 88.77 36.5 52.25 0 88.83-36.5Zm93.31-93.77q40.92-7.54 67.8-38.48 26.89-30.94 26.89-72.6v-40h-94.69v151.08ZM480-576.5Z";

const CLOSE_PATH =
  "m258.42-218.69-38.92-39.73L440.27-480 219.5-701.58l38.92-39.73L480-519.73l221.58-221.58 38.92 39.73L519.73-480 740.5-258.42l-38.92 39.73L480-440.27 258.42-218.69Z";

// Beat clock (ms into the loop) — each card drops onto the pile in order.
const BEATS = [500, 2000, 3500, 5000, 6500];
const LOOP_MS = 10000;

const CAPTIONS = [
  "…",
  "1/5 — Repository connected. The first win lands.",
  "2/5 — The teaser: a nudge with no name attached.",
  "3/5 — The secret unlocks: Speed limit, +100.",
  "4/5 — The sidebar remembers, quietly. 1/28.",
  "5/5 — Full attention, held until visited. 2/28.",
];

function Trophy() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      width="35"
      height="30"
      fill="#32E871"
      aria-hidden="true"
    >
      <path d={TROPHY_PATH} />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      width="12"
      height="12"
      fill="#9EA2AB"
      aria-hidden="true"
    >
      <path d={CLOSE_PATH} />
    </svg>
  );
}

const TOAST_SHELL =
  "[font-synthesis:none] flex w-fit flex-col gap-[10px] rounded-[8px] border border-[#303F44] bg-[linear-gradient(252.01deg,#252E37_2.54%,#2D3940_94.13%)] p-3 antialiased shadow-[0_24px_60px_rgba(0,0,0,0.55)]";
const TITLE = "font-['Instrument_Sans',system-ui,sans-serif] text-[14px] font-medium leading-[18px] text-[#ECEEF4]";
const POINTS = "font-['Instrument_Sans',system-ui,sans-serif] text-[12px] leading-[16px] text-[#2BD666]";
const SUB = "w-fit font-['Instrument_Sans',system-ui,sans-serif] text-[12px] leading-[16px] text-[#A7ACB1]";

function ConnectedToast() {
  return (
    <aside className={TOAST_SHELL}>
      <div className="flex items-center gap-[9px]">
        <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[6px] bg-[#174032]">
          <Trophy />
        </div>
        <div className="flex items-start gap-[9px]">
          <div className="flex flex-col justify-center gap-[2px]">
            <div className="flex items-center gap-3">
              <p className={TITLE}>Connected</p>
              <p className={POINTS}>+75</p>
            </div>
            <p className={SUB}>You linked your first repo</p>
          </div>
          <span className="flex h-3 w-3 shrink-0 items-center justify-center">
            <CloseIcon />
          </span>
        </div>
      </div>
      <div className="flex h-[5px] w-full shrink-0 overflow-hidden rounded-[2px] bg-[#222732]">
        <div className="h-[5px] w-full shrink-0 origin-left rounded-[2px] bg-[#2AE06A]" />
      </div>
    </aside>
  );
}

function TeaserToast() {
  return (
    <aside className={TOAST_SHELL}>
      <div className="flex items-start gap-[9px]">
        <p className={TITLE}>You just hit your daily limit again!</p>
        <span className="mt-[1px] flex h-3 w-3 shrink-0 items-center justify-center">
          <CloseIcon />
        </span>
      </div>
      <div className="flex h-[5px] w-full shrink-0 overflow-hidden rounded-[2px] bg-[#222732]">
        <div className="h-[5px] w-full shrink-0 origin-left rounded-[2px] bg-[#2AE06A]" />
      </div>
    </aside>
  );
}

function SpeedToast() {
  return (
    <aside className={TOAST_SHELL}>
      <div className="flex items-center gap-[9px]">
        <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[6px] bg-[#174032]">
          <Trophy />
        </div>
        <div className="flex items-start gap-[9px]">
          <div className="flex flex-col justify-center gap-[2px]">
            <div className="flex items-center gap-3">
              <p className={TITLE}>Speed limit</p>
              <p className={POINTS}>+100</p>
            </div>
            <p className={SUB}>You hit your daily limit</p>
          </div>
          <span className="flex h-3 w-3 shrink-0 items-center justify-center">
            <CloseIcon />
          </span>
        </div>
      </div>
      <div className="flex h-[5px] w-full shrink-0 overflow-hidden rounded-[2px] bg-[#222732]">
        <div className="h-[5px] w-full shrink-0 origin-left rounded-[2px] bg-[#2AE06A]" />
      </div>
    </aside>
  );
}

type Card = {
  label: string;
  rotate: string;
  x: number;
  y: number;
  node: React.ReactNode;
};

const CARDS: Card[] = [
  { label: "−6° · repository connected", rotate: "-6deg", x: 0, y: 14, node: <ConnectedToast /> },
  { label: "+4° · speed limit teaser", rotate: "4deg", x: 18, y: -12, node: <TeaserToast /> },
  { label: "−3° · speed limit achievement", rotate: "-3deg", x: -18, y: -4, node: <SpeedToast /> },
  {
    label: "+5° · sidebar 1/28 · not seeking",
    rotate: "5deg",
    x: 12,
    y: 6,
    node: (
      <div className="w-[280px] rounded-[14px] border border-[#1A1D27] bg-[linear-gradient(180deg,#11141C_0%,#0F1118_100%)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
        <AchievementsSidebar state="attention-neglecting" count={1} />
      </div>
    ),
  },
  {
    label: "−5° · sidebar 2/28 · seeking",
    rotate: "-5deg",
    x: -10,
    y: -16,
    node: (
      <div className="w-[280px] rounded-[14px] border border-[#1A1D27] bg-[linear-gradient(180deg,#11141C_0%,#0F1118_100%)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
        <AchievementsSidebar state="attention-seeking" count={2} />
      </div>
    ),
  },
];

export function MotionStage() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced) {
      if (reduced) setStep(5);
      return;
    }
    const timers = BEATS.map((at, i) =>
      window.setTimeout(() => setStep(i + 1), at),
    );
    const loop = window.setTimeout(() => {
      setStep(0);
      setEpoch((e) => e + 1);
    }, LOOP_MS);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(loop);
    };
  }, [paused, reduced, epoch]);

  const replay = useCallback(() => {
    setPaused(false);
    setStep(0);
    setEpoch((e) => e + 1);
  }, []);

  const jump = useCallback((n: number) => {
    setPaused(true);
    setStep(n);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "r" || e.key === "R") replay();
      const n = Number(e.key);
      if (n >= 1 && n <= 5) jump(n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [replay, jump]);

  return (
    <>
      <style>{`
        .mv-card {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r));
          animation: mv-drop 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }
        .mv-card[data-top="false"] {
          filter: brightness(0.82);
        }
        @keyframes mv-drop {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) translate(var(--x), -110px) rotate(calc(var(--r) - 12deg)) scale(1.1);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(1);
          }
        }
        .mv-progress {
          transform-origin: left;
          animation: mv-progress 10s linear both;
        }
        @keyframes mv-progress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .mv-card { animation: none; }
          .mv-progress { animation: none; transform: scaleX(1); }
        }
      `}</style>

      <div className="w-full max-w-[560px]">
        {/* pile — every card lands on the same spot, tilted */}
        <div className="relative h-[480px]" role="img" aria-label={`Motion pile, beat ${step} of 5: ${CAPTIONS[step]}`}>
          {CARDS.slice(0, step).map((card, i) => (
            <div
              key={`${epoch}-${i}`}
              className="mv-card"
              data-top={i === step - 1}
              style={
                {
                  "--x": `${card.x}px`,
                  "--y": `${card.y}px`,
                  "--r": card.rotate,
                  zIndex: i + 1,
                } as React.CSSProperties
              }
            >
              {card.node}
            </div>
          ))}
          {step === 0 && (
            <p className="absolute inset-0 flex items-center justify-center font-mono text-[12px] tracking-wide text-white/30">
              the pile builds…
            </p>
          )}
        </div>

        {/* caption + progress */}
        <p className="min-h-[24px] text-center font-mono text-[12px] tracking-wide text-white/60" aria-live="polite">
          {CAPTIONS[step]}
        </p>
        <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/10">
          {!paused && !reduced && <div key={epoch} className="mv-progress h-full w-full bg-[#2AE06A]" />}
        </div>
      </div>

      {/* controls */}
      <div className="fixed bottom-6 right-6 z-10 flex items-center gap-1 rounded-full border border-white/10 bg-black/85 p-1 shadow-xl backdrop-blur">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => jump(n)}
            title={`Beat ${n} (${n})`}
            aria-pressed={step === n}
            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              step === n && paused
                ? "bg-white text-black"
                : "text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          onClick={replay}
          title="Replay (R)"
          className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-black transition-colors hover:bg-white/80"
        >
          {paused ? "Play" : "Replay"}
        </button>
      </div>
    </>
  );
}
