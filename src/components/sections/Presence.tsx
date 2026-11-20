"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { kpis, profile } from "@/lib/data";
import { onEngage } from "@/lib/engage";
import { loadGsap } from "@/lib/gsap";
import { useMotion } from "@/lib/motion";
import ScrambleText from "../ScrambleText";
import CopyEmailButton from "../CopyEmailButton";
import PortraitMatrix from "../PortraitMatrix";

function TelemetryRail() {
  const clockRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => {
      if (clockRef.current) clockRef.current.textContent = `${fmt.format(new Date())} IST`;
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <aside
      aria-label="Telemetry"
      className="absolute bottom-16 left-6 top-32 hidden flex-col items-center gap-6 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 lg:flex"
    >
      <span className="relative flex h-2 w-2">
        <span className="pulse-dot relative inline-flex h-2 w-2 rounded-full bg-signal" />
      </span>
      <span className="[writing-mode:vertical-rl]">SYS · ONLINE</span>
      <span className="h-16 w-px bg-linear-to-b from-cyan/50 to-transparent" />
      <span className="[writing-mode:vertical-rl]">{profile.coords}</span>
      <span className="h-16 w-px bg-linear-to-b from-cyan/50 to-transparent" />
      <span ref={clockRef} className="[writing-mode:vertical-rl] tabular-nums text-slate-400">
        --:--:-- IST
      </span>
      <span className="mt-auto h-24 w-px bg-linear-to-t from-cyan/40 to-transparent" />
      <span className="[writing-mode:vertical-rl] text-cyan/70">01 / PRESENCE</span>
    </aside>
  );
}

