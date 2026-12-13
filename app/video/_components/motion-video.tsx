"use client";

import { useEffect, useRef, useState } from "react";
import { AchievementsSidebar } from "../../no-trigger/preview/_components/achievements-sidebar";

const LOOP_MS = 8800;

type Phase =
  | "toast-in"
  | "toast-hold"
  | "toast-out"
  | "gap"
  | "side-in"
  | "calm"
  | "morph"
  | "seeking";

const PHASE_AT: { at: number; phase: Phase }[] = [
  { at: 0, phase: "toast-in" },
  { at: 550, phase: "toast-hold" },
  { at: 2750, phase: "toast-out" },
  { at: 3200, phase: "gap" },
  { at: 3700, phase: "side-in" },
  { at: 4300, phase: "calm" },
  { at: 5500, phase: "morph" },
  { at: 6200, phase: "seeking" },
];

export function MotionVideo() {
  const [phase, setPhase] = useState<Phase>("toast-in");
  const [loopId, setLoopId] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    PHASE_AT.forEach(({ at, phase: p }) => {
      timers.current.push(window.setTimeout(() => setPhase(p), at));
    });
    timers.current.push(window.setTimeout(() => setLoopId((v) => v + 1), LOOP_MS));
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, [loopId]);

  const showToast = phase === "toast-in" || phase === "toast-hold" || phase === "toast-out";
  const toastOnStage = phase === "toast-in" || phase === "toast-hold";
  const showSidebar =
    phase === "side-in" || phase === "calm" || phase === "morph" || phase === "seeking";
  const seeking = phase === "morph" || phase === "seeking";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#05050A]">
      {showToast && (
        <div
          key={`toast-${loopId}`}
          className={`transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            toastOnStage ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.97] opacity-0"
          }`}
        >
          <div className="flex w-[300px] flex-col gap-[10px] rounded-[8px] border border-[#303F44] bg-[linear-gradient(252.01deg,#252E37_2.54%,#2D3940_94.13%)] p-3">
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
              {/* shortcut: CSS drain timed to the hold window, upgrade to WAAPI if exact sync is ever needed */}
              <div className="toast-drain h-[5px] w-full origin-left rounded-[2px] bg-[#2AE06A]" />
            </div>
          </div>
        </div>
      )}

      {showSidebar && (
        <div
          key={`side-${loopId}`}
          className="w-[280px] rounded-xl bg-[#11141C] p-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div key={`row-${loopId}-${seeking}`} className={seeking ? "seeking-pop" : undefined}>
            <AchievementsSidebar
              state={seeking ? "attention-seeking" : "attention-neglecting"}
              count={seeking ? 2 : 1}
            />
          </div>
        </div>
      )}

      <style>{`
        .toast-drain { transform: scaleX(1); animation: toast-drain 2.2s linear 0.55s forwards; }
        @keyframes toast-drain { from { transform: scaleX(1); } to { transform: scaleX(0); } }
        .seeking-pop { animation: seeking-pop 450ms cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes seeking-pop { 0% { transform: scale(0.98); } 55% { transform: scale(1.02); } 100% { transform: scale(1); } }
      `}</style>
    </main>
  );
}
