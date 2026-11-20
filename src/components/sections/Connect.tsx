import { ArrowUpRight, Mail } from "lucide-react";
import { profile, socials } from "@/lib/data";
import SectionHeader from "../SectionHeader";
import Reveal from "../Reveal";
import ScrambleText from "../ScrambleText";
import SpotlightCard from "../SpotlightCard";
import CopyEmailButton from "../CopyEmailButton";
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from "../BrandIcons";

const channels = [
  { label: "GitHub", handle: "@charan-reddy-dev", href: socials.github, Icon: GithubIcon },
  { label: "LinkedIn", handle: "in/b-charan-kumar-reddy", href: socials.linkedin, Icon: LinkedinIcon },
  { label: "LeetCode", handle: "u/charan_red", href: socials.leetcode, Icon: LeetcodeIcon },
];

export default function Connect() {
  return (
    <section id="contact" aria-label="Connect" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:pl-24">
        <SectionHeader
          index="05"
          label="CONNECT"
          title={
            <>
              Let&apos;s build something <em className="text-cyan-gradient">measurable</em>
            </>
          }
          kicker="Open to SWE-I, SDE-I, AI-Infra and Data roles. The fastest way to reach me is email."
        />

        <Reveal className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <SpotlightCard className="flex flex-col justify-between gap-10 p-7 md:p-10">
            <div>
              <p className="label flex items-center gap-2 text-cyan/80">
                <Mail size={13} /> Direct line
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-5 block break-all font-serif text-3xl text-white transition-colors hover:text-cyan sm:text-4xl md:text-5xl"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="pill pill-primary">
                <ScrambleText text="Send Email" />
                <ArrowUpRight size={14} />
              </a>
              <CopyEmailButton />
            </div>
          </SpotlightCard>

          <ul className="grid gap-4">
            {channels.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass glass-hover group flex items-center gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan/25 text-cyan">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium text-white">
                      <ScrambleText text={label} />
                    </span>
                    <span className="block truncate font-mono text-xs text-slate-500">{handle}</span>
                  </span>
                  <ArrowUpRight size={16} className="text-slate-500 transition-colors group-hover:text-cyan" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <footer className="mx-auto mt-24 flex max-w-7xl flex-col gap-3 border-t border-white/5 px-5 pt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-500 sm:flex-row sm:justify-between lg:pl-24">
        <p>© 2026 {profile.name}</p>
        <p>Built with Next.js · GSAP · Lenis · Three.js · Deployed on Vercel</p>
      </footer>
    </section>
  );
}
