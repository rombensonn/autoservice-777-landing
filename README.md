# Автосервис 777 — лендинг и обработка заявок

Одностраничный сайт для автосервиса в Видном на Next.js App Router с frontend-частью, API для заявок, валидацией, rate limit, Telegram/email-уведомлениями и SEO-разметкой.

## Запуск

```bash
npm install
npm run dev
```

Сайт откроется на `http://localhost:3000`.

## Переменные окружения

Скопируйте `.env.example` в `.env.local` и заполните нужные значения:

```bash
cp .env.example .env.local
```

Telegram и SMTP необязательны для локального запуска. Если ключи не указаны, заявка всё равно валидируется и сохраняется в демо-хранилище `data/leads.json`, а отправка уведомлений пропускается.

## API заявок

`POST /api/leads`

Форма проходит server-side валидацию через Zod, проверку honeypot-поля, нормализацию российского телефона и rate limit по IP. Для продакшена демо-хранилище можно заменить на PostgreSQL, оставив текущий контракт API.

## Карта и фото

В проекте оставлены честные placeholders:

- `YANDEX_MAPS_URL_HERE` для ссылки маршрута;
- реалистичный сгенерированный hero-фон `public/images/realistic-workshop-hero.jpg`;
- индустриальные визуалы `public/images/industrial-master.jpg`, `industrial-service.jpg`, которые можно заменить реальными фото сервиса, мастера и зоны ремонта.

Не добавлялись случайные стоковые фотографии, координаты, WhatsApp/Telegram-ссылки, сроки ремонта или сведения о стаже мастера, которых нет в исходных данных.

## Проверки

```bash
npm run lint
npm run typecheck
npm run build
```

## GitHub Pages

Статическая версия для GitHub Pages собирается командой:

```bash
npm run build:pages
```

Она публикует frontend-часть сайта. Серверный обработчик `POST /api/leads` на GitHub Pages не запускается, поэтому форма в этой версии показывает сообщение с просьбой позвонить мастеру.
