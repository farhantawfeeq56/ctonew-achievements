import type { Metadata } from "next";

import { MotionStage } from "./motion-stage";

export const metadata: Metadata = {
  title: "Motion Video",
  description:
    "Five beats, one pile: the toast that landed, the teaser, the secret, and the sidebar that remembers.",
};

export default function MotionVideoPage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#0B0D13] px-4 py-10">
      <MotionStage />
    </main>
  );
}
