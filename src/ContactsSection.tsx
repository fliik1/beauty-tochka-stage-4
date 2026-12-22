import { Button } from "./Button";
import { ArrowUpRight, Navigation } from "lucide-react";
import { contacts, phoneLink, mapLink, routeLink } from "./contacts";
import { siteConfig } from "./siteConfig";
export function ContactsSection({ onBook }: { onBook: () => void }) {
  return (
    <section
      id="contacts"
      tabIndex={-1}
      aria-labelledby="contacts-title"
      className="closing-section"
    >
      <div className="wrap contact-layout">
        <div>
          <h2 id="contacts-title">
            Будем рады <em>видеть вас</em>
          </h2>
          <address>
            <strong>{siteConfig.name}</strong>
            <p>
              {contacts.city},<br />
              {contacts.address}
            </p>
            <p>{contacts.hours}</p>
            <a href={phoneLink}>{contacts.phone}</a>
            <a href={siteConfig.vk} target="_blank" rel="noreferrer">
              ВКонтакте <ArrowUpRight size={17} />
            </a>
            <a href={siteConfig.telegram} target="_blank" rel="noreferrer">
              Telegram <ArrowUpRight size={17} />
            </a>
          </address>
          <div className="contact-actions">
            <Button onClick={onBook}>Записаться онлайн</Button>
            <Button
              href={routeLink}
              external
              variant="secondary"
              icon={<Navigation />}
            >
              Построить маршрут
            </Button>
          </div>
        </div>
        <iframe
          title={"Яндекс Карты — " + contacts.address}
          src={mapLink}
          loading="lazy"
          allowFullScreen
        />
      </div>
    </section>
  );
}
