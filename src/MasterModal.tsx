import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { ArrowUpRight, X } from "lucide-react";
import { portrait, type Master } from "./masters";

export function MasterModal({
  master,
  onClose,
  onBook,
}: {
  master: Master;
  onClose: () => void;
  onBook: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <motion.dialog
      ref={ref}
      className="master-modal"
      aria-labelledby="master-title"
      data-closing={closing}
      initial={{ opacity: 0, y: reduced ? 0 : 18 }}
      animate={{ opacity: closing ? 0 : 1, y: closing && !reduced ? 12 : 0 }}
      transition={{
        duration: reduced ? 0 : closing ? 0.3 : 0.42,
        ease: "easeOut",
      }}
      onAnimationComplete={() => {
        if (closing) {
          ref.current?.close();
          onClose();
        }
      }}
      onCancel={(e) => {
        e.preventDefault();
        setClosing(true);
      }}
      onClick={(e) => {
        if (e.target === ref.current) setClosing(true);
      }}
    >
      <div className="profile">
        <button
          className="drawer-close"
          aria-label="Закрыть профиль"
          onClick={() => setClosing(true)}
        >
          <X />
        </button>
        <img
          className="profile-photo"
          {...portrait(master.id)}
          sizes="(max-width:680px) 90vw, 400px"
          alt={master.name}
        />
        <div className="profile-copy">
          <h2 id="master-title">{master.name}</h2>
          <p className="master-role">{master.role}</p>
          <p>{master.description}</p>
          {master.experience && <p>Стаж — {master.experience}</p>}
          <h3>Услуги</h3>
          <ul>
            {master.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          {!!master.works?.length && (
            <>
              <h3>Примеры работ</h3>
              <div className="profile-works">
                {master.works.map((work) => (
                  <img key={work.src} {...work} loading="lazy" />
                ))}
              </div>
            </>
          )}
          <button className="btn primary" onClick={onBook}>
            Записаться к мастеру <ArrowUpRight />
          </button>
        </div>
      </div>
    </motion.dialog>
  );
}
