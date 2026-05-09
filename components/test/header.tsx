"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/contexts/i18n-context";
import { translations, Language, getTranslation, languages } from "@/lib/translations";

export function Header() {
  try {
    const { language, setLanguage } = useI18n();

    const langCode = { ko: "KR", en: "US", ja: "JP", zh: "CN", es: "ES", fr: "FR", de: "DE", pt: "PT", hi: "HI", vi: "VI", th: "TH", id: "ID" };

    const handleLanguageChange = (value: string) => {
      try {
        setLanguage(value as Language);
      } catch (error) {
        console.warn("[Header] Language change error:", error);
      }
    };

    return (
      <header className="w-full rounded-2xl p-4 mb-8 shadow-lg" style={{ background: 'linear-gradient(90deg, #4a148c 0%, #7b1fa2 100%)', boxShadow: '0 6px 15px rgba(123,31,162,0.3)' }}>
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Icon + Title */}
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="text-3xl flex-shrink-0">🔮</div>
            <h1 className="text-lg font-bold leading-tight text-white">
              {getTranslation(language, "appTitle")}
            </h1>
          </div>

          {/* Right: Language Selector */}
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-auto min-w-fit px-3 border-white/30 h-8 flex-shrink-0 transition-smooth active:scale-98 whitespace-nowrap" style={{ background: "rgba(255, 255, 255, 0.2)", color: "#fff" }}>
              <SelectValue placeholder={`${langCode[language as keyof typeof langCode]} ${languages.find((lang) => lang.code === language)?.label || ""}`} />
            </SelectTrigger>
            <SelectContent className="bg-white animate-fade-in-slide-down">
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {langCode[lang.code as keyof typeof langCode]} {lang.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Subtitle */}
        <p className="text-center mt-4 text-xs line-clamp-2 text-white" style={{ opacity: 0.9 }}>
          {getTranslation(language, "header.subtitle")}
        </p>
      </header>
    );
  } catch (error) {
    console.error("[Header] Render error:", error);
    return <div style={{ height: "80px" }}></div>;
  }
}
