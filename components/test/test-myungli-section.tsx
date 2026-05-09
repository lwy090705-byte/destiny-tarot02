"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { generateLifelongFortune, generateYearlyFortune, generateMonthlyFortune, generateSaju, generateFiveElementsAnalysis } from "@/lib/fortune-generator";
import { useI18n } from "@/contexts/i18n-context";
import { translations } from "@/lib/translations";

interface TestMyungliSectionProps {
  selectedProfile?: { name: string; date: string; time: string; gender: string; calendarType?: string } | null;
  profileData?: { points: number; [key: string]: any };
  onSaveProfile?: (data: any) => void;
  onExecute?: () => boolean;
}

export function TestMyungliSection({ selectedProfile, profileData, onSaveProfile, onExecute }: TestMyungliSectionProps) {
  const { language } = useI18n();
  const t = translations[language];
  const uiText =
    language === "ja"
      ? {
          needProfile: "プロフィールの選択が必要です。",
          profileError: "プロフィール情報の処理中にエラーが発生しました。",
          reset: "リセット",
          loadError: "エラー",
          fortuneLoadFailed: "運勢の読み込みに失敗しました",
          chooseAgain: "もう一度選択",
          saju: "四柱",
          yearPillar: "年柱",
          monthPillar: "月柱",
          dayPillar: "日柱",
          timePillar: "時柱",
          elements: "五行分析",
          wood: "木",
          fire: "火",
          earth: "土",
          metal: "金",
          water: "水",
        }
      : language === "zh"
        ? {
            needProfile: "需要选择档案。",
            profileError: "处理档案信息时发生错误。",
            reset: "重置",
            loadError: "错误",
            fortuneLoadFailed: "加载运势失败",
            chooseAgain: "重新选择",
            saju: "四柱",
            yearPillar: "年柱",
            monthPillar: "月柱",
            dayPillar: "日柱",
            timePillar: "时柱",
            elements: "五行分析",
            wood: "木",
            fire: "火",
            earth: "土",
            metal: "金",
            water: "水",
          }
        : language === "ko"
          ? {
              needProfile: "프로필 선택이 필요합니다.",
              profileError: "프로필 정보 처리 중 오류가 발생했습니다.",
              reset: "초기화",
              loadError: "오류",
              fortuneLoadFailed: "운세 로드 실패",
              chooseAgain: "다시 선택하기",
              saju: "사주(四柱)",
              yearPillar: "년주 (年柱)",
              monthPillar: "월주 (月柱)",
              dayPillar: "일주 (日柱)",
              timePillar: "시주 (時柱)",
              elements: "오행 분석(五行)",
              wood: "목(木)",
              fire: "화(火)",
              earth: "토(土)",
              metal: "금(金)",
              water: "수(水)",
            }
          : language === "es"
            ? {
                needProfile: "Se requiere selección de perfil.",
                profileError: "Se produjo un error al procesar la información del perfil.",
                reset: "Reiniciar",
                loadError: "Error",
                fortuneLoadFailed: "Error al cargar la fortuna",
                chooseAgain: "Elige de nuevo",
                saju: "Cuatro Pilares",
                yearPillar: "Pilar del año",
                monthPillar: "Pilar del mes",
                dayPillar: "Pilar del día",
                timePillar: "Pilar del tiempo",
                elements: "Análisis de cinco elementos",
                wood: "Madera",
                fire: "Fuego",
                earth: "Tierra",
                metal: "Metal",
                water: "Agua",
              }
            : language === "fr"
              ? {
                  needProfile: "La sélection du profil est requise.",
                  profileError: "Une erreur s'est produite lors du traitement des informations du profil.",
                  reset: "Réinitialiser",
                  loadError: "Erreur",
                  fortuneLoadFailed: "Échec du chargement de la fortune",
                  chooseAgain: "Choisir à nouveau",
                  saju: "Quatre piliers",
                  yearPillar: "Pilier de l'année",
                  monthPillar: "Pilier du mois",
                  dayPillar: "Pilier du jour",
                  timePillar: "Pilier du temps",
                  elements: "Analyse des cinq éléments",
                  wood: "Bois",
                  fire: "Feu",
                  earth: "Terre",
                  metal: "Métal",
                  water: "Eau",
                }
              : language === "de"
                ? {
                    needProfile: "Profilauswahl ist erforderlich.",
                    profileError: "Bei der Verarbeitung der Profilinformationen ist ein Fehler aufgetreten.",
                    reset: "Zurücksetzen",
                    loadError: "Fehler",
                    fortuneLoadFailed: "Fehler beim Laden des Schicksals",
                    chooseAgain: "Erneut auswählen",
                    saju: "Vier Säulen",
                    yearPillar: "Jahressäule",
                    monthPillar: "Monatssäule",
                    dayPillar: "Tagessäule",
                    timePillar: "Zeitsäule",
                    elements: "Fünf-Elemente-Analyse",
                    wood: "Holz",
                    fire: "Feuer",
                    earth: "Erde",
                    metal: "Metall",
                    water: "Wasser",
                  }
              : language === "pt"
                ? {
                    needProfile: "Seleção de perfil é necessária.",
                    profileError: "Ocorreu um erro ao processar as informações do perfil.",
                    reset: "Redefinir",
                    loadError: "Erro",
                    fortuneLoadFailed: "Falha ao carregar fortuna",
                    chooseAgain: "Escolha Novamente",
                    saju: "Quatro Pilares",
                    yearPillar: "Pilar do Ano",
                    monthPillar: "Pilar do Mês",
                    dayPillar: "Pilar do Dia",
                    timePillar: "Pilar da Hora",
                    elements: "Análise dos Cinco Elementos",
                    wood: "Madeira",
                    fire: "Fogo",
                    earth: "Terra",
                    metal: "Metal",
                    water: "Água",
                  }
                : language === "hi"
                ? {
                      needProfile: "प्रोफ़ाइल चयन आवश्यक है।",
                      profileError: "प्रोफ़ाइल जानकारी को संसाधित करते समय एक त्रुटि हुई।",
                      reset: "रीसेट करें",
                      loadError: "त्रुटि",
                      fortuneLoadFailed: "भाग्य लोड करने में विफल",
                      chooseAgain: "पुनः चुनें",
                      saju: "चार स्तंभ",
                      yearPillar: "वर्ष स्तंभ",
                      monthPillar: "महीना स्तंभ",
                      dayPillar: "दिन स्तंभ",
                      timePillar: "समय स्तंभ",
                      elements: "पाँच तत्वों का विश्लेषण",
                      wood: "लकड़ी",
                      fire: "आग",
                      earth: "पृथ्वी",
                      metal: "धातु",
                      water: "जल",
                    }
                  : language === "th"
                    ? {
                        needProfile: "จำเป็นต้องเลือกโปรไฟล์",
                        profileError: "เกิดข้อผิดพลาดขณะประมวลผลข้อมูลโปรไฟล์",
                        reset: "รีเซ็ต",
                        loadError: "ข้อผิดพลาด",
                        fortuneLoadFailed: "ไม่สามารถโหลดโชคชะตา",
                        chooseAgain: "เลือกอีกครั้ง",
                        saju: "สี่เสา",
                        yearPillar: "เสาปี",
                        monthPillar: "เสาเดือน",
                        dayPillar: "เสาวัน",
                        timePillar: "เสาเวลา",
                        elements: "การวิเคราะห์ห้าองค์ประกอบ",
                        wood: "ไม้",
                        fire: "ไฟ",
                        earth: "ดิน",
                        metal: "โลหะ",
                        water: "น้ำ",
                      }
                  : {
                  needProfile: "Profile selection is required.",
                  profileError: "An error occurred while processing profile information.",
                  reset: "Reset",
                  loadError: "Error",
                  fortuneLoadFailed: "Failed to load fortune",
                  chooseAgain: "Choose Again",
                  saju: "Four Pillars",
                  yearPillar: "Year Pillar",
                  monthPillar: "Month Pillar",
                  dayPillar: "Day Pillar",
                  timePillar: "Time Pillar",
                  elements: "Five Elements Analysis",
                  wood: "Wood",
                  fire: "Fire",
                  earth: "Earth",
                  metal: "Metal",
                  water: "Water",
                };
  const [fortuneType, setFortuneType] = useState<"lifelong" | "yearly" | "monthly" | null>(null);
  const [fortuneCategory, setFortuneCategory] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  if (!selectedProfile) {
    return <div className="text-gray-500 p-4">{uiText.needProfile}</div>;
  }

  let userData;
  try {
    userData = {
      name: selectedProfile.name || "당신",
      gender: selectedProfile.gender || "unknown",
      date: selectedProfile.date || "2000-01-01-양력",
      time: selectedProfile.time || "12:00"
    };
  } catch (error) {
    console.error("[v0] Error creating userData:", error);
    return <div className="text-red-600 p-4">{uiText.profileError}</div>;
  }

  // 언어별 카테고리 라벨 매핑 - 모든 언어에서 올바른 라벨 표시
  const getCategoryLabel = (categoryId: string) => {
    const categoryMap: Record<string, Record<string, string>> = {
      ko: {
        overall: "총운",
        wealth: "재물운",
        business: "사업운",
        love: "애정운",
        relationships: "대인운",
        health: "건강운"
      },
      ja: {
        overall: "総合運",
        wealth: "財運",
        business: "事業運",
        love: "愛情運",
        relationships: "人間関係運",
        health: "健康運"
      },
      zh: {
        overall: "总运",
        wealth: "财运",
        business: "事业运",
        love: "爱情运",
        relationships: "人际运",
        health: "健康运"
      },
      es: {
        overall: "Destino General",
        wealth: "Fortuna de Riqueza",
        business: "Fortuna Empresarial",
        love: "Fortuna Amorosa",
        relationships: "Fortuna Interpersonal",
        health: "Fortuna de Salud"
      },
      fr: {
        overall: "Fortune générale",
        wealth: "Fortune financière",
        business: "Fortune professionnelle",
        love: "Fortune amoureuse",
        relationships: "Relations humaines",
        health: "Santé"
      },
      de: {
        overall: "Gesamtglück",
        wealth: "Vermögensglück",
        business: "Geschäftsglück",
        love: "Liebesglück",
        relationships: "Beziehungsglück",
        health: "Gesundheitsglück"
      },
      pt: {
        overall: "Fortuna Geral",
        wealth: "Fortuna Financeira",
        business: "Carreira",
        love: "Amor",
        relationships: "Relacionamentos",
        health: "Saúde"
      },
      hi: {
        overall: "समग्र भाग्य",
        wealth: "धन भाग्य",
        business: "व्यावसायिक भाग्य",
        love: "प्रेम भाग्य",
        relationships: "संबंध भाग्य",
        health: "स्वास्थ्य भाग्य"
      },
      vi: {
        overall: "Tổng vận",
        wealth: "Tài vận",
        business: "Sự nghiệp",
        love: "Tình duyên",
        relationships: "Quan hệ",
        health: "Sức khỏe"
      },
      th: {
        overall: "โชคชะตารวม",
        wealth: "การเงิน",
        business: "ธุรกิจ",
        love: "ความรัก",
        relationships: "ความสัมพันธ์",
        health: "สุขภาพ"
      },
      en: {
        overall: "Overall",
        wealth: "Wealth",
        business: "Business",
        love: "Love",
        relationships: "Relationships",
        health: "Health"
      }
    };
    
    return categoryMap[language]?.[categoryId] || categoryMap['ko'][categoryId] || categoryId;
  };

  const categories = [
    { id: "overall", label: getCategoryLabel("overall") },
    { id: "wealth", label: getCategoryLabel("wealth") },
    { id: "business", label: getCategoryLabel("business") },
    { id: "love", label: getCategoryLabel("love") },
    { id: "relationships", label: getCategoryLabel("relationships") },
    { id: "health", label: getCategoryLabel("health") }
  ];

  const months =
    language === "en"
      ? ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
      : language === "ja"
        ? ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"]
        : language === "zh"
          ? ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"]
          : language === "es"
            ? ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]
            : language === "fr"
              ? ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]
              : language === "de"
                ? ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]
                : language === "pt"
                  ? ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]
                  : language === "hi"
                    ? ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"]
                    : language === "vi"
                      ? ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"]
                      : language === "th"
                        ? ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"]
                        : ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
  const periods = [
    { id: "early", label: language === "en" ? "Early Years" : language === "ja" ? "初年" : language === "zh" ? "少年" : language === "es" ? "Años Iniciales" : language === "fr" ? "Premières années" : language === "de" ? "Frühe Jahre" : language === "pt" ? "Anos Iniciais" : language === "hi" ? "प्रारंभिक वर्ष" : language === "vi" ? "Tuổi trẻ" : language === "th" ? "ปีแรก" : "초년" },
    { id: "middle", label: language === "en" ? "Middle Years" : language === "ja" ? "中年" : language === "zh" ? "中年" : language === "es" ? "Años Medios" : language === "fr" ? "Années moyennes" : language === "de" ? "Mittlere Jahre" : language === "pt" ? "Meia-idade" : language === "hi" ? "मध्य वर्ष" : language === "vi" ? "Tuổi trung niên" : language === "th" ? "ปีกลาง" : "중년" },
    { id: "late", label: language === "en" ? "Later Years" : language === "ja" ? "晩年" : language === "zh" ? "晚年" : language === "es" ? "Años Posteriores" : language === "fr" ? "Années tardives" : language === "de" ? "Späte Jahre" : language === "pt" ? "Anos Posteriores" : language === "hi" ? "बाद के वर्ष" : language === "vi" ? "Tuổi già" : language === "th" ? "ปีสุดท้าย" : "말년" }
  ];

  // 포인트 차감 및 결과 보기
  const handleShowResult = (callback: () => void) => {
    callback();
  };

  // 선택 초기화
  const handleReset = () => {
    setFortuneType(null);
    setFortuneCategory(null);
    setShowResult(false);
  };

  // 두 항목 모두 선택되었는지 확인
  const isFullySelected = fortuneType && fortuneCategory;

  return (
    <div className="w-full space-y-6">
      {/* 1차 선택: 운세 종류 */}
      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-3">{t.myungli.selectionLabels.first}</h3>
        <div className="grid grid-cols-3 gap-2">
          {["lifelong", "yearly", "monthly"].map((type) => (
            <button
              key={type}
              onClick={() => {
                setFortuneType(type as any);
                setShowResult(false); // 선택 변경 시 결과 초기화
              }}
              className={`py-2 px-3 text-sm font-medium h-10 whitespace-nowrap transition-colors rounded-lg ${
                fortuneType === type
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {type === "lifelong" ? t.myungli.buttons.lifelong : type === "yearly" ? t.myungli.buttons.yearly : t.myungli.buttons.monthly}
            </button>
          ))}
        </div>
      </div>

      {/* 2차 선택: 운세 카테고리 */}
      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-3">{t.myungli.selectionLabels.second}</h3>
        <div className="space-y-2">
          {/* 첫 번째 줄: 총운, 재물운, 사업운 */}
          <div className="grid grid-cols-3 gap-2">
            {categories.slice(0, 3).map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setFortuneCategory(cat.id);
                  setShowResult(false); // 선택 변경 시 결과 초기화
                }}
                className={`py-2 px-3 text-sm whitespace-nowrap rounded-lg h-10 transition-colors ${
                  fortuneCategory === cat.id
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          {/* 두 번째 줄: 애정운, 대인운, 건강운 */}
          <div className="grid grid-cols-3 gap-2">
            {categories.slice(3, 6).map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setFortuneCategory(cat.id);
                  setShowResult(false); // 선택 변경 시 결과 초기화
                }}
                className={`py-2 px-3 text-sm whitespace-nowrap rounded-lg h-10 transition-colors ${
                  fortuneCategory === cat.id
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 결과 보기 버튼 - 2개 항목 모두 선택시에만 활성화 */}
      {isFullySelected && !showResult && (
        <div className="flex gap-2">
          <Button
            onClick={() => {
              if (onExecute && !onExecute()) {
                return; // 포인트 부족시 진행 안함
              }
              handleShowResult(() => setShowResult(true));
            }}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white"
          >
            {t.myungli.testButton}
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="px-4"
          >
            {uiText.reset}
          </Button>
        </div>
      )}

      {/* 결과 영역 - 2개 모두 선택되고 showResult가 true일 때만 표시 */}
      {isFullySelected && showResult && (
        <div className="space-y-8">
          {/* 평생운 결과 */}
          {fortuneType === "lifelong" && (
            <div className="space-y-8">
              {/* Period별 세로 정렬 */}
              <div className="space-y-8">
                {periods.map((period) => {
                  try {
                    const result = generateLifelongFortune(userData, fortuneCategory as any, period.id as any, language);
                    return (
                      <div key={period.id} className="space-y-3">
                        <h3 className="text-lg font-semibold text-purple-900">{period.label}</h3>
                        <p className="text-base text-gray-700 leading-8 text-left">
                          {result}
                        </p>
                        <div className="h-px bg-purple-100 mt-6"></div>
                      </div>
                    );
                  } catch (error) {
                    return (
                      <div key={period.id} className="text-red-600">
                        <h3 className="text-lg font-semibold">{period.label}</h3>
                        <p className="text-sm">{uiText.loadError}: {String(error)}</p>
                      </div>
                    );
                  }
                })}
              </div>

              {/* 사주 및 오행 분석 */}
              <SajuAndElements userData={userData} />
            </div>
          )}

          {/* 한해운 결과 */}
          {fortuneType === "yearly" && (
            <div className="space-y-8">
              {(() => {
                try {
                  const result = generateYearlyFortune(userData, fortuneCategory, new Date().getFullYear(), language);
                  return (
                    <div className="space-y-3">
                      <h3 className="text-lg font-semibold text-purple-900">{categories.find(c => c.id === fortuneCategory)?.label}</h3>
                      <p className="text-base text-gray-700 leading-8 text-left">
                        {result}
                      </p>
                      <div className="h-px bg-purple-100 mt-6"></div>
                    </div>
                  );
                } catch (error) {
                  return (
                    <div className="text-red-600">
                      <p className="font-semibold">{uiText.fortuneLoadFailed}</p>
                      <p className="text-sm">{String(error)}</p>
                    </div>
                  );
                }
              })()}

              {/* 사주 및 오행 분석 */}
              <SajuAndElements userData={userData} />
            </div>
          )}

          {/* 월별운세 결과 */}
          {fortuneType === "monthly" && (
            <div className="space-y-8">
              {/* 카테고리 헤더 - 월별운세의 카테고리 표시 */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-purple-900">{categories.find(c => c.id === fortuneCategory)?.label}</h3>
              </div>
              
              {months.map((month, idx) => {
                try {
                  const result = generateMonthlyFortune(userData, fortuneCategory, idx + 1, language);
                  return (
                    <div key={month} className="space-y-3">
                      <h4 className="text-base font-medium text-gray-800">{month}</h4>
                      <p className="text-base text-gray-700 leading-8 text-left">
                        {result}
                      </p>
                      <div className="h-px bg-purple-100 mt-6"></div>
                    </div>
                  );
                } catch (error) {
                  return (
                    <div key={month} className="text-red-600">
                      <h4 className="text-base font-medium">{month}</h4>
                      <p className="text-sm">{uiText.loadError}: {String(error)}</p>
                    </div>
                  );
                }
              })

              {/* 사주 및 오행 분석 */}
              <SajuAndElements userData={userData} />
            </div>
          )}

          {/* 뒤로가기 버튼 */}
          <div className="flex gap-2">
            <Button
              onClick={handleReset}
              variant="outline"
              className="flex-1"
            >
              {uiText.chooseAgain}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// 사주 및 오행 분석 컴포넌트
function SajuAndElements({ userData }: { userData: any }) {
  const { language } = useI18n();
  const uiText =
    language === "ja"
        ? {
            saju: "四柱",
            yearPillar: "年柱",
            monthPillar: "月柱",
            dayPillar: "日柱",
            timePillar: "時柱",
            elements: "五行分析",
            wood: "木",
            fire: "火",
            earth: "土",
            metal: "金",
            water: "水",
          }
      : language === "zh"
        ? {
            saju: "四柱",
            yearPillar: "年柱",
            monthPillar: "月柱",
            dayPillar: "日柱",
            timePillar: "时柱",
            elements: "五行分析",
            wood: "木",
            fire: "火",
            earth: "土",
            metal: "金",
            water: "水",
          }
        : language === "ko"
        ? {
            saju: "사주(四柱)",
            yearPillar: "년주 (年柱)",
            monthPillar: "월주 (月柱)",
            dayPillar: "일주 (日柱)",
            timePillar: "시주 (時柱)",
            elements: "오행 분석(五行)",
            wood: "목(木)",
            fire: "화(火)",
            earth: "토(土)",
            metal: "금(金)",
            water: "수(水)",
          }
        : language === "es"
        ? {
            saju: "Cuatro Pilares",
            yearPillar: "Pilar Anual",
            monthPillar: "Pilar Mensual",
            dayPillar: "Pilar Diario",
            timePillar: "Pilar Horario",
            elements: "Análisis de Cinco Elementos",
            wood: "Madera",
            fire: "Fuego",
            earth: "Tierra",
            metal: "Metal",
            water: "Agua",
          }
        : language === "fr"
          ? {
              saju: "Quatre piliers",
              yearPillar: "Pilier de l'année",
              monthPillar: "Pilier du mois",
              dayPillar: "Pilier du jour",
              timePillar: "Pilier du temps",
              elements: "Analyse des cinq éléments",
              wood: "Bois",
              fire: "Feu",
              earth: "Terre",
              metal: "Métal",
              water: "Eau",
            }
          : language === "de"
            ? {
                saju: "Vier Säulen",
                yearPillar: "Jahressäule",
                monthPillar: "Monatssäule",
                dayPillar: "Tagessäule",
                timePillar: "Zeitsäule",
                elements: "Fünf-Elemente-Analyse",
                wood: "Holz",
                fire: "Feuer",
                earth: "Erde",
                metal: "Metall",
                water: "Wasser",
              }
            : language === "pt"
          ? {
              saju: "Quatro Pilares",
              yearPillar: "Pilar do Ano",
              monthPillar: "Pilar do Mês",
              dayPillar: "Pilar do Dia",
              timePillar: "Pilar da Hora",
              elements: "Análise dos Cinco Elementos",
              wood: "Madeira",
              fire: "Fogo",
              earth: "Terra",
              metal: "Metal",
              water: "Água",
            }
          : language === "hi"
            ? {
                saju: "चार स्तंभ",
                yearPillar: "वर्ष स्तंभ",
                monthPillar: "महीना स्तंभ",
                dayPillar: "दिन स्तंभ",
                timePillar: "समय स्तंभ",
                elements: "पाँच तत्वों का विश्लेषण",
                wood: "लकड़ी",
                fire: "आग",
                earth: "पृथ्वी",
                metal: "धातु",
                water: "जल",
              }
            : {
                saju: "Four Pillars",
                yearPillar: "Year Pillar",
                monthPillar: "Month Pillar",
                dayPillar: "Day Pillar",
                timePillar: "Time Pillar",
                elements: "Five Elements Analysis",
                wood: "Wood",
                fire: "Fire",
                earth: "Earth",
                metal: "Metal",
                water: "Water",
              };
  const saju = generateSaju(userData);
  const elements = generateFiveElementsAnalysis(userData);
  const totalElements = elements.wood + elements.fire + elements.earth + elements.metal + elements.water;

  const elementPercentages = {
    wood: Math.round((elements.wood / totalElements) * 100),
    fire: Math.round((elements.fire / totalElements) * 100),
    earth: Math.round((elements.earth / totalElements) * 100),
    metal: Math.round((elements.metal / totalElements) * 100),
    water: Math.round((elements.water / totalElements) * 100)
  };

  return (
    <div className="mt-12 pt-8 border-t-2 border-purple-200 space-y-8">
      {/* 사주 영역 */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-purple-900">{uiText.saju}</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">{uiText.yearPillar}</p>
            <p className="text-lg font-semibold text-purple-900 mt-2">{saju.yearPillar}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">{uiText.monthPillar}</p>
            <p className="text-lg font-semibold text-purple-900 mt-2">{saju.monthPillar}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">{uiText.dayPillar}</p>
            <p className="text-lg font-semibold text-purple-900 mt-2">{saju.dayPillar}</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">{uiText.timePillar}</p>
            <p className="text-lg font-semibold text-purple-900 mt-2">{saju.timePillar}</p>
          </div>
        </div>
      </div>

      {/* 오행 분석 영역 */}
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-purple-900">{uiText.elements}</h4>
        <div className="space-y-3">
          {/* 목(木) */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{uiText.wood}</span>
              <span className="font-semibold text-gray-900">{elementPercentages.wood}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div className="bg-green-500 h-full" style={{ width: `${elementPercentages.wood}%` }}></div>
            </div>
          </div>

          {/* 화(火) */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{uiText.fire}</span>
              <span className="font-semibold text-gray-900">{elementPercentages.fire}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div className="bg-red-500 h-full" style={{ width: `${elementPercentages.fire}%` }}></div>
            </div>
          </div>

          {/* 토(土) */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{uiText.earth}</span>
              <span className="font-semibold text-gray-900">{elementPercentages.earth}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div className="bg-yellow-600 h-full" style={{ width: `${elementPercentages.earth}%` }}></div>
            </div>
          </div>

          {/* 금(金) */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{uiText.metal}</span>
              <span className="font-semibold text-gray-900">{elementPercentages.metal}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div className="bg-gray-400 h-full" style={{ width: `${elementPercentages.metal}%` }}></div>
            </div>
          </div>

          {/* 수(水) */}
          <div className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">{uiText.water}</span>
              <span className="font-semibold text-gray-900">{elementPercentages.water}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div className="bg-blue-500 h-full" style={{ width: `${elementPercentages.water}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
