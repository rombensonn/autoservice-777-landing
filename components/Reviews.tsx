import { ExternalLink, Star } from "lucide-react";
import { business } from "@/data/business";
import { reviews } from "@/data/reviews";
import { AnimatedSection } from "./AnimatedSection";

export function Reviews() {
  const hasYandexUrl = business.yandexMapsUrl !== "YANDEX_MAPS_URL_HERE";

  return (
    <AnimatedSection id="reviews" className="plate-section py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-kicker">Отзывы</p>
            <h2 className="mt-3 text-3xl font-black text-graphite-950 sm:text-4xl">
              Люди возвращаются и советуют сервис знакомым
            </h2>
            <p className="mt-4 text-lg leading-8 text-graphite-600">
              Ниже — кратко отредактированные для читаемости отзывы без изменения смысла.
            </p>
          </div>

          <div className="industrial-panel p-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-signal-600">
                <Star size={25} fill="currentColor" aria-hidden="true" />
                <span className="font-mono text-4xl font-black text-graphite-950">
                  {business.rating}
                </span>
              </div>
              <div>
                <p className="font-bold text-graphite-950">
                  {business.ratingCount} оценка, {business.reviewCount} отзыва
                </p>
                <p className="text-sm text-graphite-600">
                  По данным карточки организации на Яндекс Картах.
                </p>
              </div>
            </div>
            {hasYandexUrl ? (
              <a
                href={business.yandexMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-button border border-graphite-300 px-4 font-bold text-graphite-950 transition hover:border-signal-500"
              >
                Смотреть отзывы на Яндекс Картах
                <ExternalLink size={18} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {reviews.map((review) => (
            <article key={review.name} className="industrial-panel p-5">
              <div className="flex gap-1 text-signal-600" aria-label="Оценка 5 из 5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 leading-7 text-graphite-700">«{review.text}»</p>
              <p className="mono-label mt-5 text-graphite-950">{review.name}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
