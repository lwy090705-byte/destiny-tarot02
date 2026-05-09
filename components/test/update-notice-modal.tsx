"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useI18n } from "@/contexts/i18n-context";

interface UpdateNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UpdateNoticeModal({ isOpen, onClose }: UpdateNoticeModalProps) {
  const { language } = useI18n();

  const text =
    language === "ja"
      ? {
          title: "📢 更新のお知らせ",
          content: `より強化された Destiny & Tarot アプリで新しく登場しました！ ✨

🔮 新機能

✔ AI ベースの運勢・タロット解釈の強化

✔ MBTI性格分析を追加

✔ 相性コンテンツを追加

✔ 出席チェックとボーナスポイントシステムを追加

💎 Pi決済と広告機能は現在準備中であり、今後のアップデートを通じて有効化される予定です。

今後も、より良いサービスと新しい機能でお応えしていきます。

ありがとうございます ✨`,
          close: "閉じる",
        }
      : language === "ko"
        ? {
            title: "📢 업데이트 안내",
            content: `더 강력해진 Destiny & Tarot 앱으로 새롭게 찾아왔습니다! ✨

🔮 새롭게 추가된 기능

✔ AI 기반 운세 & 타로 해석 강화

✔ MBTI 성격 분석 추가

✔ 궁합 콘텐츠 추가

✔ 출석 체크 및 보너스 포인트 시스템 추가

💎 Pi 결제 및 광고 기능은 현재 준비 중이며, 추후 업데이트를 통해 활성화될 예정입니다.

앞으로도 더 좋은 서비스와 새로운 기능으로 보답하겠습니다.

감사합니다 ✨`,
            close: "닫기",
          }
        : language === "zh"
          ? {
              title: "📢 更新公告",
              content: `更强大的 Destiny & Tarot 应用全新推出！✨

🔮 新功能

✔ 加强型 AI 运势和塔罗解释

✔ 添加 MBTI 性格分析

✔ 添加相容性内容

✔ 添加打卡和奖励积分系统

💎 Pi 支付和广告功能目前正在准备中，将在后续更新中启用。

我们将继续为您提供更好的服务和新功能。

感谢您的支持 ✨`,
              close: "关闭",
            }
          : language === "es"
            ? {
                title: "📢 Aviso de Actualización",
                content: `¡La aplicación mejorada Destiny & Tarot ha llegado! ✨

🔮 Nuevas Características

✔ Interpretación de fortuna y tarot basada en IA mejorada

✔ Análisis de personalidad MBTI añadido

✔ Contenido de compatibilidad añadido

✔ Sistema de puntos de verificación de asistencia y bonificación añadido

💎 Las funciones de pago Pi y publicidad están actualmente en preparación y se habilitarán a través de futuras actualizaciones.

Continuaremos brindándole un mejor servicio y nuevas características.

¡Gracias! ✨`,
                close: "Cerrar",
              }
            : language === "fr"
              ? {
                  title: "📢 Avis de Mise à Jour",
                  content: `L'application Destiny & Tarot améliorée est arrivée ! ✨

🔮 Nouvelles Fonctionnalités

✔ Interprétation renforcée de la fortune et du tarot basée sur l'IA

✔ Analyse de personnalité MBTI ajoutée

✔ Contenu de compatibilité ajouté

✔ Système de points de présence et de bonus ajouté

💎 Les fonctionnalités de paiement Pi et de publicité sont actuellement en préparation et seront activées via de futures mises à jour.

Nous continuerons à vous offrir un meilleur service et de nouvelles fonctionnalités.

Merci ! ✨`,
                  close: "Fermer",
                }
              : language === "de"
                ? {
                    title: "📢 Updatebenachrichtigung",
                    content: `Die verbesserte App Destiny & Tarot ist da! ✨

🔮 Neue Funktionen

✔ Verbesserte KI-basierte Glücksvorhersage- und Tarotinterpretation

✔ MBTI-Persönlichkeitsanalyse hinzugefügt

✔ Kompatibilitätsinhalte hinzugefügt

✔ Anwesenheitsprüf- und Bonusppunktsystem hinzugefügt

💎 Die Pi-Zahlungs- und Werbefunktionen werden derzeit vorbereitet und durch zukünftige Updates aktiviert.

Wir werden Ihnen weiterhin besseren Service und neue Funktionen bieten.

Danke! ✨`,
                    close: "Schließen",
                  }
                : language === "pt"
                  ? {
                      title: "📢 Aviso de Atualização",
                      content: `O aplicativo Destiny & Tarot aprimorado chegou! ✨

🔮 Novos Recursos

✔ Interpretação de fortuna e tarô baseada em IA aprimorada

✔ Análise de personalidade MBTI adicionada

✔ Conteúdo de compatibilidade adicionado

✔ Sistema de pontos de comparecimento e bônus adicionado

💎 As funcionalidades de pagamento Pi e publicidade estão atualmente em preparação e serão ativadas por meio de atualizações futuras.

Continuaremos oferecendo melhor serviço e novos recursos.

Obrigado! ✨`,
                      close: "Fechar",
                    }
                  : language === "hi"
                    ? {
                        title: "📢 अपडेट नोटिस",
                        content: `बेहतर Destiny & Tarot ऐप यहाँ आ गया है! ✨

🔮 नई सुविधाएं

✔ AI-आधारित भाग्य और टैरो व्याख्या में सुधार

✔ MBTI व्यक्तित्व विश्लेषण जोड़ा गया

✔ संगतता सामग्री जोड़ी गई

✔ उपस्थिति जांच और बोनस पॉइंट सिस्टम जोड़ा गया

💎 Pi भुगतान और विज्ञापन सुविधाएं वर्तमान में तैयारी में हैं और भविष्य के अपडेट के माध्यम से सक्षम की जाएंगी।

हम आपको बेहतर सेवा और नई सुविधाएं प्रदान करना जारी रखेंगे।

धन्यवाद! ✨`,
                        close: "बंद करें",
                      }
                    : language === "vi"
                      ? {
                          title: "📢 Thông Báo Cập Nhật",
                          content: `Ứng dụng Destiny & Tarot được cải thiện đã tới! ✨

🔮 Tính Năng Mới

✔ Giải thích vận mệnh và tarot dựa trên AI được cải thiện

✔ Phân tích tính cách MBTI được thêm

✔ Nội dung tương thích được thêm

✔ Hệ thống điểm kiểm tra và thưởng được thêm

💎 Các tính năng thanh toán Pi và quảng cáo hiện đang được chuẩn bị và sẽ được bật thông qua các bản cập nhật trong tương lai.

Chúng tôi sẽ tiếp tục cung cấp dịch vụ tốt hơn và các tính năng mới.

Cảm ơn! ✨`,
                          close: "Đóng",
                        }
                      : language === "th"
                        ? {
                            title: "📢 ประกาศอัปเดต",
                            content: `แอปพลิเคชัน Destiny & Tarot ที่ปรับปรุงแล้วมาแล้ว! ✨

🔮 คุณสมบัติใหม่

✔ การตีความโชคลางและไพ่ยิปซีที่ใช้ AI ที่ได้รับการปรับปรุง

✔ การวิเคราะห์ลักษณะบุคลิกภาพ MBTI เพิ่มเติม

✔ เนื้อหาความเข้ากันได้เพิ่มเติม

✔ ระบบคะแนนการตรวจสอบและโบนัสเพิ่มเติม

💎 ฟีเจอร์การชำระเงิน Pi และโฆษณากำลังอยู่ในการเตรียมการและจะเปิดใช้งานผ่านการอัปเดตในอนาคต

เราจะสนับสนุนให้คุณมีบริการที่ดีขึ้นและคุณสมบัติใหม่ตลอดไป

ขอบคุณ! ✨`,
                            close: "ปิด",
                          }
                        : {
                            title: "📢 Update Notice",
                            content: `The enhanced Destiny & Tarot app has arrived! ✨

🔮 Newly Added Features

✔ Enhanced AI-based Fortune & Tarot Interpretation

✔ MBTI Personality Analysis Added

✔ Compatibility Content Added

✔ Attendance Check & Bonus Points System Added

💎 Pi Payment and Ad features are currently under preparation and will be activated through future updates.

We will continue to reward you with better services and new features.

Thank you ✨`,
                            close: "Close",
                          };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">{text.title}</h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-full p-1 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line font-medium">
            {text.content}
          </p>
        </div>

        {/* Footer Button */}
        <div className="p-6 border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:from-purple-700 hover:to-pink-600 transition-all active:scale-95"
          >
            {text.close}
          </button>
        </div>
      </div>
    </div>
  );
}
