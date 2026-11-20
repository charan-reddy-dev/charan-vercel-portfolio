import { BadgeCheck, Boxes, Cloud, CodeXml, Cpu, Database, Network } from "lucide-react";
import { stack } from "@/lib/data";
import SectionHeader from "../SectionHeader";
import Reveal from "../Reveal";
import SpotlightCard from "../SpotlightCard";

const icons = [CodeXml, Cpu, Network, Database, Boxes, Cloud];
// Bento spans so 5 domains + the full-width certification row tile without gaps at sm (2 col) and lg (3 col).
const spans = ["", "", "", "lg:col-span-2", "sm:col-span-2 lg:col-span-1", "sm:col-span-2 lg:col-span-3"];

const ticker = stack.flatMap((d) => d.items);

export default function Stack() {
  return (
    <section id="stack" aria-label="Stack" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:pl-24">
        <SectionHeader
          index="04"
          label="STACK"
          title={
            <>
              The domain <em className="text-cyan-gradient">matrix</em>
            </>
          }
          kicker="Tools I reach for, grouped by the layer of the system they serve, plus six certifications across AWS, Azure, GCP, Databricks, IBM and IIT Madras."
        />
      </div>

      <div
        aria-hidden="true"
        className="relative mb-12 overflow-hidden border-y border-cyan/10 bg-ink-2/40 py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
      >
        <div className="marquee-track flex w-max gap-10 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="text-cyan/50">◆</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:pl-24">
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {stack.map((d, i) => {
            const Icon = icons[i];
            return (
              <SpotlightCard key={d.code} className={`p-6 ${spans[i]}`}>
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-lg border border-cyan/25 text-cyan">
                    <Icon size={18} />
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-slate-500">{d.code}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{d.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {d.items.map((it) => (
                    <span key={it} className="chip">
                      {it}
                    </span>
                  ))}
                </div>
                {d.certs && (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {d.certs.map((c) => (
                      <li
                        key={c}
                        className="flex items-center gap-3 rounded-xl border border-signal/20 bg-signal/5 px-4 py-3 text-sm text-slate-200"
                      >
                        <BadgeCheck size={18} className="shrink-0 text-signal" />
                        {c}
                      </li>
                    ))}
                  </ul>
                )}
              </SpotlightCard>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
