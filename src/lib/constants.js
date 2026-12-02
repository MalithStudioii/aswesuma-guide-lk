export const DISTRICTS = [
  { id: "colombo", si: "කොළඹ", en: "Colombo" },
  { id: "gampaha", si: "ගම්පහ", en: "Gampaha" },
  { id: "kalutara", si: "කළුතර", en: "Kalutara" },
  { id: "kandy", si: "මහනුවර", en: "Kandy" },
  { id: "matale", si: "මාතලේ", en: "Matale" },
  { id: "nuwara-eliya", si: "නුවරඑළිය", en: "Nuwara Eliya" },
  { id: "galle", si: "ගාල්ල", en: "Galle" },
  { id: "matara", si: "මාතර", en: "Matara" },
  { id: "hambantota", si: "හම්බන්තොට", en: "Hambantota" },
  { id: "jaffna", si: "යාපනය", en: "Jaffna" },
  { id: "kilinochchi", si: "කිලිනොච්චිය", en: "Kilinochchi" },
  { id: "mannar", si: "මන්නාරම", en: "Mannar" },
  { id: "vavuniya", si: "වවුනියාව", en: "Vavuniya" },
  { id: "mullaitivu", si: "මුලතිව්", en: "Mullaitivu" },
  { id: "batticaloa", si: "මඩකලපුව", en: "Batticaloa" },
  { id: "ampara", si: "අම්පාර", en: "Ampara" },
  { id: "trincomalee", si: "ත්‍රිකුණාමලය", en: "Trincomalee" },
  { id: "kurunegala", si: "කුරුණෑගල", en: "Kurunegala" },
  { id: "puttalam", si: "පුත්තලම", en: "Puttalam" },
  { id: "anuradhapura", si: "අනුරාධපුරය", en: "Anuradhapura" },
  { id: "polonnaruwa", si: "පොළොන්නරුව", en: "Polonnaruwa" },
  { id: "badulla", si: "බදුල්ල", en: "Badulla" },
  { id: "monaragala", si: "මොණරාගල", en: "Monaragala" },
  { id: "ratnapura", si: "රත්නපුර", en: "Ratnapura" },
  { id: "kegalle", si: "කෑගල්ල", en: "Kegalle" },
];

export const APPEAL_REASONS = [
  {
    id: "not-included",
    si: "සුදුසුකම් තිබියදීත් නම ඇතුළත් නොවීම",
    en: "Eligible but name not included in the beneficiary list",
    bodySi:
      "මාගේ පවුල අස්වැසුම සුබසාධන ප්‍රතිලාභ ලැබීමට සුදුසුකම් සපුරා තිබියදීත්, ප්‍රකාශයට පත් කරන ලද ප්‍රතිලාභී නාමලේඛනයට අපගේ නම ඇතුළත් වී නොමැති බව කාරුණිකව දන්වා සිටිමි.",
  },
  {
    id: "wrong-category",
    si: "වැරදි කාණ්ඩයකට ඇතුළත් කර තිබීම",
    en: "Placed in an incorrect benefit category",
    bodySi:
      "අපගේ පවුලේ සැබෑ ආර්ථික හා සමාජීය තත්ත්වය සැලකිල්ලට ගැනීමේදී, අපව දැනට ඇතුළත් කර ඇති ප්‍රතිලාභී කාණ්ඩය නිවැරදි නොවන බැවින් අපගේ කාණ්ඩය නැවත සමාලෝචනය කරන ලෙස කාරුණිකව ඉල්ලා සිටිමි.",
  },
  {
    id: "circumstance-changed",
    si: "පවුලේ ආදායම් / තත්ත්වය වෙනස් වීම",
    en: "Change in household income or family circumstances",
    bodySi:
      "මෑත කාලීනව අපගේ පවුලේ ආදායම් මාර්ග හා ජීවන තත්ත්වය පහළ වැටී ඇති බැවින් (රැකියා අහිමි වීම / රෝගී තත්ත්වය / පවුලේ වෙනස්වීම්), අපගේ තොරතුරු නැවත පරීක්ෂා කර සුදුසු ප්‍රතිලාභ ලබා දෙන ලෙස ඉල්ලා සිටිමි.",
  },
  {
    id: "data-error",
    si: "තොරතුරු රැස්කිරීමේදී සිදු වූ දෝෂ නිවැරදි කිරීම",
    en: "Correction of errors made during data collection",
    bodySi:
      "ගෘහ ඒකක තොරතුරු රැස්කිරීමේදී අපගේ පවුලේ ආදායම, වත්කම් හෝ සාමාජික තොරතුරු වැරදි ලෙස සටහන් වී ඇති බැවින් එම දෝෂ නිවැරදි කර නැවත ඇගයීමක් සිදු කරන ලෙස කාරුණිකව ඉල්ලා සිටිමි.",
  },
  {
    id: "custom",
    si: "වෙනත් හේතුවක් (පහතින් සඳහන් කරන්න)",
    en: "Other reason (specify below)",
    bodySi: "",
  },
];

