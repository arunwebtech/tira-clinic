"use client";

import { ChapterTrack } from "@/components/home/film/ChapterTrack";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import {
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type FrameProps = {
  progress: MotionValue<number>;
  pin: boolean;
};

function SpecialtiesFrame({ progress, pin }: FrameProps) {
  const count = services.length;
  const [active, setActive] = useState(0);

  const activeFloat = useTransform(progress, (value) => {
    if (!pin) return 0;
    const clamped = Math.min(Math.max(value, 0), 0.999);
    return Math.floor(clamped * count);
  });

  useMotionValueEvent(activeFloat, "change", (value) => {
    setActive(value);
  });

  if (!pin) {
    return (
      <div className="relative flex min-h-[100svh] w-full flex-col justify-end bg-espresso px-4 pb-16 pt-24 sm:px-6 lg:px-10">
        <div className="absolute inset-0">
          <Image
            src={services[0].image.src}
            alt={services[0].image.alt}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div
            className="absolute inset-0 bg-espresso/75"
            aria-hidden
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">
            Specialties
          </p>
          <h2 className="mt-3 font-display text-4xl text-ivory sm:text-5xl">
            Care across five departments
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="block rounded-[1.25rem] border border-white/15 bg-white/5 p-5 transition-colors hover:border-gold/50 hover:bg-white/10"
                >
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold">
                    {service.shortTitle}
                  </p>
                  <p className="mt-2 font-display text-2xl text-ivory">
                    {service.title}
                  </p>
                  <p className="mt-2 text-sm text-ivory/65">{service.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  const current = services[active] ?? services[0];

  return (
    <div className="relative flex h-full min-h-[100svh] w-full overflow-hidden bg-espresso">
      {services.map((service, index) => (
        <div
          key={service.slug}
          className={`absolute inset-0 transition-opacity duration-500 ${
            index === active
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
          aria-hidden={index !== active}
        >
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="100vw"
            className="object-cover"
            priority={index === 0}
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-espresso/50 to-espresso/20"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-espresso/20"
            aria-hidden
          />
        </div>
      ))}

      <div className="absolute inset-0 z-10 flex flex-col justify-end px-4 pb-16 pt-24 sm:px-6 lg:px-10 lg:pb-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.22em] text-gold">
              Specialties
            </p>
            <h2 className="mt-3 font-display text-4xl text-ivory sm:text-5xl lg:text-6xl">
              {current.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ivory/70 sm:text-lg">
              {current.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={`/services/${current.slug}`} variant="gold">
                Explore {current.shortTitle}
              </Button>
              <Button
                href="/services"
                variant="secondary"
                className="border-white/25 bg-white/10 text-ivory hover:bg-white/20"
              >
                All services
              </Button>
            </div>
          </div>

          <ol className="flex flex-row flex-wrap gap-3 lg:flex-col lg:gap-3">
            {services.map((item, itemIndex) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => {
                    const track = document.getElementById("film-specialties");
                    if (!track) return;
                    const rect = track.getBoundingClientRect();
                    const top =
                      window.scrollY +
                      rect.top +
                      (itemIndex / count) * track.offsetHeight +
                      8;
                    window.scrollTo({ top, behavior: "smooth" });
                  }}
                  className={`text-left text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    itemIndex === active
                      ? "text-gold"
                      : "text-ivory/40 hover:text-ivory/70"
                  }`}
                >
                  {item.shortTitle}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function SpecialtiesChapter() {
  const heightVh = 100 + services.length * 100;

  return (
    <ChapterTrack id="film-specialties" heightVh={heightVh}>
      {({ progress, pin }) => (
        <SpecialtiesFrame progress={progress} pin={pin} />
      )}
    </ChapterTrack>
  );
}
