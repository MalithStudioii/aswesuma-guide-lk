"use client";

import {
  ShieldAlert,
  CheckCircle2,
  FileText,
  SearchCheck,
  ClipboardList,
  MessageSquareText,
  Languages,
  Landmark,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const NAV_ITEMS = [
  {
    id: "eligibility",
    si: "සුදුසුකම් පරීක්ෂාව",
    en: "Eligibility",
    icon: CheckCircle2,
  },
  {
    id: "appeal",
    si: "අභියාචනා ලිපිය",
    en: "Appeal PDF",
    icon: FileText,
  },
  {
    id: "status",
    si: "ගෙවීම් සහ තත්ත්වය",
    en: "Status Guide",
    icon: SearchCheck,
  },
  {
    id: "documents",
    si: "ලියකියවිලි",
    en: "Documents",
    icon: ClipboardList,
  },
  {
    id: "community",
    si: "අදහස් හා ගැටලු",
    en: "Community",
    icon: MessageSquareText,
  },
];

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Mandatory Compliance Notice Bar */}
      <div className="bg-[#0F172A] text-slate-100 px-3 py-2 text-xs sm:text-[13px] leading-snug">
        <div className="max-w-5xl mx-auto flex items-start sm:items-center justify-center gap-2 text-center">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
          <p>
            {t(
              "මෙය රජයේ නිල වෙබ් අඩවියක් නොවේ. සාමාන්‍ය ජනතාවට නිවැරදි තොරතුරු පහසුවෙන් ලබා ගැනීම සඳහා NexiaProLanka විසින් නිර්මාණය කළ තොරතුරු ද්වාරයකි. (Official Source: Welfare Benefits Board - ",
              "Disclaimer: This is NOT an official government website. It is a free public information portal by NexiaProLanka. (Official Source: Welfare Benefits Board - "
            )}
            <a
              href="https://wbb.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-amber-300 hover:text-amber-200 font-medium"
            >
              wbb.gov.lk
            </a>
            )
          </p>
        </div>
      </div>

      {/* Main Brand Header */}
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-[#065F46] text-white flex items-center justify-center shadow-sm group-hover:bg-emerald-800 transition-colors shrink-0">
            <Landmark className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
                Aswesuma Guide LK
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#065F46] border border-emerald-200">
                A NexiaProLanka Initiative
              </span>
            </div>
            <p className="text-xs text-slate-600 hidden sm:block">
              {t(
                "අස්වැසුම සුබසාධන ප්‍රතිලාභ පිළිබඳ නිවැරදි මාර්ගෝපදේශය",
                "Clear Guidance on Sri Lanka's Aswesuma Welfare Benefit Program"
              )}
            </p>
          </div>
        </a>

        {/* Bilingual Toggle Button */}
        <button
          type="button"
          onClick={toggleLang}
          aria-label="Toggle Language"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-semibold text-[#0F172A] transition-colors shrink-0 cursor-pointer"
        >
          <Languages className="w-4 h-4 text-[#065F46]" />
          <span>{lang === "si" ? "English" : "සිංහල"}</span>
        </button>
      </div>

      {/* Quick Navigation Pills */}
      <nav
        aria-label="Quick sections"
        className="border-t border-slate-100 bg-slate-50/70"
      >
        <div className="max-w-5xl mx-auto px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap bg-white border border-slate-200 text-[#0F172A] hover:border-[#065F46] hover:text-[#065F46] hover:bg-emerald-50/60 transition-all shadow-2xs shrink-0"
              >
                <Icon className="w-3.5 h-3.5 text-[#065F46]" />
                <span>{t(item.si, item.en)}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
