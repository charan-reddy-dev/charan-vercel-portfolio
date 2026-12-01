"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "@/lib/data";
import { lenisRef } from "./SmoothScroll";
import { GithubIcon } from "./BrandIcons";

export function FlowDiagram({ flow, compact = false }: { flow: Project["flow"]; compact?: boolean }) {
  return (
    <ol className={`flex flex-col gap-3 md:flex-row md:items-stretch ${compact ? "md:gap-2" : "md:gap-0"}`}>
      {flow.map((stage, i) => (
        <li key={stage.stage} className="flex flex-col md:flex-1 md:flex-row md:items-center">
          <div className="flex-1">
            <p className="label mb-2 text-[10px]! text-cyan/80">
              {String(i + 1).padStart(2, "0")} · {stage.stage}
            </p>
            <div className="flex flex-col gap-2">
              {stage.nodes.map((n) => (
                <span
                  key={n}
                  className={`rounded-lg border border-cyan/20 bg-ink-2/80 font-mono text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${
                    compact ? "px-2 py-1.5 text-[10px]" : "px-3 py-2.5 text-xs"
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
          {i < flow.length - 1 && (
            <svg
              aria-hidden="true"
              className="mx-auto my-1 h-6 w-6 rotate-90 text-cyan/70 md:mx-2 md:my-0 md:h-6 md:w-10 md:rotate-0"
              viewBox="0 0 40 24"
              fill="none"
            >
              <path className={compact ? undefined : "flow-line"} d="M2 12 H32" stroke="currentColor" strokeWidth="1.5" strokeDasharray={compact ? "4 8" : undefined} />
              <path d="M30 6 L38 12 L30 18" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Native <dialog> gives us focus trapping, Esc-to-close and an inert background for free. */
export default function ArchitectureModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      lenisRef.current?.stop();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleClose = () => {
    lenisRef.current?.start();
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
      aria-labelledby="arch-title"
      className="arch-modal m-auto w-[min(960px,calc(100vw-2rem))] max-h-[calc(100svh-2rem)] overflow-visible bg-transparent p-0 text-slate-200"
    >
      {project && (
        <div data-lenis-prevent className="glass max-h-[calc(100svh-2rem)] overflow-y-auto rounded-3xl p-6 md:p-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="label text-cyan/80">System Architecture</p>
              <h3 id="arch-title" className="mt-3 font-serif text-4xl text-white md:text-5xl">
                {project.title}
              </h3>
              <p className="mt-2 text-slate-400">{project.tagline}</p>
              {project.note && (
                <p className="mt-3 inline-flex rounded-md border border-amber-300/20 bg-amber-300/5 px-2.5 py-1 font-mono text-[11px] text-amber-200/80">
                  Note: {project.note}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="pill p-2.5!"
              aria-label="Close architecture view"
            >
              <X size={16} />
            </button>
          </div>

          <div className="relative mt-8 overflow-hidden rounded-2xl border border-cyan/15 bg-ink/60 p-5 md:p-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.06)_1px,transparent_1px)] bg-[length:24px_24px]"
            />
            <div className="relative">
              <FlowDiagram flow={project.flow} />
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div>
              <p className="label mb-4">Key design decisions</p>
              <ul className="space-y-3">
                {project.decisions.map((d) => (
                  <li key={d} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span aria-hidden="true" className="mt-2 h-1 w-3 shrink-0 bg-cyan/70" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-4">Signals</p>
              <div className="flex flex-wrap gap-2">
                {project.metrics.map((m) => (
                  <span key={m} className="chip border-cyan/30! text-cyan!">
                    {m}
                  </span>
                ))}
              </div>
              <p className="label mb-4 mt-6">Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.repos.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="pill pill-primary">
                    <GithubIcon size={14} /> {project.repos.length > 1 ? r.label : "View Source"}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
