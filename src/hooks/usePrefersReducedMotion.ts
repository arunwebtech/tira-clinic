"use client";

import { useEffect, useState } from "react";

/**
 * Mirrors prefers-reduced-motion after mount so SSR and the first
 * client render stay identical (avoids Framer Motion hydration mismatches).
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}
