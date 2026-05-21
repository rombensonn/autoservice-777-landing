import Image from "next/image";
import { CalendarClock, MapPin, Phone, ShieldCheck, Star, Wrench } from "lucide-react";
import { business } from "@/data/business";
import { LeadForm } from "./LeadForm";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-graphite-950 text-white">
      <Image
        src={`${assetBasePath}/images/realistic-workshop-hero.jpg`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,13,18,0.98)_0%,rgba(9,13,18,0.88)_34%,rgba(9,13,18,0.56)_63%,rgba(9,13,18,0.28)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(242,169,27,0.16),transparent_24%),linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[length:auto,32px_32px,32px_32px]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-3 caution-strip opacity-85"
        aria-hidden="true"
      />
      <div className="container-page relative grid min-h-[calc(100dvh-var(--header-height))] gap-10 py-10 lg:grid-cols-[1.02fr_0.78fr] lg:items-center lg:py-14">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 border border-signal-400/35 bg-signal-400/10 px-4 py-2 text-sm font-black text-signal-400 clip-corner">
            <MapPin size={17} aria-hidden="true" />
            Локальный автосервис в Видном
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-[1.02] text-white sm:text-5xl lg:text-6xl">
            Автосервис 777 в Видном — ремонт авто без лишних накруток
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/80">
            Проводим диагностику, обслуживание, ремонт подвески, ГРМ, сцепления, двигателя,
            электрики и кузовных элементов. Работаем ежедневно с 09:00 до 22:00. Запишитесь заранее
            — мастер подскажет, с чего начать и сколько может стоить ремонт.
          </p>

          <div className="mt-8 grid gap-0 overflow-hidden border border-white/[0.14] sm:grid-cols-3">
            <div className="bg-white/[0.055] p-4 sm:border-r sm:border-white/[0.14]">
              <div className="mono-label mb-2 text-white/[0.45]">Рейтинг</div>
              <div className="flex items-center gap-2 text-signal-400">
                <Star size={19} fill="currentColor" aria-hidden="true" />
                <span className="text-3xl font-black">{business.rating}</span>
              </div>
              <p className="mt-1 text-sm text-white/70">
                {business.ratingCount} оценка, {business.reviewCount} отзыва
              </p>
            </div>
            <div className="bg-white/[0.055] p-4 sm:border-r sm:border-white/[0.14]">
              <div className="mono-label mb-2 text-white/[0.45]">Смена</div>
              <CalendarClock className="mb-2 text-signal-400" size={22} aria-hidden="true" />
              <p className="text-sm font-bold">{business.workingHoursShort}</p>
            </div>
            <div className="bg-white/[0.055] p-4">
              <div className="mono-label mb-2 text-white/[0.45]">Адрес</div>
              <MapPin className="mb-2 text-signal-400" size={22} aria-hidden="true" />
              <p className="text-sm font-bold">{business.shortAddress}</p>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#hero-form"
              data-goal="hero_cta"
              className="cta-gradient inline-flex min-h-12 items-center justify-center gap-2 rounded-button px-6 text-base font-black text-graphite-950 shadow-[0_9px_0_rgba(154,67,25,0.32)] transition hover:translate-y-[-1px]"
            >
              <Wrench size={20} aria-hidden="true" />
              Записаться на ремонт
            </a>
            <a
              href={business.phoneHref}
              data-goal="phone_click"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button border border-white/[0.18] bg-white/[0.04] px-6 text-base font-bold text-white transition hover:border-signal-400 hover:text-signal-400"
            >
              <Phone size={20} aria-hidden="true" />
              Позвонить мастеру
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {business.trustFacts.map((fact) => (
              <div
                key={fact}
                className="flex items-center gap-3 border-l-2 border-signal-500/70 pl-3 text-sm font-bold text-white/80"
              >
                <ShieldCheck className="shrink-0 text-signal-400" size={18} aria-hidden="true" />
                {fact}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 lg:pt-24">
          <div className="dark-panel p-5">
            <div className="mb-4 h-2 w-32 caution-strip" aria-hidden="true" />
            <p className="mono-label text-signal-400">Запись перед приездом</p>
            <p className="mt-3 text-sm leading-6 text-white/72">
              Перед визитом лучше позвонить: мастер подскажет, как удобнее подъехать, и согласует
              время осмотра без лишнего ожидания.
            </p>
          </div>

          <LeadForm
            id="hero-form"
            compact
            formPage="Hero / мини-форма"
            title="Записаться заранее"
            description="Оставьте телефон, марку авто и удобное время. Перед приездом лучше согласовать запись."
            buttonLabel="Записаться"
            fields={["car"]}
          />
        </div>
      </div>
    </section>
  );
}
