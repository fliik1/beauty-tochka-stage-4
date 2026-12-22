import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { services, photoUrl, type Service } from "./services";
import { lazy, Suspense } from "react";
const details = () => import("./ServiceDetails");
const ServiceDrawer = lazy(async () => ({
  default: (await details()).ServiceDrawer,
}));
const ServiceDetails = lazy(async () => ({
  default: (await details()).ServiceDetails,
}));
import "./services.css";
import { thumbnail } from "./photos";

const compact =
  typeof window !== "undefined"
    ? window.matchMedia("(max-width: 800px)")
    : null;
function subscribe(callback: () => void) {
  if (!compact) return () => {};
  compact.addEventListener("change", callback);
  return () => compact.removeEventListener("change", callback);
}

function Preview({ service }: { service: Service }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(service);
  useEffect(() => {
    if (service === shown) return;
    let current = true;
    const next = new Image();
    const src = photoUrl(service);
    next.sizes = "45vw";
    next.srcset = thumbnail(src).srcSet ?? "";
    next.src = src;
    next
      .decode()
      .then(() => {
        if (current) setShown(service);
      })
      .catch(() => {});
    return () => {
      current = false;
    };
  }, [service]);

  return (
    <figure className="service-preview">
      <div className="preview-frame">
        {/* Keep the previous frame opaque beneath the incoming photo. */}
        <AnimatePresence initial={false}>
          <motion.img
            key={shown.id}
            src={photoUrl(shown)}
            {...thumbnail(photoUrl(shown), "45vw")}
            loading="lazy"
            decoding="async"
            alt={shown.alt}
            style={{ objectPosition: shown.position }}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 1,
              transition: { duration: 0, delay: reduced ? 0 : 0.45 },
            }}
            transition={{
              duration: reduced ? 0 : 0.45,
              ease: "easeInOut",
              scale: { duration: reduced ? 0 : 0.8 },
            }}
          />
        </AnimatePresence>
      </div>
    </figure>
  );
}

export function ServicesSection({ onBook }: { onBook: () => void }) {
  const mobile = useSyncExternalStore(
    subscribe,
    () => !!compact?.matches,
    () => false,
  );
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const near = useInView(section, { margin: "350px 0px", once: true });
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(0);
  const [visited, setVisited] = useState(() => new Set([0]));
  const [drawer, setDrawer] = useState<Service | null>(null);
  const target = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!near) return;
    const index = mobile ? (expanded ?? 0) : active;
    for (const item of services.slice(Math.max(0, index - 1), index + 2)) {
      const image = new Image();
      image.fetchPriority = "low";
      const src = photoUrl(item);
      image.sizes = mobile ? "90vw" : "45vw";
      image.srcset = thumbnail(src).srcSet ?? "";
      image.src = src;
    }
  }, [near, active, expanded, mobile]);
  useEffect(() => {
    if (mobile) setDrawer(null);
  }, [mobile]);

  // Keep the new heading visible when the previous item collapses above it.
  function keepVisible() {
    if (!target.current) return;
    const top = target.current.getBoundingClientRect().top;
    if (top < 76) window.scrollBy({ top: top - 76, behavior: "instant" });
  }

  function reveal(delay: number) {
    return {
      initial: reduced ? (false as const) : { opacity: 0, y: 14 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: {
        duration: reduced ? 0.28 : 0.5,
        delay: reduced ? 0 : delay,
      },
    };
  }

  return (
    <section
      ref={section}
      id="services"
      aria-labelledby="services-title"
      tabIndex={-1}
    >
      <div className="wrap">
        <motion.div className="catalog-heading" {...reveal(0)}>
          <h2 id="services-title">
            Услуги <em>и цены</em>
          </h2>
          <p>11 направлений красоты и ухода в Великом Новгороде</p>
        </motion.div>
        <div className="catalog">
          <ol ref={list} className="service-list">
            {services.map((item, i) => {
              const isOpen = mobile && expanded === i;
              const selected = mobile ? isOpen : active === i;
              return (
                <motion.li key={item.id} {...reveal((i % 5) * 0.05)}>
                  <button
                    className="service-row"
                    data-selected={selected}
                    aria-expanded={mobile ? isOpen : undefined}
                    aria-controls={mobile ? "details-" + item.id : undefined}
                    aria-haspopup={mobile ? undefined : "dialog"}
                    id={"row-" + item.id}
                    onPointerEnter={(e) => {
                      if (!mobile && e.pointerType !== "touch" && !drawer)
                        setActive(i);
                    }}
                    onFocus={() => {
                      if (!mobile) setActive(i);
                    }}
                    onKeyDown={(e) => {
                      const buttons =
                        list.current!.querySelectorAll<HTMLButtonElement>(
                          ".service-row",
                        );
                      const indices: Record<string, number> = {
                        ArrowDown: (i + 1) % buttons.length,
                        ArrowUp: (i + buttons.length - 1) % buttons.length,
                        Home: 0,
                        End: buttons.length - 1,
                      };
                      if (Object.hasOwn(indices, e.key)) {
                        e.preventDefault();
                        buttons[indices[e.key]].focus();
                      }
                    }}
                    onClick={(e) => {
                      setActive(i);
                      if (!mobile) {
                        setDrawer(item);
                        return;
                      }
                      target.current = isOpen ? null : e.currentTarget;
                      if (!visited.has(i)) setVisited(new Set(visited).add(i));
                      setExpanded(isOpen ? null : i);
                    }}
                  >
                    <span className="service-index" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="service-name">{item.name}</span>
                    {mobile ? <Plus /> : <ArrowUpRight />}
                  </button>
                  {mobile && (
                    <motion.div
                      id={"details-" + item.id}
                      inert={!isOpen}
                      className="fold"
                      initial={false}
                      animate={{
                        height: isOpen ? "auto" : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{
                        duration: reduced ? 0 : 0.4,
                        ease: [0.32, 0.04, 0.2, 1],
                      }}
                      onUpdate={keepVisible}
                      onAnimationComplete={() => {
                        if (isOpen) {
                          requestAnimationFrame(() => {
                            if (target.current?.id !== "row-" + item.id) return;
                            keepVisible();
                            const heading = target.current;
                            target.current = null;
                            if (
                              heading.getBoundingClientRect().top >
                              innerHeight * 0.55
                            ) {
                              heading.scrollIntoView({
                                block: "start",
                                behavior: reduced ? "instant" : "smooth",
                              });
                            }
                          });
                        }
                      }}
                    >
                      {visited.has(i) && (
                        <Suspense fallback={null}>
                          <ServiceDetails
                            service={item}
                            onBook={onBook}
                            inline
                          />
                        </Suspense>
                      )}
                    </motion.div>
                  )}
                </motion.li>
              );
            })}
          </ol>
          {!mobile && <Preview service={services[active]} />}
        </div>
      </div>
      {drawer && (
        <Suspense fallback={null}>
          <ServiceDrawer
            service={drawer}
            onBook={onBook}
            onClose={() => setDrawer(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
