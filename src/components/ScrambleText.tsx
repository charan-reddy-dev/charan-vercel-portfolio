"use client";

import { useRef } from "react";
import { useTextScramble, type ScrambleOptions } from "@/lib/useTextScramble";

type Props = ScrambleOptions & { text: string; className?: string };

/** Accessible wrapper around useTextScramble: screen readers get the stable text, sighted users the scramble. */
export default function ScrambleText({ text, className, trigger, duration }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  useTextScramble(ref, text, { trigger, duration });

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
