import { createContext, useContext, useState, type ReactNode } from "react";
import en from "@/locales/en.json";
import ms from "@/locales/ms.json";
type Language = "en" | "ms";
const LanguageContext = createContext({
  language: "en" as Language,
  setLanguage: (_language: Language) => {},
  t: en,
});
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: language === "en" ? en : ms }}>
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  return useContext(LanguageContext);
}