export default function Presence() {
  const rootRef = useRef<HTMLElement>(null);
  const motion = useMotion();
  const [matrix, setMatrix] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !motion) return;
    // The intro is CSS (globals.css: .hero-*). GSAP adds scroll choreography, loaded on first interaction.
    let ctx: gsap.Context | undefined;
    let disposed = false;
    const unsubscribe = onEngage(() => {
      loadGsap().then(({ gsap }) => {
        if (disposed) return;
        ctx = gsap.context(() => {
          const scrub = { trigger: root, start: "top top", end: "bottom top", scrub: true };
          gsap.to("[data-hero='portrait-inner']", { yPercent: 10, scale: 0.95, ease: "none", scrollTrigger: scrub });
          gsap.to("[data-hero='name']", { yPercent: -22, ease: "none", scrollTrigger: { ...scrub } });
        }, root);
      });
    });
    return () => {
      disposed = true;
      unsubscribe();
      ctx?.revert();
    };
  }, [motion]);

  const delay = (s: number) => ({ "--hero-d": `${s}s` }) as CSSProperties;

  return (
    <section id="top" ref={rootRef} aria-label="Presence" className="relative overflow-hidden pb-20 pt-28 md:pt-32">
      <TelemetryRail />

      <div className="mx-auto max-w-7xl px-5 lg:pl-24">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p
            data-scramble-host
            className="hero-fade label hidden w-fit cursor-default sm:block"
            style={{ ...delay(0), "--hero-y": "-12px" } as CSSProperties}
          >
            <ScrambleText text="01" className="text-cyan" /> / <ScrambleText text="PRESENCE" />
          </p>
          <p
            data-scramble-host
            style={{ ...delay(0.05), "--hero-y": "-12px" } as CSSProperties}
            className="hero-fade inline-flex cursor-default items-center gap-2.5 rounded-full border border-signal/30 bg-signal/5 px-3.5 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300 sm:text-[11px]"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="pulse-dot relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <ScrambleText text={profile.availability} />
          </p>
        </div>

        {/* Stage: portrait + overlapping editorial name */}
        <div className="relative mt-8 md:mt-10">
          <div className="hero-fade pointer-events-none absolute left-0 top-[18%] hidden max-w-[200px] md:block" style={delay(0.6)}>
            <p className="label mb-2 text-cyan/80">[ Currently ]</p>
            <p className="text-sm text-white">General Motors</p>
            <p className="text-sm text-slate-400">AI/ML &amp; Data Automation</p>
            <span className="mt-4 block h-px w-24 bg-linear-to-r from-cyan/60 to-transparent" />
          </div>
          <div
            className="hero-fade pointer-events-none absolute right-0 top-[30%] hidden max-w-[220px] text-right md:block"
            style={delay(0.7)}
          >
            <p className="label mb-2 text-cyan/80">[ Focus ]</p>
            <p className="text-sm text-white">LLM Infra · Distributed Systems</p>
            <p className="text-sm text-slate-400">Data Platforms · {profile.location}</p>
            <span className="ml-auto mt-4 block h-px w-24 bg-linear-to-l from-cyan/60 to-transparent" />
          </div>

          <div className="hero-portrait relative mx-auto w-[min(78vw,430px)]">
            <div data-hero="portrait-inner" className="relative">
              {/* studio rim light */}
              <div
                aria-hidden="true"
                className="absolute -inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.35),rgba(59,130,246,0.12)_55%,transparent)] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-t-[999px] border-x border-t border-cyan/20">
                <Image
                  src="/dp.png"
                  alt="Portrait of B. Charan Kumar Reddy"
                  width={1888}
                  height={2250}
                  // preload: <link rel=preload> in <head>, so the LCP request starts before the body is parsed
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 768px) 78vw, 430px"
                  className="h-auto w-full contrast-[1.06] saturate-[0.92]"
                />
                <PortraitMatrix matrix={matrix} />
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_55%,rgba(5,7,13,0.55))]" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-ink via-ink/80 to-transparent" />
                <div aria-hidden="true" className="scanline absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-transparent via-cyan/5 to-transparent" />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMatrix((v) => !v)}
              aria-pressed={matrix}
              title="Toggle the binary matrix portrait"
              className={`pill absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2 px-3.5! py-1.5! text-[10px]! tracking-[0.16em]! ${
                matrix ? "pill-primary" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full transition-colors ${matrix ? "bg-signal" : "bg-cyan/60"}`}
              />
              <ScrambleText text="[ 01 MATRIX ]" />
            </button>
          </div>

          <h1
            data-hero="name"
            className="relative z-20 -mt-[34vw] text-center font-serif leading-[0.82] tracking-[-0.03em] sm:-mt-[30vw] md:-mt-56 lg:-mt-64"
          >
            <span className="sr-only">{profile.name}</span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line text-gradient block text-[clamp(3.6rem,13vw,11.5rem)]" style={delay(0)}>
                {profile.firstLine}
              </span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.1em]">
              <span className="hero-line text-cyan-gradient block text-[clamp(3.6rem,13vw,11.5rem)] italic" style={delay(0.12)}>
                {profile.secondLine}
              </span>
            </span>
          </h1>
        </div>

        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center text-center">
          <p className="hero-fade text-base leading-relaxed text-slate-300 md:text-lg" style={delay(0.55)}>
            <span className="text-white">{profile.headline}</span> {profile.intro}
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center justify-center gap-3" style={delay(0.65)}>
            <a href="#projects" className="pill pill-primary">
              <ScrambleText text="View Systems" />
              <ArrowUpRight size={14} />
            </a>
            <a href="#experience" className="pill">
              <ScrambleText text="Experience" />
              <ArrowDownRight size={14} />
            </a>
            <CopyEmailButton />
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Key metrics">
          {kpis.map((k, i) => (
            <li
              key={k.label}
              className="hero-fade glass glass-hover crosshair rounded-2xl p-5"
              style={{ ...delay(0.8 + i * 0.08), "--hero-y": "24px" } as CSSProperties}
            >
              <p className="text-cyan-gradient font-mono text-xl font-semibold tracking-tight md:text-2xl">
                <ScrambleText text={k.value} trigger="view" duration={900} />
              </p>
              <p className="mt-3 text-sm text-white">{k.label}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">{k.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
