import { useState } from "react";
import { priceData } from "./priceData";
import { masters } from "./masters";
import { ChevronDown } from "lucide-react";

const groups: Record<string, string[]> = {
  manicure: ["Маникюр"],
  pedicure: ["Педикюр"],
  podology: ["Подология"],
  laser: ["Лазерная эпиляция женская", "Лазерная эпиляция мужская"],
  depilation: ["Депиляция женская", "Депиляция мужская"],
  lashes: ["Наращивание ресниц"],
  brows: ["Оформление бровей"],
  "lash-styling": ["Оформление ресниц"],
  permanent: ["Перманентный макияж"],
  skincare: ["Косметология"],
  massage: ["Массаж тела", "Массаж лица"],
  hair: ["Парикмахерские услуги", "Макияж и укладки"],
};
const format = (value: number) =>
  value === 0
    ? "Бесплатно"
    : String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
function PriceRow({
  name,
  prices,
}: {
  name: string;
  prices: Record<string, number | boolean>;
}) {
  const values = Object.values(prices).filter(
    (value): value is number => typeof value === "number",
  );
  const startsAt = prices.from === true;
  if (!values.length)
    return (
      <div className="rate-line">
        <span>{name}</span>
      </div>
    );
  const low = Math.min(...values),
    high = Math.max(...values);
  if (low === high)
    return (
      <div className="rate-line">
        <span>{name}</span>
        <strong>{startsAt ? "от " : ""}{format(low)}</strong>
      </div>
    );
  return (
    <details className="rate-options">
      <summary className="rate-line">
        <span>{name}</span>
        <strong>
          {format(low)} – {format(high)} <ChevronDown size={16} />
        </strong>
      </summary>
      {masters
        .filter((m) => typeof prices[m.id] === "number")
        .map((m) => (
          <div className="rate-line" key={m.id}>
            <span>{m.name}</span>
            <strong>{format(prices[m.id] as number)}</strong>
          </div>
        ))}
    </details>
  );
}
export function PriceList({
  service,
  master,
}: {
  service?: string;
  master?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Record<string, string>>({});
  const sections = (service ? (groups[service] ?? []) : Object.keys(priceData))
    .map((title) => ({
      title,
      items: Object.entries(priceData[title]).filter(
        ([, prices]) => !master || master in prices,
      ),
    }))
    .filter((s) => s.items.length);
  const hasCategoryTabs = service === "laser" || service === "depilation";
  const defaultCategory = service === "depilation"
    ? "Депиляция женская"
    : "Лазерная эпиляция женская";
  const activeCategory = service ? selectedCategory[service] ?? defaultCategory : defaultCategory;
  const visibleSections = hasCategoryTabs
    ? sections.filter(({ title }) => title === activeCategory)
    : sections;
  const total = visibleSections.reduce((n, s) => n + s.items.length, 0);
  if (!total) return null;
  let offset = 0;
  return (
    <div className="rates">
      <h3>Услуги и цены</h3>
      {hasCategoryTabs && (
        <div className="rates-tabs" aria-label={service === "depilation" ? "Категория депиляции" : "Категория лазерной эпиляции"}>
          {sections.map(({ title }) => (
            <button
              key={title}
              type="button"
              aria-pressed={activeCategory === title}
              onClick={() => {
                if (service) setSelectedCategory((current) => ({ ...current, [service]: title }));
                setExpanded(false);
              }}
            >
              {title.replace(/^(Лазерная эпиляция|Депиляция) /, "")}
            </button>
          ))}
        </div>
      )}
      {visibleSections.map(({ title, items }) => {
        const visible = expanded
          ? items
          : items.slice(0, Math.max(0, 4 - offset));
        offset += items.length;
        return (
          visible.length > 0 && (
            <div key={title}>
              {!hasCategoryTabs && sections.length > 1 && <h4>{title}</h4>}
              {visible.map(([name, prices]) => (
                <PriceRow
                  key={name}
                  name={name}
                  prices={master ? { [master]: prices[master] } : prices}
                />
              ))}
            </div>
          )
        );
      })}
      {total > 4 && (
        <button
          type="button"
          className="rates-more"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Свернуть прайс" : "Посмотреть все услуги"}
          <ChevronDown size={17} />
        </button>
      )}
    </div>
  );
}
