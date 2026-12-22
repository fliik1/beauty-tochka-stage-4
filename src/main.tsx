import { useState, useRef, useEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "./style.css";
import { ServicesSection } from "./ServicesSection";

import { AboutSection } from "./AboutSection";
import { TeamSection } from "./TeamSection";

import { GallerySection } from "./GallerySection";
import { ReviewsSection } from "./ReviewsSection";
import { ContactsSection } from "./ContactsSection";
import { BookingCTA } from "./BookingCTA";
import { Footer } from "./Footer";
import { siteConfig, anchors, links } from "./siteConfig";
import "./closing.css";
import { Button } from "./Button";
import { ease } from "./Reveal";
import { Bloom } from "./Bloom";
import "@fontsource/lora/cyrillic-400.css";
import "@fontsource/lora/cyrillic-400-italic.css";
import { contacts } from "./contacts";
function book() {
  window.open(siteConfig.bookingUrl, "_blank", "noopener,noreferrer");
}
function Header() {
  const [active, setActive] = useState("");
  const [hover, setHover] = useState("");
  const [small, compact] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const sections = links.map((label) => ({
      label,
      node: document.querySelector(anchors[label])!,
    }));
    let frame = 0;
    function update() {
      frame = 0;
      compact(window.scrollY > 24);
      let current = "";
      for (const { label, node } of sections) {
        if (
          node.getBoundingClientRect().top > Math.min(220, innerHeight * 0.32)
        )
          break;
        current = label;
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <>
      <motion.header
        className={small ? "small" : ""}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease }}
      >
        <div className="wrap flex items-center justify-between">
          <a className="brand-logo" href="#top">
            <svg width="0" height="0" aria-hidden="true" className="absolute">
              <defs>
                <filter id="logo-alpha" colorInterpolationFilters="sRGB">
                  <feColorMatrix
                    values="1 0 0 0 0
                                         0 1 0 0 0
                                         0 0 1 0 0
                                        -1.6 0 -1.6 0 3.14"
                  />
                </filter>
              </defs>
            </svg>
            <img
              src={import.meta.env.BASE_URL + (import.meta.env.PROD ? "salon/logo.webp" : siteConfig.logo.slice(1))}
              fetchPriority="high"
              alt={siteConfig.name}
              width="1080"
              height="1080"
            />
          </a>
          <nav
            className="hidden lg:flex"
            aria-label="Основное меню"
            onMouseLeave={() => setHover("")}
            onBlur={() => setHover("")}
          >
            {links.map((l) => (
              <a
                key={l}
                href={anchors[l]}
                aria-current={active === l ? "location" : undefined}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) setHover(l);
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHover(l);
                }}
              >
                {(hover || active) === l && (
                  <motion.span
                    className="nav-highlight"
                    layoutId="current-section"
                    transition={{ duration: reduced ? 0 : 0.36, ease }}
                  />
                )}
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button onClick={book}>Записаться</Button>
            <button
              className="menu-toggle lg:hidden"
              aria-label="Меню"
              onClick={() => menu.current?.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
      </motion.header>
      <dialog
        className="mobile-nav"
        onClick={(e) => {
          if (
            e.target === e.currentTarget &&
            e.clientY > e.currentTarget.getBoundingClientRect().bottom
          )
            menu.current?.close();
        }}
        aria-label="Меню"
        ref={menu}
      >
        <button aria-label="Закрыть" onClick={() => menu.current?.close()}>
          <X />
        </button>
        {links.map((l, i) => (
          <a
            key={l}
            href={anchors[l]}
            aria-current={active === l ? "location" : undefined}
            style={{ animationDelay: i * 55 + "ms" }}
            onClick={() => menu.current?.close()}
          >
            {l}
            <ArrowRight />
          </a>
        ))}
      </dialog>
    </>
  );
}
function Letters({ word, start }: { word: string; start: number }) {
  return (
    <>
      {Array.from(word, (letter, i) => (
        <span
          className="letter"
          key={i}
          style={{ animationDelay: 150 + (start + i) * 18 + "ms" }}
        >
          {letter === " " ? "\u00a0" : letter}
        </span>
      ))}
    </>
  );
}
function Hero() {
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
        <p className="hero-location">{siteConfig.greeting}</p>
        <h1 id="hero-title" aria-label={siteConfig.headline.join(" ")}>
          <span aria-hidden="true" className="headline-start">
            {siteConfig.headline[0].split(" ").map((word, i, words) => (
              <span key={i}>
                <Letters
                  word={word}
                  start={words.slice(0, i).join(" ").length}
                />
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </span>{" "}
          <em aria-hidden="true">
            <Letters
              word={siteConfig.headline[1]}
              start={siteConfig.headline[0].length}
            />
          </em>
        </h1>
        <div className="hero-description">
          <p className="hero-city">
            {siteConfig.salonType} • {contacts.city}
          </p>
          <p>{siteConfig.intro}</p>
          <p className="hero-summary">{siteConfig.teamSummary}</p>
        </div>
        <div className="hero-actions">
          <Button onClick={book}>Записаться онлайн</Button>
          <a className="hero-link" href="#services">
            Смотреть услуги <ChevronRight />
          </a>
        </div>
      </div>
    </section>
  );
}
export function App() {
  useEffect(() => {
    const hash = location.hash;
    if (Object.values(anchors).includes(hash))
      document.fonts.ready.then(() => {
        if (location.hash === hash)
          document.querySelector(hash)?.scrollIntoView({ behavior: "instant" });
      });
  }, []);
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <ServicesSection onBook={book} />
        <AboutSection />
        <TeamSection />
        <GallerySection />
        <ReviewsSection />
        <ContactsSection onBook={book} />
        <BookingCTA onBook={book} />
      </main>
      <Footer />
    </div>
  );
}
if (!import.meta.env.SSR) {
  const root = document.getElementById("root")!;
  if (root.hasChildNodes()) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
  if (import.meta.env.VITE_METRIKA_ID) void import("./metrics");
}
