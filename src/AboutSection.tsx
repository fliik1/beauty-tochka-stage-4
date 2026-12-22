import { siteConfig } from "./siteConfig";
import { assetUrl } from "./assetUrl";
import { Button } from "./Button";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { ArrowRight } from "lucide-react";
import "./salon.css";

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const lift = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const reveal = (delay = 0) => ({
    initial: reduced ? (false as const) : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: reduced ? 0 : 0.68,
      delay: reduced ? 0 : delay,
      ease: "easeOut" as const,
    },
  });
  return (
    <section id="about" ref={ref} aria-labelledby="about-title" tabIndex={-1}>
      <div className="wrap about-layout">
        <div className="interiors">
          <motion.div className="lounge" {...reveal()}>
            <motion.img
              src={assetUrl(siteConfig.aboutPhoto)}
              srcSet={
                import.meta.env.PROD
                  ? `${assetUrl("/salon/room-small.webp")} 480w, ${assetUrl("/salon/room.webp")} 1080w`
                  : undefined
              }
              sizes="(max-width:760px) 85vw, 41vw"
              alt="Рабочие места мастеров маникюра BEAUTY ТОЧКА"
              width="1080"
              height="1440"
              loading="lazy"
              style={{ y: reduced ? 0 : drift }}
            />
          </motion.div>
          <motion.div className="mirror" style={{ y: reduced ? 0 : lift }}>
            <motion.img
              src={assetUrl("/salon/mirror-640.webp")}
              srcSet={`${assetUrl("/salon/mirror-320.webp")} 320w, ${assetUrl("/salon/mirror-640.webp")} 640w`}
              sizes="(max-width:760px) 38vw, 19vw"
              alt="Детали рабочего места у зеркала"
              width="640"
              height="853"
              loading="lazy"
              {...reveal(0.1)}
            />
          </motion.div>
        </div>
        <div className="about-copy">
          <p className="location">О салоне</p>
          <motion.h2 {...reveal()} id="about-title">
            Пространство, где
            <br />
            <em>заботятся о вас</em>
          </motion.h2>
          <motion.p className="about-text" {...reveal(0.06)}>
            {siteConfig.aboutText}
          </motion.p>
          <dl className="salon-stats">
            <motion.div {...reveal()}>
              <dt>специалистов</dt>
              <dd>25+</dd>
            </motion.div>
            <motion.div {...reveal(0.1)}>
              <dt>направлений</dt>
              <dd>11</dd>
            </motion.div>
          </dl>
          <Button variant="secondary" href="#team" icon={<ArrowRight />}>
            Познакомиться с командой
          </Button>
        </div>
      </div>
    </section>
  );
}
