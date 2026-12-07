"use client";
import dynamic from "next/dynamic";
const Scene = dynamic(() => import("./Scene"), { ssr: false });
export default function SceneLoader() {
  return (
    <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,#0e1a22_0%,#05060a_70%)]">
      <Scene />
    </div>
  );
}
