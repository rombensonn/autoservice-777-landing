import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { seoKeywords } from "@/data/business";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Автосервис 777 в Видном — диагностика, ТО и ремонт авто",
  description:
    "Автосервис 777 в Видном: компьютерная диагностика, замена масла, ремонт подвески, ГРМ, сцепления, ГБЦ, автоэлектрика и кузовные работы. Рейтинг 5,0, 131 оценка, работаем ежедневно 09:00–22:00.",
  keywords: [...seoKeywords],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    title: "Автосервис 777 в Видном — диагностика, ТО и ремонт авто",
    description:
      "Ремонт и обслуживание автомобилей в Видном без лишних накруток, с объяснением причины поломки и согласованием работ.",
    siteName: "Автосервис 777",
    images: [
      {
        url: "/images/realistic-workshop-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Автосервис 777 в Видном",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Автосервис 777 в Видном — диагностика, ТО и ремонт авто",
    description:
      "Диагностика, ТО и ремонт авто в Видном. Рейтинг 5,0, 131 оценка, ежедневно 09:00–22:00.",
    images: ["/images/realistic-workshop-hero.jpg"],
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <Analytics />
        <Header />
        {children}
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
