import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { ease } from "./Reveal";
export function TextReveal({ lines }: { lines: string[] }) {
  const reduced = useReducedMotion();
  return (
    <h1 id="hero-title" aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span className="line-mask" key={line} aria-hidden>
          <motion.span
            initial={reduced ? false : { y: "98%", opacity: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.2 + i * 0.08, ease }}
          >
            {i ? <em>{line}</em> : line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
