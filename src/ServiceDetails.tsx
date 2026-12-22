import { PriceList } from "./PriceList";
import { thumbnail } from "./photos";
import { forService, portrait, type Master } from "./masters";
import { MasterModal } from "./MasterModal";
import { Button } from "./Button";
import { X } from "lucide-react";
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
  const [selected, select] = useState<Master | null>(null);
  const staff = forService(service.id);
  return (
    <div className="details">
      {!inline && <h2 id="service-title">{service.name}</h2>}
      <figure>
        <img
          loading={inline ? "lazy" : "eager"}
          src={photoUrl(service)}
          alt={service.alt}
          style={{ objectPosition: service.position }}
          {...thumbnail(photoUrl(service), "(max-width:800px) 90vw, 560px")}
        />
      </figure>
      <div className="details-copy">
        <p>{service.description}</p>
        {staff.length > 0 && (
          <div className="service-staff">
            <h3>Мастера</h3>
            {staff.map((m) => (
              <button
                type="button"
                aria-haspopup="dialog"
                key={m.id}
                onClick={() => select(m)}
              >
                <img {...portrait(m.id)} sizes="48px" alt="" loading="lazy" />
                <span>{m.name}</span>
              </button>
            ))}
          </div>
        )}
        <PriceList service={service.id} />
        <Button onClick={onBook}>Записаться</Button>
        {selected && (
          <MasterModal master={selected} onClose={() => select(null)} />
        )}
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
