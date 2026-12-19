import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "./motionPreference";
import { ease } from "./Reveal";
export const appear = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};
export function StaggerContainer({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: { transition: { staggerChildren: reduced ? 0 : 0.065 } },
      }}
    >
      {children}
    </motion.div>
  );
}
