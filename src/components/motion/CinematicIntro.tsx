"use client";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, type ReactNode } from "react";

type CinematicIntroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: {
    src: string;
    alt: string;
  };
  actions?: ReactNode;
};

/**
 * Full-bleed page intro with light scroll-linked rise — used on inner pages.
 * Does not pin or lock the page.
 */
export function CinematicIntro({
  eyebrow,
  title,
  description,
  image,
  actions,
}: CinematicIntroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);

  return (
    <section
      ref={ref}
      className="relative isolate min-h-[70svh] overflow-hidden bg-espresso sm:min-h-[75svh]"
    >
      <motion.div
        className="absolute inset-0"
        style={reduceMotion ? undefined : { scale: imageScale }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/50 to-espresso/30"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-espresso/35"
          aria-hidden
        />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto flex min-h-[70svh] w-full max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:min-h-[75svh] sm:px-6 sm:pb-20 lg:px-8"
        style={
          reduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
      >
        <p className="text-xs uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[1.05] text-ivory sm:text-6xl">
          {title}
        </h1>
        <div className="mt-5 h-px w-28 bg-gold/80" aria-hidden />
        {description ? (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/75">
            {description}
          </p>
        ) : null}
        {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
      </motion.div>
    </section>
  );
}
