"use client";

import { ScrollAtmosphere } from "@/components/home/ScrollAtmosphere";
import type { ReactNode } from "react";

export function HomeShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate">
      <ScrollAtmosphere />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
