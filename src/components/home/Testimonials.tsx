"use client";

import { Reveal } from "@/components/motion/Reveal";
import { testimonials } from "@/data/testimonials";
import { useMotionReady } from "@/hooks/useMotionReady";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { easeLuxury } from "@/motion/variants";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const reduceMotion = usePrefersReducedMotion();
  const ready = useMotionReady();
  const current = testimonials[active];

  useEffect(() => {
    if (reduceMotion || !ready) return;

    const timer = window.setInterval(() => {
      setActive((value) => (value + 1) % testimonials.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [reduceMotion, ready]);

  function goTo(index: number) {
    setActive(index);
  }

  function goPrev() {
    setActive((value) => (value - 1 + testimonials.length) % testimonials.length);
  }

  function goNext() {
    setActive((value) => (value + 1) % testimonials.length);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
              Testimonials
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl text-espresso sm:text-5xl">
              Words from people who visited the clinic
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blush-deep/40 bg-white/70 text-espresso transition-colors hover:border-gold/60"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blush-deep/40 bg-white/70 text-espresso transition-colors hover:border-gold/60"
            >
              →
            </button>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-blush-deep/30 bg-white/75 p-8 shadow-soft backdrop-blur-sm sm:p-10">
            <span
              className="font-display text-6xl leading-none text-gold/50"
              aria-hidden
            >
              “
            </span>

            <div className="relative min-h-[12rem]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={current.id}
                  initial={
                    reduceMotion || !ready
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduceMotion || !ready
                      ? undefined
                      : { opacity: 0, y: -12 }
                  }
                  transition={{ duration: 0.45, ease: easeLuxury }}
                  className="mt-2"
                >
                  <p className="font-display text-2xl leading-snug text-espresso sm:text-3xl">
                    {current.quote}
                  </p>
                  <footer className="mt-8 flex flex-wrap items-center gap-3">
                    <div>
                      <p className="text-sm font-medium text-espresso">
                        {current.name}
                      </p>
                      <p className="text-sm text-espresso/55">
                        {current.place}
                      </p>
                    </div>
                    <span className="rounded-full bg-blush/70 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-espresso/70">
                      {current.focus}
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {testimonials.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === active
                      ? "w-8 bg-gold"
                      : "w-2.5 bg-blush-deep/45 hover:bg-gold/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {testimonials
              .filter((_, index) => index !== active)
              .slice(0, 3)
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    goTo(testimonials.findIndex((entry) => entry.id === item.id))
                  }
                  className="rounded-[1.5rem] border border-blush-deep/30 bg-ivory-deep/60 p-5 text-left transition-colors hover:border-gold/50 hover:bg-white/80"
                >
                  <p className="line-clamp-3 text-sm leading-relaxed text-espresso/75">
                    “{item.quote}”
                  </p>
                  <p className="mt-4 text-sm font-medium text-espresso">
                    {item.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-gold-deep">
                    {item.focus}
                  </p>
                </button>
              ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
