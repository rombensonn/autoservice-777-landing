import { BadgeCheck, Clock, HandCoins, MapPinned, MessageCircle, Sparkles } from "lucide-react";
import { whyCards } from "@/data/services";
import { AnimatedSection } from "./AnimatedSection";

const icons = [MessageCircle, HandCoins, BadgeCheck, Sparkles, MapPinned, Clock];

export function WhyUs() {
  return (
    <AnimatedSection className="industrial-field py-16 text-white sm:py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="section-kicker on-dark">Почему обращаются именно сюда</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">Доверие строится не лозунгами</h2>
          <p className="mt-4 text-lg leading-8 text-white/75">
            Клиенты чаще всего пишут не про громкие обещания, а про понятные объяснения, аккуратную
            работу, адекватные цены и отношение к машине.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {whyCards.map((card, index) => {
            const Icon = icons[index] || BadgeCheck;

            return (
              <article
                key={card.title}
                className="dark-panel clip-corner p-5 transition hover:-translate-y-1 hover:border-signal-400"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-button bg-signal-500 text-graphite-950">
                  <Icon size={23} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold">{card.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
