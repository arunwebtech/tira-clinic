"use client";

import { ChapterTrack } from "@/components/home/film/ChapterTrack";
import { Button } from "@/components/ui/Button";
import { clinic } from "@/data/clinic";
import { useMotionReady } from "@/hooks/useMotionReady";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { easeLuxury } from "@/motion/variants";
import { motion, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";

type FrameProps = {
  progress: MotionValue<number>;
  pin: boolean;
};

function OpeningFrame({ progress, pin }: FrameProps) {
  const reduceMotion = usePrefersReducedMotion();
  const ready = useMotionReady();
  const animate = ready && !reduceMotion;

  const imageScale = useTransform(progress, [0, 1], [1, 1.12]);
  const contentY = useTransform(progress, [0, 0.75], [0, -40]);
  const contentOpacity = useTransform(progress, [0, 0.55, 0.9], [1, 1, 0]);
  const cueOpacity = useTransform(progress, [0, 0.35], [1, 0]);

  return (
    <div className="relative h-full min-h-[100svh] w-full overflow-hidden bg-espresso">
      <motion.div
        className="absolute inset-0"
        style={pin ? { scale: imageScale } : undefined}
      >
        <Image
          src={clinic.images.hero.src}
          alt={clinic.images.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-espresso/75 via-espresso/45 to-espresso/25"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/30"
          aria-hidden
        />
      </motion.div>

      <motion.div
        className="relative z-10 flex h-full min-h-[100svh] flex-col justify-end px-4 pb-20 pt-28 sm:px-6 sm:pb-24 lg:px-10 lg:pb-28"
        style={pin ? { y: contentY, opacity: contentOpacity } : undefined}
      >
        <div className="mx-auto w-full max-w-5xl">
          <motion.p
            className="text-xs uppercase tracking-[0.28em] text-gold"
            initial={animate ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeLuxury }}
          >
            Panchkula · Haryana
          </motion.p>

          <motion.h1
            className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
            initial={animate ? { opacity: 0, y: 28 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: easeLuxury, delay: 0.08 }}
          >
            Tira Clinic
          </motion.h1>

          <motion.div className="mt-5" aria-hidden>
            <svg width="140" height="12" viewBox="0 0 140 12" fill="none">
              <motion.path
                d="M1 6 H139"
                stroke="#C9A227"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={animate ? { pathLength: 0 } : false}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: easeLuxury, delay: 0.3 }}
              />
            </svg>
          </motion.div>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg"
            initial={animate ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeLuxury, delay: 0.18 }}
          >
            Skin, hair, dental & aesthetic care with quiet confidence — led by{" "}
            {clinic.doctor} in Sector 4.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={animate ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: easeLuxury, delay: 0.28 }}
          >
            <Button href="/book" variant="gold">
              Book a consultation
            </Button>
            <Button
              href="/services"
              variant="secondary"
              className="border-white/25 bg-white/10 text-ivory hover:bg-white/20"
            >
              View services
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center"
        style={pin ? { opacity: cueOpacity } : undefined}
        aria-hidden
      >
        <p className="text-[10px] uppercase tracking-[0.28em] text-ivory/55">
          Scroll
        </p>
        <span className="mx-auto mt-2 block h-8 w-px bg-gradient-to-b from-gold/80 to-transparent" />
      </motion.div>
    </div>
  );
}

export function OpeningChapter() {
  return (
    <ChapterTrack id="film-open" heightVh={160}>
      {({ progress, pin }) => (
        <OpeningFrame progress={progress} pin={pin} />
      )}
    </ChapterTrack>
  );
}
