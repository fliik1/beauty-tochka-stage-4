import { useSyncExternalStore } from "react";

const url = new URL(location.href);
const mode = url.searchParams.get("motion");
const preview =
  mode === "on" || (mode === null && history.state?.motionPreview === true);
if (mode === "on") {
  url.searchParams.delete("motion");
  history.replaceState({ ...history.state, motionPreview: true }, "", url);
}
const preference = window.matchMedia("(prefers-reduced-motion: reduce)");

function isReduced() {
  return !preview && preference.matches;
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
