"use client";

import { useLanguage } from "@/lib/LanguageContext";

export default function AdSlot({ id = "monetag-slot", variant = "banner" }) {
  const { t } = useLanguage();
  const minHeightClass =
    variant === "in-feed" ? "min-h-[120px] sm:min-h-[140px]" : "min-h-[90px] sm:min-h-[100px]";

  return (
    <aside
      aria-label="Advertisement"
      className="w-full my-4"
    >
      <div
        id={id}
        data-ad-slot={id}
        className={`w-full ${minHeightClass} rounded-xl border border-dashed border-slate-300 bg-slate-100/70 flex flex-col items-center justify-center px-4 py-3 text-center`}
      >
        <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 mb-1">
          {t("දැන්වීම් අවකාශය", "Advertisement")} • {id}
        </span>
        <p className="text-xs text-slate-500 max-w-md">
          {t(
            "මෙම නොමිලේ සේවාව පවත්වාගෙන යාම සඳහා Monetag දැන්වීම් අවකාශය (CLS රහිත ස්ථාවර උස)",
            "Monetag Native / In-Page Ad Placeholder (Fixed min-height to prevent layout shift)"
          )}
        </p>
      </div>
    </aside>
  );
}
