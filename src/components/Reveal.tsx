"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { useMotion } from "@/lib/motion";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children one after another instead of the wrapper as a whole. */
  stagger?: number;
  y?: number;
  delay?: number;
};

const DURATION = 900;

/**
 * Fades and lifts content into place when it scrolls into view.
 * Pure CSS transitions (opacity/transform, compositor-only) toggled by an IntersectionObserver:
 * no animation library on the critical path and no layout reads on mount.
 * Remount with a new `key` to replay (used for filter and tab changes).
 */
export default function Reveal({ children, as: Tag = "div", className, stagger, y = 28, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const motion = useMotion();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !motion) return;
    const targets = (stagger ? Array.from(el.children) : [el]) as HTMLElement[];
    targets.forEach((t, i) => {
      t.style.setProperty("--reveal-y", `${y}px`);
      t.style.transitionDelay = `${delay + i * (stagger ?? 0)}s`;
      t.classList.add("reveal-init");
    });

    const reset = () =>
      targets.forEach((t) => {
        t.classList.remove("reveal-init", "reveal-in");
        t.style.removeProperty("--reveal-y");
        t.style.transitionDelay = "";
      });

    let done = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        targets.forEach((t) => t.classList.add("reveal-in"));
        // Hand transitions back to the element's own styles (e.g. hover states) once settled.
        const total = (delay + targets.length * (stagger ?? 0)) * 1000 + DURATION;
        done = window.setTimeout(reset, total);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      clearTimeout(done);
      reset();
    };
  }, [motion, stagger, y, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
