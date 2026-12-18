"use client";

import { Button } from "@/components/ui/Button";
import { clinic } from "@/data/clinic";
import { useMotionReady } from "@/hooks/useMotionReady";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { easeLuxury, staggerContainer } from "@/motion/variants";
import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  const reduceMotion = usePrefersReducedMotion();
  const ready = useMotionReady();
  const animate = ready && !reduceMotion;

  return (
    <section className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-8 lg:py-24">
        <motion.div
          variants={animate ? staggerContainer : undefined}
          initial={animate ? "hidden" : false}
          animate={animate ? "visible" : undefined}
        >
          <motion.p
            className="text-xs uppercase tracking-[0.28em] text-gold-deep"
            variants={
              animate
                ? {
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: easeLuxury },
                    },
                  }
                : undefined
            }
          >
            Panchkula · Haryana
          </motion.p>

          <motion.h1
            className="mt-5 max-w-xl font-display text-5xl leading-[1.05] text-espresso sm:text-6xl lg:text-7xl"
            variants={
              animate
                ? {
                    hidden: { opacity: 0, y: 24 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.75, ease: easeLuxury },
                    },
                  }
                : undefined
            }
          >
            Skin, hair, dental & aesthetic care with quiet confidence.
          </motion.h1>

          <motion.div className="mt-6">
            <svg
              width="160"
              height="12"
              viewBox="0 0 160 12"
              fill="none"
              aria-hidden
            >
              <motion.path
                d="M1 6 H159"
                stroke="#C9A227"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={animate ? { pathLength: 0 } : false}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: easeLuxury, delay: 0.35 }}
              />
            </svg>
          </motion.div>

          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-espresso/70 sm:text-lg"
            variants={
              animate
                ? {
                    hidden: { opacity: 0, y: 18 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.65, ease: easeLuxury },
                    },
                  }
                : undefined
            }
          >
            {clinic.fullName} welcomes you at {clinic.address.line1} for
            multi-specialty consultations and treatments.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            variants={
              animate
                ? {
                    hidden: { opacity: 0, y: 16 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease: easeLuxury },
                    },
                  }
                : undefined
            }
          >
            <Button href="/book" variant="gold">
              Book a consultation
            </Button>
            <Button href="/services" variant="secondary">
              View services
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative"
          initial={animate ? { opacity: 0, y: 30 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeLuxury, delay: 0.15 }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft sm:aspect-[5/6] lg:aspect-[4/5]">
            <Image
              src={clinic.images.hero.src}
              alt={clinic.images.hero.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/10 to-transparent"
              aria-hidden
            />
          </div>

          <aside className="absolute inset-x-4 bottom-4 rounded-[1.5rem] border border-white/40 bg-white/85 p-5 shadow-soft backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
              Today at the clinic
            </p>
            <p className="mt-2 font-display text-2xl text-espresso sm:text-3xl">
              {clinic.doctor}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-espresso/65">
              Multi-specialty care in Sector 4, Panchkula.
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4 border-t border-blush-deep/20 pt-2">
                <dt className="text-espresso/55">Helpline</dt>
                <dd>
                  <a
                    href={`tel:${clinic.phones[0].e164}`}
                    className="font-medium text-espresso hover:text-gold-deep"
                  >
                    {clinic.phones[0].display}
                  </a>
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-blush-deep/20 pt-2">
                <dt className="text-espresso/55">Hours</dt>
                <dd className="text-right text-espresso">
                  Most days 9:00 AM – 7:00 PM
                </dd>
              </div>
            </dl>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
