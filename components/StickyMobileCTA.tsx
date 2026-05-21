import { ClipboardEdit, Phone } from "lucide-react";
import { business } from "@/data/business";

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-signal-500/40 bg-[#090d12] px-4 py-3 text-white shadow-[0_-12px_35px_rgba(17,22,29,0.28)] md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={business.phoneHref}
          data-goal="phone_click"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-button border border-white/[0.18] bg-white/[0.06] px-3 text-sm font-bold text-white"
        >
          <Phone size={18} aria-hidden="true" />
          Позвонить
        </a>
        <a
          href="#final-form"
          data-goal="cta_sticky_mobile"
          className="cta-gradient inline-flex min-h-12 items-center justify-center gap-2 rounded-button px-3 text-sm font-black text-graphite-950"
        >
          <ClipboardEdit size={18} aria-hidden="true" />
          Оставить заявку
        </a>
      </div>
    </div>
  );
}
