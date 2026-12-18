import { BookingWizard } from "@/components/booking/BookingWizard";
import { Reveal } from "@/components/motion/Reveal";
import { clinic } from "@/data/clinic";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Book appointment",
  description:
    "Request an appointment at Tira Clinic Panchkula — choose a treatment, preferred day and time, then continue on WhatsApp.",
};

type BookPageProps = {
  searchParams: Promise<{ treatment?: string }>;
};

function BookingFallback() {
  return (
    <div className="animate-pulse rounded-[2rem] border border-blush-deep/30 bg-white/70 p-8 shadow-soft">
      <div className="h-8 w-48 rounded-full bg-blush/50" />
      <div className="mt-6 h-40 rounded-[1.5rem] bg-ivory-deep" />
    </div>
  );
}

async function BookingSection({
  searchParams,
}: {
  searchParams: Promise<{ treatment?: string }>;
}) {
  const params = await searchParams;
  return <BookingWizard initialTreatmentId={params.treatment} />;
}

export default function BookPage({ searchParams }: BookPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">
          Book
        </p>
        <h1 className="mt-3 font-display text-5xl text-espresso">
          Appointment request
        </h1>
        <p className="mt-4 text-espresso/70">
          Tell us what you need and when you prefer to visit {clinic.name} in
          Sector 4. Your request opens in WhatsApp so the clinic can confirm.
        </p>
      </Reveal>

      <div className="mt-10">
        <Suspense fallback={<BookingFallback />}>
          <BookingSection searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
