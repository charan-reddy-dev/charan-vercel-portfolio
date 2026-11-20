"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronsUpDown, GraduationCap, MapPin } from "lucide-react";
import { profile, roles, type Role } from "@/lib/data";
import SectionHeader from "../SectionHeader";
import Reveal from "../Reveal";
import ScrambleText from "../ScrambleText";

const { education } = profile;

function RoleDetail({ role, index }: { role: Role; index: number }) {
  return (
    <article className="glass glass-hover crosshair spotlight rounded-2xl p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="label text-cyan/80">ROLE {String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 font-serif text-3xl text-white md:text-4xl">{role.company}</h3>
          <p className="mt-1 text-slate-300">{role.title}</p>
        </div>
        <div className="text-right font-mono text-xs text-slate-400">
          {role.period && <p className="text-white">{role.period}</p>}
          {role.location && (
            <p className="mt-1 inline-flex items-center gap-1">
              <MapPin size={12} /> {role.location}
            </p>
          )}
        </div>
      </div>
      <ul className="mt-6 space-y-3">
        {role.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-sm leading-relaxed text-slate-300">
            <span aria-hidden="true" className="mt-2 h-1 w-3 shrink-0 bg-cyan/70" />
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {role.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (i + delta + roles.length) % roles.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="work" aria-label="Work" className="relative py-24 md:py-32">
      <div id="experience" className="mx-auto max-w-7xl px-5 lg:pl-24">
        <SectionHeader
          index="02"
          label="WORK"
          title={
            <>
              Where I&apos;ve <em className="text-cyan-gradient">shipped</em>
            </>
          }
          kicker="Five internships across automotive AI, academic product engineering and ML research, each with something measurable at the end."
        />

        <Reveal className="mb-6 flex justify-end">
          <button type="button" className="pill" aria-pressed={expanded} onClick={() => setExpanded((v) => !v)}>
            <ChevronsUpDown size={14} />
            <ScrambleText text={expanded ? "Collapse Roles" : "Expand All Roles"} />
          </button>
        </Reveal>

        {expanded ? (
          <Reveal key="all" className="grid gap-4 md:grid-cols-2" stagger={0.06} y={16}>
            {roles.map((r, i) => (
              <RoleDetail key={r.company} role={r} index={i} />
            ))}
          </Reveal>
        ) : (
          <Reveal className="grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div role="tablist" aria-orientation="vertical" aria-label="Companies" className="glass glass-hover crosshair rounded-2xl p-2">
              {roles.map((r, i) => {
                const selected = i === active;
                return (
                  <button
                    key={r.company}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    role="tab"
                    id={`role-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="role-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={`group relative flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left transition-colors ${
                      selected ? "bg-cyan/8" : "hover:bg-white/3"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-3 bottom-3 w-px transition-colors ${selected ? "bg-cyan" : "bg-transparent"}`}
                    />
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg border font-mono text-[10px] tracking-wider ${
                        selected ? "border-cyan/50 text-cyan" : "border-white/10 text-slate-500"
                      }`}
                    >
                      {r.short}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-sm font-medium ${selected ? "text-white" : "text-slate-300"}`}>
                        {r.company}
                      </span>
                      <span className="block truncate text-xs text-slate-500">{r.title}</span>
                    </span>
                    {r.period && (
                      <span className="hidden shrink-0 font-mono text-[10px] text-slate-500 lg:block">{r.period}</span>
                    )}
                  </button>
                );
              })}
            </div>
            <div id="role-panel" role="tabpanel" aria-labelledby={`role-tab-${active}`}>
              {/* keyed so switching companies replays the reveal */}
              <Reveal key={active} y={16}>
                <RoleDetail role={roles[active]} index={active} />
              </Reveal>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-4">
          <div className="glass glass-hover crosshair flex flex-col gap-4 rounded-2xl p-6 md:flex-row md:items-center md:justify-between md:p-7">
            <div className="flex items-center gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-cyan/25 text-cyan">
                <GraduationCap size={18} />
              </span>
              <div>
                <p className="label text-cyan/80">Education</p>
                <p className="mt-1 text-white">{education.degree}</p>
                <p className="text-sm text-slate-400">{education.school}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end">
              <span className="chip">Graduating {education.graduation}</span>
              <span className="chip border-cyan/30! text-cyan!">CGPA {education.cgpa}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
