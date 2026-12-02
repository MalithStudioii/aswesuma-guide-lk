"use client";

import { createContext, useContext, useState } from "react";

const LanguageContext = createContext({
  lang: "si",
  toggleLang: () => {},
  t: (si, en) => si,
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("si");

  const toggleLang = () => {
    setLang((prev) => (prev === "si" ? "en" : "si"));
  };

  const t = (si, en) => (lang === "si" ? si : en);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
