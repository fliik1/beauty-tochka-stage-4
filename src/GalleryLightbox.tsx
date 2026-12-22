import { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { gallery } from "./gallery";
import { thumbnail } from "./photos";
import { assetUrl } from "./assetUrl";
import { useReducedMotion } from "./motionPreference";

export function GalleryLightbox({
  start,
  close,
}: {
  start: number;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, set] = useState(start);
  const [closing, exit] = useState(false);
  const reduced = useReducedMotion();
  const photo = gallery[index];
  const direction = useRef(0);
  const step = (by: number) => {
    direction.current = by;
    set((i) => (i + by + gallery.length) % gallery.length);
  };
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useEffect(() => {
    if (!closing) return;
    const t = setTimeout(close, reduced ? 0 : 300);
    return () => clearTimeout(t);
  }, [closing, close, reduced]);
  const dismiss = () => exit(true);
  return (
    <dialog
      className="lightbox"
      ref={ref}
      aria-label="Галерея фотографий"
      data-closing={closing}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <button
        className="photo-close"
        aria-label="Закрыть галерею"
        onClick={dismiss}
      >
        <X />
      </button>
      <div
        className="photo-stage"
        onClick={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}
      >
        <motion.img
          key={photo.src}
          src={assetUrl(photo.src)}
          {...thumbnail(assetUrl(photo.src), "95vw")}
          alt={photo.alt}
          draggable={false}
          initial={
            reduced
              ? false
              : {
                  opacity: 0,
                  scale: direction.current ? 1 : 0.94,
                  x: direction.current * 24,
                }
          }
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={reduced ? 0 : 0.24}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 44) step(info.offset.x < 0 ? 1 : -1);
          }}
        />
      </div>
      <div className="photo-nav">
        <button aria-label="Предыдущее фото" onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <span aria-live="polite" aria-atomic="true">
          {photo.demo ? "Демонстрационное фото · " : ""}
          {index + 1} / {gallery.length}
        </span>
        <button aria-label="Следующее фото" onClick={() => step(1)}>
          <ArrowRight />
        </button>
      </div>
    </dialog>
  );
}
