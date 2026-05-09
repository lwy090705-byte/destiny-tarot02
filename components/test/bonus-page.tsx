"use client";

import { useState, useEffect } from "react";
import { useI18n } from "@/contexts/i18n-context";

interface BonusPageProps {
  bonusRemainingCount: number;
  lastBonusResetDate: string;
  onBonusUsed: (newCount: number, resetDate: string, pointsEarned: number) => void;
  onClose: () => void;
  onScrollToCards?: () => void;
}

export function BonusPage({ bonusRemainingCount, lastBonusResetDate, onBonusUsed, onClose, onScrollToCards }: BonusPageProps) {
  const { language } = useI18n();
  const [selectedBox, setSelectedBox] = useState<number | null>(null);
  const [result, setResult] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [canPick, setCanPick] = useState(true);
  const [remaining, setRemaining] = useState(bonusRemainingCount);
  const text =
    language === "ja"
      ? {
          win: "当選！",
          title: "ボーナス",
          remainingChances: "残りボーナス回数",
          canRetry: "もう一度ボーナスを受け取れます",
          continue: "続ける",
          exhaustedToday: "本日のボーナス回数をすべて使用しました",
          back: "戻る",
          exhaustedCard: "今日はすでにすべてのボーナスを使い切りました",
          resetAtMidnight: "明日00:00に5回分のボーナスがリセットされます",
          findGift: "最高のプレゼントを見つけてみましょう",
          todaysBonusChance: "本日のボーナス回数",
          selectOne: "1つ選択してください",
        }
      : language === "ko"
        ? {
            win: "당첨!",
            title: "보너스",
            remainingChances: "남은 보너스 기회",
            canRetry: "다시 보너스를 받을 수 있습니다",
            continue: "계속하기",
            exhaustedToday: "오늘의 보너스 기회를 모두 사용했습니다",
            back: "돌아가기",
            exhaustedCard: "오늘은 이미 모든 보너스를 사용했습니다",
            resetAtMidnight: "내일 00:00에 5개의 보너스가 초기화됩니다",
            findGift: "최고의 선물을 찾아보세요",
            todaysBonusChance: "오늘의 보너스 기회",
            selectOne: "하나를 선택하세요",
          }
        : language === "zh"
          ? {
              win: "中奖！",
              title: "奖励",
              remainingChances: "剩余奖励次数",
              canRetry: "您可以再次领取奖励",
              continue: "继续",
              exhaustedToday: "您已使用今天的所有奖励次数",
              back: "返回",
              exhaustedCard: "您已使用今天的所有奖励次数",
              resetAtMidnight: "明天00:00将重置5次奖励次数",
              findGift: "找到你的最佳奖励",
              todaysBonusChance: "今日奖励次数",
              selectOne: "请选择一个",
            }
        : language === "es"
            ? {
                win: "¡Ganaste!",
                title: "Bonificación",
                remainingChances: "Oportunidades de bonificación restantes",
                canRetry: "Puedes reclamar bonificación de nuevo",
                continue: "Continuar",
                exhaustedToday: "Ha utilizado todas las oportunidades de bonificación de hoy",
                back: "Atrás",
                exhaustedCard: "Ya ha utilizado todas las oportunidades de bonificación hoy",
                resetAtMidnight: "5 oportunidades de bonificación se reinician a las 00:00 de mañana",
                findGift: "Encuentra tu mejor regalo",
                todaysBonusChance: "Oportunidades de bonificación de hoy",
                selectOne: "Selecciona uno",
              }
            : language === "fr"
              ? {
                  win: "Vous avez gagné !",
                  title: "Bonus",
                  remainingChances: "Chances de bonus restantes",
                  canRetry: "Vous pouvez réclamer le bonus à nouveau",
                  continue: "Continuer",
                  exhaustedToday: "Vous avez utilisé toutes les chances de bonus pour aujourd'hui",
                  back: "Retour",
                  exhaustedCard: "Vous avez déjà utilisé toutes les chances de bonus aujourd'hui",
                  resetAtMidnight: "5 chances de bonus se réinitialisent à 00:00 demain",
                  findGift: "Trouvez votre meilleur cadeau",
                  todaysBonusChance: "Chances de bonus d'aujourd'hui",
                  selectOne: "Sélectionnez en un",
                }
              : language === "pt"
                ? {
                    win: "Você ganhou!",
                    title: "Bônus",
                    remainingChances: "Chances de bônus restantes",
                    canRetry: "Você pode reclamar bônus novamente",
                    continue: "Continuar",
                    exhaustedToday: "Você usou todas as chances de bônus para hoje",
                    back: "Voltar",
                    exhaustedCard: "Você já usou todas as chances de bônus hoje",
                    resetAtMidnight: "5 chances de bônus são redefinidas às 00:00 de amanhã",
                    findGift: "Encontre seu melhor presente",
                    todaysBonusChance: "Chances de bônus de hoje",
                    selectOne: "Selecione um",
                  }
                  : language === "hi"
                  ? {
                      win: "आप जीत गए!",
                      title: "बोनस",
                      remainingChances: "शेष बोनस मौके",
                      canRetry: "आप फिर से बोनस प्राप्त कर सकते हैं",
                      continue: "जारी रखें",
                      exhaustedToday: "आपने आज के सभी बोनस मौके का उपयोग कर लिया है",
                      back: "वापस जाएं",
                      exhaustedCard: "आपने आज के सभी बोनस मौके का उपयोग कर लिया है",
                      resetAtMidnight: "5 बोनस मौके कल 00:00 पर रीसेट होंगे",
                      findGift: "अपना सर्वश्रेष्ठ उपहार खोजें",
                      todaysBonusChance: "आज के बोनस मौके",
                      selectOne: "एक चुनें",
                    }
                  : language === "vi"
                    ? {
                        win: "Bạn Thắng!",
                        title: "Thưởng",
                        remainingChances: "Lượt Thưởng Còn Lại",
                        canRetry: "Bạn có thể nhận thưởng lần nữa",
                        continue: "Tiếp Tục",
                        exhaustedToday: "Bạn đã dùng hết lượt thưởng hôm nay",
                        back: "Quay Lại",
                        exhaustedCard: "Bạn đã dùng hết tất cả lượt thưởng hôm nay",
                        resetAtMidnight: "5 lượt thưởng sẽ đặt lại vào 00:00 ngày mai",
                        findGift: "Tìm thưởng tốt nhất cho bạn",
                        todaysBonusChance: "Lượt Thưởng Hôm Nay",
                        selectOne: "Chọn một",
                      }
                    : language === "th"
                      ? {
                          win: "คุณชนะ!",
                          title: "โบนัส",
                          remainingChances: "โอกาสโบนัสที่เหลือ",
                          canRetry: "คุณสามารถรับโบนัสได้อีกครั้ง",
                          continue: "ดำเนินการต่อ",
                          exhaustedToday: "คุณใช้โอกาสโบนัสทั้งหมดของวันนี้แล้ว",
                          back: "ย้อนกลับ",
                          exhaustedCard: "คุณใช้โอกาสโบนัสทั้งหมดของวันนี้แล้ว",
                          resetAtMidnight: "โอกาสโบนัส 5 ครั้งจะรีเซ็ตเวลา 00:00 พรุ่งนี้",
                          findGift: "หารางวัลที่ดีที่สุดของคุณ",
                          todaysBonusChance: "โอกาสโบนัสของวันนี้",
                          selectOne: "เลือกหนึ่งอัน",
                        }
                      : {
                      win: "You won!",
                      title: "Bonus",
                      remainingChances: "Remaining bonus chances",
                      canRetry: "You can claim bonus again",
                      continue: "Continue",
                      exhaustedToday: "You have used all bonus chances for today",
                      back: "Back",
                      exhaustedCard: "You already used all bonus chances today",
                      resetAtMidnight: "5 bonus chances reset at 00:00 tomorrow",
                      findGift: "Find your best gift",
                      todaysBonusChance: "Today's bonus chances",
                      selectOne: "Select one",
                    };
  
  const today = new Date().toDateString();

  // 마운트 시 보너스 개수 확인 및 리셋
  useEffect(() => {
    if (lastBonusResetDate !== today) {
      // 새로운 날이면 5개로 리셋
      setRemaining(5);
      onBonusUsed(5, today);
    } else {
      setRemaining(bonusRemainingCount);
      setCanPick(bonusRemainingCount > 0);
    }
  }, [lastBonusResetDate, bonusRemainingCount]);

  const handleBoxClick = (boxIndex: number) => {
    if (!canPick || isAnimating || selectedBox !== null) return;

    setIsAnimating(true);
    setSelectedBox(boxIndex);

    // 1000ms 후 결과 표시
    setTimeout(() => {
      const rand = Math.random() * 100;
      let reward = "10P";
      let points = 10;

      if (rand < 40) {
        reward = "10P";
        points = 10;
      } else if (rand < 75) {
        reward = "20P";
        points = 20;
      } else if (rand < 90) {
        reward = "30P";
        points = 30;
      } else if (rand < 97) {
        reward = "40P";
        points = 40;
      } else {
        reward = "50P";
        points = 50;
      }

      setResult(`🎉 ${reward} ${text.win}`);
      
      const newRemaining = remaining - 1;
      setRemaining(newRemaining);
      onBonusUsed(newRemaining, today, points);
      
      setCanPick(newRemaining > 0);
      setIsAnimating(false);
    }, 1000);
  };

  return (
    <div 
      className="flex flex-col items-center justify-center min-h-screen p-4"
      style={{
        background: 'linear-gradient(180deg, #FFF8E7 0%, #FFE4F0 50%, #F0E8FF 100%)'
      }}
    >
      <div className="w-full max-w-md">
        {/* 제목 */}
        <h1 id="bonus-section" className="text-center text-3xl font-bold text-purple-700 mb-6">🎁 {text.title}</h1>

        {/* 결과 표시 영역 */}
        {result ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center mb-6">
            <div className="text-4xl font-bold text-pink-500 mb-4">{result}</div>
            <p className="text-gray-600 text-sm mb-2">{text.remainingChances}: {remaining}</p>
            {remaining > 0 ? (
              <>
                <p className="text-gray-500 text-xs mb-6">{text.canRetry}</p>
                <button
                  onClick={() => {
                    setSelectedBox(null);
                    setResult("");
                  }}
                  className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  {text.continue}
                </button>
              </>
            ) : (
              <>
                <p className="text-gray-500 text-xs mb-6">{text.exhaustedToday}</p>
                <button
                  onClick={() => {
                    onScrollToCards?.();
                    onClose();
                  }}
                  className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                >
                  {text.back}
                </button>
              </>
            )}
          </div>
        ) : !canPick ? (
          <div className="bg-white rounded-xl shadow-md p-8 text-center mb-6">
            <div className="text-lg font-bold text-gray-600 mb-4">{text.exhaustedCard}</div>
            <p className="text-gray-500 text-sm mb-6">{text.resetAtMidnight}</p>
            <button
              onClick={() => {
                onScrollToCards?.();
                onClose();
              }}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
            >
              {text.back}
            </button>
          </div>
        ) : (
          <div className="space-y-1">
            {/* 부제목 */}
            <div className="text-center mb-4">
              <p 
                className="font-bold tracking-wide"
                style={{
                  fontSize: '18px',
                  background: 'linear-gradient(135deg, #D4AF37 0%, #FFD700 50%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  letterSpacing: '0.5px',
                  fontWeight: '900'
                }}
              >
                {text.findGift}
              </p>
            </div>

            {/* 보너스 남은 횟수 표시 */}
            <div className="text-center py-1 mb-2">
              <p className="text-sm font-bold text-purple-700 mb-1">{text.todaysBonusChance}</p>
              <p className="text-2xl font-bold text-pink-500">{remaining} / 5</p>
            </div>

            {/* 3개 상자 (상단) */}
            <div className="flex justify-center gap-3 my-1">
              {[0, 1, 2].map((boxIndex) => (
                <button
                  key={boxIndex}
                  id={boxIndex === 0 ? "bonus-button" : undefined}
                  onClick={() => handleBoxClick(boxIndex)}
                  disabled={isAnimating || selectedBox !== null}
                  className={`transition-transform transform hover:scale-110 active:scale-95 ${
                    selectedBox === boxIndex ? "scale-125 animate-bounce" : ""
                  } ${isAnimating || selectedBox !== null ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
                  style={{
                    fontSize: '80px',
                    padding: '8px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    cursor: isAnimating || selectedBox !== null ? 'not-allowed' : 'pointer',
                    lineHeight: '1'
                  }}
                >
                  🎁
                </button>
              ))}
            </div>

            {/* 2개 상자 (하단) */}
            <div className="flex justify-center gap-3 my-1">
              {[3, 4].map((boxIndex) => (
                <button
                  key={boxIndex}
                  onClick={() => handleBoxClick(boxIndex)}
                  disabled={isAnimating || selectedBox !== null}
                  className={`transition-transform transform hover:scale-110 active:scale-95 ${
                    selectedBox === boxIndex ? "scale-125 animate-bounce" : ""
                  } ${isAnimating || selectedBox !== null ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
                  style={{
                    fontSize: '80px',
                    padding: '8px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    cursor: isAnimating || selectedBox !== null ? 'not-allowed' : 'pointer',
                    lineHeight: '1'
                  }}
                >
                  🎁
                </button>
              ))}
            </div>

            {/* 선택 텍스트 */}
            {!isAnimating && selectedBox === null && (
              <div className="text-center text-gray-600 font-semibold text-sm my-2">{text.selectOne}</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
