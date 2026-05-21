import { MapPinned, PhoneCall } from "lucide-react";
import { business } from "@/data/business";
import { AnimatedSection } from "./AnimatedSection";

const checklist = [
  "Назовите марку и модель автомобиля",
  "Кратко опишите проблему",
  "Уточните, можно ли подъехать сегодня",
  "Согласуйте примерное время диагностики",
] as const;

export function BeforeVisit() {
  return (
    <AnimatedSection className="workshop-floor py-16 sm:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="section-kicker">Перед приездом</p>
          <h2 className="mt-3 text-3xl font-black text-graphite-950 sm:text-4xl">
            Перед приездом лучше позвонить
          </h2>
          <p className="mt-4 text-lg leading-8 text-graphite-700">
            Сервис находится в Видном на проспекте Ленинского Комсомола. Перед визитом лучше заранее
            позвонить: мастер подскажет, как удобнее подъехать, сориентирует по загруженности и
            согласует время осмотра.
          </p>
          <a
            href={business.phoneHref}
            data-goal="phone_click"
            className="cta-gradient mt-6 inline-flex min-h-12 items-center gap-2 rounded-button px-6 text-base font-black text-graphite-950 shadow-[0_8px_0_rgba(154,67,25,0.22)] transition hover:translate-y-[-1px]"
          >
            <PhoneCall size={20} aria-hidden="true" />
            Позвонить и согласовать время
          </a>
        </div>

        <div className="industrial-panel p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-button bg-graphite-950 text-signal-400">
              <MapPinned size={24} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-black text-graphite-950">Что сказать по телефону</h3>
          </div>
          <ul className="mt-5 space-y-3">
            {checklist.map((item) => (
              <li key={item} className="flex gap-3 text-graphite-700">
                <span className="mt-2 h-2 w-6 shrink-0 bg-signal-500" aria-hidden="true" />
                <span className="leading-7">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AnimatedSection>
  );
}
