import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/lora/cyrillic-400.css";
import "@fontsource/lora/cyrillic-400-italic.css";
import "./style.css";
import { ServicesSection } from "./ServicesSection";
import { Bloom } from "./Bloom";

import { AboutSection } from "./AboutSection";
import { TeamSection } from "./TeamSection";

import { GallerySection } from "./GallerySection";
import { ReviewsSection } from "./ReviewsSection";
import { ContactsSection } from "./ContactsSection";
import { BookingCTA } from "./BookingCTA";
import { Footer } from "./Footer";
import { siteConfig, anchors, links } from "./siteConfig";
import "./closing.css";
const booking = "Записаться онлайн";
const intro =
  "От маникюра до косметологии — 11 направлений и более 25 специалистов в одном пространстве.";
type Props = { open: (title: string) => void };
function Header({ open }: Props) {
  const [hover, setHover] = useState("");
  const [small, setSmall] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setSmall(v > 24));
  const reduced = useReducedMotion();
  return (
    <motion.header
      className={small ? "small" : ""}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.55 }}
    >
      <div className="wrap flex items-center justify-between">
        <a className="logo" href="#top">
          {siteConfig.name}
          <span>.</span>
        </a>
        <nav className="hidden lg:flex" onMouseLeave={() => setHover("")}>
          {links.map((l) => {
            const content = (
              <>
                {hover === l && !reduced && (
                  <motion.span
                    aria-hidden
                    layoutId="nav-highlight"
                    className="nav-highlight"
                    transition={{
                      duration: 0.38,
                      ease: [0.19, 0.89, 0.23, 1.08],
                    }}
                  />
                )}
                {l}
              </>
            );
            const highlight = () => setHover(l);
            return (
              <a key={l} onMouseEnter={highlight} href={anchors[l]}>
                {content}
              </a>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button className="btn primary" onClick={() => open(booking)}>
            Записаться <ArrowUpRight />
          </button>
          <button
            aria-label="Меню"
            className="lg:hidden p-2"
            onClick={() => open("Меню")}
          >
            <Menu />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
function Letters({ word, start }: { word: string; start: number }) {
  return (
    <>
      {Array.from(word, (letter, i) => (
        <span
          className="letter"
          key={i}
          style={{ animationDelay: 150 + (start + i) * 45 + "ms" }}
        >
          {letter}
        </span>
      ))}
    </>
  );
}
function Hero({ open }: Props) {
  const copy = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = copy.current!;
    let visible = false;
    let ready = false;
    const update = () => {
      node.classList.toggle(
        "intro-ready",
        ready && visible && !document.hidden,
      );
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (visible && !entry.isIntersecting && !document.hidden) {
        for (const effect of node.getAnimations({ subtree: true })) {
          if (effect instanceof CSSAnimation) effect.currentTime = 0;
        }
      }
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener("visibilitychange", update);
    const start = () => {
      ready = true;
      update();
    };
    const timeout = window.setTimeout(start, 450);
    document.fonts.ready.then(start);
    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <Bloom />
      <div ref={copy} className="wrap hero">
        <p className="hero-location">
          Салон красоты <span>•</span> Великий Новгород
        </p>
        <h1 id="hero-title" aria-label="Ваша точка красоты">
          <span aria-hidden="true">
            <span>
              <Letters word="Ваша" start={0} />
            </span>{" "}
            <span>
              <Letters word="точка" start={4} />
            </span>
          </span>{" "}
          <em aria-hidden="true">
            <Letters word="красоты" start={9} />
          </em>
        </h1>
        <p className="hero-description">{intro}</p>
        <div className="hero-actions">
          <button className="btn primary" onClick={() => open(booking)}>
            Записаться онлайн <ArrowUpRight />
          </button>
          <a className="hero-link" href="#services">
            Смотреть услуги <ChevronRight />
          </a>
        </div>
      </div>
    </section>
  );
}
function Panel({ title, open }: { title: string } & Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (title) ref.current?.showModal();
  }, [title]);
  return (
    <dialog
      className="quick-panel"
      ref={ref}
      aria-labelledby="heading"
      onClose={() => open("")}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <div className="p-8">
        <button
          className="absolute right-4 top-4 p-2"
          aria-label="Закрыть"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <h2 id="heading">{title}</h2>
        {title === "Меню"
          ? links.map((l) => (
              <a
                href={anchors[l]}
                key={l}
                onClick={() => ref.current?.close()}
                className="flex justify-between w-full py-3 border-b border-black/10"
              >
                {l}
                <ArrowRight />
              </a>
            ))
          : "Это демонстрационная версия. Онлайн-запись пока не подключена."}
      </div>
    </dialog>
  );
}
function App() {
  const reduced = useReducedMotion();
  useEffect(() => {
    const hash = location.hash;
    if (!Object.values(anchors).includes(hash)) return;
    document.fonts.ready.then(() => {
      if (location.hash === hash)
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
    });
  }, []);
  const [title, open] = useState("");
  return (
    <div
      id="top"
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" || !event.isPrimary) return;
        const control = (event.target as Element).closest("button, a");
        if (!control || control.matches(":disabled")) return;
        control.animate(
          reduced
            ? [{ opacity: 1 }, { opacity: 0.68, offset: 0.3 }, { opacity: 1 }]
            : [{ scale: "1" }, { scale: ".95", offset: 0.3 }, { scale: "1" }],
          { duration: 320, easing: "ease-out" },
        );
      }}
    >
      <Header open={open} />
      <main>
        <Hero open={open} />
        <ServicesSection onBook={() => open(booking)} />
        <AboutSection />
        <TeamSection onBook={() => open(booking)} />
        <GallerySection />
        <ReviewsSection />
        <ContactsSection onBook={() => open(booking)} />
        <BookingCTA onBook={() => open(booking)} />
      </main>
      <Footer />
      <Panel title={title} open={open} />
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
