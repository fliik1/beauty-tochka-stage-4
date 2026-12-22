import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { gallery } from "./gallery";
import { siteConfig } from "./siteConfig";
import { appear, StaggerContainer } from "./StaggerContainer";
import { lazy, Suspense } from "react";
const GalleryLightbox = lazy(() =>
  import("./GalleryLightbox").then((m) => ({ default: m.GalleryLightbox })),
);

import { thumbnail } from "./photos";
import { assetUrl } from "./assetUrl";
export function GallerySection() {
  const [active, open] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="closing-section"
      aria-labelledby="gallery-title"
      tabIndex={-1}
    >
      <div className="wrap gallery-layout">
        <h2 id="gallery-title">
          Красота <em>в деталях</em>
        </h2>
        <StaggerContainer className="photo-grid">
          {gallery.map((item, i) => (
            <motion.button
              key={item.src}
              type="button"
              aria-haspopup="dialog"
              aria-label={"Открыть фото — " + item.alt}
              onClick={() => open(i)}
              variants={appear}
            >
              <img
                src={assetUrl(item.src)}
                {...thumbnail(assetUrl(item.src))}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: item.position }}
              />
              {item.demo && <small>Демонстрационное фото</small>}
            </motion.button>
          ))}
        </StaggerContainer>
        <a
          className="more-work"
          href={siteConfig.vk}
          target="_blank"
          rel="noreferrer"
        >
          Смотреть больше работ <ArrowUpRight />
        </a>
      </div>
      {active !== null && (
        <Suspense fallback={null}>
          <GalleryLightbox start={active} close={() => open(null)} />
        </Suspense>
      )}
    </section>
  );
}
