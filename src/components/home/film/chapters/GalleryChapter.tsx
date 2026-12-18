"use client";

import { ChapterTrack } from "@/components/home/film/ChapterTrack";
import { Button } from "@/components/ui/Button";
import { galleryItems } from "@/data/gallery";
import { services } from "@/data/services";
import { motion, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const filmImages = [
  ...services.map((s) => ({
    id: s.slug,
    src: s.image.src,
    alt: s.image.alt,
    title: s.shortTitle,
  })),
  ...galleryItems.slice(0, 4).map((g) => ({
    id: g.id,
    src: g.src,
    alt: g.alt,
    title: g.title,
  })),
];

type FrameProps = {
  progress: MotionValue<number>;
  pin: boolean;
};

function GalleryFrame({ progress, pin }: FrameProps) {
  const x = useTransform(progress, [0, 1], ["0%", "-62%"]);

  return (
    <div className="relative flex h-full min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-ivory-deep">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(243,224,226,0.7),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(201,162,39,0.12),transparent_40%)]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
          Inside the clinic
        </p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-xl font-display text-4xl text-espresso sm:text-5xl">
            Spaces shaped for calm, careful treatment
          </h2>
          <Button href="/gallery" variant="secondary" className="shrink-0">
            Client gallery
          </Button>
        </div>
      </div>

      <div className="relative z-10 mt-10 overflow-hidden">
        {pin ? (
          <motion.div className="flex w-max gap-5 px-4 sm:px-6 lg:px-10" style={{ x }}>
            {filmImages.map((item) => (
              <figure
                key={item.id}
                className="relative h-[42vh] w-[70vw] shrink-0 overflow-hidden rounded-[1.5rem] sm:h-[48vh] sm:w-[42vw] lg:w-[28vw]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 70vw, 28vw"
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/70 to-transparent p-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-gold">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
            <Link
              href="/gallery"
              className="flex h-[42vh] w-[70vw] shrink-0 items-center justify-center rounded-[1.5rem] border border-blush-deep/40 bg-white/70 sm:h-[48vh] sm:w-[42vw] lg:w-[28vw]"
            >
              <span className="font-display text-3xl text-espresso">
                See all →
              </span>
            </Link>
          </motion.div>
        ) : (
          <div className="flex gap-4 overflow-x-auto px-4 pb-4 sm:px-6 lg:px-10">
            {filmImages.slice(0, 5).map((item) => (
              <figure
                key={item.id}
                className="relative h-56 w-64 shrink-0 overflow-hidden rounded-[1.25rem]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </figure>
            ))}
            <Link
              href="/gallery"
              className="flex h-56 w-48 shrink-0 items-center justify-center rounded-[1.25rem] border border-blush-deep/40 bg-white/70"
            >
              <span className="font-display text-2xl text-espresso">
                See all →
              </span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function GalleryChapter() {
  return (
    <ChapterTrack id="film-gallery" heightVh={280}>
      {({ progress, pin }) => (
        <GalleryFrame progress={progress} pin={pin} />
      )}
    </ChapterTrack>
  );
}
