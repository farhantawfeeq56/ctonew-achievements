import type { Metadata } from "next";

import { VideoStage } from "./video-stage";

export const metadata: Metadata = {
  title: "Video",
};

export default function VideoPage() {
  return (
    <main className="flex h-dvh items-center justify-center overflow-hidden bg-[#f3f1ed]">
      <VideoStage />
    </main>
  );
}
