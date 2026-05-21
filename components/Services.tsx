import Image from "next/image";
import {
  BatteryCharging,
  CarFront,
  Cpu,
  Gauge,
  Paintbrush,
  Settings,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { additionalServices, services } from "@/data/services";
import { AnimatedSection } from "./AnimatedSection";
import { LeadForm } from "./LeadForm";

const icons = [Cpu, Gauge, CarFront, Settings, Wrench, ShieldCheck, BatteryCharging, Paintbrush];
const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Services() {
  return (
    <AnimatedSection id="services" className="workshop-floor py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-kicker">С чем поможем</p>
            <h2 className="mt-3 text-3xl font-black text-graphite-950 sm:text-4xl">
              Работы, которые чаще всего попадают в заказ-наряд
            </h2>
          </div>
          <p className="mt-4 text-lg leading-8 text-graphite-600">
            Сначала разбираемся в причине неисправности, затем согласуем объём работ и цену. Ниже —
            популярные направления, с которыми чаще всего обращаются владельцы автомобилей.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = icons[index] || Wrench;

            return (
              <article
                key={service.title}
                className="industrial-panel group overflow-hidden p-0 transition hover:-translate-y-1 hover:border-signal-500"
              >
                <div className="flex items-center justify-between border-b border-graphite-200 bg-graphite-950 px-4 py-3 text-white">
                  <span className="mono-label text-white/[0.56]">
                    Пост {String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon className="text-signal-400" size={22} aria-hidden="true" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black text-graphite-950">{service.title}</h3>
                  <p className="mt-3 min-h-24 text-sm leading-6 text-graphite-600">
                    {service.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-graphite-200 pt-4">
                    <span className="mono-label text-graphite-500">Ориентир</span>
                    <span className="bg-signal-100 px-3 py-1 text-lg font-black text-graphite-950">
                      {service.price}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <details className="industrial-panel mt-8 p-5">
          <summary className="cursor-pointer text-base font-black text-graphite-950">
            Также выполняем
          </summary>
          <div className="mt-4 flex flex-wrap gap-2">
            {additionalServices.map((service) => (
              <span
                key={service}
                className="border border-graphite-300 bg-white px-3 py-2 text-sm font-bold text-graphite-700"
              >
                {service}
              </span>
            ))}
          </div>
        </details>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="dark-panel overflow-hidden text-white">
            <div className="image-frame border-0">
              <Image
                src={`${assetBasePath}/images/service-phone-photo.png`}
                alt="Мастер осматривает тормозной узел автомобиля на подъемнике"
                width={1586}
                height={992}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="mb-4 h-2 w-28 caution-strip" aria-hidden="true" />
              <h3 className="text-2xl font-black">Не знаете, с чего начать?</h3>
              <p className="mt-3 leading-7 text-white/75">
                Опишите симптомы: стук, ошибка на панели, течь, вибрация, запах, проблемы с запуском
                или коробкой. Мастер подскажет, нужна ли диагностика и как удобнее приехать.
              </p>
            </div>
          </div>
          <LeadForm
            id="cost-form"
            formPage="После блока услуг / уточнение стоимости"
            title="Уточнить стоимость по моей машине"
            description="Цены зависят от марки, состояния узлов и сложности доступа. До ремонта объём работ согласуется."
            buttonLabel="Уточнить стоимость"
            fields={["car", "problem", "preferredTime"]}
          />
        </div>
      </div>
    </AnimatedSection>
  );
}
