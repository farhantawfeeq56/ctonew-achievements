import type { Metadata } from "next";

import { PathVariants } from "./path-variants";

export const metadata: Metadata = {
  title: "Video",
};

export default function VideoPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f3f1ed] p-3 sm:p-5">
      <PathVariants />
    </main>
  );
}
