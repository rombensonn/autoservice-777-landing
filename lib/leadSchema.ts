import { z } from "zod";
import { normalizeRussianPhone } from "./formatPhone";

export const leadFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Укажите имя")
    .max(80, "Имя слишком длинное"),
  phone: z
    .string()
    .trim()
    .min(1, "Укажите телефон")
    .refine((value) => normalizeRussianPhone(value) !== null, "Введите российский номер телефона"),
  car: z.string().trim().max(120, "Слишком длинное поле").optional().default(""),
  service: z.string().trim().max(120, "Слишком длинное поле").optional().default(""),
  problem: z.string().trim().max(700, "Комментарий слишком длинный").optional().default(""),
  preferredTime: z.string().trim().max(120, "Слишком длинное поле").optional().default(""),
  formPage: z.string().trim().min(1).max(120),
  source: z.string().trim().max(120).optional().default("site"),
  company: z.string().max(0, "Spam detected").optional().default(""),
  consentPersonal: z.boolean().refine((value) => value, {
    message: "Нужно согласие на обработку персональных данных",
  }),
  consentPolicy: z.boolean().refine((value) => value, {
    message: "Нужно подтвердить ознакомление с политикой",
  }),
});

export type LeadFormValues = z.input<typeof leadFormSchema>;
export type ValidLead = z.output<typeof leadFormSchema>;

export type StoredLead = ValidLead & {
  id: string;
  normalizedPhone: string;
  createdAt: string;
  ip: string;
  userAgent: string;
};
