"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AchievementsSidebar } from "../../no-trigger/preview/_components/achievements-sidebar";

const LOOP_MS = 9200;

type Phase = "toast-in" | "toast-hold" | "toast-out" | "gap" | "sidebar-in" | "calm" | "morph" | "seeking";

const PHASE_AT: { at: number; phase: Phase }[] = [
  { at: 0, phase: "toast-in" },
  { at: 600, phase: "toast-hold" },
  { at: 3000, phase: "toast-out" },
  { at: 3450, phase: "gap" },
  { at: 4050, phase: "sidebar-in" },
  { at: 4750, phase: "calm" },
  { at: 5950, phase: "morph" },
  { at: 6650, phase: "seeking" },
];

const CAPTIONS: Record<Phase, { title: string; sub: string }> = {
  "toast-in": { title: "1 · Toast enters", sub: "Achievement toast slides in normally" },
  "toast-hold": { title: "1 · Toast enters", sub: "It rests, progress bar drains" },
  "toast-out": { title: "2 · Toast leaves", sub: "Slides out to the right, fully gone" },
  gap: { title: "2 · Toast leaves", sub: "Quiet beat — nothing on screen" },
  "sidebar-in": { title: "3 · Sidebar arrives", sub: "Sidebar slides in, calm 1/28 state" },
  calm: { title: "3 · Sidebar arrives", sub: "Attention-neglecting: grey 1/28, no dot" },
  morph: { title: "4 · Shifts to seeking", sub: "Dot pops in · count turns green" },
  seeking: { title: "4 · Attention-seeking", sub: "Green • + green 1/28, holding" },
};

