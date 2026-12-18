"use client";

import { ChapterTrack } from "@/components/home/film/ChapterTrack";
import { testimonials } from "@/data/testimonials";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useState } from "react";

type FrameProps = {
  progress: MotionValue<number>;
  pin: boolean;
};

function QuotesFrame({ progress, pin }: FrameProps) {
  const count = testimonials.length;
  const [active, setActive] = useState(0);

  const activeFloat = useTransform(progress, (value) => {
    const clamped = Math.min(Math.max(value, 0), 0.999);
    return Math.floor(clamped * count);
  });

  useMotionValueEvent(activeFloat, "change", (value) => {
    if (pin) setActive(value);
  });

  const current = testimonials[active] ?? testimonials[0];

  function jumpToIndex(index: number) {
    const next = ((index % count) + count) % count;
    if (!pin) {
      setActive(next);
      return;
    }
    const track = document.getElementById("film-quotes");
    if (!track) {
      setActive(next);
      return;
    }
    const rect = track.getBoundingClientRect();
    const top =
      window.scrollY + rect.top + (next / count) * track.offsetHeight + 8;
    window.scrollTo({ top, behavior: "smooth" });
  }

  function goPrev() {
    jumpToIndex(active - 1);
  }

  function goNext() {
    jumpToIndex(active + 1);
  }

  return (
    <div className="relative flex h-full min-h-[100svh] w-full items-center overflow-hidden bg-espresso">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,162,39,0.14),transparent_40%),radial-gradient(ellipse_at_80%_80%,rgba(232,180,184,0.12),transparent_45%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 py-20 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold">
              Testimonials
            </p>
            <h2 className="mt-3 font-display text-4xl text-ivory sm:text-5xl">
              Words from people who visited
            </h2>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-ivory transition-colors hover:border-gold/60 hover:text-gold"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-ivory transition-colors hover:border-gold/60 hover:text-gold"
            >
              →
            </button>
          </div>
        </div>

        <div className="relative mt-10 min-h-[14rem]">
          <span
            className="font-display text-7xl leading-none text-gold/35"
            aria-hidden
          >
            “
          </span>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="mt-2"
            >
              <p className="font-display text-2xl leading-snug text-ivory sm:text-3xl lg:text-4xl">
                {current.quote}
              </p>
              <footer className="mt-8 flex flex-wrap items-center gap-3">
                <div>
                  <p className="text-sm font-medium text-ivory">
                    {current.name}
                  </p>
                  <p className="text-sm text-ivory/55">{current.place}</p>
                </div>
                <span className="rounded-full border border-gold/40 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-gold">
                  {current.focus}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`Show testimonial from ${item.name}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => jumpToIndex(index)}
              className={`h-2.5 rounded-full transition-all ${
                index === active
                  ? "w-8 bg-gold"
                  : "w-2.5 bg-white/25 hover:bg-gold/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function QuotesChapter() {
  const heightVh = 100 + testimonials.length * 70;

  return (
    <ChapterTrack id="film-quotes" heightVh={heightVh}>
      {({ progress, pin }) => (
        <QuotesFrame progress={progress} pin={pin} />
      )}
    </ChapterTrack>
  );
}
