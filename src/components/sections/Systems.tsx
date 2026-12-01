"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronsUpDown, Network } from "lucide-react";
import { categories, moreRepos, projects, socials, type Category, type Project } from "@/lib/data";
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
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);

  const inFilter = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  const collapsed = filter === "All" && !showAll;
  const visible = collapsed ? inFilter.filter((p) => p.featured) : inFilter;
  const hidden = projects.length - visible.length;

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
          kicker={`${projects.length} open-source systems across agents, LLM infra, consensus, lakehouses and applied ML. Open any card for its architecture and the trade-offs behind it.`}
        />

        <Reveal className="mb-8 flex flex-wrap gap-2" stagger={0.05}>
          {categories.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.categories.includes(c)).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={`pill ${filter === c ? "pill-primary" : ""}`}
              >
                <ScrambleText text={c} />
                <span className="text-slate-500">{count}</span>
              </button>
            );
          })}
        </Reveal>

        {/* keyed so each filter / expand change replays the staggered reveal */}
        <Reveal as="ul" key={`${filter}-${showAll}`} className="grid grid-cols-1 gap-4 md:grid-cols-6" stagger={0.06} y={24}>
          {visible.map((p, i) => {
            // Bento spans are authored for the full list; filtered views use an even two-up grid.
            const odd = visible.length % 2 === 1 && i === visible.length - 1;
            const span = filter === "All" ? p.span : odd ? 6 : 3;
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

                  {p.metrics.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.metrics.map((m) => (
                        <span key={m} className="chip border-cyan/30! text-cyan!">
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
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

        {filter === "All" && (
          <div className="mt-6 flex justify-center">
            <button type="button" className="pill" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
              <ChevronsUpDown size={14} />
              <ScrambleText text={showAll ? "Show flagship systems" : `Show all ${projects.length} systems (+${hidden})`} />
            </button>
          </div>
        )}

        <Reveal className="mt-16">
          <div className="mb-5 flex items-end justify-between gap-4">
            <p className="label">More on GitHub</p>
            <a href={socials.github} target="_blank" rel="noopener noreferrer" className="label text-cyan/80 transition-colors hover:text-cyan">
              <ScrambleText text="All repositories" /> ↗
            </a>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moreRepos.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass glass-hover crosshair group flex h-full flex-col rounded-2xl p-5"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="truncate font-mono text-sm text-white">{r.name}</span>
                    <ArrowUpRight size={14} className="shrink-0 text-slate-500 transition-colors group-hover:text-cyan" />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-slate-400">{r.description}</span>
                  <span className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {r.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <ArchitectureModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
