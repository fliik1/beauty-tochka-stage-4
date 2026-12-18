// Адрес и телефон — VK салона. График — https://dikidi.net/1136447
export const contacts = {
  city: "Великий Новгород",
  address: "Старорусский бульвар, 31",
  hours: "Ежедневно с 09:00 до 21:00",
  phone: "+7 (911) 040-00-56",
  coordinates: [58.507652, 31.234512],
};
export const phoneLink = "tel:" + contacts.phone.replace(/[^+0-9]/g, "");
const [lat, lon] = contacts.coordinates;
export const mapLink =
  "https://yandex.ru/map-widget/v1/org/beauty_tochka/45970058290/?ll=" +
  lon +
  "%2C" +
  lat +
  "&z=16";
export const routeLink = "https://yandex.ru/maps/?rtext=~" + lat + "%2C" + lon;
