import { ArrowUp, ArrowUpRight } from "lucide-react";
import { siteConfig, anchors, links } from "./siteConfig";
import { contacts, phoneLink } from "./contacts";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <a href="#top" className="logo">
            {siteConfig.name}
            <span>.</span>
          </a>
          <nav aria-label="Разделы сайта">
            {links.map((link) => (
              <a key={link} href={anchors[link]}>
                {link}
              </a>
            ))}
          </nav>
          <address>
            <p>
              {contacts.city},<br />
              {contacts.address}
            </p>
            <a href={phoneLink}>{contacts.phone}</a>
            <a href={siteConfig.vk} target="_blank" rel="noreferrer">
              ВКонтакте <ArrowUpRight size={16} />
            </a>
            <a href={siteConfig.telegram} target="_blank" rel="noreferrer">
              Telegram <ArrowUpRight size={16} />
            </a>
          </address>
        </div>
        <div className="footer-bottom">
          <small>© {siteConfig.name} 2026</small>
          <a href="#top">
            Наверх <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
