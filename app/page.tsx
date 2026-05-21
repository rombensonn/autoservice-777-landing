import { BeforeVisit } from "@/components/BeforeVisit";
import { Cars } from "@/components/Cars";
import { Contacts } from "@/components/Contacts";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { MasterBlock } from "@/components/MasterBlock";
import { Prices } from "@/components/Prices";
import { Process } from "@/components/Process";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { business } from "@/data/business";
import { priceRows, services } from "@/data/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: business.name,
  url: siteUrl,
  telephone: business.displayPhone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "просп. Ленинского Комсомола, 1Е, корп. 1",
    addressLocality: "Видное",
    addressRegion: "Московская область",
    addressCountry: "RU",
  },
  openingHours: "Mo-Su 09:00-22:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.ratingValue,
    ratingCount: business.ratingCount,
    reviewCount: business.reviewCount,
  },
  priceRange: "₽₽",
  areaServed: "Видное, Московская область",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Популярные работы Автосервис 777",
    itemListElement: priceRows.map((row) => ({
      "@type": "Offer",
      name: row.service,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "RUB",
        description: row.price,
      },
    })),
  },
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.description,
    },
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "RUB",
      description: service.price,
    },
  })),
};

export default function Home() {
  return (
    <main className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Services />
      <WhyUs />
      <Prices />
      <Process />
      <MasterBlock />
      <Reviews />
      <Cars />
      <BeforeVisit />
      <FAQ />
      <Contacts />
    </main>
  );
}
