"use client";

import { useEffect } from "react";

export function PlatePointer() {
  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const host = document.querySelector<HTMLElement>(".masthead");
    const plate = host?.querySelector<HTMLElement>(".plate");
    if (!fine || reduced || !host || !plate) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = plate.getBoundingClientRect();
        const clamp = (v: number) => Math.min(1, Math.max(0, v));
        plate.style.setProperty("--px", String(clamp((e.clientX - box.left) / box.width)));
        plate.style.setProperty("--py", String(clamp((e.clientY - box.top) / box.height)));
      });
    };
    const leave = () => {
      plate.style.removeProperty("--px");
      plate.style.removeProperty("--py");
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}
