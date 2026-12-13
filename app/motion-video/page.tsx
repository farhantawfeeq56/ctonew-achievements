import type { Metadata } from "next";

import { AchievementsSidebar } from "../hidden-secrets/preview/_components/achievements-sidebar";

export const metadata: Metadata = {
  title: "Motion Video",
};

const TROPHY_PATH =
  "M313.85-147.27v-55.96h138.27v-139.5q-50.43-9.92-89.16-42.29t-54.69-81.06q-67.38-8.23-114.19-56.34-46.81-48.12-46.81-115.16v-40q0-22.87 16.54-39.41 16.55-16.55 39.42-16.55h94.69v-79.19h364.16v79.19h94.69q22.87 0 39.42 16.55 16.54 16.54 16.54 39.41v40q0 67.04-46.81 115.16-46.81 48.11-114.04 56.34-15.98 48.69-54.78 81.06-38.79 32.37-89.02 42.29v139.5h138.26v55.96H313.85ZM297.92-526.5v-151.08h-94.69v40q0 41.66 26.89 72.6 26.88 30.94 67.8 38.48Zm270.85 93.77q36.58-36.49 36.58-88.85v-235.19h-250.7v235.19q0 52.36 36.52 88.85 36.52 36.5 88.77 36.5 52.25 0 88.83-36.5Zm93.31-93.77q40.92-7.54 67.8-38.48 26.89-30.94 26.89-72.6v-40h-94.69v151.08ZM480-576.5Z";

const CLOSE_PATH =
  "m258.42-218.69-38.92-39.73L440.27-480 219.5-701.58l38.92-39.73L480-519.73l221.58-221.58 38.92 39.73L519.73-480 740.5-258.42l-38.92 39.73L480-440.27 258.42-218.69Z";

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

export default function MotionVideoPage() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-[#0B0D13] px-4 py-16">
      <div className="flex w-full max-w-[420px] flex-col items-center gap-12">
        {/* 1 — repository connected toast · -6° */}
        <figure className="flex flex-col items-center gap-3">
          <div style={{ transform: "rotate(-6deg)" }}>
            <aside className="[font-synthesis:none] flex w-fit flex-col gap-[10px] rounded-[8px] border border-[#303F44] bg-[linear-gradient(252.01deg,#252E37_2.54%,#2D3940_94.13%)] p-3 antialiased shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-[9px]">
                <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[6px] bg-[#174032]">
                  <Trophy />
                </div>
                <div className="flex items-start gap-[9px]">
                  <div className="flex flex-col justify-center gap-[2px]">
                    <div className="flex items-center gap-3">
                      <p className="font-['Instrument_Sans',system-ui,sans-serif] text-[14px] font-medium leading-[18px] text-[#ECEEF4]">
                        Connected
                      </p>
                      <p className="font-['Instrument_Sans',system-ui,sans-serif] text-[12px] leading-[16px] text-[#2BD666]">
                        +75
                      </p>
                    </div>
                    <p className="w-fit font-['Instrument_Sans',system-ui,sans-serif] text-[12px] leading-[16px] text-[#A7ACB1]">
                      You linked your first repo
                    </p>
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
          </div>
          <figcaption className="font-mono text-[11px] tracking-wide text-white/40">
            −6° · repository connected
          </figcaption>
        </figure>

        {/* 2 — speed limit teaser toast · +4° */}
        <figure className="flex flex-col items-center gap-3">
          <div style={{ transform: "rotate(4deg)" }}>
            <aside className="[font-synthesis:none] flex w-fit flex-col gap-[10px] rounded-[8px] border border-[#303F44] bg-[linear-gradient(252.01deg,#252E37_2.54%,#2D3940_94.13%)] p-3 antialiased shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="flex items-start gap-[9px]">
                <p className="font-['Instrument_Sans',system-ui,sans-serif] text-[14px] font-medium leading-[18px] text-[#ECEEF4]">
                  You just hit your daily limit again!
                </p>
                <span className="mt-[1px] flex h-3 w-3 shrink-0 items-center justify-center">
                  <CloseIcon />
                </span>
              </div>
              <div className="flex h-[5px] w-full shrink-0 overflow-hidden rounded-[2px] bg-[#222732]">
                <div className="h-[5px] w-full shrink-0 origin-left rounded-[2px] bg-[#2AE06A]" />
              </div>
            </aside>
          </div>
          <figcaption className="font-mono text-[11px] tracking-wide text-white/40">
            +4° · speed limit teaser
          </figcaption>
        </figure>

        {/* 3 — speed limit achievement toast · -3° */}
        <figure className="flex flex-col items-center gap-3">
          <div style={{ transform: "rotate(-3deg)" }}>
            <aside className="[font-synthesis:none] flex w-fit flex-col gap-[10px] rounded-[8px] border border-[#303F44] bg-[linear-gradient(252.01deg,#252E37_2.54%,#2D3940_94.13%)] p-3 antialiased shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
              <div className="flex items-center gap-[9px]">
                <div className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-[6px] bg-[#174032]">
                  <Trophy />
                </div>
                <div className="flex items-start gap-[9px]">
                  <div className="flex flex-col justify-center gap-[2px]">
                    <div className="flex items-center gap-3">
                      <p className="font-['Instrument_Sans',system-ui,sans-serif] text-[14px] font-medium leading-[18px] text-[#ECEEF4]">
                        Speed limit
                      </p>
                      <p className="font-['Instrument_Sans',system-ui,sans-serif] text-[12px] leading-[16px] text-[#2BD666]">
                        +100
                      </p>
                    </div>
                    <p className="w-fit font-['Instrument_Sans',system-ui,sans-serif] text-[12px] leading-[16px] text-[#A7ACB1]">
                      You hit your daily limit
                    </p>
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
          </div>
          <figcaption className="font-mono text-[11px] tracking-wide text-white/40">
            −3° · speed limit achievement
          </figcaption>
        </figure>

        {/* 4 — sidebar, attention-neglecting (1/28) · +5° */}
        <figure className="flex w-full flex-col items-center gap-3">
          <div
            className="w-[280px] rounded-[14px] border border-[#1A1D27] bg-[linear-gradient(180deg,#11141C_0%,#0F1118_100%)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
            style={{ transform: "rotate(5deg)" }}
          >
            <AchievementsSidebar state="attention-neglecting" count={1} />
          </div>
          <figcaption className="font-mono text-[11px] tracking-wide text-white/40">
            +5° · sidebar 1/28 · not seeking
          </figcaption>
        </figure>

        {/* 5 — sidebar, attention-seeking (2/28) · -5° */}
        <figure className="flex w-full flex-col items-center gap-3">
          <div
            className="w-[280px] rounded-[14px] border border-[#1A1D27] bg-[linear-gradient(180deg,#11141C_0%,#0F1118_100%)] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
            style={{ transform: "rotate(-5deg)" }}
          >
            <AchievementsSidebar state="attention-seeking" count={2} />
          </div>
          <figcaption className="font-mono text-[11px] tracking-wide text-white/40">
            −5° · sidebar 2/28 · seeking
          </figcaption>
        </figure>
      </div>
    </main>
  );
}
