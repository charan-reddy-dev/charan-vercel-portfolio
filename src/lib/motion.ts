"use client";

import { useSyncExternalStore } from "react";

// Motion preference: explicit user choice (localStorage) wins, otherwise follow prefers-reduced-motion.
const KEY = "bckr-motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    mq.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getSnapshot() {
  const stored = window.localStorage.getItem(KEY);
  if (stored === "on") return true;
  if (stored === "off") return false;
  return !window.matchMedia(QUERY).matches;
}

const getServerSnapshot = () => true;

export function useMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setMotion(enabled: boolean) {
  window.localStorage.setItem(KEY, enabled ? "on" : "off");
  document.documentElement.dataset.motion = enabled ? "on" : "off";
  listeners.forEach((l) => l());
}
