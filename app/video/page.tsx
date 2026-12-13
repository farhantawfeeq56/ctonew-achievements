import type { Metadata } from "next";
import { MotionVideo } from "./_components/motion-video";

export const metadata: Metadata = {
  title: "Achievement Motion Video",
  description:
    "Toast enters, toast leaves, sidebar arrives calm (1/28) then shifts to attention-seeking.",
};

export default function VideoPage() {
  return <MotionVideo />;
}
