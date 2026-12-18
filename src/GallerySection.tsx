import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { gallery } from "./gallery";
import { siteConfig } from "./siteConfig";
import { useReducedMotion } from "./motionPreference";
import { GalleryLightbox } from "./GalleryLightbox";

export function GallerySection() {
  const [active, open] = useState<number | null>(null);
  const reduced = useReducedMotion();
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
        <div className="photo-grid">
          {gallery.map((item, i) => (
            <motion.button
              key={item.src}
              type="button"
              aria-haspopup="dialog"
              aria-label={"Открыть фото — " + item.alt}
              onClick={() => open(i)}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08, margin: "0px 0px 160px 0px" }}
              transition={{
                duration: 0.58,
                delay: i * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: item.position }}
              />
              {item.demo && <small>Демонстрационное фото</small>}
            </motion.button>
          ))}
        </div>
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
        <GalleryLightbox start={active} close={() => open(null)} />
      )}
    </section>
  );
}
