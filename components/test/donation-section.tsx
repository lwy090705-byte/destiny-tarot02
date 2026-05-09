"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/contexts/i18n-context";

interface DonationSectionProps {
  userNickname?: string;
}

interface Donation {
  name: string;
  amount: number;
  date?: string;
}

export function DonationSection({ userNickname }: DonationSectionProps) {
  const { language } = useI18n();
  
  // 기본값 설정 - 오류 방지 + 샘플 데이터
  const [donationAmount, setDonationAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState("");
  const [donations, setDonations] = useState<Donation[]>([
    { name: "행복***", amount: 3.14 },
    { name: "운세***", amount: 31.4 },
    { name: "타로***", amount: 0.314 },
    { name: "사주***", amount: 3.14 },
    { name: "익명***", amount: 10 },
  ]);

  // 번역 데이터
  const translations = {
    ko: {
      title: "후원하기",
      description: "작은 응원이 큰 힘이 됩니다",
      selectAmount: "금액을 선택해주세요.",
      customPlaceholder: "직접 입력 (π)",
      donateButton: "후원하기",
      donated: "후원이 완료되었습니다.",
      donatorName: "익명",
      donations: "최근 후원",
      notice: "후원 안내",
      noticeContent: [
        "후원금은 Pi Network를 통해 전송됩니다.",
        "후원 내역은 익명 또는 닉네임으로 표시됩니다.",
        "후원은 자발적이며 환불 불가합니다.",
      ],
    },
    en: {
      title: "Donate",
      description: "Your small support means a lot to us",
      selectAmount: "Please select an amount.",
      customPlaceholder: "Enter custom amount (π)",
      donateButton: "Donate",
      donated: "Donation completed successfully.",
      donatorName: "Anonymous",
      donations: "Recent donations",
      notice: "Donation Notice",
      noticeContent: [
        "Donations are transferred through the Pi Network.",
        "Donation history is displayed as anonymous or nickname.",
        "Donations are voluntary and non-refundable.",
      ],
    },
    ja: {
      title: "寄付する",
      description: "小さな応援が大きな力になります",
      selectAmount: "金額を選択してください。",
      customPlaceholder: "直接入力 (π)",
      donateButton: "寄付する",
      donated: "寄付が完了しました。",
      donatorName: "匿名",
      donations: "最近の寄付",
      notice: "寄付のご案内",
      noticeContent: [
        "寄付金は Pi Network を通じて送金されます。",
        "寄付履歴は匿名またはニックネームで表示されます。",
        "寄付は任意であり、返金はできません。",
      ],
    },
    zh: {
      title: "捐赠",
      description: "您的小小支持对我们意义重大",
      selectAmount: "请选择金额。",
      customPlaceholder: "直接输入 (π)",
      donateButton: "捐赠",
      donated: "捐赠完成。",
      donatorName: "匿名",
      donations: "最近的捐赠",
      notice: "捐赠公告",
      noticeContent: [
        "捐赠通过 Pi Network 进行转账。",
        "捐赠记录显示为匿名或昵称。",
        "捐赠是自愿的，不可退款。",
      ],
    },
    es: {
      title: "Donación",
      description: "Tu pequeño apoyo significa mucho para nosotros",
      selectAmount: "Por favor selecciona una cantidad.",
      customPlaceholder: "Ingresa cantidad personalizada (π)",
      donateButton: "Donar",
      donated: "Donación completada exitosamente.",
      donatorName: "Anónimo",
      donations: "Donaciones recientes",
      notice: "Aviso de donación",
      noticeContent: [
        "Las donaciones se transfieren a través de la red Pi.",
        "El historial de donaciones se muestra como anónimo o apodo.",
        "Las donaciones son voluntarias y no reembolsables.",
      ],
    },
    fr: {
      title: "Soutenir",
      description: "Votre petit soutien signifie beaucoup pour nous",
      selectAmount: "Veuillez sélectionner un montant.",
      customPlaceholder: "Entrez un montant personnalisé (π)",
      donateButton: "Soutenir",
      donated: "Le soutien a été complété avec succès.",
      donatorName: "Anonyme",
      donations: "Soutiens récents",
      notice: "Avis de soutien",
      noticeContent: [
        "Les soutiens sont transférés via le réseau Pi.",
        "L'historique des soutiens s'affiche comme anonyme ou pseudonyme.",
        "Les soutiens sont volontaires et non remboursables.",
      ],
    },
    pt: {
      title: "Doação",
      description: "Seu pequeno apoio significa muito para nós",
      selectAmount: "Por favor selecione um valor.",
      customPlaceholder: "Digite valor personalizado (π)",
      donateButton: "Doar",
      donated: "Doação concluída com sucesso.",
      donatorName: "Anônimo",
      donations: "Doações recentes",
      notice: "Aviso de doação",
      noticeContent: [
        "As doações são transferidas através da rede Pi.",
        "O histórico de doações é exibido como anônimo ou apelido.",
        "As doações são voluntárias e não reembolsáveis.",
      ],
    },
    hi: {
      title: "दान करें",
      description: "आपकी छोटी सहायता हमारे लिए बहुत मायने रखती है",
      selectAmount: "कृपया एक राशि चुनें।",
      customPlaceholder: "कस्टम राशि दर्ज करें (π)",
      donateButton: "दान करें",
      donated: "दान सफलतापूर्वक पूरा हुआ।",
      donatorName: "गुमनाम",
      donations: "हाल के दान",
      notice: "दान नोटिस",
      noticeContent: [
        "दान Pi Network के माध्यम से स्थानांतरित किए जाते हैं।",
        "दान इतिहास गुमनाम या उपनाम के रूप में प्रदर्शित होता है।",
        "दान स्वैच्छिक हैं और वापसी योग्य नहीं हैं।",
      ],
    },
    vi: {
      title: "Hỗ Trợ",
      description: "Sự hỗ trợ nhỏ của bạn có ý nghĩa lớn với chúng tôi",
      selectAmount: "Vui lòng chọn số tiền.",
      customPlaceholder: "Nhập số tiền tùy chỉnh (π)",
      donateButton: "Hỗ Trợ",
      donated: "Hỗ trợ hoàn tất thành công.",
      donatorName: "Ẩn danh",
      donations: "Hỗ trợ gần đây",
      notice: "Thông báo hỗ trợ",
      noticeContent: [
        "Hỗ trợ được chuyển qua mạng Pi.",
        "Lịch sử hỗ trợ được hiển thị dưới dạng ẩn danh hoặc biệt danh.",
        "Hỗ trợ là tự nguyện và không hoàn lại được.",
      ],
    },
    th: {
      title: "สนับสนุน",
      description: "การสนับสนุนเล็กน้อยของคุณมีความหมายมากสำหรับเรา",
      selectAmount: "กรุณาเลือกจำนวนเงิน",
      customPlaceholder: "ใส่จำนวนเงินที่กำหนดเอง (π)",
      donateButton: "สนับสนุน",
      donated: "สนับสนุนเสร็จสิ้นแล้ว",
      donatorName: "ไม่ระบุชื่อ",
      donations: "การสนับสนุนล่าสุด",
      notice: "ประกาศสนับสนุน",
      noticeContent: [
        "การสนับสนุนถูกส่งผ่านเครือข่าย Pi",
        "ประวัติการสนับสนุนจะแสดงเป็นไม่ระบุชื่อหรือชื่อเล่น",
        "การสนับสนุนเป็นความสมัครใจและไม่สามารถคืนได้",
      ],
    },
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  // 금액 선택 함수
  const selectAmount = (amount: number) => {
    setDonationAmount(amount);
    setCustomAmount(""); // 커스텀 입력 초기화
  };

  // 커스텀 금액 입력 처리
  const handleCustomAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomAmount(value);
    // 커스텀 입력이 있으면 그 값을 사용
    if (value) {
      setDonationAmount(0); // 버튼 선택 초기화
    }
  };

  // 후원 실행 함수 - 오류 방지
  const donate = () => {
    // 0. 유효성 검사
    let finalAmount = donationAmount;
    
    // 커스텀 금액이 있으면 우선 사용
    if (customAmount) {
      const parsedAmount = parseInt(customAmount, 10);
      if (isNaN(parsedAmount) || parsedAmount <= 0) {
        console.log("[v0] 유효하지 않은 커스텀 금액:", customAmount);
        alert(t.selectAmount);
        return false;
      }
      finalAmount = parsedAmount;
    }

    // 금액이 0 이하이면 오류
    if (finalAmount <= 0) {
      console.log("[v0] 후원 금액이 0 이하입니다:", finalAmount);
      alert(t.selectAmount);
      return false;
    }

    // 1. 후원 기록 추가
    const newDonation: Donation = {
      name: userNickname || t.donatorName,
      amount: finalAmount,
      date: new Date().toLocaleString(language === "ko" ? "ko-KR" : language === "ja" ? "ja-JP" : "en-US"),
    };

    setDonations((prev) => [newDonation, ...prev]); // 최신 후원을 위에 표시

    // 2. 성공 메시지
    console.log("[v0] 후원 완료:", newDonation);
    
    // 3. 폼 초기화
    setDonationAmount(0);
    setCustomAmount("");

    return true;
  };

  return (
    <div className="space-y-6" style={{ background: 'linear-gradient(180deg, #f3e5f5, #ffffff)', minHeight: '100vh', padding: '20px', borderRadius: '16px' }}>
      {/* 제목 */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-purple-900 flex items-center justify-center gap-2 mb-2">
          <span className="text-4xl">🔮</span>
          {t.title}
        </h2>
        <p className="text-sm text-gray-600">{t.description}</p>
      </div>

      {/* 금액 선택 버튼 */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
        <label className="text-xs font-semibold text-purple-800 block mb-3">
          {language === "ja" ? "金額選択" : language === "ko" ? "금액 선택" : language === "zh" ? "金额选择" : language === "es" ? "Seleccionar cantidad" : language === "fr" ? "Sélectionner le montant" : language === "pt" ? "Selecionar Valor" : language === "hi" ? "राशि चुनें" : language === "vi" ? "Chọn số tiền" : language === "th" ? "เลือกจำนวนเงิน" : language === "de" ? "Summe wählen" : "เลือกจำนวนเงิน"}
        </label>
        <div className="grid grid-cols-2 gap-3">
          {[1, 5, 10, 20].map((amount) => (
            <Button
              key={amount}
              onClick={() => selectAmount(amount)}
              variant={donationAmount === amount && !customAmount ? "default" : "outline"}
              className={`h-14 text-base font-bold rounded-lg transition-all ${
                donationAmount === amount && !customAmount
                  ? "bg-purple-500 text-white border-purple-600 hover:bg-purple-600"
                  : "bg-white text-purple-700 border-purple-300 hover:border-purple-500 hover:bg-white/80"
              }`}
            >
              {amount}π
            </Button>
          ))}
        </div>
      </div>

      {/* 직접 입력 */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-purple-800 block">
          {language === "ja" ? "直接入力" : language === "ko" ? "직접 입력" : language === "zh" ? "直接输入" : language === "es" ? "Entrada personalizada" : language === "fr" ? "Entrée personnalisée" : language === "pt" ? "Entrada Personalizada" : language === "hi" ? "कस्टम राशि" : language === "vi" ? "Số tiền tùy chọn" : language === "th" ? "ใส่จำนวนเงินเอง" : language === "de" ? "Benutzerdefinierter Betrag" : "ใส่จำนวนเงินเอง"}
        </label>
        <Input
          type="number"
          placeholder={t.customPlaceholder}
          value={customAmount}
          onChange={handleCustomAmount}
          min="1"
          className="h-10 rounded-lg border-2 border-purple-200 focus:border-purple-500 focus:ring-purple-500"
        />
      </div>

      {/* 후원 안내 박스 */}
      <div className="border border-gray-300 rounded-xl p-4 bg-gray-50" style={{ borderRadius: '10px', padding: '10px', fontSize: '12px', color: '#666' }}>
        <p className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
          ℹ️ {t.notice}
        </p>
        <ul className="space-y-1 text-gray-600">
          {t.noticeContent.map((content, idx) => (
            <li key={idx} className="flex gap-2">
              <span className="text-purple-500">*</span>
              <span>{content}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 후원하기 버튼 */}
      <Button
        onClick={donate}
        className="w-full h-12 text-base font-bold rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all active:scale-95"
      >
        {t.donateButton}
      </Button>

      {/* 후원 목록 */}
      {donations.length > 0 && (
        <div className="bg-white rounded-xl p-4 border border-purple-100">
          <p className="text-xs font-semibold text-purple-800 mb-3 flex items-center gap-2">
            <span>📜</span>
            {t.donations}
          </p>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {donations.map((donation, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100/50 text-xs"
              >
                <div>
                  <p className="font-semibold text-purple-900">{donation.name}</p>
                  {donation.date && (
                    <p className="text-gray-500 text-[10px]">{donation.date}</p>
                  )}
                </div>
                <p className="font-bold text-[#ff3b3b]">{donation.amount}π</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
