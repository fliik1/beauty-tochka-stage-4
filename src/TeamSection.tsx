import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { useState } from "react";
import { masters, type Category, type Master } from "./masters";
import { TeamFilter } from "./TeamFilter";
import { TeamCarousel } from "./TeamCarousel";
import { MasterModal } from "./MasterModal";

export function TeamSection({ onBook }: { onBook: () => void }) {
  const reduced = useReducedMotion();
  const enter = {
    initial: reduced ? (false as const) : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  };
  const [category, select] = useState<Category>("all");
  const [profile, open] = useState<Master | null>(null);
  const items =
    category === "all"
      ? masters
      : masters.filter((m) => m.categories.includes(category));
  return (
    <section id="team" aria-labelledby="team-title" tabIndex={-1}>
      <div className="wrap relative">
        <motion.h2 {...enter} id="team-title">
          Мастера <em>BEAUTY ТОЧКА</em>
        </motion.h2>
        <motion.p
          {...enter}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="team-lead"
        >
          Более 25 специалистов разных направлений
        </motion.p>
        <TeamFilter active={category} select={select} />
        <TeamCarousel items={items} category={category} open={open} />
      </div>
      {profile && (
        <MasterModal
          master={profile}
          onClose={() => open(null)}
          onBook={onBook}
        />
      )}
    </section>
  );
}
