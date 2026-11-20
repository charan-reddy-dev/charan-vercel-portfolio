import type { ReactNode } from "react";
import Reveal from "./Reveal";
import ScrambleText from "./ScrambleText";

type Props = { index: string; label: string; title: ReactNode; kicker?: string };

export default function SectionHeader({ index, label, title, kicker }: Props) {
  return (
    <Reveal className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between" stagger={0.08}>
      <div>
        <p data-scramble-host className="label mb-4 flex w-fit cursor-default items-center gap-3">
          <ScrambleText text={index} className="text-cyan" />
          <span className="h-px w-10 bg-cyan/40" />
          <ScrambleText text={label} />
        </p>
        <h2 className="font-serif text-5xl leading-[0.95] tracking-tight text-white md:text-7xl">{title}</h2>
      </div>
      {kicker && <p className="max-w-sm text-sm leading-relaxed text-slate-400">{kicker}</p>}
    </Reveal>
  );
}
