import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Tira Clinic by Dr. Ritu Sangwan in Sector 4, Panchkula — a multi-specialty skin, hair, dental, and aesthetic clinic.",
};

export default function AboutPage() {
  return (
    <div>
      <CinematicIntro
        eyebrow="About"
        title={clinic.fullName}
        description={`Tira Clinic is a multi-specialty skin, hair, dental, and aesthetic clinic in Panchkula, led by ${clinic.doctor}. Patients visit for consultations and treatments across five care areas under one roof.`}
        image={clinic.images.hero}
        actions={
          <>
            <Button href="/book" variant="gold">
              Book a visit
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              className="border-white/25 bg-white/10 text-ivory hover:bg-white/20"
            >
              Contact
            </Button>
          </>
        }
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <div className="rounded-[2rem] border border-blush-deep/30 bg-white/70 p-8 shadow-soft">
              <h2 className="font-display text-3xl text-espresso">Our focus</h2>
              <p className="mt-4 leading-relaxed text-espresso/70">
                Care is organized around clear specialties so you can find the
                right consultation quickly — whether you need skin and laser work,
                hair restoration, dental smile care, or specialized wellness such
                as Emsella therapy.
              </p>
              <ul className="mt-6 space-y-3">
                {services.map((service) => (
                  <li
                    key={service.slug}
                    className="flex items-start gap-3 border-b border-blush-deep/20 pb-3 text-sm text-espresso/80"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ background: service.accent }}
                      aria-hidden
                    />
                    <span>
                      <strong className="font-medium text-espresso">
                        {service.title}
                      </strong>
                      <span className="block text-espresso/60">
                        {service.summary}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6">
              <ParallaxImage
                src={clinic.images.hero.src}
                alt={clinic.images.hero.alt}
                className="aspect-[4/3] rounded-[2rem] shadow-soft"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="rounded-[2rem] bg-espresso p-8 text-ivory shadow-soft">
                <p className="text-xs uppercase tracking-[0.22em] text-gold">
                  Location
                </p>
                <p className="mt-4 font-display text-3xl">Sector 4, Panchkula</p>
                <p className="mt-3 text-ivory/75">{clinic.address.full}</p>
                <div className="mt-8 space-y-2 text-sm">
                  {clinic.phones.map((phone) => (
                    <a
                      key={phone.e164}
                      href={`tel:${phone.e164}`}
                      className="block text-ivory/90 transition-colors hover:text-gold"
                    >
                      {phone.label}: {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
