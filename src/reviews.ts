import { siteConfig } from "./siteConfig";
// Дословные фрагменты из https://yandex.ru/maps-reviews-widget/45970058290?comments
// Даты оставлены в формате источника, без предположений о годе.
type Review = {
  name: string;
  date: string;
  text: string;
  rating?: number;
  source?: string;
  url?: string;
};
export const reviewSource = { name: "Яндекс Карты", url: siteConfig.reviews };
export const reviews: Review[] = [
  {
    name: "Дарья Осипова",
    date: "22 июня",
    text: "Я очень довольна качеством работы и аккуратностью мастера",
    rating: 5,
  },
  {
    name: "Таисия Бердюгина",
    date: "8 сентября",
    text: "Идеально подобранный объём и изгиб",
    rating: 5,
  },
  {
    name: "Ольга М.",
    date: "17 июля",
    text: "Любуюсь маникюром, спасибо, Настя!!!",
    rating: 5,
  },
  {
    name: "olga barinova",
    date: "16 ноября 2025",
    text: "Мне очень понравилась обстановка, очень уютно",
    rating: 5,
  },
];
