import { Noto_Sans_Sinhala, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const notoSansSinhala = Noto_Sans_Sinhala({
  variable: "--font-sinhala",
  subsets: ["sinhala", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aswesuma-guide-lk.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aswesuma Guide LK | අස්වැසුම සුදුසුකම්, අභියාචනා PDF සහ තොරතුරු ද්වාරය",
    template: "%s | Aswesuma Guide LK",
  },
  description:
    "ශ්‍රී ලංකාවේ අස්වැසුම සුබසාධන ප්‍රතිලාභ වැඩසටහන පිළිබඳ සරල සිංහල මාර්ගෝපදේශය. සුදුසුකම් පරීක්ෂාව, අභියාචනා ලිපි PDF සකසනය, ගෙවීම් තත්ත්වය පරීක්ෂා කිරීම සහ දිස්ත්‍රික් ප්‍රජා තොරතුරු — NexiaProLanka වෙතින් 100% නොමිලේ.",
  keywords: [
    "Aswesuma status check",
    "Aswesuma appeal letter Sinhala",
    "Aswesuma eligibility",
    "අස්වැසුම සුදුසුකම්",
    "අස්වැසුම අභියාචනා ලිපිය",
    "wbb.gov.lk",
    "iwms.wbb.gov.lk",
    "Sri Lanka welfare benefit",
    "NexiaProLanka",
  ],
  authors: [{ name: "NexiaProLanka" }],
  creator: "NexiaProLanka",
  openGraph: {
    type: "website",
    locale: "si_LK",
    alternateLocale: ["en_LK"],
    url: siteUrl,
    siteName: "Aswesuma Guide LK",
    title: "Aswesuma Guide LK — අස්වැසුම සුදුසුකම්, අභියාචනා PDF සහ තොරතුරු ද්වාරය",
    description:
      "අස්වැසුම සුදුසුකම් පරීක්ෂා කරන්න, නිල ආකෘතියට අනුව අභියාචනා ලිපි PDF ලෙස සකසා ගන්න, සහ දිස්ත්‍රික් මට්ටමේ නවතම තොරතුරු දැනගන්න.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aswesuma Guide LK | NexiaProLanka",
    description:
      "Free public information portal for Sri Lanka Aswesuma welfare benefit eligibility, Sinhala PDF appeal letters, and district updates.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="si"
      className={`${notoSansSinhala.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-emerald-200 selection:text-emerald-950">
        <LanguageProvider>{children}</LanguageProvider>
        <Script id="monetag-vignette" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12404924',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
        <Script id="monetag-ipp" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12404937',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
      </body>
    </html>
  );
}
