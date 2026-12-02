"use client";

import { useState } from "react";
import { Share2, Copy, Check, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

function getRootUrl() {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return "https://aswesuma-guide-lk.vercel.app";
}

export default function ShareBar({ variant = "inline" }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleWhatsAppShare = () => {
    const origin = getRootUrl();
    const text =
      "අස්වැසුම සුදුසුකම් පරීක්ෂා කිරීමට, අභියාචනා ලිපි PDF ලෙස සකසා ගැනීමට සහ නවතම ගෙවීම් තොරතුරු දැනගැනීමට පිවිසෙන්න 👉 " +
      origin;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleFacebookShare = () => {
    const origin = getRootUrl();
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(origin)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const copyRootUrl = async () => {
    const origin = getRootUrl();
    try {
      await navigator.clipboard.writeText(origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const input = document.createElement("input");
      input.value = origin;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleNativeOrCopyShare = async () => {
    const origin = getRootUrl();
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: "Aswesuma Guide LK — NexiaProLanka",
          text: "අස්වැසුම සුදුසුකම් පරීක්ෂා කිරීමට, අභියාචනා ලිපි PDF ලෙස සකසා ගැනීමට සහ නවතම ගෙවීම් තොරතුරු දැනගැනීමට පිවිසෙන්න:",
          url: origin,
        });
        return;
      } catch (err) {
        // If user cancelled native share, do nothing; otherwise fall back to copy
        if (err && err.name === "AbortError") return;
      }
    }
    await copyRootUrl();
  };

  if (variant === "sticky") {
    return (
      <>
        {copied && (
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#0F172A] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>සබැඳිය පිටපත් විය!</span>
          </div>
        )}

        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
          <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-center sm:justify-between gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0F172A]">
              <Share2 className="w-4 h-4 text-[#065F46] shrink-0" />
              <span>
                {t(
                  "මෙම වෙබ් අඩවිය අන් අය සමඟ බෙදාගෙන උදව් කරන්න:",
                  "Share this website to help others:"
                )}
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleFacebookShare}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#1877F2] hover:bg-[#1465d8] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 shrink-0" />
                <span>Facebook</span>
              </button>

              <button
                type="button"
                onClick={handleNativeOrCopyShare}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#D97706] hover:bg-amber-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{t("පිටපත් විය!", "Copied!")}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 shrink-0" />
                    <span>{t("තවත් / Share", "More / Share")}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700">
        <Share2 className="w-4 h-4 text-[#065F46] shrink-0" />
        <span>
          {t(
            "මෙම ප්‍රයෝජනවත් තොරතුර අන් අය සමඟත් බෙදාගන්න:",
            "Share this helpful portal with friends & family:"
          )}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={handleFacebookShare}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1877F2] hover:bg-[#1465d8] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          <span>Facebook</span>
        </button>
        <button
          type="button"
          onClick={copyRootUrl}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0F172A] border border-slate-300 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#065F46]" />
              <span className="text-[#065F46]">සබැඳිය පිටපත් විය!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>{t("සබැඳිය පිටපත් කරන්න", "Copy Link")}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
