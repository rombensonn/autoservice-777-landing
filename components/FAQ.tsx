"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { AnimatedSection } from "./AnimatedSection";

const faqItems = [
  {
    question: "Нужно ли записываться заранее?",
    answer:
      "Да, лучше предварительно позвонить. Так мастер сможет сориентировать по времени и принять автомобиль без лишнего ожидания.",
  },
  {
    question: "Можно ли узнать точную цену по телефону?",
    answer:
      "По телефону можно назвать ориентир. Точная стоимость зависит от марки автомобиля, состояния узлов и сложности доступа. Перед ремонтом стоимость согласуется.",
  },
  {
    question: "Делаете ли компьютерную диагностику?",
    answer: "Да, проводится компьютерная диагностика автомобиля. Стоимость — от 1 000 ₽.",
  },
  {
    question: "Работаете ли по выходным?",
    answer: "Да, сервис работает ежедневно с 09:00 до 22:00.",
  },
  {
    question: "Можно ли оплатить картой?",
    answer: "Да, доступна оплата картой, наличными и банковским переводом.",
  },
  {
    question: "Есть ли гарантия?",
    answer:
      "Да, в карточке организации указана гарантия. Конкретные условия лучше уточнить перед началом работ.",
  },
  {
    question: "Можно ли приехать с собакой?",
    answer: "Да, в карточке указано, что посещение с кошками и собаками разрешено.",
  },
  {
    question: "Какие автомобили обслуживаете?",
    answer:
      "Обслуживаются легковые, отечественные, европейские, японские, корейские и китайские автомобили. По конкретной марке лучше уточнить по телефону.",
  },
] as const;

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <AnimatedSection className="plate-section py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="section-kicker">FAQ</p>
          <h2 className="mt-3 text-3xl font-black text-graphite-950 sm:text-4xl">
            Частые вопросы перед записью
          </h2>
        </div>

        <div className="industrial-panel mt-10 divide-y divide-graphite-300 overflow-hidden">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-lg font-black text-graphite-950 transition hover:bg-signal-50"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`shrink-0 text-steel-700 transition ${isOpen ? "rotate-180" : ""}`}
                    size={22}
                    aria-hidden="true"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 leading-7 text-graphite-700">{item.answer}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
