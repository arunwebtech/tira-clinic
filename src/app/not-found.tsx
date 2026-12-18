import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6 lg:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">404</p>
      <h1 className="mt-3 font-display text-5xl text-espresso">
        Page not found
      </h1>
      <p className="mt-4 text-espresso/70">
        The page you requested is unavailable. Return home or book a
        consultation.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" variant="secondary">
          Home
        </Button>
        <Button href="/book" variant="gold">
          Book
        </Button>
      </div>
    </div>
  );
}
