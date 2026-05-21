import {
  CalendarClock,
  CreditCard,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { business } from "@/data/business";
import { AnimatedSection } from "./AnimatedSection";
import { LeadForm } from "./LeadForm";

export function Contacts() {
  return (
    <AnimatedSection id="contacts" className="industrial-field py-16 text-white sm:py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="section-kicker on-dark">Контакты</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">Автосервис 777</h2>
          <p className="mt-4 text-lg leading-8 text-white/75">
            Запишитесь заранее: так мастер сможет принять автомобиль без лишнего ожидания и
            сориентировать по работам до приезда.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="grid gap-5">
            <div className="dark-panel p-6">
              <div className="mb-5 h-2 w-36 caution-strip" aria-hidden="true" />
              <div className="grid gap-4">
                <ContactLine icon={MapPin} label="Адрес" value={business.address} />
                <ContactLine
                  icon={Phone}
                  label="Телефон"
                  value={business.phone}
                  href={business.phoneHref}
                  goal="phone_click"
                />
                <ContactLine icon={CalendarClock} label="График" value={business.workingHours} />
                <ContactLine
                  icon={CreditCard}
                  label="Оплата"
                  value="Наличные, карта, банковский перевод"
                />
                <ContactLine
                  icon={ShieldCheck}
                  label="Условия"
                  value="Предварительная запись, гарантия, запчасти под заказ"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={business.phoneHref}
                  data-goal="phone_click"
                  className="cta-gradient inline-flex min-h-12 items-center justify-center gap-2 rounded-button px-5 font-black text-graphite-950"
                >
                  <Phone size={19} aria-hidden="true" />
                  Позвонить
                </a>
                <a
                  href={business.routeUrl}
                  data-goal="route_click"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button border border-white/[0.16] bg-white/[0.04] px-5 font-bold text-white transition hover:border-signal-400 hover:text-signal-400"
                >
                  <Navigation size={19} aria-hidden="true" />
                  Построить маршрут
                </a>
                <a
                  href="#final-form"
                  data-goal="cta_contacts"
                  className="inline-flex min-h-12 items-center justify-center rounded-button border border-white/[0.16] bg-white/[0.04] px-5 font-bold text-white transition hover:border-signal-400 hover:text-signal-400"
                >
                  Оставить заявку
                </a>
              </div>
            </div>

          </div>

          <LeadForm
            id="final-form"
            formPage="Контакты / финальная форма"
            title="Оставить заявку"
            description="Опишите услугу или проблему. Точную стоимость мастер согласует после диагностики и осмотра автомобиля."
            buttonLabel="Отправить заявку"
            fields={["service", "problem"]}
            problemLabel="Комментарий"
          />
        </div>
      </div>
    </AnimatedSection>
  );
}

function ContactLine({
  icon: Icon,
  label,
  value,
  href,
  goal,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  goal?: string;
}) {
  const content = (
    <>
      <Icon className="mt-1 shrink-0 text-signal-400" size={22} aria-hidden="true" />
      <span>
        <span className="mono-label block text-white/50">{label}</span>
        <span className="mt-1 block text-lg font-bold text-white">{value}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        data-goal={goal}
        className="flex gap-3 rounded-button p-2 transition hover:bg-white/[0.06]"
      >
        {content}
      </a>
    );
  }

  return <div className="flex gap-3 p-2">{content}</div>;
}
