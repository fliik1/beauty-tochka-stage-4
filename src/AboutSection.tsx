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
              src="/salon/lounge-1080.webp"
              srcSet="/salon/lounge-540.webp 540w, /salon/lounge-1080.webp 1080w"
              sizes="(max-width:760px) 70vw, 36vw"
              alt="Зона отдыха BEAUTY ТОЧКА с зелёными креслами и растениями"
              width="1080"
              height="1440"
              loading="lazy"
              style={{ y: reduced ? 0 : drift }}
            />
          </motion.div>
          <motion.div className="mirror" style={{ y: reduced ? 0 : lift }}>
            <motion.img
              src="/salon/mirror-640.webp"
              srcSet="/salon/mirror-320.webp 320w, /salon/mirror-640.webp 640w"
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
          <motion.p
            className="about-text"
            initial={reduced ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.16 }}
            transition={{ staggerChildren: 0.024 }}
          >
            {"BEAUTY ТОЧКА — салон красоты в Великом Новгороде, объединивший 11 направлений и более 25 специалистов. Здесь можно подобрать услуги для ухода за волосами, ногтями, лицом и телом в одном месте."
              .split(" ")
              .map((word, i) => (
                <span key={i}>
                  <motion.span
                    style={{ display: "inline-block" }}
                    variants={{
                      hidden: { opacity: 0.38, y: "0.18em" },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.45 },
                      },
                    }}
                  >
                    {word}
                  </motion.span>{" "}
                </span>
              ))}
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
          <motion.a {...reveal()} className="btn secondary" href="#team">
            Познакомиться с командой <ArrowRight />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
