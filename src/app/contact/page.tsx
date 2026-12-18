import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { HoursList } from "@/components/ui/HoursList";
import { clinic } from "@/data/clinic";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Tira Clinic in Sector 4, Panchkula — phone numbers, hours, Instagram, and map directions.",
};

export default function ContactPage() {
  return (
    <div>
      <CinematicIntro
        eyebrow="Contact"
        title="Reach the clinic"
        description="Call either helpline, message on Instagram, or send an appointment request with your preferred day and time."
        image={clinic.images.hero}
        actions={
          <>
            <Button href="/book" variant="gold">
              Book appointment
            </Button>
            <Button
              href={`tel:${clinic.phones[0].e164}`}
              variant="secondary"
              className="border-white/25 bg-white/10 text-ivory hover:bg-white/20"
            >
              Call {clinic.phones[0].display}
            </Button>
          </>
        }
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal>
            <article className="h-full rounded-[1.75rem] border border-blush-deep/30 bg-white/70 p-6 shadow-soft">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                Address
              </p>
              <p className="mt-4 font-display text-3xl text-espresso">
                {clinic.address.line1}
              </p>
              <p className="mt-2 text-espresso/70">{clinic.address.line2}</p>
              <div className="mt-6">
                <Button
                  href={clinic.mapsUrl}
                  variant="secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Maps
                </Button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="h-full rounded-[1.75rem] border border-blush-deep/30 bg-white/70 p-6 shadow-soft">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                Phone
              </p>
              <ul className="mt-4 space-y-4">
                {clinic.phones.map((phone) => (
                  <li key={phone.e164}>
                    <p className="text-xs uppercase tracking-[0.16em] text-espresso/45">
                      {phone.label}
                    </p>
                    <a
                      href={`tel:${phone.e164}`}
                      className="mt-1 block font-display text-3xl text-espresso transition-colors hover:text-gold-deep"
                    >
                      {phone.display}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.16}>
            <article className="h-full rounded-[1.75rem] border border-blush-deep/30 bg-white/70 p-6 shadow-soft">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                Social
              </p>
              <p className="mt-4 font-display text-3xl text-espresso">
                {clinic.instagram.label}
              </p>
              <p className="mt-2 text-sm text-espresso/65">
                Follow clinic updates and care highlights on Instagram.
              </p>
              <div className="mt-6">
                <Button
                  href={clinic.instagram.url}
                  variant="gold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Instagram
                </Button>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[1.75rem] border border-blush-deep/30 bg-ivory-deep/50 p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">
                Hours
              </p>
              <HoursList className="mt-5" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-espresso p-8 text-ivory">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-gold">
                  Appointments
                </p>
                <h2 className="mt-4 font-display text-4xl">
                  Prefer a particular day or treatment?
                </h2>
                <p className="mt-3 text-ivory/70">
                  Use the booking form to share your treatment choice and
                  preferred time. We will continue on WhatsApp.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/book" variant="gold">
                  Book appointment
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
