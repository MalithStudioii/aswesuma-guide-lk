"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  AlertTriangle,
  Info,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import ShareBar from "./ShareBar";

const STEPS = [
  {
    id: "householdSize",
    stepNum: 1,
    questionSi: "ඔබේ පවුලේ (ගෘහ ඒකකයේ) සිටින මුළු සාමාජිකයන් ගණන කීයද?",
    questionEn: "How many members are in your household?",
    options: [
      { value: "1-2", si: "සාමාජිකයන් 1 – 2", en: "1 – 2 Members", points: 1 },
      { value: "3-4", si: "සාමාජිකයන් 3 – 4", en: "3 – 4 Members", points: 2 },
      { value: "5+", si: "සාමාජිකයන් 5 හෝ ඊට වැඩි", en: "5 or more Members", points: 3 },
    ],
  },
  {
    id: "income",
    stepNum: 2,
    questionSi: "පවුලේ මාසික ඇස්තමේන්තුගත මුළු ආදායම කොපමණද?",
    questionEn: "What is your estimated total monthly household income?",
    options: [
      { value: "under-20k", si: "රු. 20,000 ට අඩු", en: "Below Rs. 20,000", points: 4 },
      { value: "20k-35k", si: "රු. 20,000 – 35,000 අතර", en: "Rs. 20,000 – 35,000", points: 3 },
      { value: "35k-60k", si: "රු. 35,000 – 60,000 අතර", en: "Rs. 35,000 – 60,000", points: 1 },
      { value: "over-60k", si: "රු. 60,000 ට වැඩි", en: "Above Rs. 60,000", points: -3 },
    ],
  },
  {
    id: "electricity",
    stepNum: 3,
    questionSi: "නිවසේ මාසික විදුලි බිල / භාවිතා වන ඒකක ගණන කොපමණද?",
    questionEn: "What is your monthly electricity usage (units)?",
    options: [
      { value: "none-30", si: "විදුලිය නොමැත හෝ ඒකක 30ට අඩු", en: "No electricity or < 30 units", points: 4 },
      { value: "30-60", si: "ඒකක 30 – 60 අතර", en: "30 – 60 units", points: 2 },
      { value: "60-90", si: "ඒකක 60 – 90 අතර", en: "60 – 90 units", points: 1 },
      { value: "over-90", si: "ඒකක 90 ට වැඩි", en: "More than 90 units", points: -2 },
    ],
  },
  {
    id: "assets",
    stepNum: 4,
    questionSi:
      "පවුලේ අයෙකුට වාහනයක් (මෝටර් රථ / වෑන් / ලොරි) හෝ අක්කරයකට වැඩි ඉඩමක් තිබේද?",
    questionEn:
      "Does anyone in the household own a vehicle (car/van/lorry) or more than 1 acre of land?",
    options: [
      { value: "none", si: "නැත (එවැනි වත්කම් කිසිවක් නැත)", en: "No such assets", points: 2 },
      {
        value: "livelihood",
        si: "ජීවනෝපාය සඳහා ත්‍රිරෝද රථයක් / යතුරුපැදියක් පමණක් ඇත",
        en: "Only a three-wheeler or motorbike for livelihood",
        points: 1,
      },
      {
        value: "yes",
        si: "ඔව් (මෝටර් රථ/වෑන්/ලොරි හෝ අක්කර 1ට වැඩි ඉඩමක් ඇත)",
        en: "Yes (Car/Van/Lorry or > 1 acre land)",
        points: -10,
      },
    ],
  },
  {
    id: "govJob",
    stepNum: 5,
    questionSi:
      "පවුලේ රජයේ ස්ථිර රැකියාවක් හෝ විශ්‍රාම වැටුපක් ලබන අයෙක් සිටීද?",
    questionEn:
      "Does anyone in the household hold a permanent government job or receive a government pension?",
    options: [
      { value: "no", si: "නැත", en: "No", points: 2 },
      { value: "yes", si: "ඔව් (ස්ථිර රජයේ රැකියාවක් හෝ විශ්‍රාම වැටුපක් ඇත)", en: "Yes", points: -10 },
    ],
  },
];

