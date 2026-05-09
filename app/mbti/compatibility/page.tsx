"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePiAuth } from "@/contexts/pi-auth-context";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { generateCompatibility } from "@/lib/fortune-generator";

export default function CompatibilityPage() {
  const [person1, setPerson1] = useState<{ name: string; date: string; time: string; gender: string; calendarType?: string } | null>(null);
  const [person2, setPerson2] = useState<{ name: string; date: string; time: string; gender: string; calendarType?: string } | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<Array<{ name: string; date: string; time: string; gender: string; calendarType?: string }>>([]);
  const [result, setResult] = useState<string | null>(null);
  const [showPerson1Selector, setShowPerson1Selector] = useState(false);
  const [showPerson2Selector, setShowPerson2Selector] = useState(false);
  const [userBalance, setUserBalance] = useState<number>(0);
  const { sdk } = usePiAuth();
  const { language } = useI18n();

  // Load saved profiles on mount
  useEffect(() => {
    const loadProfiles = () => {
      try {
        const profileDataStr = localStorage.getItem("profileData");
        if (profileDataStr) {
          const profileData = JSON.parse(profileDataStr);
          if (profileData.profiles && Array.isArray(profileData.profiles)) {
            setSavedProfiles(profileData.profiles);
          }
          if (profileData.points !== undefined) {
            setUserBalance(profileData.points);
          }
        }
      } catch (error) {
        console.error("[v0] Failed to load profiles:", error);
      }
    };

    loadProfiles();

    const interval = setInterval(loadProfiles, 2000);
    return () => clearInterval(interval);
  }, []);

  const getUIText = () => {
    const texts: Record<string, any> = {
      ko: {
        title: "사주 궁합",
        subtitle: "두 사람의 생년월일로 궁합을 확인하세요.",
        points: "보유 포인트:",
        selectPerson: "사람 선택",
        selectFirst: "첫 번째 사람 선택",
        selectSecond: "두 번째 사람 선택",
        insufficientProfiles: "저장된 사주가 2개 이상 필요합니다.",
        name: "이름",
        date: "생년월일",
        time: "시간",
        gender: "성별",
        male: "남성",
        female: "여성",
        check: "궁합 확인",
        checkAgain: "다시 확인",
        close: "닫기",
        lock: "(잠금)"
      },
      en: {
        title: "Birth Date Compatibility",
        subtitle: "Check compatibility based on two people's birth dates.",
        points: "Points:",
        selectPerson: "Select Person",
        selectFirst: "Select First Person",
        selectSecond: "Select Second Person",
        insufficientProfiles: "At least 2 saved birth profiles are required.",
        name: "Name",
        date: "Birth Date",
        time: "Time",
        gender: "Gender",
        male: "Male",
        female: "Female",
        check: "Check Compatibility",
        checkAgain: "Check Again",
        close: "Close",
        lock: "(Locked)"
      },
      pt: {
        title: "Compatibilidade de Data de Nascimento",
        subtitle: "Verifique a compatibilidade com base nas datas de nascimento de duas pessoas.",
        points: "Pontos:",
        selectPerson: "Selecionar Pessoa",
        selectFirst: "Selecionar Primeira Pessoa",
        selectSecond: "Selecionar Segunda Pessoa",
        insufficientProfiles: "São necessários pelo menos 2 perfis de nascimento salvos.",
        name: "Nome",
        date: "Data de Nascimento",
        time: "Hora",
        gender: "Gênero",
        male: "Homem",
        female: "Mulher",
        check: "Verificar Compatibilidade",
        checkAgain: "Verificar Novamente",
        close: "Fechar",
        lock: "(Bloqueado)"
      },
      vi: {
        title: "Độ Tương Thích Ngày Sinh",
        subtitle: "Kiểm tra độ tương thích dựa trên ngày sinh của hai người.",
        points: "Điểm:",
        selectPerson: "Chọn Người",
        selectFirst: "Chọn Người Thứ Nhất",
        selectSecond: "Chọn Người Thứ Hai",
        insufficientProfiles: "Cần ít nhất 2 hồ sơ sinh nhật đã lưu.",
        name: "Tên",
        date: "Ngày Sinh",
        time: "Giờ",
        gender: "Giới Tính",
        male: "Nam",
        female: "Nữ",
        check: "Kiểm Tra Tương Thích",
        checkAgain: "Kiểm Tra Lại",
        close: "Đóng",
        lock: "(Khóa)"
      },
      th: {
        title: "ความเข้ากันได้ตามวันเกิด",
        subtitle: "ตรวจสอบความเข้ากันได้ตามวันเกิดของสองคน",
        points: "คะแนน:",
        selectPerson: "เลือกบุคคล",
        selectFirst: "เลือกบุคคลที่หนึ่ง",
        selectSecond: "เลือกบุคคลที่สอง",
        insufficientProfiles: "ต้องมีโปรไฟล์วันเกิดที่บันทึกไว้อย่างน้อย 2 รายการ",
        name: "ชื่อ",
        date: "วันเกิด",
        time: "เวลา",
        gender: "เพศ",
        male: "ชาย",
        female: "หญิง",
        check: "ตรวจสอบความเข้ากันได้",
        checkAgain: "ตรวจสอบอีกครั้ง",
        close: "ปิด",
        lock: "(ล็อค)"
      }
    };
    return texts[language] || texts.ko;
  };

  const uiText = getUIText();

  const handlePersonSelect = (profile: any, position: 1 | 2) => {
    if (position === 1) {
      setPerson1(person1?.name === profile.name ? null : profile);
      setResult(null);
    } else {
      setPerson2(person2?.name === profile.name ? null : profile);
      setResult(null);
    }
  };

  const handleCheck = () => {
    if (!person1 || !person2) return;

    if (userBalance < 10) {
      return;
    }

    // Generate compatibility analysis
    const analysis = generateCompatibility(person1, person2, language);
    setResult(analysis);

    // Deduct points
    try {
      const profileDataStr = localStorage.getItem("profileData");
      if (profileDataStr) {
        const profileData = JSON.parse(profileDataStr);
        const newPoints = Math.max(0, (profileData.points || 0) - 10);
        profileData.points = newPoints;
        localStorage.setItem("profileData", JSON.stringify(profileData));
        setUserBalance(newPoints);
      }
    } catch (error) {
      console.error("[v0] Failed to update localStorage:", error);
    }

    // SDK payment request
    if (sdk) {
      sdk.payment.requestPayment({
        amount: '10',
        productId: 'compatibility-analysis',
        memo: language === 'ko' ? '사주 궁합 분석' : language === 'pt' ? 'Análise de Compatibilidade' : language === 'vi' ? 'Phân Tích Tương Thích' : language === 'th' ? 'การวิเคราะห์ความเข้ากันได้' : 'Compatibility Analysis'
      }).catch((error) => {
        console.error("[v0] Payment request error:", error);
      });
    }
  };

  const isValidSelection = person1 && person2 && person1.name !== person2.name;
  const availablePerson2 = person1 ? savedProfiles.filter(p => p.name !== person1.name) : savedProfiles;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8 pb-24">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
          {uiText.title}
        </h1>
        <p className="text-gray-600">{uiText.subtitle}</p>

        <div className="mt-4 flex items-center justify-center">
          <span className="text-sm font-semibold text-gray-600">
            {uiText.points} <span className="text-purple-600 font-bold">{userBalance}</span>
          </span>
        </div>
      </div>

      <div className="space-y-6">
        {savedProfiles.length < 2 ? (
          <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-xl p-6 text-center space-y-3 border border-pink-100">
            <p className="text-gray-700 text-sm">{uiText.insufficientProfiles}</p>
            <Button className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl hover:from-pink-600 hover:to-red-600 transition-smooth active:scale-97 h-10 font-semibold disabled:opacity-50" disabled>
              {uiText.check}
            </Button>
          </div>
        ) : (
          <>
            {/* First Person Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
              <label className="block text-lg font-bold text-purple-600 mb-3">
                {uiText.selectFirst}
              </label>
              <button
                onClick={() => setShowPerson1Selector(true)}
                className="w-full px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-600 bg-white text-gray-700 text-left font-medium hover:bg-purple-50 transition-colors"
              >
                {person1 ? `${person1.name} • ${person1.date}` : uiText.selectPerson}
              </button>
            </div>

            {/* Person 1 Selector Modal */}
            {showPerson1Selector && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
                <div className="w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-purple-600">{uiText.selectFirst}</h2>
                  </div>

                  <div className="space-y-2 mb-6">
                    {savedProfiles.map((profile, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          handlePersonSelect(profile, 1);
                          setShowPerson1Selector(false);
                        }}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          person1?.name === profile.name
                            ? "bg-purple-200 text-purple-700 border border-purple-300"
                            : "bg-white text-gray-700 hover:bg-purple-50 border border-gray-200"
                        }`}
                      >
                        <div className="text-sm font-semibold">{profile.name}</div>
                        <div className="text-xs text-gray-600">{profile.date} • {profile.time}</div>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowPerson1Selector(false)}
                    className="w-full py-3 rounded-2xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-colors"
                  >
                    {uiText.close}
                  </button>
                </div>
              </div>
            )}

            {/* Second Person Selection */}
            {person1 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-pink-500">
                <label className="block text-lg font-bold text-pink-600 mb-3">
                  {uiText.selectSecond}
                </label>
                <button
                  onClick={() => setShowPerson2Selector(true)}
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-600 bg-white text-gray-700 text-left font-medium hover:bg-pink-50 transition-colors"
                >
                  {person2 ? `${person2.name} • ${person2.date}` : uiText.selectPerson}
                </button>
              </div>
            )}

            {/* Person 2 Selector Modal */}
            {showPerson2Selector && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
                <div className="w-full bg-white rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-pink-600">{uiText.selectSecond}</h2>
                  </div>

                  <div className="space-y-2 mb-6">
                    {availablePerson2.map((profile, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          handlePersonSelect(profile, 2);
                          setShowPerson2Selector(false);
                        }}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          person2?.name === profile.name
                            ? "bg-pink-200 text-pink-700 border border-pink-300"
                            : "bg-white text-gray-700 hover:bg-pink-50 border border-gray-200"
                        }`}
                      >
                        <div className="text-sm font-semibold">{profile.name}</div>
                        <div className="text-xs text-gray-600">{profile.date} • {profile.time}</div>
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowPerson2Selector(false)}
                    className="w-full py-3 rounded-2xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-colors"
                  >
                    {uiText.close}
                  </button>
                </div>
              </div>
            )}

            {/* Check Button */}
            <Button
              onClick={handleCheck}
              disabled={!isValidSelection || userBalance < 10}
              className={`w-full text-white font-semibold py-6 rounded-2xl text-lg transition-all ${
                userBalance < 10
                  ? "bg-gray-400 cursor-not-allowed opacity-50"
                  : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              }`}
            >
              {uiText.check} {userBalance < 10 && uiText.lock}
            </Button>

            {/* Result */}
            {result && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl shadow-lg p-8 border-2 border-purple-300 text-center space-y-4 whitespace-pre-wrap">
                <h2 className="text-2xl font-bold text-purple-600">
                  {person1?.name} & {person2?.name}
                </h2>
                <p className="text-gray-700 leading-relaxed text-left">{result}</p>
                <Button
                  onClick={() => {
                    setPerson1(null);
                    setPerson2(null);
                    setResult(null);
                  }}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-xl"
                >
                  {uiText.checkAgain}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
