import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { Button } from "@/components/ui/Button";
import { clinic } from "@/data/clinic";
import { galleryItems } from "@/data/gallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Client gallery from Tira Clinic Panchkula — photos with patients across skin, laser, hair, dental, and wellness care.",
};

export default function GalleryPage() {
  const cover = galleryItems[0] ?? clinic.images.hero;

  return (
    <div>
      <CinematicIntro
        eyebrow="Client gallery"
        title="Photos with our clients"
        description="Real moments from consultations and treatments at Tira Clinic — shared with client permission."
        image={{ src: cover.src, alt: cover.alt }}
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
              Contact the clinic
            </Button>
          </>
        }
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <GalleryGrid />
      </div>
    </div>
  );
}
