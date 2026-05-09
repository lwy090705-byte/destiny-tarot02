"use client";

import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const { language } = useI18n();

  // 유효한 탭 검증
  const validTabs = ["home", "donation", "community", "recommend", "profile"];
  const isValidTab = (tab: string) => validTabs.includes(tab);

  // 홈 다국어 처리
  const homeText: { [key: string]: string } = {
    ko: "홈",
    en: "Home",
    ja: "ホーム",
    zh: "首页",
    es: "Inicio",
    fr: "Accueil",
    de: "Start",
    pt: "Início",
    hi: "होम",
    vi: "Trang Chủ",
    th: "หน้าแรก"
  };

  // 네비게이션 라벨 다국어 처리
  const getNavLabels = () => {
    const labels: { [key: string]: { [key: string]: string } } = {
      ko: {
        donation: "후원",
        community: "커뮤니티",
        recommend: "추천",
        profile: "프로필"
      },
      en: {
        donation: "Donation",
        community: "Community",
        recommend: "Recommend",
        profile: "Profile"
      },
      ja: {
        donation: "寄付",
        community: "コミュニティ",
        recommend: "推奨",
        profile: "プロフィール"
      },
      zh: {
        donation: "捐赠",
        community: "社区",
        recommend: "推荐",
        profile: "个人资料"
      },
      es: {
        donation: "Apoyo",
        community: "Comunidad",
        recommend: "Recomendado",
        profile: "Perfil"
      },
      fr: {
        donation: "Soutien",
        community: "Communauté",
        recommend: "Recommandé",
        profile: "Profil"
      },
      de: {
        donation: "Support",
        community: "Community",
        recommend: "Tipps",
        profile: "Profil"
      },
      pt: {
        donation: "Doação",
        community: "Comunidade",
        recommend: "Recomendação",
        profile: "Perfil"
      },
      hi: {
        donation: "दान",
        community: "समुदाय",
        recommend: "अनुशंसा",
        profile: "प्रोफ़ाइल"
      },
      vi: {
        donation: "Hỗ Trợ",
        community: "Cộng Đồng",
        recommend: "Gợi Ý",
        profile: "Hồ Sơ"
      },
      th: {
        donation: "สนับสนุน",
        community: "ชุมชน",
        recommend: "ข้อเสนอแนะ",
        profile: "โปรไฟล์"
      }
    };
    return labels[language] || labels.ko;
  };

  const navLabels = getNavLabels();

  const navItems = [
    { id: "home", label: homeText[language] || "홈", icon: "🏠", color: "#2196f3" },
    { id: "donation", label: navLabels.donation, icon: "❤️", color: "#ff4d6d" },
    { id: "community", label: navLabels.community, icon: "💬", color: "#00c853" },
    { id: "recommend", label: navLabels.recommend, icon: "🔗", color: "#ff9800" },
    { id: "profile", label: navLabels.profile, icon: "👤", color: "#7b5cff" },
  ];

  const handleNavClick = (tabId: string) => {
    if (isValidTab(tabId)) {
      onTabChange(tabId);
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50" style={{ boxShadow: '0 -2px 8px rgba(0,0,0,0.08)' }}>
      <div className="max-w-2xl mx-auto px-2">
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '6px 0', background: '#fff', gap: '4px' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                flex: 1,
                textAlign: 'center',
                fontSize: '10px',
                color: item.color,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                fontWeight: currentTab === item.id ? 'bold' : 'normal',
                transition: 'all 0.2s ease',
                padding: '6px 2px',
                minWidth: 0,
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1';
              }}
            >
              <div style={{ fontSize: '18px', marginBottom: '2px' }}>
                {item.icon}
              </div>
              <div style={{ wordWrap: 'break-word', wordBreak: 'break-word', lineHeight: '1.2' }}>
                {item.label}
              </div>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
