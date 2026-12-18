"use client";

import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/gallery";
import { clinic } from "@/data/clinic";
import { Button } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { easeLuxury } from "@/motion/variants";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

export function GalleryGrid() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const reduceMotion = usePrefersReducedMotion();

  const filtered = useMemo(
    () =>
      category === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === category),
    [category],
  );

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [active]);

  if (galleryItems.length === 0) {
    return (
      <div className="rounded-[2rem] border border-dashed border-blush-deep/40 bg-white/60 px-6 py-16 text-center shadow-soft">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
          Client photos
        </p>
        <h2 className="mt-3 font-display text-3xl text-espresso sm:text-4xl">
          Your gallery with clients will appear here
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-espresso/65">
          Add consented photos of clients and clinic moments to{" "}
          <span className="font-medium text-espresso">
            public/images/gallery/
          </span>
          , then list them in{" "}
          <span className="font-medium text-espresso">
            src/data/gallery.ts
          </span>
          .
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/book" variant="gold">
            Book a visit
          </Button>
          <Button
            href={clinic.instagram.url}
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            See Instagram
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {galleryCategories.map((item) => {
          const selected = category === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm transition-colors ${
                selected
                  ? "bg-espresso text-ivory"
                  : "border border-blush-deep/40 bg-white/70 text-espresso hover:border-gold/60"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-[1.5rem] border border-blush-deep/30 bg-white/70 px-5 py-10 text-center text-espresso/65">
          No client photos in this category yet.
        </p>
      ) : (
        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  ease: easeLuxury,
                  delay: reduceMotion ? 0 : index * 0.04,
                }}
                onClick={() => setActive(item)}
                className={`group relative isolate overflow-hidden rounded-[1.5rem] text-left shadow-soft ${
                  index % 5 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-espresso/65 via-espresso/10 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold">
                    {item.category}
                  </p>
                  <p className="mt-1 font-display text-2xl text-ivory">
                    {item.title}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/70 p-4 backdrop-blur-sm"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.98 }
              }
              transition={{ duration: 0.35, ease: easeLuxury }}
              className="relative w-full max-w-4xl overflow-hidden rounded-[1.75rem] bg-ivory shadow-soft"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">
                    {active.category}
                  </p>
                  <p className="mt-1 font-display text-3xl text-espresso">
                    {active.title}
                  </p>
                  {active.caption && (
                    <p className="mt-2 text-sm text-espresso/65">
                      {active.caption}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="inline-flex rounded-full bg-espresso px-5 py-2.5 text-sm text-ivory"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
