"use client";

import { useEffect, type RefObject } from "react";
import { useMotion } from "./motion";

const GLYPHS = "01X9_01<>/#01AF";

export type ScrambleOptions = {
  /** "hover": scramble when the host is hovered or focused. "view": scramble once on first view. */
  trigger?: "hover" | "view";
  duration?: number;
};

/**
 * Razorpay-style monospace character scramble (`01X9_…` resolving into the target text).
 * Writes straight to the element's textContent, so it never re-renders React.
 * The hover host is the nearest link, button or `[data-scramble-host]` ancestor.
 */
export function useTextScramble(
  ref: RefObject<HTMLElement | null>,
  text: string,
  { trigger = "hover", duration = 320 }: ScrambleOptions = {},
) {
  const motion = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !motion) return;
    let frame = 0;

    const run = () => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          if (ch === " " || progress >= (i + 1) / text.length) out += ch;
          else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        el.textContent = out;
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    if (trigger === "view") {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            run();
            io.disconnect();
          }
        },
        { threshold: 0.6 },
      );
      io.observe(el);
      return () => {
        io.disconnect();
        cancelAnimationFrame(frame);
        el.textContent = text;
      };
    }

    const host = (el.closest("a,button,[data-scramble-host]") as HTMLElement | null) ?? el;
    host.addEventListener("pointerenter", run);
    host.addEventListener("focus", run);
    return () => {
      host.removeEventListener("pointerenter", run);
      host.removeEventListener("focus", run);
      cancelAnimationFrame(frame);
      el.textContent = text;
    };
  }, [ref, text, trigger, duration, motion]);
}
