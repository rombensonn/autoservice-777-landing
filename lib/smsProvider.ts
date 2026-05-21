import type { StoredLead } from "./leadSchema";

export type SmsLeadNotificationResult = {
  skipped: boolean;
  reason?: string;
};

export async function sendSmsLeadNotification(
  lead: StoredLead,
): Promise<SmsLeadNotificationResult> {
  void lead;
  // Заготовка под SMS-уведомления. Для запуска потребуется провайдер SMS-рассылок,
  // API-ключ, согласованный номер отправителя и реализация HTTP-клиента провайдера.
  return { skipped: true, reason: "SMS provider is not configured" };
}
