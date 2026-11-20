"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { onEngage } from "@/lib/engage";
import { loadGsap } from "@/lib/gsap";
import { useMotion } from "@/lib/motion";

/** Shared handle so modals can pause smooth scrolling. */
export const lenisRef: { current: Lenis | null } = { current: null };

export default function SmoothScroll() {
  const motion = useMotion();

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
    if (!motion) return;
    let disposed = false;
    let cleanup = () => {};

    // Lenis + GSAP load on first interaction; native scrolling works until then.
    const unsubscribe = onEngage(() => {
      Promise.all([import("lenis"), loadGsap()]).then(([{ default: LenisCtor }, { gsap, ScrollTrigger }]) => {
        if (disposed) return;
        // anchors: true respects each section's scroll-margin-top (see globals.css)
        const lenis = new LenisCtor({ duration: 1.15, anchors: true });
        lenisRef.current = lenis;
        lenis.on("scroll", ScrollTrigger.update);

        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        cleanup = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          lenisRef.current = null;
        };
      });
    });

    return () => {
      disposed = true;
      unsubscribe();
      cleanup();
    };
  }, [motion]);

  return null;
}
