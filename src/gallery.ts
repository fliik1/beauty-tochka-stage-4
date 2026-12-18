// Пути относительно public. Для временного снимка добавьте demo: true.
export const gallery: {
  src: string;
  alt: string;
  demo?: boolean;
  position?: string;
}[] = [
  {
    src: "/salon/station.webp",
    alt: "Кресло и зеркало в зоне парикмахерских услуг",
    position: "center 55%",
  },
  { src: "/services/manicure.webp", alt: "Маникюр с голубыми акцентами" },
  { src: "/salon/waves.webp", alt: "Вечерняя укладка с крупными локонами" },
  { src: "/services/lashes.webp", alt: "Наращивание ресниц крупным планом" },
  { src: "/salon/lounge-1080.webp", alt: "Зелёные кресла в зоне отдыха" },
  {
    src: "/services/brows.webp",
    alt: "Оформление бровей",
    position: "center 40%",
  },
  { src: "/salon/flowers.webp", alt: "Цветы и фирменные материалы салона" },
];
