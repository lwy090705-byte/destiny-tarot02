"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, languages } from "@/lib/translations";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = "app_language";

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ko");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (savedLanguage && languages.some(l => l.code === savedLanguage)) {
        setLanguageState(savedLanguage as Language);
      }
    } catch (error) {
      console.warn("[i18n] Failed to read from localStorage:", error);
    }
  }, []);
  
  const handleSetLanguage = (lang: Language) => {
    if (languages.some(l => l.code === lang)) {
      setLanguageState(lang);
      try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      } catch (error) {
        console.warn("[i18n] Failed to write to localStorage:", error);
      }
    }
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage: handleSetLanguage }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}
