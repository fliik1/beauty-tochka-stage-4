export const categories = {
  all: "Все мастера",
  nails: "Ногтевой сервис",
  podology: "Подология",
  hair: "Волосы",
  eyes: "Брови и ресницы",
  skincare: "Косметология",
  removal: "Эпиляция и депиляция",
  massage: "Массаж",
  permanent: "Перманентный макияж",
  makeup: "Макияж",
} as const;
export type Category = keyof typeof categories;
const directions = {
  manicure: ["nails", "Маникюр"],
  pedicure: ["nails", "Педикюр"],
  podology: ["podology", "Подология"],
  hair: ["hair", "Парикмахерские услуги"],
  lashes: ["eyes", "Наращивание ресниц"],
  brows: ["eyes", "Оформление бровей"],
  "lash-styling": ["eyes", "Оформление ресниц"],
  skincare: ["skincare", "Косметология"],
  laser: ["removal", "Лазерная эпиляция"],
  depilation: ["removal", "Депиляция"],
  massage: ["massage", "Массаж"],
  permanent: ["permanent", "Перманентный макияж"],
  makeup: ["makeup", "Макияж"],
} as const;
type Profile = {
  id: string;
  name: string;
  role: string;
  directions: (keyof typeof directions)[];
  admin?: boolean;
  description?: string;
  experience?: string;
  works?: { src: string; alt: string }[];
  noPhoto?: boolean;
};
// Публичные карточки и перечни услуг https://dikidi.ru/1136447. ID совпадает с DIKIDI.
const profiles: Profile[] = [
  {
    id: "3715410",
    name: "Татьяна Корниенко",
    role: "Мастер лазерной эпиляции, массажист",
    directions: ["laser", "massage"],
  },
  {
    id: "3813560",
    name: "Ольга Васильева",
    role: "Топ-мастер маникюра/педикюра",
    directions: ["manicure", "pedicure"],
  },
  {
    id: "3884427",
    name: "Екатерина Балашова",
    role: "Лэшмейкер",
    directions: ["lashes"],
  },
  {
    id: "3944984",
    name: "Елена Говорухина",
    role: "Мастер депиляции и лазерной эпиляции",
    directions: ["depilation", "laser"],
  },
  {
    id: "3971917",
    name: "Анна Самбор",
    role: "Массажист",
    directions: ["massage"],
  },
  {
    id: "4036383",
    name: "Арина Шулаева",
    role: "Топ-мастер маникюра/педикюра",
    directions: ["manicure", "pedicure"],
  },
  {
    id: "4077040",
    name: "Елена Шеддад",
    role: "Про-мастер маникюра/педикюра",
    directions: ["manicure", "pedicure"],
  },
  {
    id: "4195947",
    name: "Анастасия Логинова",
    role: "Топ-лэшмейкер",
    directions: ["lashes"],
  },
  {
    id: "4199657",
    name: "Кристина Ремизова",
    role: "Мастер маникюра/педикюра",
    directions: ["manicure", "pedicure"],
  },
  {
    id: "4199678",
    name: "Вероника Майер",
    role: "Топ-мастер маникюра/педикюра",
    directions: ["manicure", "pedicure"],
  },
  {
    id: "4344750",
    name: "Виолетта Раскина",
    role: "Подолог",
    directions: ["pedicure", "podology"],
  },
  {
    id: "4396737",
    name: "Ольга Храпутина",
    role: "Косметолог, массажист",
    directions: ["skincare", "massage"],
  },
  {
    id: "4458478",
    name: "Дмитрий Димитрюк",
    role: "Массажист",
    directions: ["massage"],
  },
  {
    id: "4464498",
    name: "Надежда Екимова",
    role: "Визажист",
    directions: ["makeup"],
    admin: true,
  },
  {
    id: "4466253",
    name: "Виктория Вяткина",
    role: "Парикмахер, бровист, мастер реконструкции волос",
    directions: ["hair", "brows"],
  },
  {
    id: "4487695",
    name: "Яна Габерт",
    role: "Мастер маникюра",
    directions: ["manicure"],
  },
  {
    id: "4490923",
    name: "Яна Абрамова",
    role: "Топ-мастер педикюра, подолог",
    directions: ["pedicure", "podology"],
  },
  {
    id: "4498394",
    name: "Илона Чалова",
    role: "Бровист, ламимейкер, мастер ПМ",
    directions: ["permanent", "brows", "lash-styling"],
  },
  {
    id: "4579025",
    name: "Александра Курасова",
    role: "Про-лэшмейкер",
    directions: ["lashes"],
  },
  {
    id: "4609150",
    name: "Игорь Кудаев",
    role: "Массажист",
    directions: ["massage"],
    admin: true,
  },
  {
    id: "4611972",
    name: "Алёна Козлова",
    role: "Топ-мастер маникюра/педикюра",
    directions: ["manicure", "pedicure"],
  },
  {
    id: "4625619",
    name: "Елена Гуменюк",
    role: "Косметолог, мастер лазерной эпиляции",
    directions: ["skincare", "laser"],
  },
  {
    id: "4691553",
    name: "Айгюль Середа",
    role: "Топ-парикмахер, колорист",
    directions: ["hair"],
  },
  {
    id: "ekaterina-kolbus",
    name: "Екатерина Колбус",
    role: "Топ-мастер ПМ",
    directions: ["permanent"],
  },
];
export const masters = profiles.map((profile) => ({
  ...profile,
  categories: profile.directions.map((d) => directions[d][0]),
  services: profile.directions.map((d) => directions[d][1]),
}));
export type Master = (typeof masters)[number];
export function forService(id: string) {
  return masters.filter((m) => m.directions.some((d) => d === id));
}
export function portrait(id: string) {
  const base = import.meta.env.BASE_URL;
  return {
    src: `${base}salon/${id}-720.webp`,
    srcSet: `${base}salon/${id}-360.webp 360w, ${base}salon/${id}-720.webp 720w`,
    width: 720,
    height: 960,
  };
}
