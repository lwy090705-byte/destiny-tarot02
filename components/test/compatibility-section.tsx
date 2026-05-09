"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { generateCompatibility } from "@/lib/fortune-generator";

interface CompatibilitySectionProps {
  savedProfiles: Array<{ name: string; date: string; time: string; gender: string; calendarType?: string }>;
  onExecute?: () => boolean;
}

export function CompatibilitySection({ savedProfiles, onExecute }: CompatibilitySectionProps) {
  const { language } = useI18n();
  const uiText =
    language === "ja"
      ? {
          needProfilesSuffix: "が2件以上必要です。",
          compatLabel: "相性",
          scoreUnit: "点",
          firstPerson: "1人目を選択",
          secondPerson: "2人目を選択",
          firstPersonInfo: "1人目の情報",
          secondPersonInfo: "2人目の情報",
          male: "男性",
          female: "女性",
          compatibilityScore: "相性スコア",
          insufficientInfo: "不十分な人情報。",
          unableToLoad: "相性情報を読み込むことができません。",
        }
      : language === "ko"
        ? {
            needProfilesSuffix: "가 2개 이상 필요합니다.",
            compatLabel: "궁합",
            scoreUnit: "점",
            firstPerson: "첫 번째 사람 선택",
            secondPerson: "두 번째 사람 선택",
            firstPersonInfo: "첫 번째 사람 정보",
            secondPersonInfo: "두 번째 사람 정보",
            male: "남성",
            female: "여성",
            compatibilityScore: "궁합 점수",
            insufficientInfo: "사람 정보가 부족합니다.",
            unableToLoad: "궁합 정보를 불러올 수 없습니다.",
          }
        : language === "zh"
          ? {
              needProfilesSuffix: " (至少 2 个) 是必需的。",
              compatLabel: "配对",
              scoreUnit: "分",
              firstPerson: "选择第一个人",
              secondPerson: "选择第二个人",
              firstPersonInfo: "第一个人的信息",
              secondPersonInfo: "第二个人的信息",
              male: "男性",
              female: "女性",
              compatibilityScore: "配对分数",
              insufficientInfo: "人员信息不足。",
              unableToLoad: "无法加载配对信息。",
            }
          : language === "es"
            ? {
                needProfilesSuffix: " (al menos 2) son requeridos.",
                compatLabel: "Compatibilidad",
                scoreUnit: "puntos",
                firstPerson: "Seleccionar primera persona",
                secondPerson: "Seleccionar segunda persona",
                firstPersonInfo: "Información de la primera persona",
                secondPersonInfo: "Información de la segunda persona",
                male: "Masculino",
                female: "Femenino",
                compatibilityScore: "Puntuación de compatibilidad",
                insufficientInfo: "Información de persona insuficiente.",
                unableToLoad: "No se puede cargar la información de compatibilidad.",
              }
            : language === "fr"
              ? {
                  needProfilesSuffix: " (au moins 2) sont requis.",
                  compatLabel: "Compatibilité",
                  scoreUnit: "points",
                  firstPerson: "Sélectionner la première personne",
                  secondPerson: "Sélectionner la deuxième personne",
                  firstPersonInfo: "Informations de la première personne",
                  secondPersonInfo: "Informations de la deuxième personne",
                  male: "Homme",
                  female: "Femme",
                  compatibilityScore: "Score de compatibilité",
                  insufficientInfo: "Informations sur la personne insuffisantes.",
                  unableToLoad: "Impossible de charger les informations de compatibilité.",
                }
              : language === "de"
                ? {
                    needProfilesSuffix: " (mindestens 2) sind erforderlich.",
                    compatLabel: "Kompatibilität",
                    scoreUnit: "Punkte",
                    firstPerson: "Erste Person auswählen",
                    secondPerson: "Zweite Person auswählen",
                    firstPersonInfo: "Informationen zur ersten Person",
                    secondPersonInfo: "Informationen zur zweiten Person",
                    male: "Mann",
                    female: "Frau",
                    compatibilityScore: "Kompatibilitätswert",
                    insufficientInfo: "Unzureichende Personenangaben.",
                    unableToLoad: "Kompatibilitätsinformationen können nicht geladen werden.",
                  }
                : language === "pt"
                  ? {
                      needProfilesSuffix: " (pelo menos 2) são obrigatórios.",
                      compatLabel: "Compatibilidade",
                      scoreUnit: "pontos",
                      firstPerson: "Selecione primeira pessoa",
                      secondPerson: "Selecione segunda pessoa",
                      firstPersonInfo: "Informações da primeira pessoa",
                      secondPersonInfo: "Informações da segunda pessoa",
                      male: "Homem",
                      female: "Mulher",
                      compatibilityScore: "Pontuação de compatibilidade",
                      insufficientInfo: "Informações de pessoa insuficientes.",
                      unableToLoad: "Não foi possível carregar as informações de compatibilidade.",
                    }
                  : language === "hi"
                    ? {
                        needProfilesSuffix: " (कम से कम 2) की आवश्यकता है।",
                        compatLabel: "संगतता",
                        scoreUnit: "अंक",
                        firstPerson: "पहला व्यक्ति चुनें",
                        secondPerson: "दूसरा व्यक्ति चुनें",
                        firstPersonInfo: "पहले व्यक्ति की जानकारी",
                        secondPersonInfo: "दूसरे व्यक्ति की जानकारी",
                        male: "पुरुष",
                        female: "महिला",
                        compatibilityScore: "संगतता स्कोर",
                        insufficientInfo: "व्यक्ति की अपर्याप्त जानकारी।",
                        unableToLoad: "संगतता जानकारी लोड नहीं की जा सकी।",
                      }
                    : language === "vi"
                    ? {
                        needProfilesSuffix: " (ít nhất 2) là bắt buộc.",
                        compatLabel: "Độ tương thích",
                        scoreUnit: "điểm",
                        firstPerson: "Chọn người thứ nhất",
                        secondPerson: "Chọn người thứ hai",
                        firstPersonInfo: "Thông tin người thứ nhất",
                        secondPersonInfo: "Thông tin người thứ hai",
                        male: "Nam",
                        female: "Nữ",
                        compatibilityScore: "Điểm tương thích",
                        insufficientInfo: "Thông tin cá nhân không đủ.",
                        unableToLoad: "Không thể tải thông tin tương thích.",
                      }
                    : language === "th"
                    ? {
                        needProfilesSuffix: " (อย่างน้อย 2 ราย) จำเป็นต้องมี",
                        compatLabel: "ความเข้ากัน",
                        scoreUnit: "คะแนน",
                        firstPerson: "เลือกบุคคลที่หนึ่ง",
                        secondPerson: "เลือกบุคคลที่สอง",
                        firstPersonInfo: "ข้อมูลบุคคลที่หนึ่ง",
                        secondPersonInfo: "ข้อมูลบุคคลที่สอง",
                        male: "ชาย",
                        female: "หญิง",
                        compatibilityScore: "คะแนนความเข้ากัน",
                        insufficientInfo: "ข้อมูลบุคคลไม่เพียงพอ",
                        unableToLoad: "ไม่สามารถโหลดข้อมูลความเข้ากัน",
                      }
                    : {
                    needProfilesSuffix: " (at least 2) are required.",
                    compatLabel: "Compatibility",
                    scoreUnit: "Points",
                    firstPerson: "First Person",
                    secondPerson: "Second Person",
                    firstPersonInfo: "First Person Information",
                    secondPersonInfo: "Second Person Information",
                    male: "Male",
                    female: "Female",
                    compatibilityScore: "Compatibility Score",
                    insufficientInfo: "Insufficient person information.",
                    unableToLoad: "Unable to load compatibility information.",
                  };
  const [selectedPerson1, setSelectedPerson1] = useState<{ name: string; date: string; time: string; gender: string } | null>(null);
  const [selectedPerson2, setSelectedPerson2] = useState<{ name: string; date: string; time: string; gender: string } | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handlePersonSelect = (person: { name: string; date: string; time: string; gender: string }, position: 1 | 2) => {
    if (position === 1) {
      setSelectedPerson1(selectedPerson1?.name === person.name ? null : person);
      setShowResult(false);
    } else {
      setSelectedPerson2(selectedPerson2?.name === person.name ? null : person);
      setShowResult(false);
    }
  };

  const isValidSelection = selectedPerson1 && selectedPerson2 && selectedPerson1.name !== selectedPerson2.name;
  const availablePerson2 = selectedPerson1 ? savedProfiles.filter(p => p.name !== selectedPerson1.name) : savedProfiles;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-pink-100 p-6 mb-8 card-hover">
      <h3 className="text-lg font-bold text-pink-900 mb-1 truncate">
        💕 {getTranslation(language, "tabs.compatibility")}
      </h3>
      <p className="text-gray-600 text-xs line-clamp-2 mb-6">
        {getTranslation(language, "compatibility.description")}
      </p>

      {savedProfiles.length < 2 ? (
        <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-xl p-4 text-center space-y-3 border border-pink-100">
          <p className="text-gray-700 text-sm">
            {getTranslation(language, "profile.savedProfiles")}
            {uiText.needProfilesSuffix}
          </p>
          <Button className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl hover:from-pink-600 hover:to-red-600 transition-smooth active:scale-97 h-10 font-semibold disabled:opacity-50" disabled>
            {getTranslation(language, "compatibility.start")}
          </Button>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-xl p-4 space-y-4 border border-pink-100">
          {/* Person 1 Selection */}
          <div>
            <label className="text-xs font-semibold text-pink-800 block mb-2">
              {uiText.firstPerson}
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {savedProfiles.map((profile, idx) => {
                const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
                const monthNamesPt = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
                const monthNamesVi = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
                const monthNamesTh = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
                const formattedDate = language === "en" 
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$2/$3/$1").replace(" (음력)", " (Lunar)").replace(" (चंद्र)", " (Lunar)")
                  : language === "ja"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (旧暦)").replace(" (चंद्र)", " (旧暦)")
                  : language === "es"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunar)").replace(" (चंद्र)", " (Lunar)")
                  : language === "fr"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunaire)").replace(" (चंद्र)", " (Lunaire)")
                  : language === "de"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3.$2.$1").replace(" (음력)", " (Monddatum)").replace(" (चंद्र)", " (Monddatum)")
                  : language === "pt"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthName = monthNamesPt[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (Lunar)" : " (Solar)";
                      return `${String(day).padStart(2, "0")} de ${monthName} de ${year}${calendarType}`;
                    })()
                  : language === "hi"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthsHi = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
                      const monthName = monthsHi[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (चंद्र तिथि)" : " (सौर तिथि)";
                      return `${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`;
                    })()
                  : language === "vi"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthName = monthNamesVi[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (Âm lịch)" : " (Dương lịch)";
                      return `Ngày ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`;
                    })()
                  : language === "th"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthName = monthNamesTh[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (ตรุษจีน)" : " (สุริยะจักร)";
                      return `วันที่ ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`;
                    })()
                  : profile.date;
                return (
                  <div
                    key={idx}
                    onClick={() => handlePersonSelect(profile, 1)}
                    className={`text-xs p-2 rounded cursor-pointer transition-colors flex items-center justify-between ${
                      selectedPerson1?.name === profile.name
                        ? "bg-pink-200 text-pink-700 border border-pink-300"
                        : "bg-white text-pink-700 hover:bg-pink-50"
                    }`}
                  >
                    <span>{profile.name} • {formattedDate} • {profile.time}</span>
                    {selectedPerson1?.name === profile.name && <span className="text-sm">✓</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Person 1 Info Display */}
          {selectedPerson1 && (
            <div className="bg-white rounded-lg p-3 border border-pink-100">
              <p className="text-xs text-gray-600 mb-1">
                {uiText.firstPersonInfo}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Input readOnly value={selectedPerson1.name} className="text-xs bg-pink-50" />
                <Input readOnly value={selectedPerson1.gender === "male" ? uiText.male : uiText.female} className="text-xs bg-pink-50" />
                <Input readOnly value={language === "en" ? selectedPerson1.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$2/$3/$1").replace(" (음력)", " (Lunar)") : language === "ja" ? selectedPerson1.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (旧暦)") : language === "es" ? selectedPerson1.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunar)") : language === "fr" ? selectedPerson1.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunaire)") : language === "de" ? selectedPerson1.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3.$2.$1").replace(" (음력)", " (Monddatum)") : language === "pt" ? (() => { const monthNamesPt = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]; const match = selectedPerson1.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson1.date; const [, year, month, day] = match; const monthName = monthNamesPt[parseInt(month) - 1]; const calendarType = selectedPerson1.date.includes("(음력)") ? " (Lunar)" : " (Solar)"; return `${String(day).padStart(2, "0")} de ${monthName} de ${year}${calendarType}`; })() : language === "hi" ? (() => { const monthsHi = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"]; const match = selectedPerson1.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson1.date; const [, year, month, day] = match; const monthName = monthsHi[parseInt(month) - 1]; const calendarType = selectedPerson1.date.includes("(음력)") ? " (चंद्र तिथि)" : " (सौर तिथि)"; return `${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`; })() : language === "vi" ? (() => { const monthNamesVi = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"]; const match = selectedPerson1.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson1.date; const [, year, month, day] = match; const monthName = monthNamesVi[parseInt(month) - 1]; const calendarType = selectedPerson1.date.includes("(음력)") ? " (Âm lịch)" : " (Dương lịch)"; return `Ngày ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`; })() : language === "th" ? (() => { const monthNamesTh = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"]; const match = selectedPerson1.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson1.date; const [, year, month, day] = match; const monthName = monthNamesTh[parseInt(month) - 1]; const calendarType = selectedPerson1.date.includes("(음력)") ? " (ตรุษจีน)" : " (สุริยะจักร)"; return `วันที่ ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`; })() : selectedPerson1.date} className="text-xs col-span-2 bg-pink-50" />
                <Input readOnly value={selectedPerson1.time} className="text-xs col-span-2 bg-pink-50" />
              </div>
            </div>
          )}

          {/* Person 2 Selection */}
          {selectedPerson1 && (
            <div>
              <label className="text-xs font-semibold text-pink-800 block mb-2">
                {uiText.secondPerson}
              </label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {availablePerson2.map((profile, idx) => {
                const monthNamesPt = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
                const monthNamesVi = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
                const monthNamesTh = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
                const formattedDate = language === "en" 
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$2/$3/$1").replace(" (음력)", " (Lunar)").replace(" (चंद्र)", " (Lunar)")
                  : language === "ja"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (旧暦)").replace(" (चंद्र)", " (旧暦)")
                  : language === "es"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunar)").replace(" (चंद्र)", " (Lunar)")
                  : language === "fr"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunaire)").replace(" (चंद्र)", " (Lunaire)")
                  : language === "de"
                  ? profile.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3.$2.$1").replace(" (음력)", " (Monddatum)").replace(" (चंद्र)", " (Monddatum)")
                  : language === "pt"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthName = monthNamesPt[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (Lunar)" : " (Solar)";
                      return `${String(day).padStart(2, "0")} de ${monthName} de ${year}${calendarType}`;
                    })()
                  : language === "hi"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthsHi = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
                      const monthName = monthsHi[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (चंद्र तिथि)" : " (सौर तिथि)";
                      return `${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`;
                    })()
                  : language === "vi"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthName = monthNamesVi[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (Âm lịch)" : " (Dương lịch)";
                      return `Ngày ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`;
                    })()
                  : language === "th"
                  ? (() => {
                      const match = profile.date.match(/(\d{4})-(\d{2})-(\d{2})/);
                      if (!match) return profile.date;
                      const [, year, month, day] = match;
                      const monthName = monthNamesTh[parseInt(month) - 1];
                      const calendarType = (profile.date.includes("(음력)") || profile.date.includes("(चंद्र)")) ? " (ตรุษจีน)" : " (สุริยะจักร)";
                      return `วันที่ ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`;
                    })()
                  : profile.date;
                  return (
                    <div
                      key={idx}
                      onClick={() => handlePersonSelect(profile, 2)}
                      className={`text-xs p-2 rounded cursor-pointer transition-colors flex items-center justify-between ${
                        selectedPerson2?.name === profile.name
                          ? "bg-pink-200 text-pink-700 border border-pink-300"
                          : "bg-white text-pink-700 hover:bg-pink-50"
                      }`}
                    >
                      <span>{profile.name} • {formattedDate} • {profile.time}</span>
                      {selectedPerson2?.name === profile.name && <span className="text-sm">✓</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Person 2 Info Display */}
          {selectedPerson2 && (
            <div className="bg-white rounded-lg p-3 border border-pink-100">
              <p className="text-xs text-gray-600 mb-1">
                {uiText.secondPersonInfo}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Input readOnly value={selectedPerson2.name} className="text-xs bg-pink-50" />
                <Input readOnly value={selectedPerson2.gender === "male" ? uiText.male : uiText.female} className="text-xs bg-pink-50" />
                <Input readOnly value={language === "en" ? selectedPerson2.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$2/$3/$1").replace(" (음력)", " (Lunar)") : language === "ja" ? selectedPerson2.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (旧暦)") : language === "es" ? selectedPerson2.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunar)") : language === "fr" ? selectedPerson2.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3/$2/$1").replace(" (음력)", " (Lunaire)") : language === "de" ? selectedPerson2.date.replace(/(\d{4})-(\d{2})-(\d{2})/, "$3.$2.$1").replace(" (음력)", " (Monddatum)") : language === "pt" ? (() => { const monthNamesPt = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]; const match = selectedPerson2.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson2.date; const [, year, month, day] = match; const monthName = monthNamesPt[parseInt(month) - 1]; const calendarType = selectedPerson2.date.includes("(음력)") ? " (Lunar)" : " (Solar)"; return `${String(day).padStart(2, "0")} de ${monthName} de ${year}${calendarType}`; })() : language === "hi" ? (() => { const monthsHi = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"]; const match = selectedPerson2.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson2.date; const [, year, month, day] = match; const monthName = monthsHi[parseInt(month) - 1]; const calendarType = selectedPerson2.date.includes("(음력)") ? " (चंद्र तिथि)" : " (सौर तिथि)"; return `${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`; })() : language === "vi" ? (() => { const monthNamesVi = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"]; const match = selectedPerson2.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson2.date; const [, year, month, day] = match; const monthName = monthNamesVi[parseInt(month) - 1]; const calendarType = selectedPerson2.date.includes("(음력)") ? " (Âm lịch)" : " (Dương lịch)"; return `Ngày ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`; })() : language === "th" ? (() => { const monthNamesTh = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"]; const match = selectedPerson2.date.match(/(\d{4})-(\d{2})-(\d{2})/); if (!match) return selectedPerson2.date; const [, year, month, day] = match; const monthName = monthNamesTh[parseInt(month) - 1]; const calendarType = selectedPerson2.date.includes("(음력)") ? " (ตรุษจีน)" : " (สุริยะจักร)"; return `วันที่ ${String(day).padStart(2, "0")} ${monthName} ${year}${calendarType}`; })() : selectedPerson2.date} className="text-xs col-span-2 bg-pink-50" />
                <Input readOnly value={selectedPerson2.time} className="text-xs col-span-2 bg-pink-50" />
              </div>
            </div>
          )}

          {/* Start Button */}
          <Button
            onClick={() => {
              if (onExecute && !onExecute()) {
                return; // 포인트 부족시 진행 안함
              }
              setShowResult(!showResult);
            }}
            className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl hover:from-pink-600 hover:to-red-600 transition-smooth active:scale-97 h-10 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!isValidSelection}
          >
            {getTranslation(language, "compatibility.start")}
          </Button>

          {/* Result */}
          {showResult && isValidSelection && selectedPerson1 && selectedPerson2 && (
            <div className="bg-white rounded-lg p-4 mt-4 border border-pink-200">
              <p className="text-sm font-semibold text-pink-700 mb-3">
                {selectedPerson1.name} & {selectedPerson2.name} {uiText.compatLabel}
              </p>
              <div className="space-y-3">
                {(() => {
                  try {
                    if (!selectedPerson1 || !selectedPerson2) {
                      return <p className="text-red-600 text-xs">{uiText.insufficientInfo}</p>;
                    }
                    
                    const compatibilityText = generateCompatibility(selectedPerson1, selectedPerson2, language);
                    const lines = compatibilityText.split('\n');
                    
                    // 첫 번째 줄에서 점수 추출
                    let compatibility = 0;
                    for (const line of lines) {
                      const scoreMatch = line.match(/\d+/);
                      if (scoreMatch) {
                        compatibility = parseInt(scoreMatch[0], 10);
                        break;
                      }
                    }
                    
                    return (
                      <div className="space-y-4">
                        {/* 점수 섹션 */}
                        <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-lg p-4 border border-pink-100">
                          <div className="bg-white rounded-lg p-4 border border-pink-100">
                            <p className="font-semibold text-pink-700 mb-3">
                              {uiText.compatibilityScore}
                            </p>
                            <div className="text-center">
                              <div className="text-5xl font-bold text-pink-600 mb-2">
                                {compatibility}{language === "en" || language === "es" || language === "fr" || language === "de" || language === "pt" || language === "hi" || language === "vi" || language === "th" ? " " : ""}{uiText.scoreUnit}
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                <div 
                                  className="bg-gradient-to-r from-pink-400 to-pink-600 h-full rounded-full transition-all"
                                  style={{ width: `${compatibility}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 상세 분석 섹션 */}
                        <div className="bg-white rounded-lg p-4 border border-pink-200">
                          <div className="text-xs text-gray-700 space-y-3 whitespace-pre-wrap leading-relaxed">
                            {compatibilityText}
                          </div>
                        </div>
                      </div>
                    );
                  } catch (error) {
                    return <p className="text-red-600 text-xs">
                      {uiText.unableToLoad}
                    </p>;
                  }
                })()}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
