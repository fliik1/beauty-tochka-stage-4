import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { ease } from "./Reveal";
export function ImageReveal({ src, alt }: { src: string; alt: string }) {
  const reduced = useReducedMotion();
  return (
    <div className="hero-photo">
      <motion.img
        src={src}
        alt={alt}
        fetchPriority="high"
        initial={reduced ? false : { opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease }}
      />
    </div>
  );
}
