import { useSyncExternalStore } from "react";

const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

function isReduced() {
  return preference.matches;
}

function syncStyles() {
  document.documentElement.dataset.motion = isReduced() ? "reduced" : "full";
}

syncStyles();
preference.addEventListener("change", syncStyles);

function subscribe(notify: () => void) {
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, isReduced);
}
