"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/lib/data";
import ScrambleText from "./ScrambleText";

/** One-click copy of the email address, falling back to mailto when the Clipboard API is unavailable. */
export default function CopyEmailButton({ className = "pill" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className={className} title={profile.email} aria-live="polite">
      {copied ? <Check size={14} className="text-signal" /> : <Copy size={14} />}
      <ScrambleText text={copied ? "Copied" : "Copy Email"} />
    </button>
  );
}