function evaluateEligibility(answers) {
  if (answers.assets === "yes" || answers.govJob === "yes" || answers.income === "over-60k") {
    return {
      qualified: false,
      categorySi: "සුදුසුකම් ලැබීමට ඉඩ අඩුයි",
      categoryEn: "Likely Not Eligible",
      badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
      cardClass: "border-rose-200 bg-rose-50/70",
      summarySi:
        "ඔබ ලබා දුන් තොරතුරු අනුව (රජයේ ස්ථිර රැකියා/විශ්‍රාම වැටුප්, වාහන/ඉඩම් වත්කම් හෝ ඉහළ ආදායම් මට්ටම හේතුවෙන්) අස්වැසුම ප්‍රතිලාභ සඳහා සුදුසුකම් ලැබීමට ඇති ඉඩකඩ අඩුය.",
      summaryEn:
        "Based on the details provided (government job/pension, vehicle/land assets, or higher income bracket), your household is unlikely to qualify under standard Aswesuma criteria.",
      nextStepSi:
        "නමුත් ඔබගේ පවුලේ විශේෂ වෛද්‍ය අවශ්‍යතා හෝ වෙනත් සාධාරණ හේතු ඇත්නම් ප්‍රාදේශීය ලේකම් කාර්යාලය හරහා විමසීමක් කළ හැක.",
      nextStepEn:
        "However, if your household has severe medical conditions or special circumstances, you may inquire at your Divisional Secretariat.",
    };
  }

  let score = 0;
  STEPS.forEach((step) => {
    const selected = step.options.find((opt) => opt.value === answers[step.id]);
    if (selected) score += selected.points;
  });

  if (score >= 12) {
    return {
      qualified: true,
      categorySi: "අන්ත දිළිඳු (Severely Poor)",
      categoryEn: "Severely Poor",
      badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
      cardClass: "border-emerald-300 bg-emerald-50/80",
      summarySi:
        "ඔබගේ පවුලේ ආර්ථික තත්ත්වය අනුව 'අන්ත දිළිඳු' කාණ්ඩය යටතේ අස්වැසුම ප්‍රතිලාභ හිමිවීමට ඉහළ සුදුසුකමක් පවතී.",
      summaryEn:
        "Based on your responses, your household profile closely aligns with the 'Severely Poor' category.",
      nextStepSi:
        "ඔබගේ නම ප්‍රතිලාභී ලැයිස්තුවේ නොමැති නම් හෝ වෙනත් කාණ්ඩයකට වැටී ඇත්නම් පහත අභියාචනා ලිපි සකසනය මගින් ලිපියක් සකසා ප්‍රාදේශීය ලේකම් කාර්යාලයට භාර දෙන්න.",
      nextStepEn:
        "If your name is missing or placed in another category, use our Appeal Letter Generator below to submit a formal appeal.",
    };
  }

  if (score >= 9) {
    return {
      qualified: true,
      categorySi: "දිළිඳු (Poor)",
      categoryEn: "Poor",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
      cardClass: "border-emerald-200 bg-emerald-50/60",
      summarySi:
        "ඔබගේ පවුල 'දිළිඳු' කාණ්ඩය යටතේ අස්වැසුම ප්‍රතිලාභ සඳහා සුදුසුකම් ලැබීමට ඉහළ ඉඩකඩක් ඇත.",
      summaryEn:
        "Your household profile aligns with the 'Poor' category under Aswesuma guidelines.",
      nextStepSi:
        "අවශ්‍ය ලියකියවිලි සූදානම් කර ග්‍රාම නිලධාරී මගින් හෝ iwms.wbb.gov.lk වෙබ් අඩවියෙන් තත්ත්වය පරීක්ෂා කරන්න.",
      nextStepEn:
        "Prepare your documents and check your official status via your Grama Niladhari or iwms.wbb.gov.lk.",
    };
  }

  if (score >= 6) {
    return {
      qualified: true,
      categorySi: "අවදානමට ලක්වූ (Vulnerable)",
      categoryEn: "Vulnerable",
      badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
      cardClass: "border-amber-200 bg-amber-50/70",
      summarySi:
        "ඔබගේ පවුල 'අවදානමට ලක්වූ' කාණ්ඩය යටතේ ප්‍රතිලාභ හිමිවීමට සුදුසුකම් ලැබිය හැක.",
      summaryEn:
        "Your household may qualify under the 'Vulnerable' category.",
      nextStepSi:
        "නිවැරදි තොරතුරු සහිතව ප්‍රාදේශීය ලේකම් කාර්යාලයේ තොරතුරු යාවත්කාලීන කිරීමට කටයුතු කරන්න.",
      nextStepEn:
        "Ensure your household records are accurately updated at your Divisional Secretariat.",
    };
  }

  return {
    qualified: true,
    categorySi: "සංක්‍රාන්තික (Transitional)",
    categoryEn: "Transitional",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
    cardClass: "border-sky-200 bg-sky-50/70",
    summarySi:
      "ඔබගේ පවුල 'සංක්‍රාන්තික' කාණ්ඩයට අයත් වීමට ඉඩ ඇත (තාවකාලික සහන කාලසීමාවක් සඳහා).",
    summaryEn:
      "Your household may fall into the 'Transitional' category (short-term transitional support).",
    nextStepSi:
      "වැඩිදුර තොරතුරු සඳහා නිල wbb.gov.lk වෙබ් අඩවිය හෝ ග්‍රාම නිලධාරීතුමා හමුවන්න.",
    nextStepEn:
      "Check wbb.gov.lk or consult your Grama Niladhari for official confirmation.",
  };
}

