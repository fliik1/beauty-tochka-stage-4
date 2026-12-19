import { phoneLink } from "./contacts";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { type Master, type Category } from "./masters";
import { MasterCard } from "./MasterCard";

type Props = {
  items: Master[];
  category: Category;
  open: (master: Master) => void;
};

export function TeamCarousel({ items, category, open }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const drag = useRef<{ start: number; scroll: number; moved: boolean } | null>(
    null,
  );
  const [edges, setEdges] = useState({ first: true, last: false });
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    const el = track.current;
    if (!el) return;
    function update() {
      if (!el) return;
      const first = el.scrollLeft < 2;
      const last = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      results.current?.style.setProperty("--track-height", el.offsetHeight + "px");
      setEdges((prev) =>
        prev.first === first && prev.last === last ? prev : { first, last },
      );
    }
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update);
    update();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [category]);

  function step() {
    const el = track.current!;
    return el.children[1] instanceof HTMLElement
      ? el.children[1].offsetLeft - (el.children[0] as HTMLElement).offsetLeft
      : el.clientWidth;
  }
  function move(direction: number) {
    const el = track.current!;
    const index = Math.round(el.scrollLeft / step());
    el.scrollTo({
      left:
        direction < 0
          ? Math.ceil((el.scrollLeft - 2) / step() - 1) * step()
          : (index + 1) * step(),
      behavior: reduced ? "instant" : "smooth",
    });
  }

  return (
    <div id="team-results" ref={results}>
      <span className="sr-only" role="status">
        Найдено специалистов — {items.length}
      </span>
      {items.length === 0 ? (
        <div className="empty-team">
          <p>Профили мастеров этого направления пока не опубликованы.</p>
          <a href={phoneLink}>Уточнить у администратора</a>
        </div>
      ) : (
        <>
          {!(edges.first && edges.last) && (
            <div className="carousel-controls">
              <button
                aria-label="Предыдущий мастер"
                disabled={edges.first}
                onClick={() => move(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label="Следующий мастер"
                disabled={edges.last}
                onClick={() => move(1)}
              >
                <ArrowRight />
              </button>
            </div>
          )}
          <motion.div
            key={category}
            ref={track}
            className="team-track"
            role="group"
            aria-label="Мастера"
            aria-roledescription="Карусель"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reduced ? 0 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            onKeyDown={(e) => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
                return;
              const el = e.currentTarget;
              const index = Array.from(el.children).indexOf(
                e.target as Element,
              );
              const next =
                e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? items.length - 1
                    : index + (e.key === "ArrowLeft" ? -1 : 1);
              const button = el.children[next] as HTMLButtonElement | undefined;
              if (button) {
                e.preventDefault();
                button.focus({ preventScroll: true });
                button.scrollIntoView({
                  block: "nearest",
                  inline: "nearest",
                  behavior: reduced ? "instant" : "smooth",
                });
              }
            }}
            onPointerDown={(e) => {
              drag.current = null;
              if (e.pointerType === "mouse" && e.button === 0) {
                drag.current = {
                  start: e.clientX,
                  scroll: e.currentTarget.scrollLeft,
                  moved: false,
                };
              }
            }}
            onPointerMove={(e) => {
              const state = drag.current;
              if (!state || e.buttons !== 1) return;
              const delta = e.clientX - state.start;
              if (!state.moved && Math.abs(delta) < 5) return;
              const el = e.currentTarget;
              state.moved = true;
              el.setPointerCapture(e.pointerId);
              el.classList.add("dragging");
              el.scrollLeft = state.scroll - delta;
            }}
            onLostPointerCapture={(e) => {
              const el = e.currentTarget;
              if (!el.classList.contains("dragging")) return;
              const left = Math.round(el.scrollLeft / step()) * step();
              el.classList.remove("dragging");
              el.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
              drag.current = null;
            }}
            onClickCapture={(e) => {
              if (drag.current?.moved && e.detail > 0) e.stopPropagation();
            }}
          >
            {items.map((master) => (
              <MasterCard
                key={master.id}
                master={master}
                open={() => open(master)}
              />
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}
