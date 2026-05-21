"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { leadFormSchema, type LeadFormValues } from "@/lib/leadSchema";
import { maskRussianPhone } from "@/lib/formatPhone";
import { business } from "@/data/business";
import { services } from "@/data/services";

declare global {
  interface Window {
    dispatchAutoserviceGoal?: (goal: string) => void;
  }
}

type LeadFormProps = {
  id?: string;
  title?: string;
  description?: string;
  formPage: string;
  buttonLabel: string;
  fields: Array<"car" | "service" | "problem" | "preferredTime">;
  defaultService?: string;
  problemLabel?: string;
  className?: string;
  compact?: boolean;
};

const inputClass =
  "min-h-12 w-full rounded-button border border-graphite-300 bg-[#fbfaf7] px-3.5 py-3 text-base text-graphite-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] transition placeholder:text-graphite-400 focus:border-signal-600";

const labelClass = "mono-label text-graphite-700";
const errorClass = "mt-1 text-sm font-medium text-red-700";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

export function LeadForm({
  id,
  title,
  description,
  formPage,
  buttonLabel,
  fields,
  defaultService = "",
  problemLabel = "Какая проблема",
  className = "",
  compact = false,
}: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const serviceOptions = useMemo(() => services.map((service) => service.title), []);

  const defaultValues: LeadFormValues = {
    name: "",
    phone: "",
    car: "",
    service: defaultService,
    problem: "",
    preferredTime: "",
    formPage,
    source: "landing",
    company: "",
    consentPersonal: false,
    consentPolicy: false,
  };

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues,
    mode: "onBlur",
  });

  const phoneRegister = register("phone");

  async function onSubmit(values: LeadFormValues) {
    setStatus("idle");
    setServerMessage("");

    const payload: LeadFormValues = {
      ...values,
      formPage,
      source: typeof window !== "undefined" ? window.location.href : "landing",
    };

    if (isStaticExport) {
      setStatus("error");
      setServerMessage(
        `На версии GitHub Pages форма не отправляет заявки. Позвоните мастеру: ${business.displayPhone}.`,
      );
      return;
    }

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message || "Не удалось отправить заявку. Попробуйте позвонить мастеру.",
        );
      }

      setStatus("success");
      setServerMessage("Заявка отправлена. Мастер свяжется с вами по указанному телефону.");
      window.dispatchAutoserviceGoal?.("form_submit");
      reset({ ...defaultValues, service: defaultService });
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof Error
          ? error.message
          : "Не удалось отправить заявку. Попробуйте позвонить мастеру.",
      );
    }
  }

  return (
    <form
      id={id}
      className={`industrial-panel p-5 ${className}`}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div className="-mx-5 -mt-5 mb-5 flex items-center justify-between border-b border-graphite-200 bg-graphite-950 px-5 py-3 text-white">
        <span className="mono-label text-signal-400">Заявка / заказ-наряд</span>
        <span className="h-2 w-2 bg-signal-400" aria-hidden="true" />
      </div>
      {title ? <h3 className="text-xl font-black text-graphite-950">{title}</h3> : null}
      {description ? (
        <p className="mt-2 text-sm leading-6 text-graphite-600">{description}</p>
      ) : null}

      <div className={`mt-5 grid gap-4 ${compact ? "sm:grid-cols-1" : "sm:grid-cols-2"}`}>
        <div>
          <label className={labelClass} htmlFor={`${id}-name`}>
            Имя *
          </label>
          <input
            id={`${id}-name`}
            className={inputClass}
            type="text"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            {...register("name")}
          />
          {errors.name ? <p className={errorClass}>{errors.name.message}</p> : null}
        </div>

        <div>
          <label className={labelClass} htmlFor={`${id}-phone`}>
            Телефон *
          </label>
          <input
            id={`${id}-phone`}
            className={inputClass}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            name={phoneRegister.name}
            ref={phoneRegister.ref}
            onBlur={phoneRegister.onBlur}
            onChange={(event) => {
              setValue("phone", maskRussianPhone(event.target.value), {
                shouldDirty: true,
                shouldValidate: true,
              });
            }}
          />
          {errors.phone ? <p className={errorClass}>{errors.phone.message}</p> : null}
        </div>

        {fields.includes("car") ? (
          <div className={compact ? "" : "sm:col-span-2"}>
            <label className={labelClass} htmlFor={`${id}-car`}>
              Марка и модель автомобиля
            </label>
            <input
              id={`${id}-car`}
              className={inputClass}
              type="text"
              placeholder="Например, Kia Rio"
              {...register("car")}
            />
            {errors.car ? <p className={errorClass}>{errors.car.message}</p> : null}
          </div>
        ) : null}

        {fields.includes("service") ? (
          <div className={compact ? "" : "sm:col-span-2"}>
            <label className={labelClass} htmlFor={`${id}-service`}>
              Услуга
            </label>
            <select id={`${id}-service`} className={inputClass} {...register("service")}>
              <option value="">Выберите услугу</option>
              {serviceOptions.map((service) => (
                <option value={service} key={service}>
                  {service}
                </option>
              ))}
            </select>
            {errors.service ? <p className={errorClass}>{errors.service.message}</p> : null}
          </div>
        ) : null}

        {fields.includes("problem") ? (
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor={`${id}-problem`}>
              {problemLabel}
            </label>
            <textarea
              id={`${id}-problem`}
              className={`${inputClass} min-h-28 resize-y`}
              placeholder="Кратко опишите, что происходит с машиной"
              {...register("problem")}
            />
            {errors.problem ? <p className={errorClass}>{errors.problem.message}</p> : null}
          </div>
        ) : null}

        {fields.includes("preferredTime") ? (
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor={`${id}-preferredTime`}>
              Удобное время для звонка
            </label>
            <input
              id={`${id}-preferredTime`}
              className={inputClass}
              type="text"
              placeholder="Например, сегодня после 15:00"
              {...register("preferredTime")}
            />
            {errors.preferredTime ? (
              <p className={errorClass}>{errors.preferredTime.message}</p>
            ) : null}
          </div>
        ) : null}
      </div>

      <input
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register("company")}
      />

      <div className="mt-4 space-y-3">
        <label className="flex gap-3 text-sm leading-5 text-graphite-700">
          <input
            className="mt-1 h-4 w-4 rounded-sm border-graphite-300 accent-signal-600"
            type="checkbox"
            {...register("consentPersonal")}
          />
          <span>
            Я даю согласие на{" "}
              <a
                className="font-semibold text-steel-700 underline-offset-4 hover:underline"
                href={`${basePath}/personal-data-consent`}
              >
              обработку персональных данных
            </a>
            .
          </span>
        </label>
        {errors.consentPersonal ? (
          <p className={errorClass}>{errors.consentPersonal.message}</p>
        ) : null}

        <label className="flex gap-3 text-sm leading-5 text-graphite-700">
          <input
            className="mt-1 h-4 w-4 rounded-sm border-graphite-300 accent-signal-600"
            type="checkbox"
            {...register("consentPolicy")}
          />
          <span>
            Я ознакомлен с{" "}
              <a
                className="font-semibold text-steel-700 underline-offset-4 hover:underline"
                href={`${basePath}/privacy`}
              >
              политикой обработки персональных данных
            </a>
            .
          </span>
        </label>
        {errors.consentPolicy ? <p className={errorClass}>{errors.consentPolicy.message}</p> : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="cta-gradient mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-button px-5 text-base font-black text-graphite-950 shadow-[0_7px_0_rgba(154,67,25,0.24)] transition hover:translate-y-[-1px] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 className="animate-spin" size={20} aria-hidden="true" />
        ) : (
          <Send size={19} aria-hidden="true" />
        )}
        {isSubmitting ? "Отправляем..." : buttonLabel}
      </button>

      {status !== "idle" ? (
        <p
          className={`mt-4 rounded-button px-3 py-2 text-sm font-semibold ${
            status === "success"
              ? "bg-green-50 text-green-800 ring-1 ring-green-200"
              : "bg-red-50 text-red-800 ring-1 ring-red-200"
          }`}
          role="status"
        >
          {serverMessage}
        </p>
      ) : null}
    </form>
  );
}
