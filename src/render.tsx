import { renderToString, renderToStaticMarkup } from "react-dom/server";
import { App } from "./main";
import { contacts, phoneLink } from "./contacts";
import { siteConfig as site } from "./siteConfig";
import { services } from "./services";
import { seo } from "./seo";

export function render() {
  const { url, title, description } = seo;
  const absolute = (path: string) => new URL(path, url).href;
  const [latitude, longitude] = contacts.coordinates;
  const hours = contacts.hours.match(/Ежедневно с (\d\d:\d\d) до (\d\d:\d\d)/);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: site.name,
    url,
    description,
    telephone: phoneLink.slice(4),
    sameAs: [site.vk],
    address: {
      "@type": "PostalAddress",
      addressLocality: contacts.city,
      streetAddress: contacts.address,
      addressCountry: "RU",
    },
    geo: { "@type": "GeoCoordinates", latitude, longitude },
    openingHours: hours ? "Mo-Su " + hours[1] + "-" + hours[2] : undefined,
    image: [
      site.aboutPhoto,
      "/salon/station.webp",
      "/salon/pedicure-room.webp",
    ].map(absolute),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Услуги",
      itemListElement: services.map(({ name, description }) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          description,
          areaServed: contacts.city,
        },
      })),
    },
  };
  const og = {
    title,
    description,
    url,
    type: "website",
    locale: "ru_RU",
    site_name: site.name,
    image: absolute("/preview.jpg"),
    "image:width": "1200",
    "image:height": "630",
    "image:alt": "BEAUTY ТОЧКА — интерьер салона в Великом Новгороде",
  };
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {Object.entries(og).map(([k, v]) => (
        <meta key={k} property={"og:" + k} content={v} />
      ))}
      <meta name="twitter:card" content="summary_large_image" />
    </>,
  );
  return {
    head:
      head +
      '<script type="application/ld+json">' +
      JSON.stringify(schema).replaceAll("<", "\\u003c") +
      "</script>",
    body: renderToString(<App />),
  };
}
