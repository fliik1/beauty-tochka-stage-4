import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";
import { reviews, reviewSource } from "./reviews";
import { useReducedMotion } from "./motionPreference";

export function ReviewsSection() {
  const track = useRef<HTMLDivElement>(null);
  const [first, set] = useState(true),
    [last, end] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const node = track.current!;
    const resize = new ResizeObserver(() => {
      set(node.scrollLeft < 2);
      end(node.scrollLeft + node.clientWidth >= node.scrollWidth - 2);
    });
    resize.observe(node);
    return () => resize.disconnect();
  }, []);
  function move(direction: number) {
    const node = track.current!;
    node.scrollBy({
      left: direction * node.children[0].clientWidth,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  return (
    <section
      id="reviews"
      tabIndex={-1}
      aria-labelledby="reviews-title"
      className="closing-section"
    >
      <div className="wrap reviews-layout">
        <h2 id="reviews-title">
          Что говорят <em>наши гости</em>
        </h2>
        <div className="review-controls">
          <button
            aria-label="Предыдущий отзыв"
            disabled={first}
            onClick={() => move(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Следующий отзыв"
            disabled={last}
            onClick={() => move(1)}
          >
            <ArrowRight />
          </button>
        </div>
        <div
          ref={track}
          tabIndex={0}
          role="group"
          aria-label="Отзывы гостей, листайте стрелками"
          className="review-track"
          onScroll={(e) => {
            const el = e.currentTarget;
            set(el.scrollLeft < 2);
            end(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              move(e.key === "ArrowLeft" ? -1 : 1);
            }
          }}
        >
          {reviews.map((r) => (
            <motion.figure
              key={r.name + r.date}
              initial={reduced ? false : { opacity: 0.92 }}
              whileInView={{ opacity: 1 }}
              viewport={{ amount: 0.35 }}
              transition={{ duration: 0.38 }}
            >
              {r.rating && (
                <div
                  className="stars"
                  role="img"
                  aria-label={r.rating + " из 5"}
                >
                  {Array.from({ length: r.rating }, (_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
              )}
              <blockquote>«{r.text}»</blockquote>
              <figcaption>
                {r.name}
                <div>
                  {r.date} ·{" "}
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={r.url ?? reviewSource.url}
                  >
                    {r.source ?? reviewSource.name}
                  </a>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
