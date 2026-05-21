"use client";

import { Menu, Phone, Wrench, X } from "lucide-react";
import { useState } from "react";
import { business, navigation } from "@/data/business";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090d12] text-white shadow-[0_1px_0_rgba(242,169,27,0.18)]">
      <div className="container-page flex min-h-[var(--header-height)] items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3"
          aria-label="Автосервис 777, на первый экран"
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-button border border-signal-300/50 bg-signal-500 text-graphite-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
            <span className="absolute inset-x-2 top-1 h-px bg-white/[0.45]" aria-hidden="true" />
            <Wrench size={22} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-black tracking-tight">{business.name}</span>
            <span className="mono-label block text-white/[0.55]">Видное · 09:00–22:00</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Основная навигация">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-goal={item.href === "#contacts" ? "contacts_open" : undefined}
              className="mono-label text-white/[0.65] transition hover:text-signal-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={business.phoneHref}
            data-goal="phone_click"
            className="inline-flex min-h-11 items-center gap-2 rounded-button border border-white/[0.18] bg-white/[0.04] px-4 text-sm font-bold text-white transition hover:border-signal-400 hover:text-signal-400"
          >
            <Phone size={18} aria-hidden="true" />
            {business.phone}
          </a>
          <a
            href="#hero-form"
            data-goal="cta_header"
            className="cta-gradient inline-flex min-h-11 items-center rounded-button px-5 text-sm font-black text-graphite-950 shadow-[0_8px_0_rgba(154,67,25,0.3)] transition hover:translate-y-[-1px]"
          >
            Записаться на диагностику
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-button border border-white/20 bg-white/[0.04] text-white lg:hidden"
          aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 bg-[#090d12] px-4 pb-5 lg:hidden">
          <nav
            className="mx-auto flex w-full max-w-[1180px] flex-col gap-1 py-3"
            aria-label="Мобильная навигация"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-goal={item.href === "#contacts" ? "contacts_open" : undefined}
                className="mono-label rounded-button px-3 py-3 text-white/75 transition hover:bg-white/[0.08] hover:text-signal-400"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mx-auto grid w-full max-w-[1180px] gap-3 sm:grid-cols-2">
            <a
              href={business.phoneHref}
              data-goal="phone_click"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button border border-white/20 px-4 font-bold"
            >
              <Phone size={18} aria-hidden="true" />
              Позвонить
            </a>
            <a
              href="#hero-form"
              data-goal="cta_header_mobile"
              className="cta-gradient inline-flex min-h-12 items-center justify-center rounded-button px-4 font-black text-graphite-950"
              onClick={() => setIsOpen(false)}
            >
              Оставить заявку
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
