"use client";

import { useEffect } from "react";

export function PointerLight() {
  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.querySelector<HTMLElement>(".hero");
    const orbs = hero?.querySelector<SVGSVGElement>(".orbs--hero");
    if (!fine || reduced || !hero || !orbs) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = orbs.getBoundingClientRect();
        orbs.style.setProperty("--mx", String((e.clientX - box.left) / box.width));
        orbs.style.setProperty("--my", String((e.clientY - box.top) / box.height));
      });
    };
    const leave = () => {
      orbs.style.removeProperty("--mx");
      orbs.style.removeProperty("--my");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}
