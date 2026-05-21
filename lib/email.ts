import nodemailer from "nodemailer";
import type { StoredLead } from "./leadSchema";
import { createLeadMessage } from "./telegram";

export async function sendEmailLeadNotification(lead: StoredLead) {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEADS_EMAIL_TO;

  if (!host || !user || !pass || !to) {
    return { skipped: true, reason: "SMTP env is not configured" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Автосервис 777" <${user}>`,
    to,
    subject: "Новая заявка с сайта Автосервис 777",
    text: createLeadMessage(lead),
  });

  return { skipped: false };
}
