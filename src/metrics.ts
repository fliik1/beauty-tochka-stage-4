import { routeLink } from "./contacts";
import { seo } from "./seo";
import { siteConfig } from "./siteConfig";

const id = Number(import.meta.env.VITE_METRIKA_ID);
if (
  import.meta.env.MODE === "production" &&
  location.origin === new URL(seo.url).origin &&
  localStorage.getItem("analytics-consent") === "granted" &&
  Number.isSafeInteger(id) &&
  id > 0
) {
  type Tag = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };
  const host = window as Window & { ym?: Tag };
  const ym: Tag =
    host.ym ??
    ((...args) => {
      (ym.a ??= []).push(args);
    });
  host.ym = ym;
  ym.l = Date.now();
  ym(id, "init", {
    defer: true,
    clickmap: false,
    trackLinks: false,
    webvisor: false,
    sendTitle: false,
    accurateTrackBounce: false,
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.append(script);
  document.addEventListener(
    "click",
    (e) => {
      const el = e.target instanceof Element && e.target.closest("a,button");
      if (!el) return;
      const href = el.getAttribute("href") || "";
      const event =
        el.matches(".service-row") &&
        el.getAttribute("aria-expanded") !== "true"
          ? "service"
          : el.matches(".master-card,.service-staff button")
            ? "master"
            : href.startsWith("tel:")
              ? "phone"
              : href === routeLink
                ? "route"
                : href === siteConfig.vk
                  ? "vk"
                  : el.textContent?.trim().startsWith("Записаться")
                    ? "booking"
                    : null;
      if (event) ym(id, "reachGoal", event);
    },
    true,
  );
}
