"use client";

import { useCallback, useEffect, useState } from "react";
import { AchievementsSidebar } from "../hidden-secrets/preview/_components/achievements-sidebar";

const TROPHY_PATH =
  "M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85ZM297.92-526.5v-151.08h-94.69v40q0 41.66 26.89 72.6 26.88 30.94 67.8 38.48Zm270.85 93.77q36.58-36.49 36.58-88.85v-235.19h-250.7v235.19q0 52.36 36.52 88.85 36.52 36.5 88.77 36.5 52.25 0 88.83-36.5Zm93.31-93.77q40.92-7.54 67.8-38.48 26.89-30.94 26.89-72.6v-40h-94.69v151.08ZM480-576.5Z";

const CLOSE_PATH =
  "m258.42-218.69-38.92-39.73L440.27-480 219.5-701.58l38.92-39.73L480-519.73l221.58-221.58 38.92 39.73L519.73-480 740.5-258.42l-38.92 39.73L480-440.27 258.42-218.69Z";

const CAPTIONS = [
  "…",
  "1/5 — Repository connected. The first win lands.",
  "2/5 — The teaser: a nudge with no name attached.",
  "3/5 — The secret unlocks: Speed limit, +100.",
  "4/5 — The sidebar remembers, quietly. 1/28.",
  "5/5 — Full attention, held until visited. 2/28.",
];

// Loop shape: build (staggered entrances) → short hold → staged exit → breathe → next loop.
const HOLD_MS = 1300;
const EXIT_STAGGER_MS = 130;
const BREATHE_MS = 350;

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

function SidebarTray({ seeking, count }: { seeking: boolean; count: number }) {
  return (
    <div className="w-[280px] rounded-[14px] border border-[#1A1D27] bg-[linear-gradient(180deg,#11141C_0%,#0F1118_100%)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
      <AchievementsSidebar
        state={seeking ? "attention-seeking" : "attention-neglecting"}
        count={count}
      />
    </div>
  );
}

const CARD_NODES = [
  <ConnectedToast key="connected" />,
  <TeaserToast key="teaser" />,
  <SpeedToast key="speed" />,
  <SidebarTray key="side1" seeking={false} count={1} />,
  <SidebarTray key="side2" seeking count={2} />,
];

type MotionVariant = {
  id: string;
  label: string;
  beats: number[];
  enterClass: string;
  exitClass: string;
  exitDur: number;
  depth: "dim" | "blur" | "none" | "shrink";
  offsets: Array<[number, number]>;
  rotates: string[];
};

const VARIANTS: MotionVariant[] = [
  {
    id: "drop",
    label: "Drop",
    beats: [300, 1300, 2300, 3300, 4300],
    enterClass: "mv-e-drop",
    exitClass: "mv-x-rise",
    exitDur: 550,
    depth: "dim",
    offsets: [[0, 14], [18, -12], [-18, -4], [12, 6], [-10, -16]],
    rotates: ["-6deg", "4deg", "-3deg", "5deg", "-5deg"],
  },
  {
    id: "slide",
    label: "Slide",
    beats: [300, 1200, 2100, 3000, 3900],
    enterClass: "mv-e-slide",
    exitClass: "mv-x-slide",
    exitDur: 500,
    depth: "none",
    offsets: [[0, 6], [4, 0], [-4, -6], [4, -12], [-4, -18]],
    rotates: ["-4deg", "3deg", "-3deg", "4deg", "-4deg"],
  },
  {
    id: "fan",
    label: "Fan",
    beats: [400, 1600, 2800, 4000, 5200],
    enterClass: "mv-e-pop",
    exitClass: "mv-x-pop",
    exitDur: 500,
    depth: "shrink",
    offsets: [[-56, 40], [56, 28], [-48, -34], [52, -30], [0, -64]],
    rotates: ["-10deg", "8deg", "-7deg", "9deg", "0deg"],
  },
  {
    id: "snap",
    label: "Snap",
    beats: [250, 900, 1550, 2200, 2850],
    enterClass: "mv-e-snap",
    exitClass: "mv-x-snap",
    exitDur: 350,
    depth: "none",
    offsets: [[0, 8], [8, 0], [-8, -6], [6, -12], [-6, -18]],
    rotates: ["-5deg", "5deg", "-4deg", "5deg", "-5deg"],
  },
  {
    id: "float",
    label: "Float",
    beats: [500, 1900, 3300, 4700, 6100],
    enterClass: "mv-e-float",
    exitClass: "mv-x-sink",
    exitDur: 700,
    depth: "blur",
    offsets: [[0, 16], [14, 4], [-14, -8], [10, -20], [-8, -32]],
    rotates: ["-6deg", "4deg", "-3deg", "5deg", "-5deg"],
  },
];