function ToastVisual({ onStage }: { onStage: boolean }) {
  return (
    <div
      className={`flex w-[300px] flex-col gap-[10px] rounded-[8px] border border-[#303F44] bg-[linear-gradient(252.01deg,#252E37_2.54%,#2D3940_94.13%)] p-3 transition-all duration-[300ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity] ${
        onStage ? "translate-x-0 opacity-100" : "translate-x-[120%] opacity-0"
      }`}
    >
      <div className="flex items-center gap-[9px]">
        <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[6px] bg-[#174032]">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" width="30" height="26" fill="#32E871" aria-hidden="true">
            <path d="M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85Z" />
          </svg>
        </div>
        <div className="flex flex-col justify-center gap-[2px]">
          <div className="flex items-center gap-3">
            <p className="text-[14px] font-medium leading-[18px] text-[#ECEEF4]">Connected</p>
            <p className="text-[12px] leading-[16px] text-[#2BD666]">+75</p>
          </div>
          <p className="text-[12px] leading-[16px] text-[#A7ACB1]">You linked your first repo</p>
        </div>
      </div>
      <div className="flex h-[5px] w-full overflow-hidden rounded-[2px] bg-[#222732]">
        {/* shortcut: progress restarts per loop via key on parent, upgrade to WAAPI when timing must be exact */}
        <div className="toast-progress h-[5px] w-full origin-left rounded-[2px] bg-[#2AE06A]" />
      </div>
    </div>
  );
}

export function MotionVideo() {
  const [phase, setPhase] = useState<Phase>("toast-in");
  const [loopId, setLoopId] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const timers = useRef<number[]>([]);
  const raf = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const clearAll = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    if (raf.current !== null) window.cancelAnimationFrame(raf.current);
  };

  const runLoop = useCallback(() => {
    clearAll();
    startRef.current = performance.now();
    PHASE_AT.forEach(({ at, phase: p }) => {
      timers.current.push(
        window.setTimeout(() => setPhase(p), at),
      );
    });
    timers.current.push(window.setTimeout(() => setLoopId((v) => v + 1), LOOP_MS));
    const tick = (now: number) => {
      setElapsed(Math.min(now - startRef.current, LOOP_MS));
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    if (!playing) {
      clearAll();
      return;
    }
    runLoop();
    return clearAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, loopId]);

  const toastOnStage = phase === "toast-in" || phase === "toast-hold";
  const sidebarOnStage = phase !== "toast-in" && phase !== "toast-hold" && phase !== "toast-out" && phase !== "gap";
  const seeking = phase === "morph" || phase === "seeking";
  const caption = CAPTIONS[phase];

  return (
    <main className="flex min-h-screen flex-col items-center bg-[#05050A] px-4 py-8 text-[#F2F1F7]">
      <header className="mb-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D93A4]">Motion video · loops every 9.2s</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Toast → leaves → sidebar 1/28 calm → seeking</h1>
      </header>

      {/* Stage */}
      <div className="relative w-full max-w-[980px] overflow-hidden rounded-[20px] border border-white/10 bg-[#0F1118]">
        <div className="flex min-h-[480px]">
          {/* Sidebar */}
          <aside
            className={`w-[270px] shrink-0 border-r border-[#1A1D27] bg-[linear-gradient(180deg,#11141C_0%,#0F1118_100%)] p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              sidebarOnStage ? "translate-x-0 opacity-100" : "-translate-x-8 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between px-2 pb-3">
              <span className="text-2xl font-bold tracking-[-0.07em] text-white">cto</span>
              <span className="rounded-md border border-[#3A3F4F] px-1.5 text-xs text-[#D7D9E1]">◧</span>
            </div>
            {["Agent Sessions", "Repositories"].map((label) => (
              <div key={label} className="flex h-10 items-center gap-3 rounded-lg px-2.5 text-base text-[#B9BECB] opacity-60">
                <span className="size-3 rounded-sm bg-white/20" />
                {label}
              </div>
            ))}
            <div
              key={`row-${loopId}-${seeking}`}
              className={`seeking-flash mt-1 rounded-lg ${seeking ? "seeking-glow" : ""}`}
            >
              <AchievementsSidebar state={seeking ? "attention-seeking" : "attention-neglecting"} count={1} />
            </div>
            <div className="mt-1 flex h-10 items-center gap-3 rounded-lg px-2.5 text-base text-[#B9BECB] opacity-60">
              <span className="size-3 rounded-sm bg-white/20" />
              Settings
            </div>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-[#8D93A4]">
              <span className={`size-1.5 rounded-full ${seeking ? "bg-[#6ECA78]" : "bg-white/30"}`} />
              {seeking ? "attention-seeking · 1/28" : "attention-neglecting · 1/28"}
            </div>
          </aside>

          {/* Main */}
          <section className="relative flex min-w-0 flex-1 flex-col bg-[linear-gradient(180deg,#1B1D27_0%,#171922_100%)]">
            <div className="flex h-11 items-center border-b border-white/[0.04] px-6 text-sm text-[#8D93A4]">
              unblur-app <span className="ml-2 rounded-full bg-white/[0.06] px-2 py-0.5 text-[12px]">Project</span>
            </div>
            <div className="flex flex-1 items-center justify-center p-8">
              {!sidebarOnStage ? (
                <p className="max-w-[280px] text-center text-sm leading-6 text-[#99A0AF]">
                  Main app surface.
                  <br />
                  Watch top-right for the toast.
                </p>
              ) : (
                <p className="max-w-[300px] text-center text-sm leading-6 text-[#99A0AF]">
                  {seeking ? "Sidebar holds the new state — green dot + green 1/28." : "Sidebar arrived calm — grey 1/28, no dot yet."}
                </p>
              )}
            </div>
            {/* Toast layer */}
            <div className="pointer-events-none absolute right-4 top-14 overflow-visible">
              <div key={`toast-${loopId}`}>
                {(phase === "toast-in" || phase === "toast-hold" || phase === "toast-out") && (
                  <ToastVisual onStage={toastOnStage} />
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Caption + scrub */}
        <div className="border-t border-white/[0.06] bg-[#12141C] px-5 py-3">
          <div className="flex items-center justify-between gap-3">
            <div key={phase} className="caption-in">
              <p className="text-sm font-semibold text-[#EEF1F8]">{caption.title}</p>
              <p className="text-xs text-[#99A0AF]">{caption.sub}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium hover:bg-white/[0.1]"
              >
                {playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLoopId((v) => v + 1);
                  setPlaying(true);
                }}
                className="rounded-lg bg-[#5A46F1] px-3 py-1.5 text-xs font-semibold hover:brightness-110"
              >
                Replay
              </button>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-[#B9BECB] hover:bg-white/[0.06]"
              >
                Back
              </button>
            </div>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-[#6ECA78] transition-none" style={{ width: `${(elapsed / LOOP_MS) * 100}%` }} />
          </div>
          <div className="mt-1.5 flex gap-1.5">
            {PHASE_AT.map(({ phase: p }, i) => (
              <span key={i} className={`h-1 flex-1 rounded-full ${phase === p ? "bg-white/70" : "bg-white/10"}`} />
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 flex items-center gap-2 text-xs text-[#8D93A4]">
        <Image src="/icons/achievements.svg" alt="" width={12} height={12} />
        /video · toast in → out → sidebar calm 1/28 → seeking 1/28 · auto-loops
      </p>

      <style>{`
        .toast-progress { transform: scaleX(1); }
        div[class*="toast-"] .toast-progress { animation: toast-drain 2.4s linear 0.6s forwards; }
        @keyframes toast-drain { from { transform: scaleX(1); } to { transform: scaleX(0); } }
        .seeking-glow {
          background: rgba(110,202,120,0.08);
          outline: 2px solid rgba(110,202,120,0.9);
          outline-offset: 2px;
          animation: seeking-pulse 1s ease-in-out 2;
        }
        .seeking-flash { transition: background 300ms ease; }
        @keyframes seeking-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(110,202,120,0.0); }
          50% { box-shadow: 0 0 24px 2px rgba(110,202,120,0.35); }
        }
        .caption-in { animation: caption-in 300ms ease both; }
        @keyframes caption-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
      `}</style>
    </main>
  );
}
