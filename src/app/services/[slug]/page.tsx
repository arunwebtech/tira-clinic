import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { getServiceBySlug, services } from "@/data/services";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div>
      <CinematicIntro
        eyebrow={service.shortTitle}
        title={service.title}
        description={service.description}
        image={service.image}
        actions={
          <>
            <Button
              href={`/book?treatment=${service.treatments[0]?.id ?? "general-consultation"}`}
              variant="gold"
            >
              Book this specialty
            </Button>
            <Button
              href="/services"
              variant="secondary"
              className="border-white/25 bg-white/10 text-ivory hover:bg-white/20"
            >
              All services
            </Button>
          </>
        }
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <Reveal>
            <div
              className="h-1 w-28 rounded-full"
              style={{ background: service.accent }}
              aria-hidden
            />
            <h2 className="mt-6 font-display text-3xl text-espresso">
              Treatments
            </h2>
            <p className="mt-2 text-espresso/65">
              Select a treatment when you book, or ask for a general
              consultation.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ParallaxImage
              src={service.image.src}
              alt={service.image.alt}
              className="aspect-[4/3] rounded-[2rem] shadow-soft"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </Reveal>
        </div>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
          {service.treatments.map((treatment) => (
            <StaggerItem key={treatment.id}>
              <article className="flex h-full flex-col justify-between rounded-[1.5rem] border border-blush-deep/30 bg-white/70 p-5 shadow-soft">
                <div>
                  <h3 className="font-display text-2xl text-espresso">
                    {treatment.name}
                  </h3>
                </div>
                <div className="mt-5">
                  <Button
                    href={`/book?treatment=${treatment.id}`}
                    variant="ghost"
                    className="px-4 py-2"
                  >
                    Book {treatment.name}
                  </Button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
