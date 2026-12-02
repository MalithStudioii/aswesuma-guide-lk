"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import {
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  doc,
  updateDoc,
  increment,
  serverTimestamp,
} from "firebase/firestore";
import {
  MessageSquareText,
  ThumbsUp,
  Send,
  ShieldAlert,
  MapPin,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { DISTRICTS, COMMENT_CATEGORIES } from "@/lib/constants";
import { useLanguage } from "@/lib/LanguageContext";
import ShareBar from "./ShareBar";

const COOLDOWN_KEY = "aswesuma_last_comment_ts";
const LIKED_KEY = "aswesuma_liked_comments";
const COOLDOWN_MS = 30 * 1000;
const EMPTY_LIKES = {};

function subscribeLikes(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("aswesuma-likes-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("aswesuma-likes-update", callback);
  };
}

let cachedRawLikes = null;
let cachedParsedLikes = EMPTY_LIKES;

function getLikesSnapshot() {
  try {
    const raw = localStorage.getItem(LIKED_KEY);
    if (raw !== cachedRawLikes) {
      cachedRawLikes = raw;
      cachedParsedLikes = raw ? JSON.parse(raw) : EMPTY_LIKES;
    }
    return cachedParsedLikes;
  } catch {
    return EMPTY_LIKES;
  }
}

function getLikesServerSnapshot() {
  return EMPTY_LIKES;
}

// Basic profanity list (English + common transliterated Sinhala)
const PROFANITY_REGEX =
  /\b(fuck|shit|bitch|asshole|bastard|idiot|stupid|piss|huththa|pakaya|vesi|balla|ponnaya)\b/i;

// Sri Lankan NIC (9 digits + V/X or 12 digits) & long digit sequences (phone/bank account)
const NIC_PATTERN = /\b(?:\d{9}[vVxX]|\d{12})\b/;
const LONG_DIGITS_PATTERN = /\d{9,}/;

function formatRelativeTime(timestamp, t) {
  if (!timestamp) return t("දැන්", "Just now");
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSec < 60) return t("මොහොතකට පෙර", "Just now");
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} ${t("මිනිත්තු පෙර", "mins ago")}`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} ${t("පැය පෙර", "hrs ago")}`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay} ${t("දින පෙර", "days ago")}`;
}

export default function CommunityComments() {
  const { t } = useLanguage();

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [selectedDistrictFilter, setSelectedDistrictFilter] = useState("all");

  // Form state
  const [name, setName] = useState("");
  const [district, setDistrict] = useState(DISTRICTS[0].si);
  const [category, setCategory] = useState(COMMENT_CATEGORIES[0].id);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const likedIds = useSyncExternalStore(
    subscribeLikes,
    getLikesSnapshot,
    getLikesServerSnapshot
  );

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      return;
    }

    const q = query(
      collection(db, "comments"),
      orderBy("createdAt", "desc"),
      limit(60)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        setComments(items);
        setLoading(false);
      },
      (err) => {
        console.error("Firestore read error:", err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const trimmedMsg = message.trim();
    if (!trimmedMsg) {
      setErrorMsg(
        t("කරුණාකර ඔබේ අදහස හෝ ගැටලුව ඇතුළත් කරන්න.", "Please enter your message.")
      );
      return;
    }

    if (trimmedMsg.length > 400) {
      setErrorMsg(
        t(
          "පණිවිඩය අකුරු 400 කට වඩා අඩු විය යුතුය.",
          "Message must be 400 characters or less."
        )
      );
      return;
    }

    // Privacy Guard: Block NIC or Phone/Bank digits
    if (NIC_PATTERN.test(trimmedMsg) || LONG_DIGITS_PATTERN.test(trimmedMsg)) {
      setErrorMsg(
        t(
          "ආරක්ෂිත අවවාදයයි: ඔබේ ජාතික හැඳුනුම්පත් අංක (NIC), දුරකථන අංක හෝ බැංකු ගිණුම් අංක ප්‍රසිද්ධියේ පළ නොකරන්න!",
          "Privacy Warning: Do not post NIC numbers, phone numbers, or bank account numbers publicly!"
        )
      );
      return;
    }

    // Basic Profanity Guard
    if (PROFANITY_REGEX.test(trimmedMsg) || PROFANITY_REGEX.test(name)) {
      setErrorMsg(
        t(
          "කරුණාකර සභ්‍ය භාෂාවක් භාවිතා කරන්න.",
          "Please use respectful language."
        )
      );
      return;
    }

    // 30-second cooldown check
    try {
      const lastTs = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
      const remaining = Math.ceil((COOLDOWN_MS - (Date.now() - lastTs)) / 1000);
      if (remaining > 0) {
        setErrorMsg(
          t(
            `නව පණිවිඩයක් පළ කිරීමට තව තත්පර ${remaining} ක් රැඳී සිටින්න.`,
            `Please wait ${remaining} seconds before posting again.`
          )
        );
        return;
      }
    } catch {
      // Ignore storage errors
    }

    if (!isFirebaseConfigured || !db) {
      setErrorMsg(
        t(
          "Firebase දත්ත ගබඩාව තවමත් සම්බන්ධ කර නොමැත (.env.local පරීක්ෂා කරන්න).",
          "Firebase Firestore is not configured yet. Please set NEXT_PUBLIC_FIREBASE_* in .env.local."
        )
      );
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "comments"), {
        name: name.trim() || "පරිශීලකයෙක්",
        district,
        category,
        message: trimmedMsg,
        helpfulCount: 0,
        createdAt: serverTimestamp(),
      });

      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch {
        // Ignore
      }

      setMessage("");
      setSuccessMsg(
        t(
          "ඔබගේ අදහස සාර්ථකව පළ කරන ලදී!",
          "Your comment has been posted successfully!"
        )
      );
    } catch (err) {
      console.error("Error adding comment:", err);
      setErrorMsg(
        t(
          "පණිවිඩය පළ කිරීමේදී දෝෂයක් ඇති විය. පසුව නැවත උත්සාහ කරන්න.",
          "Failed to post comment. Please try again later."
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = async (commentId) => {
    if (!isFirebaseConfigured || !db || likedIds[commentId]) return;

    const updatedLikes = { ...likedIds, [commentId]: true };
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify(updatedLikes));
      window.dispatchEvent(new Event("aswesuma-likes-update"));
      await updateDoc(doc(db, "comments", commentId), {
        helpfulCount: increment(1),
      });
    } catch (err) {
      console.error("Failed to upvote:", err);
    }
  };

  const filteredComments =
    selectedDistrictFilter === "all"
      ? comments
      : comments.filter((c) => c.district === selectedDistrictFilter);

  return (
    <section
      id="community"
      className="scroll-mt-36 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7"
    >
      <div className="mb-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#065F46] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          <MessageSquareText className="w-3.5 h-3.5" />
          {t("දිස්ත්‍රික් ප්‍රජා තොරතුරු", "District Community Updates")}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] mt-2">
          {t("ප්‍රජා අදහස් සහ දිස්ත්‍රික් තොරතුරු", "Community Comments & District Q&A")}
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          {t(
            "ඔබගේ දිස්ත්‍රික්කයේ අස්වැසුම ගෙවීම් සහ ප්‍රාදේශීය ලේකම් කාර්යාල තොරතුරු අන් අය සමඟ බෙදාගන්න.",
            "Share payment updates, ask questions, and help fellow citizens in your district."
          )}
        </p>
      </div>

      {/* Privacy Notice */}
      <div className="mb-5 flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
        <ShieldAlert className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
        <p>
          {t(
            "පෞද්ගලිකත්ව ආරක්ෂාව: NIC අංක, දුරකථන අංක හෝ බැංකු ගිණුම් අංක කිසිවිටෙකත් මෙහි සඳහන් නොකරන්න.",
            "Privacy Guard Active: Never post NIC numbers, phone numbers, or bank account details."
          )}
        </p>
      </div>

      {/* Post Comment Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-7 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t("ඔබේ නම (විකල්ප)", "Name (Optional)")}
            </label>
            <input
              type="text"
              value={name}
              maxLength={40}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("පරිශීලකයෙක්", "Anonymous")}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#065F46]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t("දිස්ත්‍රික්කය", "District")}
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#065F46]"
            >
              {DISTRICTS.map((d) => (
                <option key={d.id} value={d.si}>
                  {d.si} ({d.en})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {t("වර්ගය", "Category")}
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#065F46]"
            >
              {COMMENT_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {t(cat.si, cat.en)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-700">
              {t("ඔබගේ පණිවිඩය", "Your Message")} *
            </label>
            <span className="text-[11px] text-slate-500">
              {message.length} / 400
            </span>
          </div>
          <textarea
            rows={3}
            maxLength={400}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t(
              "උදා: ගම්පහ දිස්ත්‍රික්කයේ මේ මාසයේ ගෙවීම් බැංකු ගිණුමට ලැබුණාද?",
              "e.g., Has this month's payment been credited in Gampaha district?"
            )}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#065F46]"
          />
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-emerald-800 disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          <span>{t("අදහස පළ කරන්න", "Post Comment")}</span>
        </button>
      </form>

      {/* District Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <h3 className="text-base font-bold text-[#0F172A]">
          {t("නවතම ප්‍රජා අදහස්", "Recent Community Updates")} (
          {filteredComments.length})
        </h3>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#065F46] shrink-0" />
          <select
            value={selectedDistrictFilter}
            onChange={(e) => setSelectedDistrictFilter(e.target.value)}
            aria-label="Filter by district"
            className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#065F46]"
          >
            <option value="all">
              {t("සියලුම දිස්ත්‍රික්ක", "All Districts")}
            </option>
            {DISTRICTS.map((d) => (
              <option key={d.id} value={d.si}>
                {d.si} ({d.en})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comments Feed */}
      {!isFirebaseConfigured ? (
        <div className="p-5 rounded-xl border border-dashed border-amber-300 bg-amber-50/70 text-center space-y-1.5">
          <p className="text-sm font-semibold text-amber-900">
            {t(
              "Firebase Firestore තවමත් සක්‍රීය කර නොමැත",
              "Firebase Firestore Not Connected Yet"
            )}
          </p>
          <p className="text-xs text-amber-800 max-w-lg mx-auto">
            {t(
              "ප්‍රජා අදහස් සජීවීව ක්‍රියාත්මක කිරීමට .env.local ගොනුවට ඔබගේ NEXT_PUBLIC_FIREBASE_* යතුරු ඇතුළත් කරන්න.",
              "Add your NEXT_PUBLIC_FIREBASE_* environment variables in .env.local to enable live district comments."
            )}
          </p>
        </div>
      ) : loading ? (
        <div className="py-10 flex flex-col items-center justify-center text-slate-500 gap-2">
          <Loader2 className="w-6 h-6 animate-spin text-[#065F46]" />
          <span className="text-sm">{t("තොරතුරු ලබාගනිමින්...", "Loading comments...")}</span>
        </div>
      ) : filteredComments.length === 0 ? (
        <div className="py-8 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-slate-200">
          {t(
            "මෙම දිස්ත්‍රික්කය සඳහා තවමත් අදහස් පළ කර නොමැත. පළමු අදහස ඔබ එක් කරන්න!",
            "No comments for this district yet. Be the first to share an update!"
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredComments.map((item) => {
            const catObj =
              COMMENT_CATEGORIES.find((c) => c.id === item.category) ||
              COMMENT_CATEGORIES[2];
            const catBadge =
              catObj.color === "emerald"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : catObj.color === "amber"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : "bg-slate-100 text-slate-700 border-slate-200";
            const hasLiked = Boolean(likedIds[item.id]);

            return (
              <article
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#0F172A]">
                      {item.name || "පරිශීලකයෙක්"}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                      <MapPin className="w-3 h-3 text-[#065F46]" />
                      {item.district}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${catBadge}`}
                    >
                      {t(catObj.si, catObj.en)}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">
                    {formatRelativeTime(item.createdAt, t)}
                  </span>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                  {item.message}
                </p>

                <div className="pt-1 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => handleUpvote(item.id)}
                    disabled={hasLiked}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      hasLiked
                        ? "bg-emerald-50 text-[#065F46] border-emerald-300"
                        : "bg-white hover:bg-slate-100 text-slate-700 border-slate-200"
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>
                      {t("ප්‍රයෝජනවත්", "Helpful")} 👍 ({item.helpfulCount || 0})
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ShareBar />
    </section>
  );
}
