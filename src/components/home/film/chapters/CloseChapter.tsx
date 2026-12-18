"use client";

import { ChapterTrack } from "@/components/home/film/ChapterTrack";
import { Button } from "@/components/ui/Button";
import { HoursList } from "@/components/ui/HoursList";
import { clinic } from "@/data/clinic";
import { motion, useTransform, type MotionValue } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type FrameProps = {
  progress: MotionValue<number>;
};

function CloseFrame({ progress }: FrameProps) {
  const rise = useTransform(progress, [0, 0.55], [28, 0]);
  const opacity = useTransform(progress, [0, 0.4], [0.55, 1]);

  return (
    <div className="relative w-full overflow-hidden bg-ivory pb-16 pt-20 sm:pb-20 sm:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(243,224,226,0.85),transparent_40%),radial-gradient(ellipse_at_90%_100%,rgba(201,162,39,0.1),transparent_35%)]" />

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-14 lg:px-10"
        style={{ y: rise, opacity }}
      >
        <div>
          <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-soft">
            <Image
              src={clinic.images.hero.src}
              alt={clinic.images.hero.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
            Visit us
          </p>
          <h2 className="mt-3 font-display text-4xl text-espresso sm:text-5xl">
            Sector 4, Panchkula
          </h2>
          <p className="mt-4 max-w-md text-espresso/70">{clinic.address.full}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              href={clinic.mapsUrl}
              variant="gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open map
            </Button>
            <Button href="/contact" variant="secondary">
              Contact details
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.75rem] border border-blush-deep/30 bg-white/75 p-6 shadow-soft backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
              Clinic hours
            </p>
            <HoursList className="mt-5" />
          </div>

          <div className="relative overflow-hidden rounded-[1.75rem] bg-espresso px-7 py-8 text-ivory shadow-soft">
            <div
              className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-gold/20 blur-3xl"
              aria-hidden
            />
            <p className="text-xs uppercase tracking-[0.22em] text-gold">
              Appointments
            </p>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">
              Tell us the treatment you need and your preferred day.
            </h3>
            <p className="mt-3 max-w-md text-sm text-ivory/70">
              Share your consultation request in a few steps. We will follow up
              on WhatsApp or by phone.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/book" variant="gold">
                Start booking
              </Button>
              <Link
                href={`tel:${clinic.phones[0].e164}`}
                className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-sm text-ivory/90 transition-colors hover:border-gold hover:text-gold"
              >
                Call {clinic.phones[0].display}
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function CloseChapter() {
  return (
    <ChapterTrack id="film-close" disablePin className="!min-h-0">
      {({ progress }) => <CloseFrame progress={progress} />}
    </ChapterTrack>
  );
}
