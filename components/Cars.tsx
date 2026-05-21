import { Car } from "lucide-react";
import { carBrands } from "@/data/services";
import { AnimatedSection } from "./AnimatedSection";

export function Cars() {
  return (
    <AnimatedSection className="industrial-field py-16 text-white sm:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <div className="flex h-12 w-12 items-center justify-center rounded-button bg-signal-500 text-graphite-950">
            <Car size={24} aria-hidden="true" />
          </div>
          <h2 className="mt-5 text-3xl font-black sm:text-4xl">Для каких автомобилей</h2>
          <p className="mt-4 text-lg leading-8 text-white/75">
            Обслуживаем легковые, отечественные, европейские, японские, корейские и китайские
            автомобили. Конкретную возможность ремонта лучше уточнить по телефону — мастер
            сориентирует по марке, неисправности и наличию инструмента.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {carBrands.map((brand) => (
            <span
              key={brand}
              className="border border-white/[0.16] bg-white/[0.06] px-3 py-2 text-sm font-bold text-white transition hover:border-signal-400"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
