"use client";

import { useEffect, useRef, useState } from "react";
import { AchievementsSidebar } from "../../no-trigger/preview/_components/achievements-sidebar";

const LOOP_MS = 7300;

type Phase =
  | "toast-in"
  | "toast-hold"
  | "toast-out"
  | "side-in"
  | "calm"
  | "morph"
  | "seeking"
  | "side-out";

const PHASE_AT: { at: number; phase: Phase }[] = [
  { at: 0, phase: "toast-in" },
  { at: 450, phase: "toast-hold" },
  { at: 2100, phase: "toast-out" },
  { at: 2450, phase: "side-in" },
  { at: 3000, phase: "calm" },
  { at: 3150, phase: "morph" },
  { at: 3400, phase: "seeking" },
  { at: 5000, phase: "side-out" },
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
    phase === "side-in" || phase === "calm" || phase === "morph" || phase === "seeking" || phase === "side-out";
  const sideExiting = phase === "side-out";
  const seeking = phase === "morph" || phase === "seeking";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F4F1]">
      {showToast && (
        <div
          key={`toast-${loopId}`}
          className={`toast-enter transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            toastOnStage ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[0.97] opacity-0"
          }`}
        >
          <div className="flex w-[300px] flex-col gap-[10px] rounded-[8px] border border-[#303F44] bg-[linear-gradient(252.01deg,#252E37_2.54%,#2D3940_94.13%)] p-3">
            <div className="flex items-center gap-[9px]">
              <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[6px] bg-[#174032]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#32E871" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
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
          className={`no-side-icon side-enter w-[280px] rounded-xl bg-[#11141C] p-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            sideExiting ? "translate-y-4 scale-[0.98] opacity-0" : ""
          }`}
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
        .toast-drain { transform: scaleX(1); animation: toast-drain 1.65s linear 0.45s forwards; }
        @keyframes toast-drain { from { transform: scaleX(1); } to { transform: scaleX(0); } }
        .seeking-pop { animation: seeking-pop 300ms cubic-bezier(0.22,1,0.36,1) both; }
        @keyframes seeking-pop { 0% { transform: scale(0.98); } 55% { transform: scale(1.02); } 100% { transform: scale(1); } }
        .no-side-icon img { display: none; }
        .toast-enter { animation: toast-enter 350ms cubic-bezier(0.22,1,0.36,1) backwards; }
        @keyframes toast-enter { from { opacity: 0; transform: translateY(14px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .side-enter { animation: side-enter 450ms cubic-bezier(0.22,1,0.36,1) backwards; }
        @keyframes side-enter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </main>
  );
}
