"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";
import { setMotion, useMotion } from "@/lib/motion";
import ScrambleText from "./ScrambleText";

const links = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Systems" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Connect" },
];

export default function Navbar() {
  const motion = useMotion();
  const [active, setActive] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));

    // Cache the scrollable height (updated on resize) so scroll handling never forces a layout read.
    let max = 1;
    const measure = () => {
      max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.min(y / max, 1)})`;
        if (y < window.innerHeight * 0.4) setActive("");
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="glass relative flex w-full max-w-3xl items-center justify-between gap-2 overflow-hidden rounded-full py-2 pl-5 pr-2"
      >
        <a href="#top" className="font-mono text-sm font-semibold tracking-[0.2em] text-white">
          <ScrambleText text={profile.initials} />
        </a>

        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active === l.id ? "bg-cyan/10 text-cyan" : "text-slate-400 hover:text-white"
                }`}
              >
                <ScrambleText text={l.label} />
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setMotion(!motion)}
          aria-pressed={motion}
          className="pill py-1.5! text-[11px]!"
          title="Toggle animations"
        >
          {motion ? <Sparkles size={13} className="text-cyan" /> : <Pause size={13} />}
          <span>Motion: {motion ? "On" : "Off"}</span>
        </button>

        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-linear-to-r from-cyan via-azure to-cyan"
        />
      </nav>
    </header>
  );
}
