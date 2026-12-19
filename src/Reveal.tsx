import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "./motionPreference";
export const ease = [0.22, 1, 0.36, 1] as const;
export function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const end = { opacity: 1, y: 0 };
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={immediate ? end : undefined}
      whileInView={immediate ? undefined : end}
      viewport={{ once: true }}
      transition={{
        ease,
        duration: reduced ? 0 : 0.5,
        delay: reduced ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
