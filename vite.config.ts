import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
const headers = {
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};
export default defineConfig({
  base: process.env.GITHUB_ACTIONS === "true" ? "/beauty-tochka-stage-4/" : "/",
  plugins: [
    react(),
    tailwind(),
    {
      name: "local-woff2",
      enforce: "pre",
      transform(code, id) {
        if (!id.includes("@fontsource") || !id.endsWith(".css")) return;
        return code.replace(/@font-face\s*\{[^}]+\}/g, (face) =>
          /-(?:latin|cyrillic)-(?:wght|500|400)-/.test(face)
            ? face.replace(/,\s*url\([^)]+\.woff\) format\('woff'\)/g, "")
            : "",
        );
      },
    },
  ],
  server: { headers },
  preview: {
    headers: {
      ...headers,
      "Content-Security-Policy":
        "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-src https://yandex.ru https://yandex.com; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'",
    },
  },
  appType: "mpa",
});
