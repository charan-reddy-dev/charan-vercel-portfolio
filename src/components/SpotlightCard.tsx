"use client";

import type { HTMLAttributes, PointerEvent } from "react";

/** Glass card whose spotlight follows the cursor via CSS custom properties. */
export default function SpotlightCard({ className = "", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  return (
    <div onPointerMove={onPointerMove} className={`glass glass-hover crosshair spotlight rounded-2xl ${className}`} {...rest}>
      {children}
    </div>
  );
}
