import type { Metadata } from "next";

import { ShowreelStage } from "./showreel-stage";

export const metadata: Metadata = {
  title: "Showreel — Designing for Discovery in cto.new",
  description:
    "A 13-second loop: the toast that disappeared, the sidebar that remembers, and the secret that teases before it unlocks.",
};

export default function ShowreelPage() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-[#05050A] px-4 py-10 text-[#F2F1F7] sm:px-8 sm:py-14">
      <div className="w-full max-w-[1060px]">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8E8A99] uppercase">
            Showreel · cto.new achievements
          </p>
          <h1 className="mt-3 text-[30px] leading-[1.15] font-semibold tracking-[-0.02em] sm:text-[38px]">
            Discovery, without interrupting the build.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#B3AFC2]">
            The toast that disappeared. The sidebar that remembers. The secret
            that teases before it unlocks.
          </p>
        </header>

        <div className="mt-8">
          <ShowreelStage />
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] leading-[1.6] text-[#8E8A99]">
          Timing, persistence, and level of attention — not prominence — make
          progression noticeable. Full case study at{" "}
          <span className="text-[#D3D7E2]">
            farhantawfeeq.com/projects/cto-new
          </span>
          .
        </p>
      </div>
    </main>
  );
}
