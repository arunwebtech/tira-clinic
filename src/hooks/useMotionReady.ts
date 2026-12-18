"use client";

import { useEffect, useState } from "react";

/** True only after client mount — safe to run Framer Motion enter animations. */
export function useMotionReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return ready;
}
