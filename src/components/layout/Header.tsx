"use client";

import { Button } from "@/components/ui/Button";
import { clinic } from "@/data/clinic";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  const primaryPhone = clinic.phones[0];
  const isHome = pathname === "/";
  const transparent = isHome && !scrolledPastHero && !open;

  useEffect(() => {
    if (!isHome) {
      setScrolledPastHero(true);
      return;
    }

    const onScroll = () => {
      const opening = document.getElementById("film-open");
      if (!opening) {
        setScrolledPastHero(window.scrollY > window.innerHeight * 0.65);
        return;
      }
      const rect = opening.getBoundingClientRect();
      setScrolledPastHero(rect.bottom < window.innerHeight * 0.55);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  return (
    <header
      className={`z-50 border-b transition-colors duration-300 ${
        isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
      } ${
        transparent
          ? "border-transparent bg-transparent"
          : "border-blush-deep/20 bg-ivory/80 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span
            className={`font-display text-2xl tracking-tight transition-colors ${
              transparent
                ? "text-ivory group-hover:text-gold"
                : "text-espresso group-hover:text-gold-deep"
            }`}
          >
            Tira Clinic
          </span>
          <span
            className={`text-[11px] uppercase tracking-[0.22em] ${
              transparent ? "text-ivory/60" : "text-espresso/55"
            }`}
          >
            Panchkula
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm tracking-wide transition-colors ${
                  transparent
                    ? active
                      ? "text-ivory"
                      : "text-ivory/65 hover:text-ivory"
                    : active
                      ? "text-espresso"
                      : "text-espresso/60 hover:text-espresso"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "nav-underline"}
                    className={`absolute -bottom-1 left-0 h-px w-full ${
                      transparent ? "bg-gold" : "bg-gold"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${primaryPhone.e164}`}
            className={`text-sm transition-colors ${
              transparent
                ? "text-ivory/70 hover:text-ivory"
                : "text-espresso/70 hover:text-espresso"
            }`}
          >
            Call
          </a>
          <Button href="/book" variant="gold">
            Book
          </Button>
        </div>

        <button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border md:hidden ${
            transparent
              ? "border-white/30 text-ivory"
              : "border-blush-deep/40 text-espresso"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-px w-full transition-transform ${
                transparent ? "bg-ivory" : "bg-espresso"
              } ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-full transition-opacity ${
                transparent ? "bg-ivory" : "bg-espresso"
              } ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-px w-full transition-transform ${
                transparent ? "bg-ivory" : "bg-espresso"
              } ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-blush-deep/20 bg-ivory md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base text-espresso hover:bg-blush/50"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-2 px-1">
                <Button href={`tel:${primaryPhone.e164}`} variant="secondary">
                  Call {primaryPhone.display}
                </Button>
                <Button href="/book" variant="gold" className="w-full">
                  Book appointment
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
