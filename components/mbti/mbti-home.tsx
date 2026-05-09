"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { Header } from "@/components/test/header";

export function MbtiHome() {
  const router = useRouter();
  const { language } = useI18n();

  return (
    <div className="w-full bg-background">
      <Header />
      <div className="w-full max-w-2xl mx-auto px-4 py-8 min-h-[calc(100vh-200px)] flex flex-col items-center justify-center">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
          {getTranslation(language, "mbti.home.title")}
        </h1>
        <p className="text-xl text-gray-700 mb-2">
          {getTranslation(language, "mbti.home.subtitle")}
        </p>
        <p className="text-gray-600">
          {getTranslation(language, "mbti.home.info1")}
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 w-full max-w-lg">
        <div className={`space-y-4 text-gray-700 ${language === "es" || language === "pt" ? "text-sm md:text-base" : ""}`}>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🧠</span>
            <div>
              <p className={`font-semibold ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.analysis")}</p>
              <p className={`text-sm text-gray-600 ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.analysisDesc")}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">💕</span>
            <div>
              <p className={`font-semibold ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.love")}</p>
              <p className={`text-sm text-gray-600 ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.loveDesc")}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">💼</span>
            <div>
              <p className={`font-semibold ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.career")}</p>
              <p className={`text-sm text-gray-600 ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.careerDesc")}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🤝</span>
            <div>
              <p className={`font-semibold ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.compatibility")}</p>
              <p className={`text-sm text-gray-600 ${language === "es" || language === "pt" ? "line-clamp-2" : ""}`}>{getTranslation(language, "mbti.home.features.compatibilityDesc")}</p>
            </div>
          </div>
        </div>
      </div>

      <Button
        onClick={() => router.push("/mbti/test")}
        className="w-full max-w-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-6 rounded-2xl text-lg mb-4"
      >
        {getTranslation(language, "mbti.home.buttons.start")}
      </Button>

      <Button
        onClick={() => router.push("/")}
        variant="outline"
        className="w-full max-w-lg py-6 rounded-2xl text-lg"
      >
        {getTranslation(language, "mbti.home.buttons.back")}
      </Button>
    </div>
    </div>
  );
}
