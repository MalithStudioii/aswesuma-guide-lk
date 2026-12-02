"use client";

import { useState, useRef, useEffect } from "react";
import { FileDown, FileText, ShieldCheck, Eye, Loader2 } from "lucide-react";
import { DISTRICTS, APPEAL_REASONS } from "@/lib/constants";
import { useLanguage } from "@/lib/LanguageContext";
import ShareBar from "./ShareBar";

function FormalLetterContent({ form, todayFormatted, letterBody, isPrintSheet = false }) {
  const baseStyle = {
    backgroundColor: "#ffffff",
    color: "#111827",
    fontFamily: "'Noto Sans Sinhala', var(--font-sinhala), sans-serif",
    letterSpacing: "normal",
    wordBreak: "keep-all",
    overflowWrap: "break-word",
    lineHeight: "1.75",
    fontSize: "13.5px",
    boxSizing: "border-box",
    ...(isPrintSheet
      ? {
          width: "794px",
          minHeight: "1123px",
          padding: "56px 64px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }
      : {
          width: "100%",
          maxWidth: "794px",
          padding: "32px 36px",
          margin: "0 auto",
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        }),
  };

  return (
    <div style={baseStyle}>
      <div>
        {/* Sender Block */}
        <div style={{ marginBottom: "22px", textAlign: "left" }}>
          <div style={{ fontWeight: 700, color: "#111827" }}>
            {form.fullName.trim() || "................................................."}
          </div>
          <div style={{ whiteSpace: "pre-line", color: "#1f2937" }}>
            {form.address.trim() ||
              ".................................................\n................................................."}
          </div>
          {form.nicNumber.trim() && (
            <div style={{ color: "#1f2937" }}>
              ජා.හැ.අංකය: {form.nicNumber.trim()}
            </div>
          )}
          {form.phoneNumber.trim() && (
            <div style={{ color: "#1f2937" }}>
              දුරකථන අංකය: {form.phoneNumber.trim()}
            </div>
          )}
          <div style={{ color: "#1f2937", marginTop: "4px" }}>
            දිනය: {todayFormatted}
          </div>
        </div>

        {/* Recipient Block */}
        <div style={{ marginBottom: "22px", color: "#111827" }}>
          <div>ප්‍රාදේශීය ලේකම්තුමා,</div>
          <div>
            ප්‍රාදේශීය ලේකම් කාර්යාලය,{" "}
            <span style={{ fontWeight: 600 }}>
              {form.divisionalSec.trim() || "........................"}
            </span>
            ,
          </div>
          <div>
            <span style={{ fontWeight: 600 }}>{form.district}</span> දිස්ත්‍රික්කය.
          </div>
          <div style={{ marginTop: "6px", color: "#374151", fontStyle: "italic" }}>
            (ග්‍රාම නිලධාරී වසම:{" "}
            <span style={{ fontWeight: 600 }}>
              {form.gnDivision.trim() || "........................"}
            </span>
            {" | "}ගෘහ ඒකක අංකය:{" "}
            <span style={{ fontWeight: 600 }}>
              {form.hhNumber.trim() || "........................"}
            </span>
            )
          </div>
        </div>

        {/* Salutation & Subject Heading */}
        <div style={{ marginBottom: "14px", color: "#111827" }}>
          මහත්මයාණෙනි / මහත්මියණි,
        </div>

        <div
          style={{
            fontWeight: 700,
            textDecoration: "underline",
            marginTop: "8px",
            marginBottom: "18px",
            color: "#111827",
          }}
        >
          අස්වැසුම සුබසාධන ප්‍රතිලාභ වැඩසටහන සඳහා අභියාචනයක් ඉදිරිපත් කිරීම
        </div>

        {/* Body Paragraphs */}
        <p style={{ marginBottom: "14px", textAlign: "justify", color: "#111827" }}>
          {letterBody}
        </p>

        <p style={{ marginBottom: "18px", textAlign: "justify", color: "#111827" }}>
          එබැවින්, අපගේ ගෘහ ඒකකයේ සැබෑ ආර්ථික හා සමාජීය තත්ත්වය පිළිබඳව නැවත සමාලෝචනයක් සිදු කර, අස්වැසුම සුබසාධන ප්‍රතිලාභ ලබා ගැනීම සඳහා සුදුසු කාණ්ඩයකට අපව ඇතුළත් කර දෙන මෙන් ඉතා කාරුණිකව ඉල්ලා සිටිමි. මේ සඳහා අවශ්‍ය සියලුම සත්‍ය තොරතුරු හා ලියකියවිලි ඉදිරිපත් කිරීමට මම සූදානම්ව සිටිමි.
        </p>

        {/* Signature Block */}
        <div style={{ marginTop: "26px", color: "#111827" }}>
          <div>ස්තුතියි,</div>
          <div style={{ marginTop: "2px" }}>මෙයට විශ්වාසී,</div>
          <div style={{ marginTop: "32px" }}>
            ....................................................
          </div>
          <div style={{ fontWeight: 700 }}>
            {form.fullName.trim() || "(අයදුම්කරුගේ සම්පූර්ණ නම)"}
          </div>
          <div style={{ color: "#1f2937" }}>
            ජා.හැ.අංකය: {form.nicNumber.trim() || "........................"}
          </div>
          <div style={{ color: "#1f2937" }}>
            දුරකථන අංකය: {form.phoneNumber.trim() || "........................"}
          </div>
        </div>
      </div>

      {/* Subtle Footer Note */}
      <div
        style={{
          marginTop: "28px",
          paddingTop: "10px",
          borderTop: "1px solid #e5e7eb",
          fontSize: "10.5px",
          color: "#6b7280",
          textAlign: "center",
        }}
      >
        Aswesuma Guide LK (NexiaProLanka) මගින් සකසන ලදී — මුද්‍රණය කර අත්සන් තබා ප්‍රාදේශීය ලේකම් කාර්යාලයට භාර දෙන්න.
      </div>
    </div>
  );
}

export default function AppealGenerator() {
  const { t } = useLanguage();
  const printRef = useRef(null);

  const [form, setForm] = useState({
    fullName: "",
    address: "",
    nicNumber: "",
    phoneNumber: "",
    district: DISTRICTS[0].si,
    divisionalSec: "",
    gnDivision: "",
    hhNumber: "",
    reasonId: APPEAL_REASONS[0].id,
    customReason: "",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [todayFormatted, setTodayFormatted] = useState("YYYY-MM-DD");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const dd = String(now.getDate()).padStart(2, "0");
      setTodayFormatted(`${yyyy}-${mm}-${dd}`);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const selectedReason =
    APPEAL_REASONS.find((r) => r.id === form.reasonId) || APPEAL_REASONS[0];

  const letterBody =
    form.reasonId === "custom"
      ? form.customReason.trim() ||
        "අපගේ පවුල අස්වැසුම සුබසාධන ප්‍රතිලාභ සඳහා සුදුසුකම් සපුරා ඇති බැවින්, අපගේ තොරතුරු නැවත පරීක්ෂා කර සුදුසු ප්‍රතිලාභ ලබා දෙන ලෙස කාරුණිකව ඉල්ලා සිටිමි."
      : selectedReason.bodySi;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleDownloadPDF = async () => {
    if (!printRef.current) return;
    setIsGenerating(true);

    try {
      if (typeof document !== "undefined" && document.fonts?.ready) {
        await document.fonts.ready;
      }

      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const canvas = await html2canvas(printRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        width: 794,
        windowWidth: 794,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth(); // 210mm
      const pageHeight = pdf.internal.pageSize.getHeight(); // 297mm

      let renderWidth = pageWidth;
      let renderHeight = (canvas.height * pageWidth) / canvas.width;

      // Guarantee strict single-A4-page fit without bottom cutoff
      if (renderHeight > pageHeight) {
        const ratio = pageHeight / renderHeight;
        renderHeight = pageHeight;
        renderWidth = pageWidth * ratio;
      }

      const xOffset = (pageWidth - renderWidth) / 2;
      pdf.addImage(imgData, "PNG", xOffset, 0, renderWidth, renderHeight);
      pdf.save("aswesuma-appeal-letter.pdf");
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert(
        t(
          "PDF සෑදීමේදී දෝෂයක් ඇති විය. කරුණාකර නැවත උත්සාහ කරන්න.",
          "Could not generate PDF. Please try again."
        )
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section
      id="appeal"
      className="scroll-mt-36 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7"
    >
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
          <FileText className="w-3.5 h-3.5" />
          {t("නොමිලේ A4 PDF ලිපි සකසනය", "Free A4 PDF Letter Generator")}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-2">
          {t("අභියාචනා ලිපි සකසනය", "Appeal & Objection Letter Generator")}
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          {t(
            "පහත තොරතුරු පුරවා ප්‍රාදේශීය ලේකම් කාර්යාලයට භාරදිය හැකි නිල අභියාචනා ලිපිය PDF එකක් ලෙස බාගත කරගන්න.",
            "Fill in your details below to preview and download a formal A4 Sinhala appeal letter ready to submit to your Divisional Secretariat."
          )}
        </p>
      </div>

      {/* Zero Storage Privacy Banner */}
      <div className="mb-6 flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs sm:text-sm text-emerald-950">
        <ShieldCheck className="w-5 h-5 text-[#065F46] shrink-0 mt-0.5" />
        <p>
          {t(
            "ඔබ මෙහි ඇතුළත් කරන නම, ලිපිනය, NIC හෝ දුරකථන අංක කිසිදු සර්වරයක හෝ දත්ත ගබඩාවක ගබඩා නොවේ. PDF ලිපිය සම්පූර්ණයෙන්ම ඔබගේ උපාංගය තුළම නිර්මාණය වේ.",
            "Zero Server Storage: Your name, address, NIC, and phone number are NEVER saved to any server or database. The PDF is generated 100% locally on your device."
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-1">
              {t("අයදුම්කරුගේ සම්පූර්ණ නම", "Applicant Full Name")} *
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder={t("උදා: කේ. ඒ. සුනිල් පෙරේරා", "e.g., K. A. Sunil Perera")}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-1">
              {t("ලිපිනය", "Address")} *
            </label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              placeholder={t("උදා: අංක 45, පන්සල පාර, කැලණිය", "e.g., No. 45, Temple Road, Kelaniya")}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                {t("ජා.හැ.අංකය (NIC)", "NIC Number")}
              </label>
              <input
                type="text"
                value={form.nicNumber}
                onChange={(e) => handleChange("nicNumber", e.target.value)}
                placeholder="198512345678 / 851234567V"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                {t("දුරකථන අංකය", "Phone Number")}
              </label>
              <input
                type="tel"
                value={form.phoneNumber}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
                placeholder="07X XXXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                {t("දිස්ත්‍රික්කය", "District")}
              </label>
              <select
                value={form.district}
                onChange={(e) => handleChange("district", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm bg-white"
              >
                {DISTRICTS.map((d) => (
                  <option key={d.id} value={d.si}>
                    {d.si} ({d.en})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                {t("ප්‍රාදේශීය ලේකම් කොට්ඨාසය", "Divisional Secretariat")} *
              </label>
              <input
                type="text"
                value={form.divisionalSec}
                onChange={(e) => handleChange("divisionalSec", e.target.value)}
                placeholder={t("උදා: කැලණිය", "e.g., Kelaniya")}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                {t("ග්‍රාම නිලධාරී වසම", "GN Division")} *
              </label>
              <input
                type="text"
                value={form.gnDivision}
                onChange={(e) => handleChange("gnDivision", e.target.value)}
                placeholder={t("උදා: පෙතියාගොඩ", "e.g., Pethiyagoda")}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                {t("ගෘහ ඒකක අංකය (HH No)", "HH Number")}
              </label>
              <input
                type="text"
                value={form.hhNumber}
                onChange={(e) => handleChange("hhNumber", e.target.value)}
                placeholder="HH-XXXXXX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-1">
              {t("අභියාචනය ඉදිරිපත් කිරීමට හේතුව", "Reason for Appeal")}
            </label>
            <select
              value={form.reasonId}
              onChange={(e) => handleChange("reasonId", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm bg-white"
            >
              {APPEAL_REASONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {t(r.si, r.en)}
                </option>
              ))}
            </select>
          </div>

          {form.reasonId === "custom" && (
            <div>
              <label className="block text-sm font-semibold text-[#0F172A] mb-1">
                {t("ඔබගේ හේතුව සිංහලෙන් හෝ ඉංග්‍රීසියෙන් ලියන්න", "Describe your reason")}
              </label>
              <textarea
                rows={3}
                value={form.customReason}
                onChange={(e) => handleChange("customReason", e.target.value)}
                placeholder={t(
                  "ඔබගේ පවුලේ තත්ත්වය සහ අභියාචනයට හේතුව කෙටියෙන් සඳහන් කරන්න...",
                  "Briefly explain your household situation and reason for appeal..."
                )}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#065F46] text-sm"
              />
            </div>
          )}

          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#065F46] hover:bg-emerald-800 disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-md transition-colors cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{t("PDF සකසමින් පවතී...", "Generating PDF...")}</span>
              </>
            ) : (
              <>
                <FileDown className="w-5 h-5" />
                <span>{t("අභියාචනා ලිපිය බාගත කරන්න (Download PDF)", "Download Appeal Letter (PDF)")}</span>
              </>
            )}
          </button>
        </div>

        {/* Live Responsive Preview Column */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Eye className="w-4 h-4 text-[#065F46]" />
              {t("සජීවී ලිපි පෙරදසුන (A4 Formal Preview)", "Live Letter Preview (A4)")}
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-300 bg-slate-100 p-3 sm:p-4">
            <FormalLetterContent
              form={form}
              todayFormatted={todayFormatted}
              letterBody={letterBody}
              isPrintSheet={false}
            />
          </div>
        </div>
      </div>

      {/* Off-screen exact A4 (794px x 1123px at 96 DPI) Print Template for crisp single-page PDF */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-9999px",
          top: 0,
          pointerEvents: "none",
          zIndex: -1,
        }}
      >
        <div ref={printRef}>
          <FormalLetterContent
            form={form}
            todayFormatted={todayFormatted}
            letterBody={letterBody}
            isPrintSheet={true}
          />
        </div>
      </div>

      <ShareBar />
    </section>
  );
}
