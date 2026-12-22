import { build } from "vite";
import { writeFile, readFile, readdir, rm } from "node:fs/promises";
import sharp from "sharp";
import { seo } from "./src/seo.ts";
import { siteConfig } from "./src/siteConfig.ts";
import { gallery } from "./src/gallery.ts";
const mode = process.argv.includes("--test") ? "staging" : "production";
const live = mode === "production";
const basePath =
  process.env.GITHUB_ACTIONS === "true" ? "/beauty-tochka-stage-4/" : "/";
const localAssetPath = (path) =>
  "/" + path.replace(basePath, "").replace(/^\/+/, "");
const { url } = seo;
if (new URL(url).origin + "/" !== url || !url.startsWith("https://"))
  throw Error("Invalid canonical URL");
for (const link of [
  siteConfig.bookingUrl,
  siteConfig.masterBooking,
  siteConfig.vk,
  siteConfig.reviews,
]) {
  if (new URL(link).protocol !== "https:") throw Error("Invalid external link");
}
const save = (name, data) => writeFile("dist/" + name, data);
await build({ mode });
const serverDir = "node_modules/.cache/beauty-ssr";
await build({
  mode,
  configFile: false,
  build: {
    cssMinify: false,
    ssr: "src/render.tsx",
    outDir: serverDir,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: "render.mjs" } },
  },
});
const { render } = await import("./" + serverDir + "/render.mjs");
const { head, body } = render();
let html = await readFile("dist/index.html", "utf8");
const fonts = (await readdir("dist/assets")).filter((f) =>
  /^(lora-cyrillic-400-normal|manrope-cyrillic-wght-normal).*woff2$/.test(f),
);
html = html
  .replace(
    /<title>.*?<\/title>/,
    () =>
      head +
      fonts
        .map(
          (f) =>
            '<link rel="preload" href="' + basePath + "assets/" +
            f +
            '" as="font" type="font/woff2" crossorigin>',
        )
        .join(""),
  )
  .replace('<div id="root"></div>', () => '<div id="root">' + body + "</div>");
if (live) html = html.replace(/<meta name="robots"[^>]*>/, "");
await save("index.html", html);
await save(
  "robots.txt",
  live
    ? "User-agent: *\nAllow: /\nSitemap: " + url + "sitemap.xml\n"
    : "User-agent: *\nDisallow: /\n",
);
if (live)
  await save(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}</loc></url></urlset>`,
  );
const icons = [];
for (const size of [180, 192, 512]) {
  const file = size === 180 ? "apple-touch-icon.png" : "icon-" + size + ".png";
  await sharp("public/favicon.svg", { density: 800 })
    .resize(size)
    .png()
    .toFile("dist/" + file);
  if (size !== 180)
    icons.push({
      src: basePath + file,
      sizes: size + "x" + size,
      type: "image/png",
    });
}
await save(
  "site.webmanifest",
  JSON.stringify({
    name: siteConfig.name,
    short_name: siteConfig.name,
    lang: "ru",
    start_url: basePath,
    display: "browser",
    theme_color: "#dceef7",
    background_color: "#eef7fb",
    icons,
  }),
);
const photos = new Set([
  siteConfig.aboutPhoto,
  ...gallery.map((p) => p.src),
  ...(await readdir("public/services")).map((f) => basePath + "services/" + f),
]);
for (const src of photos) {
  const localPath = localAssetPath(src);
  const photo = sharp("public" + localPath);
  if ((await photo.metadata()).width > 500)
    await photo
      .resize(480)
      .webp({ quality: 86 })
      .toFile("dist" + localPath.replace(".webp", "-small.webp"));
}
const logo = sharp("public" + localAssetPath(siteConfig.logo));
await logo
  .clone()
  .resize(420)
  .webp({ quality: 94 })
  .toFile("dist/salon/logo.webp");
const brand = await logo.trim().resize(414).png().toBuffer();
const interior = await sharp("public/salon/lounge-1080.webp")
  .resize(620, 630)
  .toBuffer();
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#dceef7" },
})
  .composite([
    { input: brand, left: 83, top: 188, blend: "multiply" },
    { input: interior, left: 580, top: 0 },
  ])
  .jpeg({ quality: 92 })
  .toFile("dist/preview.jpg");
for (const file of [
  "salon/lounge-1080.webp",
  "salon/lounge-540.webp",
  "salon/beauty-tochka-logo.png",
])
  await rm("dist/" + file);