export default function EligibilityChecker() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const stepData = STEPS[currentStep];
  const progress = showResult ? 100 : Math.round(((currentStep + 1) / STEPS.length) * 100);

  const handleSelect = (value) => {
    const updated = { ...answers, [stepData.id]: value };
    setAnswers(updated);
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResult(false);
  };

  const result = showResult ? evaluateEligibility(answers) : null;

  return (
    <section
      id="eligibility"
      className="scroll-mt-36 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#065F46] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5" />
            {t("පියවර 5 කින් පරීක්ෂා කරන්න", "5-Step Quick Check")}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-2">
            {t("අස්වැසුම සුදුසුකම් පරීක්ෂකය", "Aswesuma Eligibility Checker")}
          </h2>
        </div>
        <div className="text-xs font-semibold text-slate-500">
          {showResult
            ? t("සම්පූර්ණයි", "Completed")
            : `${t("පියවර", "Step")} ${currentStep + 1} / ${STEPS.length}`}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-[#065F46] transition-all duration-300 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      {!showResult ? (
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-[#0F172A] leading-snug">
            {t(stepData.questionSi, stepData.questionEn)}
          </h3>

          <div className="grid grid-cols-1 gap-3">
            {stepData.options.map((opt) => {
              const isSelected = answers[stepData.id] === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? "border-[#065F46] bg-emerald-50/70 text-[#065F46]"
                      : "border-slate-200 hover:border-emerald-400 hover:bg-slate-50 text-[#0F172A]"
                  }`}
                >
                  <span className="text-sm sm:text-base font-medium leading-snug">
                    {t(opt.si, opt.en)}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-slate-400" />
                </button>
              );
            })}
          </div>

          {currentStep > 0 && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCurrentStep((prev) => prev - 1)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0F172A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t("පෙර පියවරට", "Previous Step")}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className={`rounded-2xl border-2 p-5 sm:p-6 space-y-4 ${result.cardClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {result.qualified ? (
                <CheckCircle2 className="w-6 h-6 text-[#065F46] shrink-0" />
              ) : (
                <AlertTriangle className="w-6 h-6 text-rose-600 shrink-0" />
              )}
              <span className="text-sm font-semibold text-slate-700">
                {t("ඇස්තමේන්තුගත ප්‍රතිඵලය:", "Estimated Assessment:")}
              </span>
            </div>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-bold border ${result.badgeClass}`}
            >
              {t(result.categorySi, result.categoryEn)}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed font-medium">
            {t(result.summarySi, result.summaryEn)}
          </p>

          <div className="bg-white/80 rounded-xl p-3.5 border border-slate-200/80 text-xs sm:text-sm text-slate-700 space-y-1.5">
            <p className="font-semibold text-[#0F172A]">
              {t("ඊළඟ පියවර:", "Recommended Next Step:")}
            </p>
            <p>{t(result.nextStepSi, result.nextStepEn)}</p>
          </div>

          <div className="flex items-start gap-2 text-xs text-slate-600 bg-white/60 p-3 rounded-lg">
            <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p>
              {t(
                "සටහන: මෙය සාමාන්‍ය දැනුවත් කිරීම සඳහා වන ඇස්තමේන්තුවක් පමණි. අවසන් තීරණය සුබසාධක ප්‍රතිලාභ මණ්ඩලය (WBB) විසින් සිදු කරන නිල සමීක්ෂණය මත තීරණය වේ.",
                "Disclaimer: This is an informational estimate only, not an official guarantee. Final eligibility is determined by the Welfare Benefits Board (WBB) assessment."
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#appeal"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#065F46] hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
            >
              <span>{t("අභියාචනා ලිපියක් සකසන්න", "Create Appeal Letter")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t("නැවත පරීක්ෂා කරන්න", "Check Again")}</span>
            </button>
          </div>
        </div>
      )}

      <ShareBar />
    </section>
  );
}
