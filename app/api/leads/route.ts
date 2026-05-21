import { NextResponse } from "next/server";
import { sendEmailLeadNotification } from "@/lib/email";
import { formatPhoneForMessage, normalizeRussianPhone } from "@/lib/formatPhone";
import { leadFormSchema, type StoredLead } from "@/lib/leadSchema";
import { checkRateLimit, cleanupRateLimitBuckets } from "@/lib/rateLimit";
import { sendSmsLeadNotification } from "@/lib/smsProvider";
import { saveLeadToDemoStorage } from "@/lib/storeLead";
import { sendTelegramLeadNotification } from "@/lib/telegram";

export const runtime = "nodejs";

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  return forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
}

export async function POST(request: Request) {
  cleanupRateLimitBuckets();

  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Слишком много заявок подряд. Попробуйте позже или позвоните мастеру.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfter),
        },
      },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Некорректный формат заявки." },
      { status: 400 },
    );
  }

  if (
    typeof body === "object" &&
    body !== null &&
    "company" in body &&
    typeof body.company === "string" &&
    body.company.trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Проверьте поля формы.",
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const normalizedPhone = normalizeRussianPhone(parsed.data.phone);

  if (!normalizedPhone) {
    return NextResponse.json(
      { ok: false, message: "Введите российский номер телефона." },
      { status: 400 },
    );
  }

  const lead: StoredLead = {
    ...parsed.data,
    id: crypto.randomUUID(),
    phone: formatPhoneForMessage(parsed.data.phone),
    normalizedPhone,
    createdAt: new Date().toISOString(),
    ip,
    userAgent: request.headers.get("user-agent") || "",
  };

  await saveLeadToDemoStorage(lead);

  const notificationResults = await Promise.allSettled([
    sendTelegramLeadNotification(lead),
    sendEmailLeadNotification(lead),
    sendSmsLeadNotification(lead),
  ]);

  for (const result of notificationResults) {
    if (result.status === "rejected") {
      console.error(result.reason);
    }
  }

  return NextResponse.json({ ok: true });
}
