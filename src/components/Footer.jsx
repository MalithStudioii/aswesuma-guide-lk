"use client";

import { ExternalLink, ShieldCheck, Landmark } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0F172A] text-slate-300 mt-12 pb-24 border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#065F46] text-white flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Aswesuma Guide LK</h2>
              <p className="text-xs text-emerald-400 font-medium">
                A NexiaProLanka Initiative • 100% Free Public Portal
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="https://wbb.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm text-white font-medium transition-colors"
            >
              <span>wbb.gov.lk</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            </a>
            <a
              href="https://iwms.wbb.gov.lk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm text-white font-medium transition-colors"
            >
              <span>iwms.wbb.gov.lk</span>
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            </a>
          </div>
        </div>

        {/* Privacy & Legal Disclaimer */}
        <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 space-y-2 text-xs sm:text-sm leading-relaxed">
          <div className="flex items-center gap-2 text-amber-400 font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              {t(
                "නීතිමය නිවේදනය සහ පෞද්ගලිකත්ව ආරක්ෂාව",
                "Legal Disclaimer & Privacy Protection"
              )}
            </span>
          </div>
          <p className="text-slate-200">
            මෙය රජයේ නිල වෙබ් අඩවියක් නොවේ. සාමාන්‍ය ජනතාවට නිවැරදි තොරතුරු පහසුවෙන් ලබා ගැනීම සඳහා NexiaProLanka විසින් නිර්මාණය කළ තොරතුරු ද්වාරයකි. (Official Source: Welfare Benefits Board - wbb.gov.lk)
          </p>
          <p className="text-slate-400 text-xs">
            {t(
              "ආරක්ෂිත සටහන: මෙම වෙබ් අඩවිය ඔබගේ ජාතික හැඳුනුම්පත් අංක (NIC), දුරකථන අංක හෝ බැංකු ගිණුම් තොරතුරු කිසිවිටෙකත් දත්ත ගබඩාවල රඳවා නොගනී. අභියාචනා ලිපි සැකසීම සම්පූර්ණයෙන්ම ඔබගේ උපාංගය තුළම සිදු වේ.",
              "Privacy Guarantee: This portal NEVER collects or stores your NIC number, phone number, or bank details in any database. PDF appeal letters are generated 100% locally in your browser."
            )}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 pt-2">
          <p>© 2026 NexiaProLanka. All rights reserved.</p>
          <p>
            {t(
              "ශ්‍රී ලංකාවේ පුරවැසියන් සඳහා නොමිලේ සපයන සේවාවකි.",
              "A free public service for citizens of Sri Lanka."
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
