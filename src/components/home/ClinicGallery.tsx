"use client";

import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import Image from "next/image";
import Link from "next/link";

export function ClinicGallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
              Inside the clinic
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl text-espresso sm:text-5xl">
              Spaces shaped for calm, careful treatment
            </h2>
          </div>
          <Button href="/gallery" variant="secondary">
            Client gallery
          </Button>
        </div>
      </Reveal>

      <Stagger className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
        {services.map((service, index) => {
          const isFeatured = index === 0;

          return (
            <StaggerItem
              key={service.slug}
              className={
                isFeatured
                  ? "relative z-20 sm:col-span-2 lg:col-span-1 lg:row-span-2"
                  : "relative z-10"
              }
            >
              <Link
                href={`/services/${service.slug}`}
                className={
                  isFeatured
                    ? "group relative isolate block h-full min-h-[22rem] overflow-hidden rounded-[1.5rem] sm:min-h-[26rem] lg:min-h-0"
                    : "group relative isolate block aspect-[4/3] overflow-hidden rounded-[1.5rem]"
                }
              >
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 z-[1] bg-gradient-to-t from-espresso/60 via-espresso/10 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 z-[2] p-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold">
                    {service.shortTitle}
                  </p>
                  <p className="mt-1 font-display text-2xl text-ivory">
                    {service.title}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
