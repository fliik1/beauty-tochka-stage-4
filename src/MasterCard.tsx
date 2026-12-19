import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { portrait, type Master } from "./masters";

export function MasterCard({
  master,
  open,
}: {
  master: Master;
  open: () => void;
}) {
  const reduced = useReducedMotion();
  return (
    <button className="master-card" onClick={open} aria-haspopup="dialog">
      <motion.span
        className="master-picture"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0 : 0.52 }}
      >
        {master.noPhoto ? (
          <span className="master-no-photo">Фото скоро появится</span>
        ) : (
          <img
            {...portrait(master.id)}
            alt=""
            sizes="(max-width:680px) 69vw, (max-width:1050px) 30vw, 21vw"
            loading="lazy"
            draggable={false}
          />
        )}
      </motion.span>
      <span className="master-name">
        {master.name}
        <ArrowUpRight aria-hidden="true" />
      </span>
      <span className="master-role">{master.role}</span>
    </button>
  );
}
