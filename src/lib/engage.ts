"use client";

// Runs callbacks on the visitor's first interaction. Used to keep purely experiential code
// (three.js backdrop, Lenis smooth scroll, GSAP scroll choreography) off the initial-load critical path.
const EVENTS = ["pointermove", "pointerdown", "wheel", "touchstart", "keydown", "scroll"] as const;
const queue = new Set<() => void>();
let engaged = false;

function fire() {
  engaged = true;
  EVENTS.forEach((ev) => window.removeEventListener(ev, fire));
  queue.forEach((cb) => cb());
  queue.clear();
}

/** Calls `cb` on first interaction (immediately if that already happened). Returns an unsubscribe. */
export function onEngage(cb: () => void): () => void {
  if (engaged) {
    cb();
    return () => {};
  }
  if (queue.size === 0) EVENTS.forEach((ev) => window.addEventListener(ev, fire, { passive: true }));
  queue.add(cb);
  return () => {
    queue.delete(cb);
  };
}
