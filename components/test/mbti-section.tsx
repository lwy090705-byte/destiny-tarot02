"use client";

import { useRouter } from "next/navigation";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";

export function MbtiSection({ onExecute }: { onExecute?: () => boolean }) {
  const router = useRouter();
  const { language } = useI18n();

  const handleMbtiClick = () => {
    if (onExecute && !onExecute()) {
      return; // 포인트 부족시 진행 안함
    }
    router.push("/mbti");
  };

  return (
    <button
      onClick={handleMbtiClick}
      className="w-full rounded-3xl transition-all duration-300 hover:shadow-xl hover:scale-102 active:scale-98 group overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #064e3b 0%, #047857 25%, #10b981 75%, #6ee7b7 100%)',
        boxShadow: '0 0 0 2px #D4AF37, 0 12px 30px rgba(16, 185, 129, 0.35)',
        position: 'relative',
      }}
    >
      {/* 배너 내부 콘텐츠 */}
      <div className="relative py-6 px-4 sm:px-6 md:px-8 min-h-28">
        {/* 배경 글로우 */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          <div
            className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity duration-300"
            style={{
              background: 'radial-gradient(circle at 15% 50%, rgba(255,255,255,0.4), transparent 50%)',
            }}
          />
        </div>

        {/* 메인 콘텐츠 - flex-column 기반 레이아웃 */}
        <div className="relative z-10 flex flex-col justify-center gap-1.5 text-center">
          {/* 제목 - 길이 대응 */}
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-tight line-clamp-2">
            {getTranslation(language, "mbti.title")}
          </h3>
          
          {/* 부제목 - 반응형 폰트 */}
          <p className="text-xs sm:text-sm md:text-sm text-white/95 font-medium line-clamp-2">
            {getTranslation(language, "mbti.subtitle")}
          </p>
          
          {/* 설명 - 줄임 처리 */}
          <p className="text-xs text-white/90 font-normal tracking-tight line-clamp-2">
            {getTranslation(language, "mbti.description")}
          </p>
        </div>

        {/* HOT 배지 - 우측 상단 고정 (절대 위치) */}
        <div 
          className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-5 md:right-5 z-20"
        >
          <div
            className="px-2 py-0.5 rounded-full text-white text-xs font-semibold tracking-wide whitespace-nowrap"
            style={{
              background: 'linear-gradient(135deg, #ff1744 0%, #d946ef 100%)',
              boxShadow: '0 2px 8px rgba(255, 23, 68, 0.25)',
            }}
          >
            HOT
          </div>
        </div>
      </div>
    </button>
  );
}
