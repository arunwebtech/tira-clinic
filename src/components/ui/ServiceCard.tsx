"use client";

import { Button } from "@/components/ui/Button";
import type { ServiceDepartment } from "@/data/services";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { easeLuxury } from "@/motion/variants";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type ServiceCardProps = {
  service: ServiceDepartment;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.article
      className="group relative overflow-hidden rounded-[1.75rem] border border-blush-deep/30 bg-white/70 shadow-soft backdrop-blur-sm"
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.35, ease: easeLuxury }}
    >
      <Link
        href={`/services/${service.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent"
          aria-hidden
        />
        <span
          className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-espresso backdrop-blur-sm"
        >
          {service.shortTitle}
        </span>
      </Link>

      <div className="p-6">
        <h3 className="font-display text-3xl text-espresso">
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors hover:text-gold-deep"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-espresso/70">
          {service.summary}
        </p>
        <ul className="mt-5 space-y-2">
          {service.treatments.slice(0, 3).map((treatment) => (
            <li
              key={treatment.id}
              className="flex items-center gap-2 text-sm text-espresso/80"
            >
              <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
              {treatment.name}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={`/services/${service.slug}`} variant="secondary">
            Explore
          </Button>
          <Button
            href={`/book?treatment=${service.treatments[0]?.id ?? "general-consultation"}`}
            variant="ghost"
          >
            Book
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
