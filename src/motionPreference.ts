import { useSyncExternalStore } from "react";

const preference =
  typeof window !== "undefined"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

function isReduced() {
  return preference?.matches ?? false;
}

function syncStyles() {
  document.documentElement.dataset.motion = isReduced() ? "reduced" : "full";
}

if (preference) {
  syncStyles();
  preference.addEventListener("change", syncStyles);
}

function subscribe(notify: () => void) {
  if (!preference) return () => {};
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, isReduced, () => false);
}