export const DOCUMENT_TABS = [
  {
    id: "new",
    titleSi: "නව අයදුම්පත් / යාවත්කාලීන",
    titleEn: "New / Update Info",
    items: [
      {
        id: "new-nic",
        si: "ගෘහ මූලිකයාගේ සහ පවුලේ වැඩිහිටි සාමාජිකයන්ගේ ජාතික හැඳුනුම්පත් (NIC) පිටපත්",
        en: "Copies of National Identity Cards (NIC) of household head and adult members",
      },
      {
        id: "new-gs",
        si: "ග්‍රාම නිලධාරී සහතිකය / පදිංචිය තහවුරු කිරීමේ ලිපිය",
        en: "Grama Niladhari certificate / Proof of residence",
      },
      {
        id: "new-ele",
        si: "මෑත මාස 3ක විදුලි බිල්පත් (තිබේ නම්)",
        en: "Electricity bills for the last 3 months (if available)",
      },
      {
        id: "new-birth",
        si: "වයස අවුරුදු 18ට අඩු දරුවන්ගේ උප්පැන්න සහතික පිටපත්",
        en: "Birth certificate copies for children under 18 years",
      },
      {
        id: "new-medical",
        si: "නිදන්ගත රෝගීන් හෝ ආබාධිත සාමාජිකයන් සිටී නම් වෛද්‍ය වාර්තා",
        en: "Medical reports for chronically ill or differently-abled family members",
      },
    ],
  },
  {
    id: "appeal",
    titleSi: "අභියාචනා ඉදිරිපත් කිරීම",
    titleEn: "Submitting Appeals",
    items: [
      {
        id: "app-letter",
        si: "නිවැරදිව සම්පූර්ණ කළ අභියාචනා / විරෝධතා ලිපිය (මෙම වෙබ් අඩවියෙන් PDF ලෙස ලබාගත හැක)",
        en: "Duly completed Appeal / Objection letter (can be generated as PDF here)",
      },
      {
        id: "app-hh",
        si: "අස්වැසුම ලියාපදිංචි අංකය (HH Number) හෝ රිසිට්පත",
        en: "Aswesuma Household Number (HH Number) or acknowledgment slip",
      },
      {
        id: "app-nic",
        si: "අයදුම්කරුගේ ජාතික හැඳුනුම්පතේ (NIC) පැහැදිලි පිටපතක්",
        en: "Clear copy of the applicant's National Identity Card (NIC)",
      },
      {
        id: "app-proof",
        si: "ආදායම් අඩුවීම හෝ තත්ත්වය වෙනස්වීම තහවුරු කරන ලියවිලි (ග්‍රාම නිලධාරී වාර්තා / වෛද්‍ය සහතික)",
        en: "Supporting documents proving income drop or change in status (GN report / medical certs)",
      },
    ],
  },
  {
    id: "bank",
    titleSi: "බැංකු ගිණුම් තහවුරු කිරීම",
    titleEn: "Bank Verification",
    items: [
      {
        id: "bank-passbook",
        si: "ප්‍රතිලාභියාගේ නමින් ඇති සක්‍රීය බැංකු පොතේ (Passbook) මුල් පිටුවේ පැහැදිලි පිටපතක්",
        en: "Clear copy of the first page of an active bank passbook in the beneficiary's name",
      },
      {
        id: "bank-state",
        si: "රාජ්‍ය බැංකුවක (BOC, People's Bank, NSB) හෝ අනුමත බැංකුවක ගිණුමක් වීම",
        en: "Account at an approved bank (e.g., BOC, People's Bank, NSB, RDB)",
      },
      {
        id: "bank-nic",
        si: "බැංකු පොතේ නම සහ ජාතික හැඳුනුම්පතේ නම සමාන බව තහවුරු කිරීම",
        en: "Ensure the name on the bank passbook matches the NIC name",
      },
      {
        id: "bank-active",
        si: "ගිණුම අක්‍රීය (Dormant) නොවන බව බැංකුවෙන් තහවුරු කරගැනීම",
        en: "Confirm with the bank that the account is active (not dormant)",
      },
    ],
  },
];

export const COMMENT_CATEGORIES = [
  { id: "payment", si: "ගෙවීම් යාවත්කාලීන", en: "Payment Update", color: "emerald" },
  { id: "question", si: "ගැටලුවක්", en: "Question", color: "amber" },
  { id: "feedback", si: "අදහසක්", en: "Feedback", color: "slate" },
];
