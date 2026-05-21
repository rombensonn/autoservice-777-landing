import { business } from "@/data/business";

export const metadata = {
  title: "Согласие на обработку персональных данных — Автосервис 777",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ConsentPage() {
  return (
    <main className="bg-graphite-50 py-14">
      <article className="container-page max-w-4xl rounded-[8px] border border-graphite-200 bg-white p-6 shadow-soft sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-steel-700">
          Юридическая информация
        </p>
        <h1 className="mt-3 text-3xl font-black text-graphite-950">
          Согласие на обработку персональных данных
        </h1>
        <p className="mt-5 leading-8 text-graphite-700">
          Настоящий текст является технической заготовкой согласия для сайта {business.name}. Перед
          публикацией его необходимо проверить у юриста и привести в соответствие с фактическими
          процессами обработки персональных данных.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Состав данных</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          Отправляя форму, пользователь может передать имя, телефон, данные об автомобиле, описание
          проблемы, выбранную услугу и удобное время для обратной связи.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Цели согласия</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          Пользователь соглашается на обработку данных для обратной связи, согласования записи,
          предварительной консультации по ремонту и обработки заявки автосервисом.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Срок действия</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          Согласие действует до достижения целей обработки или до его отзыва пользователем в
          порядке, установленном применимым законодательством.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Контакты</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          {business.name}, адрес: {business.address}, телефон: {business.phone}.
        </p>
      </article>
    </main>
  );
}
