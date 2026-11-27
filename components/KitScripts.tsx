"use client";

import { useEffect } from "react";

const scripts = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

// The kit rewrites the DOM, so it must start after React has hydrated it.
export function KitScripts() {
  useEffect(() => {
    for (const src of scripts) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
