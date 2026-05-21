import { Calculator } from "lucide-react";
import { priceRows } from "@/data/services";
import { AnimatedSection } from "./AnimatedSection";

export function Prices() {
  return (
    <AnimatedSection id="prices" className="plate-section py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="section-kicker">Цены на популярные работы</p>
            <h2 className="mt-3 text-3xl font-black text-graphite-950 sm:text-4xl">
              Прайс как техническая табличка, без мелкого шрифта
            </h2>
            <p className="mt-4 text-lg leading-8 text-graphite-600">
              Цены указаны ориентировочно. Точная стоимость зависит от марки автомобиля, состояния
              узлов, сложности доступа и необходимости дополнительных работ. Перед ремонтом мастер
              согласует объём и стоимость.
            </p>
            <a
              href="#cost-form"
              data-goal="cta_price"
              className="cta-gradient mt-6 inline-flex min-h-12 items-center gap-2 rounded-button px-6 text-base font-black text-graphite-950 shadow-[0_8px_0_rgba(154,67,25,0.22)] transition hover:translate-y-[-1px]"
            >
              <Calculator size={20} aria-hidden="true" />
              Уточнить стоимость по моей машине
            </a>
          </div>

          <div className="overflow-hidden border border-graphite-950 bg-[#fbfaf7] shadow-industrial">
            <div className="grid grid-cols-[1fr_auto] bg-graphite-950 px-5 py-4 mono-label text-white">
              <span>Работа</span>
              <span>Цена</span>
            </div>
            {priceRows.map((row) => (
              <div
                key={row.service}
                className="grid grid-cols-[1fr_auto] gap-4 border-t border-graphite-300 px-5 py-4 transition hover:bg-signal-50"
              >
                <span className="font-semibold text-graphite-800">{row.service}</span>
                <span className="font-mono font-black text-graphite-950">{row.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
