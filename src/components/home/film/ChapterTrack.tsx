"use client";

import { usePinScroll } from "@/hooks/usePinScroll";
import { useScroll, type MotionValue } from "framer-motion";
import { useRef, type ReactNode, type RefObject } from "react";

type ChapterTrackProps = {
  id: string;
  /** Viewport heights of scroll track when pinning is active */
  heightVh?: number;
  /** Skip sticky pinning even on desktop (e.g. final chapter before footer) */
  disablePin?: boolean;
  children: (args: {
    progress: MotionValue<number>;
    pin: boolean;
    trackRef: RefObject<HTMLElement | null>;
  }) => ReactNode;
  className?: string;
};

/**
 * Tall scroll track with a sticky full-viewport frame when pin scroll is on.
 * Falls back to a normal full-screen section when pin is off.
 */
export function ChapterTrack({
  id,
  heightVh = 100,
  disablePin = false,
  children,
  className = "",
}: ChapterTrackProps) {
  const canPin = usePinScroll();
  const pin = canPin && !disablePin;
  const trackRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  if (!pin) {
    return (
      <section
        id={id}
        ref={trackRef}
        className={`relative min-h-[100svh] ${className}`}
      >
        {children({
          progress: scrollYProgress,
          pin: false,
          trackRef,
        })}
      </section>
    );
  }

  return (
    <section
      id={id}
      ref={trackRef}
      className={`relative ${className}`}
      style={{ height: `${heightVh}vh` }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {children({
          progress: scrollYProgress,
          pin: true,
          trackRef,
        })}
      </div>
    </section>
  );
}
