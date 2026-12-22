import { PriceList } from "./PriceList";
import { createPortal } from "react-dom";
import { phoneLink } from "./contacts";
import { siteConfig } from "./siteConfig";
import { Button } from "./Button";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "./motionPreference";
import { X } from "lucide-react";
import { portrait, type Master } from "./masters";

export function MasterModal({
  master,
  onClose,
}: {
  master: Master;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return createPortal(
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
        {master.noPhoto ? (
          <div className="profile-photo profile-no-photo">Фото скоро появится</div>
        ) : (
          <img
            className="profile-photo"
            {...portrait(master.id)}
            sizes="(max-width:680px) 90vw, 400px"
            alt={master.name}
          />
        )}
        <div className="profile-copy">
          <h2 id="master-title">{master.name}</h2>
          <p className="master-role">{master.role}</p>
          {master.description && <p>{master.description}</p>}
          {master.experience && <p>Стаж — {master.experience}</p>}
          <PriceList master={master.id} />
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
          {master.admin || !/^\d+$/.test(master.id) ? (
            <Button href={phoneLink}>Через администратора</Button>
          ) : (
            <Button external href={siteConfig.masterBooking + master.id}>
              Записаться к мастеру
            </Button>
          )}
        </div>
      </div>
    </motion.dialog>,
    document.body,
  );
}
