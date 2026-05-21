import { business } from "@/data/business";

export const metadata = {
  title: "Политика обработки персональных данных — Автосервис 777",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <main className="bg-graphite-50 py-14">
      <article className="container-page max-w-4xl rounded-[8px] border border-graphite-200 bg-white p-6 shadow-soft sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-steel-700">
          Юридическая информация
        </p>
        <h1 className="mt-3 text-3xl font-black text-graphite-950">
          Политика обработки персональных данных
        </h1>
        <p className="mt-5 leading-8 text-graphite-700">
          Настоящая страница является технической заготовкой политики обработки персональных данных
          для сайта {business.name}. Перед публикацией текст необходимо проверить и адаптировать у
          юриста с учётом фактического оператора персональных данных, способов хранения заявок и
          используемых сервисов уведомлений.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Какие данные обрабатываются</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          Через формы сайта могут передаваться имя, телефон, марка и модель автомобиля, описание
          проблемы, выбранная услуга, удобное время для звонка, техническая информация о странице
          отправки и IP-адрес.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Цель обработки</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          Данные используются для обработки заявки, связи с клиентом, согласования времени визита,
          предварительной оценки работ и ведения внутреннего учёта обращений.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Передача данных</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          Для уведомлений могут использоваться Telegram Bot API и SMTP-сервер, если они настроены в
          переменных окружения проекта. Конкретный перечень сервисов нужно подтвердить перед
          публикацией.
        </p>

        <h2 className="mt-8 text-2xl font-black text-graphite-950">Контакты</h2>
        <p className="mt-3 leading-8 text-graphite-700">
          {business.name}, адрес: {business.address}, телефон: {business.phone}.
        </p>
      </article>
    </main>
  );
}
