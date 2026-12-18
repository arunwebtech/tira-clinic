"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Sticky pin + scrub chapters only from md up when motion is allowed.
 * Mobile and reduced-motion users get stacked full-screen sections.
 */
export function usePinScroll() {
  const reduceMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return !reduceMotion && isDesktop;
}
