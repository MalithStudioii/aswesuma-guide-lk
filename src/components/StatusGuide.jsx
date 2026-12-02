"use client";

import {
  SearchCheck,
  ExternalLink,
  ShieldAlert,
  Building2,
  Globe,
  KeyRound,
  CheckSquare,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import ShareBar from "./ShareBar";

const GUIDE_STEPS = [
  {
    step: 1,
    icon: Globe,
    titleSi: "නිල වෙබ් අඩවියට පිවිසෙන්න (iwms.wbb.gov.lk)",
    titleEn: "Visit the Official Portal (iwms.wbb.gov.lk)",
    descSi:
      "පහත ඇති නිල බොත්තම ඔස්සේ සුබසාධක ප්‍රතිලාභ මණ්ඩලයේ (WBB) නිල තොරතුරු පද්ධතියට පිවිසෙන්න. වෙනත් ව්‍යාජ වෙබ් අඩවිවලින් ප්‍රවේශම් වන්න.",
    descEn:
      "Open the official Welfare Benefits Board portal using the button below. Always verify the URL ends with .gov.lk.",
  },
  {
    step: 2,
    icon: KeyRound,
    titleSi: "HH අංකය හෝ ජාතික හැඳුනුම්පත් (NIC) අංකය ඇතුළත් කරන්න",
    titleEn: "Enter Your HH Number or NIC Safely",
    descSi:
      "නිල රජයේ වෙබ් අඩවියේ පමණක් ඔබේ අස්වැසුම ගෘහ ඒකක අංකය (HH Number) හෝ ජාතික හැඳුනුම්පත් අංකය (NIC) නිවැරදිව ඇතුළත් කරන්න.",
    descEn:
      "Only on the official .gov.lk portal, enter your Household Number (HH Number) or National Identity Card (NIC) number.",
  },
  {
    step: 3,
    icon: CheckSquare,
    titleSi: "ඔබගේ කාණ්ඩය සහ ගෙවීම් තත්ත්වය පරීක්ෂා කරන්න",
    titleEn: "View Your Category & Payment Status",
    descSi:
      "ඔබ තේරී පත්වී ඇති කාණ්ඩය (අන්ත දිළිඳු, දිළිඳු, අවදානමට ලක්වූ, සංක්‍රාන්තික) සහ මාසික ගෙවීම් බැංකු ගිණුමට බැර වී ඇත්දැයි එහි දිස්වනු ඇත.",
    descEn:
      "Check your assigned benefit category and whether monthly payments have been disbursed to your bank account.",
  },
  {
    step: 4,
    icon: Building2,
    titleSi: "ප්‍රාදේශීය ලේකම් කාර්යාලයේ දැන්වීම් පුවරුව පරීක්ෂා කරන්න",
    titleEn: "Check Divisional Secretariat Notice Boards",
    descSi:
      "අන්තර්ජාලයෙන් තොරතුරු ලබාගැනීමට අපහසු නම්, ඔබගේ ග්‍රාම නිලධාරී කාර්යාලයේ හෝ ප්‍රාදේශීය ලේකම් කාර්යාලයේ ප්‍රදර්ශනය කර ඇති නාමලේඛන පරීක්ෂා කළ හැක.",
    descEn:
      "If you cannot check online, you can verify the printed beneficiary and payment lists displayed at your Grama Niladhari office or Divisional Secretariat.",
  },
];

export default function StatusGuide() {
  const { t } = useLanguage();

  return (
    <section
      id="status"
      className="scroll-mt-36 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7"
    >
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#065F46] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          <SearchCheck className="w-3.5 h-3.5" />
          {t("නිල තත්ත්වය සහ ගෙවීම්", "Official Status & Payments")}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-2">
          {t("තත්ත්වය සහ ගෙවීම් පරීක්ෂා කරන ආකාරය", "Step-by-Step Status & Payment Guide")}
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          {t(
            "සුබසාධක ප්‍රතිලාභ මණ්ඩලයේ (WBB) නිල වෙබ් අඩවි හරහා ආරක්ෂිතව ඔබගේ තත්ත්වය පරීක්ෂා කරගන්නා ආකාරය.",
            "Follow these steps to safely check your Aswesuma application status and payment lists on the official government portals."
          )}
        </p>
      </div>

      {/* Security Alert */}
      <div className="mb-6 flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950">
        <ShieldAlert className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
        <p>
          {t(
            "ආරක්ෂිත උපදෙස්: ඔබගේ NIC අංකය හෝ බැංකු තොරතුරු ඇතුළත් කළ යුත්තේ .gov.lk වෙබ් අඩවිවල පමණි. කිසිදු තෙවන පාර්ශ්වීය වෙබ් අඩවියකට NIC අංකය ලබා නොදෙන්න.",
            "Safety Tip: Only enter your NIC or HH Number on official .gov.lk portals. Never share your NIC or bank details on unofficial websites."
          )}
        </p>
      </div>

      {/* Step Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {GUIDE_STEPS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-[#065F46] text-white font-bold text-sm flex items-center justify-center shrink-0">
                {item.step}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <Icon className="w-4 h-4 text-[#065F46] shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    {t(item.titleSi, item.titleEn)}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t(item.descSi, item.descEn)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Official Portal Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href="https://iwms.wbb.gov.lk"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#065F46] hover:bg-emerald-800 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
        >
          <span>{t("iwms.wbb.gov.lk වෙත පිවිසෙන්න (තත්ත්වය පරීක්ෂාව)", "Open iwms.wbb.gov.lk (Check Status)")}</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
        <a
          href="https://wbb.gov.lk"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
        >
          <span>{t("wbb.gov.lk නිල වෙබ් අඩවිය", "Open wbb.gov.lk (Official Portal)")}</span>
          <ExternalLink className="w-4 h-4 shrink-0 text-amber-400" />
        </a>
      </div>

      <ShareBar />
    </section>
  );
}
