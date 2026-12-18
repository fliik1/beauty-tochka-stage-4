import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { categories, type Category } from "./masters";

export function TeamFilter({
  active,
  select,
}: {
  active: Category;
  select: (id: Category) => void;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      layoutScroll
      className="team-filter"
      role="group"
      aria-label="Специализация"
    >
      {(Object.keys(categories) as Category[]).map((id) => (
        <button
          key={id}
          aria-pressed={active === id}
          aria-controls="team-results"
          onClick={(e) => {
            select(id);
            const item = e.currentTarget;
            const track = item.parentElement!;
            track.scrollTo({
              left:
                item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2,
              behavior: reduced ? "instant" : "smooth",
            });
          }}
        >
          {active === id && (
            <motion.span
              className="filter-mark"
              layoutId="team-filter"
              transition={{
                duration: reduced ? 0 : 0.36,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          )}
          <span className="relative">{categories[id]}</span>
        </button>
      ))}
    </motion.div>
  );
}
