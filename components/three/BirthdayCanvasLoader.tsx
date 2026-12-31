"use client";

import dynamic from "next/dynamic";

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#140b16] text-sm tracking-[0.2em] text-[#f6d7b0]/80 uppercase">
      Menyiapkan kejutan…
    </div>
  );
}

const BirthdayCanvas = dynamic(() => import("@/components/three/BirthdayCanvas"), {
  ssr: false,
  loading: SceneFallback,
});

export function BirthdayCanvasLoader() {
  return (
    <div className="fixed inset-0 z-0 touch-pan-y">
      <BirthdayCanvas />
    </div>
  );
}
