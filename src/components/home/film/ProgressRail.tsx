"use client";

import { usePinScroll } from "@/hooks/usePinScroll";

export type FilmChapter = {
  id: string;
  label: string;
};

type ProgressRailProps = {
  chapters: FilmChapter[];
  activeId: string;
};

const lightChapters = new Set(["film-gallery", "film-close"]);

export function ProgressRail({ chapters, activeId }: ProgressRailProps) {
  const pin = usePinScroll();
  const onLight = lightChapters.has(activeId);

  if (!pin) return null;

  function jumpTo(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <nav
      aria-label="Film chapters"
      className="pointer-events-none fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 md:pointer-events-auto md:flex lg:right-6"
    >
      {chapters.map((chapter) => {
        const active = chapter.id === activeId;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            aria-current={active ? "true" : undefined}
            aria-label={`Go to ${chapter.label}`}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`text-[10px] uppercase tracking-[0.2em] transition-all ${
                active
                  ? onLight
                    ? "text-espresso opacity-100"
                    : "text-ivory opacity-100"
                  : onLight
                    ? "text-espresso/0 opacity-0 group-hover:text-espresso/70 group-hover:opacity-100"
                    : "text-ivory/0 opacity-0 group-hover:text-ivory/70 group-hover:opacity-100"
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`block h-2 w-2 rounded-full border transition-all ${
                active
                  ? "scale-125 border-gold bg-gold"
                  : onLight
                    ? "border-espresso/35 bg-transparent group-hover:border-gold/70"
                    : "border-ivory/40 bg-transparent group-hover:border-gold/70"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
