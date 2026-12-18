"use client";

import { FilmGrain } from "@/components/home/film/FilmGrain";
import {
  ProgressRail,
  type FilmChapter,
} from "@/components/home/film/ProgressRail";
import { CloseChapter } from "@/components/home/film/chapters/CloseChapter";
import { GalleryChapter } from "@/components/home/film/chapters/GalleryChapter";
import { OpeningChapter } from "@/components/home/film/chapters/OpeningChapter";
import { QuotesChapter } from "@/components/home/film/chapters/QuotesChapter";
import { SpecialtiesChapter } from "@/components/home/film/chapters/SpecialtiesChapter";
import { useEffect, useState } from "react";

const chapters: FilmChapter[] = [
  { id: "film-open", label: "Open" },
  { id: "film-specialties", label: "Care" },
  { id: "film-gallery", label: "Spaces" },
  { id: "film-quotes", label: "Voices" },
  { id: "film-close", label: "Visit" },
];

export function HomeFilm() {
  const [activeId, setActiveId] = useState(chapters[0].id);

  useEffect(() => {
    const nodes = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0),
          );
        const top = visible[0];
        if (top?.target?.id) {
          setActiveId(top.target.id);
        }
      },
      {
        root: null,
        threshold: [0.2, 0.45, 0.7],
        rootMargin: "-10% 0px -35% 0px",
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative isolate bg-espresso">
      <FilmGrain />
      <ProgressRail chapters={chapters} activeId={activeId} />
      <div className="relative z-10">
        <OpeningChapter />
        <SpecialtiesChapter />
        <GalleryChapter />
        <QuotesChapter />
        <CloseChapter />
      </div>
    </div>
  );
}
