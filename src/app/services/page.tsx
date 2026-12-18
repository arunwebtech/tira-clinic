import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore skin & cosmetology, laser care, hair care, dental care, and specialized wellness treatments at Tira Clinic Panchkula.",
};

export default function ServicesPage() {
  return (
    <div>
      <CinematicIntro
        eyebrow="Services"
        title="Five specialties under one calm roof"
        description="From advanced skin and laser care to hair restoration, dental smile work, and Emsella wellness — choose a department to explore treatments."
        image={{
          src: services[0]?.image.src ?? clinic.images.hero.src,
          alt: services[0]?.image.alt ?? clinic.images.hero.alt,
        }}
        actions={
          <Button href="/book" variant="gold">
            Book a consultation
          </Button>
        }
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
            Departments
          </p>
          <h2 className="mt-3 font-display text-3xl text-espresso sm:text-4xl">
            Choose your care area
          </h2>
        </Reveal>

        <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
