import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useReducedMotion } from "./motionPreference";
import { siteConfig } from "./siteConfig";
import { assetUrl } from "./assetUrl";

export function BookingCTA({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const angle = useTransform(scrollYProgress, [0, 1], [-5, 7]);
  return (
    <section
      ref={ref}
      className="closing-section booking-cta"
      aria-labelledby="cta-title"
    >
      <div
        className="wood-detail"
        aria-hidden="true"
        style={{ backgroundImage: "url(" + assetUrl(siteConfig.wood) + ")" }}
      />
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 400 500"
        style={{ rotate: reduced ? 0 : angle }}
        className="leaf-shade"
      >
        <path
          d="M-20 0 Q100 240 340 350 M50 147Q107 180 202 175 M121 227Q127 300 210 410"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
        />
        {[
          [45, 70, -25],
          [80, 124, 145],
          [111, 159, -57],
          [159, 158, 142],
          [225, 172, 78],
          [65, 193, -65],
          [66, 260, 64],
          [161, 227, -16],
          [137, 312, -65],
          [185, 336, -22],
          [234, 278, -10],
          [289, 370, 1],
          [355, 351, 113],
          [199, 413, -32],
        ].map(([x, y, a], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={i % 2 ? 25 : 32}
            ry={60}
            transform={"rotate(" + a + " " + x + " " + y + ")"}
          />
        ))}
      </motion.svg>
      <Reveal className="wrap">
        <h2 id="cta-title">
          Время <em>для себя</em>
        </h2>
        <p>Выберите подходящую услугу и познакомьтесь с нашими мастерами</p>
        <Button onClick={onBook}>Записаться онлайн</Button>
      </Reveal>
    </section>
  );
}
