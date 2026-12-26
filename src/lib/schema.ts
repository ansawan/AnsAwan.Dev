import { faq, profile, projects, services, site, socials } from "@/data/content";
import { BOOK_BUY_URL, BOOK_PRICE, book, bookImages, bookOnSale, bookPrice } from "@/data/book";
import { ogImage } from "./seo";

/** JSON-LD. Only describes what the pages actually show. */
const personId = `${site.url}/#person`;
const orgId = `${site.url}/#organization`;
const sameAs = [socials.linkedin, socials.github, socials.x, socials.instagram, socials.threads];

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      jobTitle: profile.role,
      email: profile.email,
      telephone: profile.phone,
      url: site.url,
      address: { "@type": "PostalAddress", addressCountry: profile.location },
      nationality: { "@type": "Country", name: profile.origin },
      ...(profile.photo ? { image: `${site.url}${profile.photo}` } : {}),
      sameAs,
      knowsAbout: site.keywords,
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      alternateName: "AnsAwan.dev",
      url: site.url,
      description: site.description,
      logo: `${site.url}/logo/apple-touch-icon.png`,
      image: ogImage.url,
      email: profile.email,
      telephone: profile.phone,
      address: { "@type": "PostalAddress", addressCountry: profile.location },
      areaServed: "Worldwide",
      founder: { "@id": personId },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: profile.email,
        telephone: profile.phone,
        url: `${site.url}/contact/`,
      },
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": orgId },
      inLanguage: "en",
    },
  ],
};

export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ...services.packages.map((s) => ({
      "@type": "Service",
      "@id": `${site.url}/services/#${s.id}`,
      name: s.title,
      description: s.description,
      url: `${site.url}/services/#${s.id}`,
      provider: { "@id": orgId },
      areaServed: "Worldwide",
    })),
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export function projectSchema(p: (typeof projects)[number]) {
  const url = `${site.url}/projects/${p.slug}/`;
  const crumbs = [
    ["Home", `${site.url}/`],
    ["Projects", `${site.url}/projects/`],
    [p.title, url],
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: p.title,
        description: p.hook,
        url,
        keywords: p.tags.join(", "),
        author: { "@id": personId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
    ],
  };
}

/** The book. `offers` only appears once the buy link and the price are real. */
export const bookSchema = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: book.title,
  alternativeHeadline: book.subtitle,
  description: book.seo.description,
  author: { "@type": "Person", name: profile.name, url: site.url },
  publisher: { "@type": "Organization", name: book.publisher, url: site.url },
  bookEdition: book.edition,
  bookFormat: "https://schema.org/EBook",
  numberOfPages: book.pages,
  inLanguage: "en",
  image: `${site.url}${bookImages.coverPng}`,
  url: `${site.url}/book/`,
  datePublished: book.datePublished,
  ...(bookOnSale && bookPrice
    ? {
        offers: {
          "@type": "Offer",
          price: BOOK_PRICE.replace(/[^0-9.]/g, ""),
          priceCurrency: "USD",
          url: BOOK_BUY_URL,
          availability: "https://schema.org/InStock",
        },
      }
    : {}),
};