export function MotionStage() {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [variantIdx, setVariantIdx] = useState(0);
  const variant = VARIANTS[variantIdx];

  const lastBeat = variant.beats[variant.beats.length - 1];
  const exitAt = lastBeat + HOLD_MS;
  const loopMs = exitAt + (CARD_NODES.length - 1) * EXIT_STAGGER_MS + variant.exitDur + BREATHE_MS;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) {
      setStep(5);
      return;
    }
    if (paused) return;
    const timers = variant.beats.map((at, i) =>
      window.setTimeout(() => setStep(i + 1), at),
    );
    // exit: top card lifts first, the rest follow in stack order — no dead hold
    const exitTimer = window.setTimeout(() => setExiting(true), exitAt);
    const loop = window.setTimeout(() => {
      setExiting(false);
      setStep(0);
      setEpoch((e) => e + 1);
    }, loopMs);
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(exitTimer);
      window.clearTimeout(loop);
    };
  }, [paused, reduced, epoch, variant, exitAt, loopMs]);

  const replay = useCallback(() => {
    setPaused(false);
    setExiting(false);
    setStep(0);
    setEpoch((e) => e + 1);
  }, []);

  const pickVariant = useCallback((i: number) => {
    setVariantIdx(i);
    setPaused(false);
    setExiting(false);
    setStep(0);
    setEpoch((e) => e + 1);
  }, []);

  const jumpBeat = useCallback((n: number) => {
    setPaused(true);
    setExiting(false);
    setStep(n);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "r" || e.key === "R") {
        replay();
        return;
      }
      const n = Number(e.key);
      if (n >= 1 && n <= VARIANTS.length) pickVariant(n - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [replay, pickVariant]);

  const caption = exiting ? "Clearing the pile — next loop loads…" : CAPTIONS[step];

  return (
    <>
      <style>{`
        .mv-loop { animation: mv-loop-in 0.8s ease-out both; }
        @keyframes mv-loop-in {
          from { opacity: 0; transform: scale(0.985); }
          to { opacity: 1; transform: scale(1); }
        }
        .mv-card {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1));
          will-change: transform, opacity;
        }
        .mv-e-drop { animation: mv-drop 0.65s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .mv-e-slide { animation: mv-slide 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .mv-e-pop { animation: mv-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both; }
        .mv-e-snap { animation: mv-snap 0.38s cubic-bezier(0.34, 1.8, 0.5, 1) both; }
        .mv-e-float { animation: mv-float 1s ease-out both; }
        @keyframes mv-drop {
          from { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), -110px) rotate(calc(var(--r) - 12deg)) scale(1.1); }
          to { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
        }
        @keyframes mv-slide {
          from { opacity: 0; transform: translate(-50%, -50%) translate(calc(var(--x) + 300px), var(--y)) rotate(calc(var(--r) + 6deg)); }
          to { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
        }
        @keyframes mv-pop {
          from { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(0.6); }
          to { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
        }
        @keyframes mv-snap {
          from { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), -60px) rotate(var(--r)) scale(1.15); }
          to { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
        }
        @keyframes mv-float {
          from { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), calc(var(--y) + 60px)) rotate(var(--r)); filter: blur(4px); }
          to { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); filter: none; }
        }
        /* exits mirror their entrances — top card leaves first, rest cascade */
        .mv-x-rise, .mv-x-slide, .mv-x-pop, .mv-x-snap, .mv-x-sink { animation-fill-mode: both; }
        .mv-x-rise { animation-name: mv-x-rise; animation-timing-function: cubic-bezier(0.5, 0, 0.75, 0); }
        .mv-x-slide { animation-name: mv-x-slide; animation-timing-function: cubic-bezier(0.5, 0, 0.75, 0); }
        .mv-x-pop { animation-name: mv-x-pop; animation-timing-function: ease-in; }
        .mv-x-snap { animation-name: mv-x-snap; animation-timing-function: ease-in; }
        .mv-x-sink { animation-name: mv-x-sink; animation-timing-function: ease-in; }
        @keyframes mv-x-rise {
          from { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
          to { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), -140px) rotate(calc(var(--r) + 10deg)) scale(0.94); }
        }
        @keyframes mv-x-slide {
          from { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
          to { opacity: 0; transform: translate(-50%, -50%) translate(calc(var(--x) + 320px), var(--y)) rotate(calc(var(--r) + 8deg)); }
        }
        @keyframes mv-x-pop {
          from { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
          to { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(0.55); }
        }
        @keyframes mv-x-snap {
          from { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); }
          to { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), calc(var(--y) - 40px)) rotate(var(--r)) scale(1.12); }
        }
        @keyframes mv-x-sink {
          from { opacity: 1; transform: translate(-50%, -50%) translate(var(--x), var(--y)) rotate(var(--r)) scale(var(--s, 1)); filter: none; }
          to { opacity: 0; transform: translate(-50%, -50%) translate(var(--x), calc(var(--y) + 90px)) rotate(var(--r)); filter: blur(5px); }
        }
        .mv-stage[data-depth="dim"] .mv-card[data-top="false"] { filter: brightness(0.82); }
        .mv-stage[data-depth="blur"] .mv-card[data-top="false"] { filter: blur(1.5px) brightness(0.85); }
        .mv-progress { transform-origin: left; animation: mv-progress linear both; }
        @keyframes mv-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @media (prefers-reduced-motion: reduce) {
          .mv-loop, .mv-e-drop, .mv-e-slide, .mv-e-pop, .mv-e-snap, .mv-e-float,
          .mv-x-rise, .mv-x-slide, .mv-x-pop, .mv-x-snap, .mv-x-sink { animation: none; }
          .mv-progress { animation: none; transform: scaleX(1); }
        }
      `}</style>

      <div className="mv-loop w-full max-w-[560px]" key={epoch}>
        <div
          className="mv-stage relative h-[480px]"
          data-depth={variant.depth}
          role="img"
          aria-label={`${variant.label} variant, beat ${step} of 5: ${caption}`}
        >
          {CARD_NODES.slice(0, step).map((node, i) => (
            <div
              key={`${epoch}-${variantIdx}-${exiting ? "x" : "e"}-${i}`}
              className={`mv-card ${exiting ? variant.exitClass : variant.enterClass}`}
              data-top={i === step - 1}
              style={
                {
                  "--x": `${variant.offsets[i][0]}px`,
                  "--y": `${variant.offsets[i][1]}px`,
                  "--r": variant.rotates[i],
                  "--s":
                    variant.depth === "shrink"
                      ? 1 - (step - 1 - i) * 0.05
                      : 1,
                  zIndex: i + 1,
                  ...(exiting
                    ? {
                        animationDelay: `${(CARD_NODES.length - 1 - i) * EXIT_STAGGER_MS}ms`,
                        animationDuration: `${variant.exitDur}ms`,
                      }
                    : undefined),
                } as React.CSSProperties
              }
            >
              {node}
            </div>
          ))}
          {step === 0 && (
            <p className="absolute inset-0 flex items-center justify-center font-mono text-[12px] tracking-wide text-white/30">
              the pile builds…
            </p>
          )}
        </div>

        <p className="min-h-[24px] text-center font-mono text-[12px] tracking-wide text-white/60" aria-live="polite">
          {variant.label} · {caption}
        </p>
        <div className="mt-3 h-[3px] overflow-hidden rounded-full bg-white/10">
          {!paused && !reduced && (
            <div
              key={`p-${epoch}`}
              className="mv-progress h-full w-full bg-[#2AE06A]"
              style={{ animationDuration: `${loopMs}ms` }}
            />
          )}
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => jumpBeat(n)}
              title={`Freeze beat ${n}`}
              aria-label={`Freeze beat ${n}`}
              className={`h-1.5 rounded-full transition-all ${
                step === n ? "w-6 bg-white" : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-10 flex max-w-[calc(100vw-3rem)] items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-black/85 p-1 shadow-xl backdrop-blur">
        {VARIANTS.map((v, i) => (
          <button
            key={v.id}
            type="button"
            onClick={() => pickVariant(i)}
            title={`${v.label} (${i + 1})`}
            aria-pressed={i === variantIdx}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              i === variantIdx
                ? "bg-white text-black"
                : "text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            {i + 1} · {v.label}
          </button>
        ))}
        <button
          type="button"
          onClick={replay}
          title="Replay (R)"
          className="shrink-0 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/25"
        >
          {paused ? "Play" : "Replay"}
        </button>
      </div>
    </>
  );
}
