"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { I18nProvider } from "@/contexts/i18n-context";
import { PiAuthProvider, usePiAuth } from "@/contexts/pi-auth-context";
import { AuthLoadingScreen } from "./auth-loading-screen";

function AppContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated } = usePiAuth();
  
  // MBTI 페이지는 인증 필요 없음
  if (pathname?.startsWith("/mbti")) {
    return <>{children}</>;
  }
  
  if (!isAuthenticated) return <AuthLoadingScreen />;
  return <>{children}</>;
}

export function AppWrapper({ children }: { children: ReactNode }) {
  return (
    <PiAuthProvider>
      <I18nProvider>
        <AppContent>{children}</AppContent>
      </I18nProvider>
    </PiAuthProvider>
  );
}
