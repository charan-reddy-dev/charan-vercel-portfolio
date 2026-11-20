"use client";

import { useState } from "react";
import { ArrowUpRight, Network } from "lucide-react";
import { categories, projects, type Category, type Project } from "@/lib/data";
import SectionHeader from "../SectionHeader";
import Reveal from "../Reveal";
import ScrambleText from "../ScrambleText";
import SpotlightCard from "../SpotlightCard";
import ArchitectureModal, { FlowDiagram } from "../ArchitectureModal";
import { GithubIcon } from "../BrandIcons";

const spanClass: Record<number, string> = {
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  6: "md:col-span-6",
};

export default function Systems() {
  const [filter, setFilter] = useState<Category>("All");
  const [open, setOpen] = useState<Project | null>(null);

  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" aria-label="Systems" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:pl-24">
        <SectionHeader
          index="03"
          label="SYSTEMS"
          title={
            <>
              Systems, <em className="text-cyan-gradient">engineered</em>
            </>
          }
          kicker="Agents, consensus, feature stores and lakehouses. Open any card to see its architecture and the trade-offs behind it."
        />

        <Reveal className="mb-8 flex flex-wrap gap-2" stagger={0.05}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`pill ${filter === c ? "pill-primary" : ""}`}
            >
              <ScrambleText text={c} />
            </button>
          ))}
        </Reveal>

        {/* keyed by filter so each filter change replays the staggered reveal */}
        <Reveal as="ul" key={filter} className="grid grid-cols-1 gap-4 md:grid-cols-6" stagger={0.07} y={24}>
          {visible.map((p) => {
            const span = filter === "All" ? p.span : visible.length === 1 ? 6 : 3;
            const wide = span >= 3;
            return (
              <li key={p.slug} className={spanClass[span]}>
                <SpotlightCard className="flex h-full flex-col p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <p className="label text-cyan/80">{p.categories.join(" · ")}</p>
                    <a
                      href={p.repos[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} source on GitHub`}
                      className="text-slate-400 transition-colors hover:text-white"
                    >
                      <GithubIcon size={18} />
                    </a>
                  </div>
                  <h3 className="mt-4 font-serif text-3xl leading-tight text-white md:text-4xl">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{p.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{p.description}</p>

                  {wide && (
                    <div className="mt-6 hidden rounded-xl border border-cyan/10 bg-ink/50 p-4 md:block">
                      <FlowDiagram flow={p.flow} compact />
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.metrics.map((m) => (
                      <span key={m} className="chip border-cyan/30! text-cyan!">
                        {m}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    <button type="button" className="pill" onClick={() => setOpen(p)}>
                      <Network size={14} />
                      <ScrambleText text="View Architecture" />
                    </button>
                    {p.repos.map((r) => (
                      <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="pill">
                        <ScrambleText text={p.repos.length > 1 ? r.label : "Source"} />
                        <ArrowUpRight size={14} />
                      </a>
                    ))}
                  </div>
                </SpotlightCard>
              </li>
            );
          })}
        </Reveal>
      </div>

      <ArchitectureModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
