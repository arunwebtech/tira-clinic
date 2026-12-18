import { clinic } from "@/data/clinic";
import { services } from "@/data/services";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-blush-deep/25 bg-espresso text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-3xl">Tira Clinic</p>
          <p className="mt-2 text-sm text-ivory/70">
            {clinic.tagline}
          </p>
          <p className="mt-4 text-sm text-ivory/80">{clinic.doctor}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Visit</p>
          <p className="mt-3 text-sm leading-relaxed text-ivory/80">
            {clinic.address.full}
          </p>
          <div className="mt-4 space-y-1 text-sm">
            {clinic.phones.map((phone) => (
              <a
                key={phone.e164}
                href={`tel:${phone.e164}`}
                className="block text-ivory/90 transition-colors hover:text-gold"
              >
                {phone.display}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Explore</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-ivory/80">
            <Link href="/services" className="hover:text-gold">
              All services
            </Link>
            <Link href="/gallery" className="hover:text-gold">
              Gallery
            </Link>
            <Link href="/book" className="hover:text-gold">
              Book
            </Link>
            <Link href="/about" className="hover:text-gold">
              About
            </Link>
            <Link href="/contact" className="hover:text-gold">
              Contact
            </Link>
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="hover:text-gold"
              >
                {service.shortTitle}
              </Link>
            ))}
            <a
              href={clinic.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Tira Clinic, Panchkula.</p>
          <p>Skin · Hair · Dental · Aesthetic</p>
        </div>
      </div>
    </footer>
  );
}
