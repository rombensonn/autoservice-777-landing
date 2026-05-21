import { processSteps } from "@/data/services";
import { AnimatedSection } from "./AnimatedSection";

export function Process() {
  return (
    <AnimatedSection id="process" className="bg-graphite-950 py-16 text-white sm:py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="section-kicker on-dark">Как проходит ремонт</p>
          <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Сначала диагностика и согласование, потом работа
          </h2>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <article key={step.title} className="dark-panel relative p-5">
              {index < processSteps.length - 1 ? (
                <span
                  className="absolute -right-4 top-10 hidden h-px w-4 bg-signal-500/70 lg:block"
                  aria-hidden="true"
                />
              ) : null}
              <div className="flex h-11 w-11 items-center justify-center rounded-button bg-signal-500 font-mono text-lg font-black text-graphite-950">
                {index + 1}
              </div>
              <h3 className="mt-5 text-lg font-black">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/[0.68]">{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
