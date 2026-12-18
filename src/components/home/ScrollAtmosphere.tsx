"use client";

import { useMotionReady } from "@/hooks/useMotionReady";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

type LayerProps = {
  scrollYProgress: MotionValue<number>;
  reduced: boolean;
};

function SoftOrb({
  className,
  scrollYProgress,
  reduced,
  yRange,
  xRange,
  scaleRange,
}: LayerProps & {
  className: string;
  yRange: [number, number];
  xRange?: [number, number];
  scaleRange?: [number, number];
}) {
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange ?? [0, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleRange ?? [1, 1]);

  if (reduced) {
    return <div className={className} />;
  }

  return <motion.div className={className} style={{ y, x, scale }} />;
}

function GoldRing({
  scrollYProgress,
  reduced,
  className,
  yRange,
  rotateRange,
}: LayerProps & {
  className: string;
  yRange: [number, number];
  rotateRange: [number, number];
}) {
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  if (reduced) {
    return <div className={className} />;
  }

  return (
    <motion.div className={className} style={{ y, rotate }}>
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
        <circle
          cx="100"
          cy="100"
          r="78"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="4 10"
          opacity="0.45"
        />
        <circle
          cx="100"
          cy="100"
          r="58"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.28"
        />
      </svg>
    </motion.div>
  );
}

function FloatingPetal({
  scrollYProgress,
  reduced,
  className,
  yRange,
  xRange,
  rotateRange,
}: LayerProps & {
  className: string;
  yRange: [number, number];
  xRange: [number, number];
  rotateRange: [number, number];
}) {
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateRange);

  if (reduced) {
    return <div className={className} />;
  }

  return (
    <motion.div className={className} style={{ y, x, rotate }}>
      <svg viewBox="0 0 80 120" className="h-full w-full" fill="none">
        <path
          d="M40 8C52 28 68 48 40 112C12 48 28 28 40 8Z"
          fill="currentColor"
          opacity="0.18"
        />
        <path
          d="M40 18C48 34 58 48 40 96"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.35"
        />
      </svg>
    </motion.div>
  );
}

function DriftArc({
  scrollYProgress,
  reduced,
}: {
  scrollYProgress: MotionValue<number>;
  reduced: boolean;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0.2, 0.45, 0.35, 0.15],
  );

  if (reduced) return null;

  return (
    <motion.svg
      className="absolute left-1/2 top-[40%] h-[50vh] w-[120vw] -translate-x-1/2 text-gold/25"
      viewBox="0 0 1200 400"
      fill="none"
      style={{ y, opacity }}
    >
      <path
        d="M40 280C260 80 480 40 620 120C760 200 920 260 1160 90"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M80 320C300 140 520 100 660 170C800 240 960 300 1140 160"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.55"
      />
    </motion.svg>
  );
}

/**
 * Full-page clinic atmosphere: blush/gold orbs, rings, and petals
 * that parallax with page scroll.
 */
export function ScrollAtmosphere() {
  const reduced = usePrefersReducedMotion();
  const ready = useMotionReady();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.4,
  });

  const progress = ready && !reduced ? smoothProgress : scrollYProgress;
  const veilOpacity = useTransform(
    progress,
    [0, 0.35, 0.7, 1],
    [0.55, 0.4, 0.5, 0.35],
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(243,224,226,0.85),transparent_42%),radial-gradient(ellipse_at_85%_20%,rgba(201,162,39,0.16),transparent_38%),radial-gradient(ellipse_at_50%_80%,rgba(232,180,184,0.28),transparent_45%)]"
        style={reduced ? undefined : { opacity: veilOpacity }}
      />

      <SoftOrb
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute -left-24 top-[8%] h-[28rem] w-[28rem] rounded-full bg-blush/60 blur-3xl"
        yRange={[0, 280]}
        xRange={[0, 60]}
        scaleRange={[1, 1.25]}
      />

      <SoftOrb
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute -right-28 top-[18%] h-[32rem] w-[32rem] rounded-full bg-gold/20 blur-3xl"
        yRange={[0, -220]}
        xRange={[0, -80]}
        scaleRange={[1, 1.35]}
      />

      <SoftOrb
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute left-[35%] top-[55%] h-[22rem] w-[22rem] rounded-full bg-blush-deep/25 blur-3xl"
        yRange={[0, -340]}
        xRange={[0, 120]}
        scaleRange={[0.9, 1.2]}
      />

      <SoftOrb
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute bottom-[-10%] right-[10%] h-[26rem] w-[26rem] rounded-full bg-ivory-deep/80 blur-3xl"
        yRange={[0, -180]}
        xRange={[0, -40]}
      />

      <GoldRing
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute right-[6%] top-[22%] h-56 w-56 text-gold/70 md:h-72 md:w-72"
        yRange={[40, -260]}
        rotateRange={[0, 55]}
      />

      <GoldRing
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute left-[4%] top-[62%] h-44 w-44 text-blush-deep/80 md:h-60 md:w-60"
        yRange={[0, -300]}
        rotateRange={[12, -40]}
      />

      <FloatingPetal
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute left-[12%] top-[30%] h-28 w-20 text-blush-deep md:h-36 md:w-24"
        yRange={[0, -200]}
        xRange={[0, 40]}
        rotateRange={[-8, 28]}
      />

      <FloatingPetal
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute right-[18%] top-[48%] h-24 w-16 text-gold md:h-32 md:w-20"
        yRange={[20, -280]}
        xRange={[0, -50]}
        rotateRange={[10, -35]}
      />

      <FloatingPetal
        scrollYProgress={progress}
        reduced={reduced}
        className="absolute left-[55%] top-[75%] h-20 w-14 text-blush-deep/80"
        yRange={[0, -160]}
        xRange={[0, 70]}
        rotateRange={[0, 45]}
      />

      <DriftArc scrollYProgress={progress} reduced={reduced} />
    </div>
  );
}
