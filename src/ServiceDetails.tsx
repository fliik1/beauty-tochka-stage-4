import { ArrowUpRight, X } from "lucide-react";
import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { useEffect, useRef, useState } from "react";
import { photoUrl, type Service } from "./services";

type Props = { service: Service; onBook: () => void };

export function ServiceDetails({
  service,
  onBook,
  inline = false,
}: Props & { inline?: boolean }) {
  return (
    <div className="details">
      <figure>
        <img
          src={photoUrl(service)}
          alt={service.alt}
          style={{ objectPosition: service.position }}
          width="1080"
          height="1080"
        />
      </figure>
      <div className="details-copy">
        {!inline && <h2 id="service-title">{service.name}</h2>}
        <p>{service.description}</p>
        {!!service.procedures?.length && (
          <ul aria-label="Процедуры">
            {service.procedures.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <button className="btn primary" onClick={onBook}>
          Записаться <ArrowUpRight />
        </button>
      </div>
    </div>
  );
}

export function ServiceDrawer({
  service,
  onBook,
  onClose,
}: Props & { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <motion.dialog
      ref={dialog}
      className="service-drawer"
      aria-labelledby="service-title"
      data-closing={closing}
      initial={{ x: "100%" }}
      animate={{ x: closing ? "100%" : "0%" }}
      transition={{ duration: reduced ? 0 : 0.46, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (closing) {
          dialog.current?.close();
          onClose();
        }
      }}
      onCancel={(event) => {
        event.preventDefault();
        setClosing(true);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) setClosing(true);
      }}
    >
      <div className="drawer-inner">
        <button
          className="drawer-close"
          aria-label="Закрыть"
          onClick={() => setClosing(true)}
        >
          <X />
        </button>
        <ServiceDetails service={service} onBook={onBook} />
      </div>
    </motion.dialog>
  );
}
