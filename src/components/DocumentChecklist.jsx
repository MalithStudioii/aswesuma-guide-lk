"use client";

import { useState, useSyncExternalStore } from "react";
import { ClipboardList, CheckSquare, Square, RotateCcw } from "lucide-react";
import { DOCUMENT_TABS } from "@/lib/constants";
import { useLanguage } from "@/lib/LanguageContext";
import ShareBar from "./ShareBar";

const STORAGE_KEY = "aswesuma_doc_checklist_v1";
const EMPTY_MAP = {};

function subscribeChecklist(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("aswesuma-checklist-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("aswesuma-checklist-update", callback);
  };
}

let cachedRawChecklist = null;
let cachedParsedChecklist = EMPTY_MAP;

function getChecklistSnapshot() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRawChecklist) {
      cachedRawChecklist = raw;
      cachedParsedChecklist = raw ? JSON.parse(raw) : EMPTY_MAP;
    }
    return cachedParsedChecklist;
  } catch {
    return EMPTY_MAP;
  }
}

function getChecklistServerSnapshot() {
  return EMPTY_MAP;
}

export default function DocumentChecklist() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(DOCUMENT_TABS[0].id);
  const checkedIds = useSyncExternalStore(
    subscribeChecklist,
    getChecklistSnapshot,
    getChecklistServerSnapshot
  );

  const toggleItem = (id) => {
    const next = { ...checkedIds, [id]: !checkedIds[id] };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("aswesuma-checklist-update"));
    } catch {
      // Ignore storage write errors
    }
  };

  const resetCurrentTab = () => {
    const currentTabObj = DOCUMENT_TABS.find((tab) => tab.id === activeTab);
    if (!currentTabObj) return;

    const next = { ...checkedIds };
    currentTabObj.items.forEach((item) => {
      delete next[item.id];
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("aswesuma-checklist-update"));
    } catch {
      // Ignore
    }
  };

  const currentTabObj =
    DOCUMENT_TABS.find((tab) => tab.id === activeTab) || DOCUMENT_TABS[0];
  const completedCount = currentTabObj.items.filter(
    (item) => checkedIds[item.id]
  ).length;
  const totalCount = currentTabObj.items.length;

  return (
    <section
      id="documents"
      className="scroll-mt-36 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#065F46] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            <ClipboardList className="w-3.5 h-3.5" />
            {t("ලියකියවිලි පරීක්ෂාව", "Document Preparation")}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-2">
            {t("අවශ්‍ය ලියකියවිලි ලැයිස්තුව", "Interactive Document Checklist")}
          </h2>
        </div>

        <span className="text-xs sm:text-sm font-semibold text-[#065F46] bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 self-start sm:self-auto">
          {completedCount} / {totalCount} {t("සූදානම්", "Ready")}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {DOCUMENT_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#065F46] text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {t(tab.titleSi, tab.titleEn)}
            </button>
          );
        })}
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {currentTabObj.items.map((item) => {
          const isChecked = Boolean(checkedIds[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                isChecked
                  ? "bg-emerald-50/70 border-emerald-300 text-emerald-950"
                  : "bg-slate-50/60 border-slate-200 hover:border-emerald-300 text-[#0F172A]"
              }`}
            >
              {isChecked ? (
                <CheckSquare className="w-5 h-5 text-[#065F46] shrink-0 mt-0.5" />
              ) : (
                <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              )}
              <span
                className={`text-sm sm:text-base leading-snug ${
                  isChecked ? "line-through text-slate-500" : "font-medium"
                }`}
              >
                {t(item.si, item.en)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>
          {t(
            "ඔබ සලකුණු කරන ලියකියවිලි ඔබගේ උපාංගයේ ස්වයංක්‍රීයව සුරැකේ.",
            "Your checklist progress is saved locally in your browser."
          )}
        </span>
        {completedCount > 0 && (
          <button
            type="button"
            onClick={resetCurrentTab}
            className="inline-flex items-center gap-1 text-slate-600 hover:text-[#0F172A] font-medium cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t("නැවත සකසන්න", "Reset")}</span>
          </button>
        )}
      </div>

      <ShareBar />
    </section>
  );
}
