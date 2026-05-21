import Image from "next/image";
import { MessageSquareText } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function MasterBlock() {
  return (
    <AnimatedSection className="workshop-floor py-16 sm:py-20">
      <div className="container-page grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="image-frame shadow-industrial">
          <Image
            src={`${assetBasePath}/images/master-phone-photo.png`}
            alt="Мастер осматривает двигатель автомобиля в сервисном боксе"
            width={1448}
            height={1086}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite-950/90 to-transparent p-5">
            <p className="text-sm font-bold text-white/80">
              Осмотр автомобиля перед согласованием ремонта.
            </p>
          </div>
        </div>

        <div className="industrial-panel p-6">
          <p className="section-kicker">Мастер Валерий</p>
          <h2 className="mt-3 text-3xl font-black text-graphite-950 sm:text-4xl">
            Мастер, к которому возвращаются
          </h2>
          <p className="mt-5 text-lg leading-8 text-graphite-700">
            В отзывах клиенты часто отмечают Валерия: объясняет проблему простыми словами,
            предлагает варианты ремонта, не навязывает лишнее и аккуратно относится к машине. Для
            локального автосервиса это сильнее любой рекламы — люди приезжают по рекомендациям и
            возвращаются снова.
          </p>
          <div className="mt-6 border border-signal-500/40 bg-signal-100 p-5">
            <div className="flex gap-3">
              <MessageSquareText
                className="mt-1 shrink-0 text-rust-600"
                size={22}
                aria-hidden="true"
              />
              <p className="leading-7 text-graphite-800">
                Перед ремонтом можно обсудить варианты: что важно сделать сейчас, где есть риск
                отложить, а где можно подобрать более разумное решение по запчастям.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
