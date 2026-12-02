"use client";

import {
  CheckCircle2,
  FileText,
  SearchCheck,
  ClipboardList,
  ArrowDownRight,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const QUICK_ACTIONS = [
  {
    href: "#eligibility",
    icon: CheckCircle2,
    titleSi: "සුදුසුකම් පරීක්ෂාව",
    titleEn: "Check Eligibility",
    descSi: "පියවර 5 කින් ඔබේ අස්වැසුම සුදුසුකම් ඇස්තමේන්තු කරන්න",
    descEn: "5-step quick assessment of your likely benefit category",
    bg: "bg-emerald-50 hover:bg-emerald-100/80 border-emerald-200",
    iconBg: "bg-[#065F46] text-white",
  },
  {
    href: "#appeal",
    icon: FileText,
    titleSi: "අභියාචනා ලිපිය (PDF)",
    titleEn: "Appeal Letter PDF",
    descSi: "නිල ආකෘතියට අනුව සිංහල අභියාචනා ලිපි PDF සකසා ගන්න",
    descEn: "Generate & download a formal A4 Sinhala appeal letter",
    bg: "bg-amber-50 hover:bg-amber-100/80 border-amber-200",
    iconBg: "bg-[#D97706] text-white",
  },
  {
    href: "#status",
    icon: SearchCheck,
    titleSi: "ගෙවීම් සහ තත්ත්වය",
    titleEn: "Status & Payments",
    descSi: "iwms.wbb.gov.lk හරහා තත්ත්වය බලන නිවැරදි පියවර",
    descEn: "Step-by-step guide to check official status safely",
    bg: "bg-sky-50 hover:bg-sky-100/80 border-sky-200",
    iconBg: "bg-[#0F172A] text-white",
  },
  {
    href: "#documents",
    icon: ClipboardList,
    titleSi: "අවශ්‍ය ලියකියවිලි",
    titleEn: "Document Checklist",
    descSi: "අයදුම්පත්, අභියාචනා සහ බැංකු ගිණුම් සඳහා ලියකියවිලි",
    descEn: "Interactive checklist for applications, appeals & bank info",
    bg: "bg-slate-100 hover:bg-slate-200/70 border-slate-300",
    iconBg: "bg-slate-800 text-white",
  },
];

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#065F46] via-emerald-800 to-[#0F172A] text-white p-6 sm:p-10 shadow-md"
    >
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-medium text-emerald-100">
          <ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />
          <span>
            {t(
              "100% නොමිලේ • ආරක්ෂිතයි • NexiaProLanka සමාජ සත්කාරය",
              "100% Free • Privacy-First • A NexiaProLanka Initiative"
            )}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold leading-tight tracking-tight">
          {t(
            "අස්වැසුම සුබසාධන ප්‍රතිලාභ පිළිබඳ සියලු තොරතුරු එකම තැනකින්",
            "Your Simple, Trustworthy Guide to the Aswesuma Welfare Program"
          )}
        </h1>

        <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
          {t(
            "ඔබගේ පවුලේ සුදුසුකම් පරීක්ෂා කරගැනීමට, නිවැරදි සිංහල අභියාචනා ලිපි PDF ලෙස සකසා ගැනීමට සහ දිස්ත්‍රික් මට්ටමේ නවතම තොරතුරු දැනගැනීමට පහත මෙවලම් භාවිතා කරන්න.",
            "Check your approximate eligibility, generate print-ready Sinhala PDF appeal letters, verify required documents, and follow district-level community updates."
          )}
        </p>
      </div>

      {/* 4 Colorful Quick-Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-7">
        {QUICK_ACTIONS.map((card) => {
          const Icon = card.icon;
          return (
            <a
              key={card.href}
              href={card.href}
              className={`group rounded-2xl border p-4 transition-all shadow-xs flex flex-col justify-between gap-3 text-[#0F172A] ${card.bg}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowDownRight className="w-4 h-4 text-slate-400 group-hover:text-[#0F172A] transition-colors" />
              </div>
              <div>
                <h2 className="text-base font-bold leading-snug">
                  {t(card.titleSi, card.titleEn)}
                </h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {t(card.descSi, card.descEn)}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
