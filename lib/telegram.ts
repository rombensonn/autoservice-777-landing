import type { StoredLead } from "./leadSchema";

function line(label: string, value?: string) {
  return `${label}: ${value?.trim() || "не указано"}`;
}

export function createLeadMessage(lead: StoredLead) {
  return [
    "Новая заявка с сайта Автосервис 777",
    "",
    line("Имя", lead.name),
    line("Телефон", lead.phone),
    line("Автомобиль", lead.car),
    line("Услуга", lead.service),
    line("Проблема", lead.problem),
    line("Удобное время", lead.preferredTime),
    line("Страница/форма", lead.formPage),
    line("Дата и время", lead.createdAt),
    line("Источник", lead.source),
  ].join("\n");
}

export async function sendTelegramLeadNotification(lead: StoredLead) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return { skipped: true, reason: "Telegram env is not configured" };
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: createLeadMessage(lead),
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Telegram notification failed: ${response.status} ${text}`);
  }

  return { skipped: false };
}
