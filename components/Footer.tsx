import { business } from "@/data/business";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function Footer() {
  return (
    <footer className="bg-[#090d12] pb-24 text-white md:pb-8">
      <div className="container-page border-t border-white/10 pt-8">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-lg font-black">{business.name}</p>
            <p className="mt-2 text-sm leading-6 text-white/60">
              {business.address}. {business.workingHours}.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-white/70">
            <a
              href={`${basePath}/privacy`}
              className="underline-offset-4 hover:text-signal-400 hover:underline"
            >
              Политика обработки персональных данных
            </a>
            <a
              href={`${basePath}/personal-data-consent`}
              className="underline-offset-4 hover:text-signal-400 hover:underline"
            >
              Согласие на обработку персональных данных
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
