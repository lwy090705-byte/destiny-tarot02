"use client";

import { useRouter } from "next/navigation";
import { useI18n } from "@/contexts/i18n-context";

export default function HomePage() {
  const router = useRouter();
  const { language } = useI18n();
  const text =
    language === "ja"
      ? {
          title: "Destiny & Tarot",
          getStarted: "始める",
        }
      : language === "ko"
        ? {
            title: "Destiny & Tarot",
            getStarted: "시작하기",
          }
        : language === "zh"
          ? {
              title: "Destiny & Tarot",
              getStarted: "开始",
            }
          : language === "es"
            ? {
                title: "Destiny & Tarot",
                getStarted: "Comenzar",
              }
            : language === "fr"
              ? {
                  title: "Destiny & Tarot",
                  getStarted: "Commencer",
                }
              : language === "de"
                ? {
                    title: "Destiny & Tarot",
                    getStarted: "Anfangen",
                  }
                : language === "pt"
                  ? {
                      title: "Destiny & Tarot",
                      getStarted: "Começar",
                    }
                  : language === "hi"
                    ? {
                        title: "Destiny & Tarot",
                        getStarted: "शुरू करें",
                      }
                    : language === "vi"
                      ? {
                          title: "Destiny & Tarot",
                          getStarted: "Bắt đầu",
                        }
                      : language === "th"
                        ? {
                            title: "Destiny & Tarot",
                            getStarted: "เริ่มต้น",
                          }
                        : {
                            title: "Destiny & Tarot",
                            getStarted: "Get Started",
                          };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-slate-950 via-purple-950 to-slate-900">
      {/* Enhanced animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Celestial orbs with enhanced glow */}
        <div className="absolute top-10 -left-20 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-pulse" />
        <div className="absolute -bottom-20 right-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-indigo-600 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: "6s" }} />

        {/* Stars */}
        <svg className="absolute inset-0 w-full h-full opacity-40" preserveAspectRatio="none">
          <defs>
            <filter id="starGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Scattered stars */}
          <circle cx="8%" cy="12%" r="1.5" fill="#fbbf24" filter="url(#starGlow)" opacity="0.9" />
          <circle cx="92%" cy="18%" r="1" fill="#f472b6" filter="url(#starGlow)" opacity="0.7" />
          <circle cx="88%" cy="25%" r="1.5" fill="#a78bfa" filter="url(#starGlow)" opacity="0.8" />
          <circle cx="12%" cy="88%" r="1" fill="#60a5fa" filter="url(#starGlow)" opacity="0.6" />
          <circle cx="85%" cy="75%" r="1.5" fill="#fbbf24" filter="url(#starGlow)" opacity="0.7" />
          <circle cx="20%" cy="35%" r="1" fill="#a78bfa" filter="url(#starGlow)" opacity="0.6" />
        </svg>
      </div>

      {/* Main content - Image centric layout */}
      <main className="relative z-10 h-screen flex flex-col items-center justify-between px-4 py-8">
        {/* Top spacing */}
        <div className="flex-none h-12" />

        {/* Center - Main visual with overlaid title */}
        <div className="flex-1 flex items-center justify-center w-full max-w-3xl">
          <div className="relative w-full max-w-md md:max-w-2xl">
            {/* Main mystical illustration - Dragon and crystal ball */}
            <svg viewBox="0 0 400 450" className="w-full h-auto filter drop-shadow-2xl">
              {/* Background glow */}
              <defs>
                <radialGradient id="bgGlow" cx="50%" cy="40%">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="crystalGlow" cx="35%" cy="35%">
                  <stop offset="0%" stopColor="#c084fc" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#a855f7" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.1" />
                </radialGradient>
                <linearGradient id="dragonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f472b6" />
                  <stop offset="50%" stopColor="#c084fc" />
                  <stop offset="100%" stopColor="#7c3aed" />
                </linearGradient>
                <filter id="glow2">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Background glow circle */}
              <circle cx="200" cy="180" r="160" fill="url(#bgGlow)" />

              {/* Crystal ball - main element */}
              <circle cx="200" cy="200" r="85" fill="url(#crystalGlow)" opacity="0.6" />
              <circle cx="200" cy="200" r="80" fill="none" stroke="#a78bfa" strokeWidth="2" opacity="0.8" />
              <circle cx="200" cy="200" r="70" fill="none" stroke="#d946ef" strokeWidth="1" opacity="0.4" />

              {/* Inner crystal light rays */}
              <g opacity="0.5" strokeLinecap="round" filter="url(#glow2)">
                <line x1="200" y1="120" x2="200" y2="80" stroke="#fbbf24" strokeWidth="2" />
                <line x1="260" y1="140" x2="290" y2="110" stroke="#60a5fa" strokeWidth="2" />
                <line x1="140" y1="140" x2="110" y2="110" stroke="#f472b6" strokeWidth="2" />
                <line x1="200" y1="280" x2="200" y2="320" stroke="#a78bfa" strokeWidth="2" />
              </g>

              {/* Dragon curve wrapping around crystal - stylized */}
              <g fill="none" stroke="url(#dragonGradient)" strokeWidth="3" opacity="0.8">
                {/* Dragon curves */}
                <path d="M 100 180 Q 120 120, 150 100 T 200 80" />
                <path d="M 300 180 Q 280 120, 250 100 T 200 80" />
                <path d="M 150 280 Q 170 320, 200 340 T 250 360" />
                <path d="M 250 280 Q 230 320, 200 340 T 150 360" />
              </g>

              {/* Tarot elements inside crystal */}
              <g opacity="0.6">
                {/* Sun symbol */}
                <circle cx="200" cy="200" r="12" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
                <circle cx="200" cy="200" r="8" fill="#fbbf24" opacity="0.6" />
                {/* Tarot lines */}
                <path d="M 180 200 L 220 200" stroke="#a78bfa" strokeWidth="1" opacity="0.5" />
                <path d="M 200 180 L 200 220" stroke="#a78bfa" strokeWidth="1" opacity="0.5" />
              </g>

              {/* Moon phases indicator */}
              <g opacity="0.6">
                <circle cx="320" cy="100" r="8" fill="none" stroke="#f472b6" strokeWidth="1.5" />
                <circle cx="320" cy="100" r="6" fill="#f472b6" opacity="0.4" />
              </g>
            </svg>

            {/* Title overlay on image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <h1 
                className="text-5xl md:text-7xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-b from-pink-300 via-purple-300 to-indigo-400 font-serif tracking-wider leading-tight"
                style={{
                  textShadow: "0 0 40px rgba(168, 85, 247, 0.8), 0 0 80px rgba(236, 72, 153, 0.4)",
                  filter: "drop-shadow(0 0 30px rgba(168, 85, 247, 0.6))",
                }}
              >
                {text.title}
              </h1>
            </div>
          </div>
        </div>

        {/* Bottom - CTA Button */}
        <div className="flex-none pb-8">
          <button
            onClick={() => router.push("/redirect")}
            className="relative px-10 py-4 text-lg font-semibold text-white rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/60 hover:scale-110 active:scale-95 group overflow-hidden backdrop-blur-sm border border-purple-400/30"
            style={{
              background: "linear-gradient(135deg, #a855f7 0%, #d946ef 50%, #7c3aed 100%)",
              boxShadow: "0 0 30px rgba(168, 85, 247, 0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              {text.getStarted}
              <span className="text-xl">→</span>
            </span>
          </button>
        </div>
      </main>

      {/* CSS animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
}
