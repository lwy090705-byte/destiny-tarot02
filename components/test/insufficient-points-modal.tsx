"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useI18n } from "@/contexts/i18n-context";
import { usePiAuth } from "@/contexts/pi-auth-context";
import { PRODUCT_CONFIG } from "@/lib/product-config";
import { PiPaymentModal } from "./pi-payment-modal";
import type { Product } from "@/lib/sdklite-types";

interface InsufficientPointsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWatchAd: () => void;
  onPayment: () => void;
  currentPoints: number;
}

export function InsufficientPointsModal({
  isOpen,
  onClose,
  onWatchAd,
  onPayment,
  currentPoints,
}: InsufficientPointsModalProps) {
  const { language } = useI18n();
  const { sdk, products } = usePiAuth();
  const [showPiPayment, setShowPiPayment] = useState(false);
  const [isPiLoading, setIsPiLoading] = useState(false);
  const [piStatusMessage, setPiStatusMessage] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const productId = PRODUCT_CONFIG.PRODUCT_69fc0ffb1f30cd55bc644090;
  const product: Product | undefined = products?.find((p) => p.id === productId);

  const text =
    language === "ja"
      ? {
          title: "ポイントが不足しています。",
          desc: "ポイントをチャージしますか？",
          current: "現在の保有ポイント",
          needed: "必要ポイント: 10P",
          watchAd: "広告を見る",
          payment: "Pi決済",
          setupBiometric: "生体認証を設定",
          biometricEnabled: "生体認証が有効です",
          close: "閉じる",
          piPaymentProcessing: "処理中...",
          piPaymentSuccess: "購入が完了しました！",
          piPaymentError: "購入に失敗しました。もう一度試してください。",
          piPaymentCancelled: "購入がキャンセルされました。",
          productNotFound: "商品が見つかりません。",
        }
      : language === "ko"
        ? {
            title: "포인트가 부족합니다.",
            desc: "포인트를 충전하시겠습니까?",
            current: "현재 보유 포인트",
            needed: "필요 포인트: 10P",
            watchAd: "광고 보기",
            payment: "파이결제",
            setupBiometric: "생체 인증 설정",
            biometricEnabled: "생체 인증이 활성화됨",
            close: "닫기",
            piPaymentProcessing: "처리 중...",
            piPaymentSuccess: "구매가 완료되었습니다!",
            piPaymentError: "구매 실패. 다시 시도해주세요.",
            piPaymentCancelled: "구매가 취소되었습니다.",
            productNotFound: "상품을 찾을 수 없습니다.",
          }
        : language === "zh"
          ? {
              title: "积分不足。",
              desc: "您想充值积分吗？",
              current: "当前积分",
              needed: "所需积分: 10P",
              watchAd: "观看广告",
              payment: "Pi 支付",
              setupBiometric: "设置生物识别",
              biometricEnabled: "生物识别已启用",
              close: "关闭",
              piPaymentProcessing: "处理中...",
              piPaymentSuccess: "购买完成！",
              piPaymentError: "购买失败。请重试。",
              piPaymentCancelled: "购买已取消。",
              productNotFound: "找不到产品。",
            }
          : language === "es"
            ? {
                title: "Puntos insuficientes.",
                desc: "¿Te gustaría recargar puntos?",
                current: "Puntos actuales",
                needed: "Puntos requeridos: 10P",
                watchAd: "Ver anuncio",
                payment: "Pago con Pi",
                setupBiometric: "Configurar biometría",
                biometricEnabled: "Biometría habilitada",
                close: "Cerrar",
                piPaymentProcessing: "Procesando...",
                piPaymentSuccess: "¡Compra completada!",
                piPaymentError: "Compra fallida. Intente de nuevo.",
                piPaymentCancelled: "Compra cancelada.",
                productNotFound: "Producto no encontrado.",
              }
            : language === "fr"
              ? {
                  title: "Pas assez de points.",
                  desc: "Voulez-vous recharger des points ?",
                  current: "Points actuels",
                  needed: "Points requis : 10P",
                  watchAd: "Regarder l'annonce",
                  payment: "Paiement Pi",
                  setupBiometric: "Configurer la biométrie",
                  biometricEnabled: "Biométrie activée",
                  close: "Fermer",
                  piPaymentProcessing: "Traitement...",
                  piPaymentSuccess: "Achat terminé!",
                  piPaymentError: "Achat échoué. Réessayez.",
                  piPaymentCancelled: "Achat annulé.",
                  productNotFound: "Produit non trouvé.",
                }
              : language === "de"
                ? {
                    title: "Unzureichende Punkte.",
                    desc: "Möchten Sie Punkte aufladen?",
                    current: "Aktuelle Punkte",
                    needed: "Erforderliche Punkte: 10P",
                    watchAd: "Anzeige ansehen",
                    payment: "Pi-Zahlung",
                    setupBiometric: "Biometrie einrichten",
                    biometricEnabled: "Biometrie aktiviert",
                    close: "Schließen",
                    piPaymentProcessing: "Verarbeitung...",
                    piPaymentSuccess: "Kauf abgeschlossen!",
                    piPaymentError: "Kauf fehlgeschlagen. Bitte versuchen Sie es erneut.",
                    piPaymentCancelled: "Kauf abgebrochen.",
                    productNotFound: "Produkt nicht gefunden.",
                  }
                : language === "pt"
                  ? {
                      title: "Pontos insuficientes.",
                      desc: "Deseja recarregar pontos?",
                      current: "Pontos atuais",
                      needed: "Pontos necessários: 10P",
                      watchAd: "Assistir anúncio",
                      payment: "Pagamento Pi",
                      setupBiometric: "Configurar biometria",
                      biometricEnabled: "Biometria habilitada",
                      close: "Fechar",
                      piPaymentProcessing: "Processando...",
                      piPaymentSuccess: "Compra concluída!",
                      piPaymentError: "Compra falhou. Tente novamente.",
                      piPaymentCancelled: "Compra cancelada.",
                      productNotFound: "Produto não encontrado.",
                    }
                  : language === "hi"
                    ? {
                        title: "अंक अपर्याप्त हैं।",
                        desc: "क्या आप अंक रिचार्ज करना चाहेंगे?",
                        current: "वर्तमान अंक",
                        needed: "आवश्यक अंक: 10P",
                        watchAd: "विज्ञापन देखें",
                        payment: "Pi भुगतान",
                        setupBiometric: "बायोमेट्रिक सेटअप करें",
                        biometricEnabled: "बायोमेट्रिक सक्षम है",
                        close: "बंद करें",
                        piPaymentProcessing: "प्रसंस्करण...",
                        piPaymentSuccess: "खरीद पूरी हुई!",
                        piPaymentError: "खरीद विफल। कृपया पुनः प्रयास करें।",
                        piPaymentCancelled: "खरीद रद्द कर दी गई।",
                        productNotFound: "उत्पाद नहीं मिला।",
                      }
                    : language === "vi"
                      ? {
                          title: "Không đủ điểm.",
                          desc: "Bạn có muốn nạp điểm không?",
                          current: "Điểm hiện tại",
                          needed: "Điểm cần thiết: 10P",
                          watchAd: "Xem quảng cáo",
                          payment: "Thanh toán Pi",
                          setupBiometric: "Thiết lập sinh trắc học",
                          biometricEnabled: "Sinh trắc học được bật",
                          close: "Đóng",
                          piPaymentProcessing: "Đang xử lý...",
                          piPaymentSuccess: "Mua hàng thành công!",
                          piPaymentError: "Mua hàng thất bại. Vui lòng thử lại.",
                          piPaymentCancelled: "Mua hàng bị hủy.",
                          productNotFound: "Không tìm thấy sản phẩm.",
                        }
                      : language === "th"
                        ? {
                            title: "คะแนนไม่เพียงพอ",
                            desc: "คุณต้องการเติมคะแนนหรือไม่?",
                            current: "คะแนนปัจจุบัน",
                            needed: "คะแนนที่ต้องการ: 10P",
                            watchAd: "ดูโฆษณา",
                            payment: "ชำระเงิน Pi",
                            setupBiometric: "ตั้งค่าชีววิทยา",
                            biometricEnabled: "ชีววิทยาเปิดใช้งาน",
                            close: "ปิด",
                            piPaymentProcessing: "กำลังประมวลผล...",
                            piPaymentSuccess: "ซื้อเสร็จสิ้น!",
                            piPaymentError: "ซื้อล้มเหลว กรุณาลองอีกครั้ง",
                            piPaymentCancelled: "ยกเลิกการซื้อ",
                            productNotFound: "ไม่พบผลิตภัณฑ์",
                          }
                        : {
                            title: "Not enough points.",
                            desc: "Would you like to recharge points?",
                            current: "Current points",
                            needed: "Required points: 10P",
                            watchAd: "Watch Ad",
                            payment: "Pi Payment",
                            setupBiometric: "Setup Biometric",
                            biometricEnabled: "Biometric Enabled",
                            close: "Close",
                            piPaymentProcessing: "Processing...",
                            piPaymentSuccess: "Purchase completed!",
                            piPaymentError: "Purchase failed. Please try again.",
                            piPaymentCancelled: "Purchase cancelled.",
                            productNotFound: "Product not found.",
                          };

  const handlePiPayment = async () => {
    // Pi Payment 모달을 열기만 함
    setShowPiPayment(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {/* Modal Container */}
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-xl">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {text.title}
          </h2>
          <p className="text-gray-600 text-sm">
            {text.desc}
          </p>
        </div>

        {/* Current Points Info */}
        <div className="bg-gray-50 rounded-lg p-3 mb-6 text-center">
          <p className="text-xs text-gray-600 mb-1">{text.current}</p>
          <p className="text-2xl font-bold text-gray-900">{currentPoints}P</p>
          <p className="text-xs text-gray-500 mt-1">{text.needed}</p>
        </div>

        {/* Status Message */}
        {piStatusMessage.type && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm text-center font-medium ${
              piStatusMessage.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {piStatusMessage.message}
          </div>
        )}

        {/* Buttons */}
        <div className="space-y-2">
          {/* Watch Ad Button */}
          <Button
            onClick={onWatchAd}
            disabled={isPiLoading}
            className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 h-11 font-semibold transition-all active:scale-97 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            📺 {text.watchAd}
          </Button>

          {/* Pi Payment Button */}
          <Button
            onClick={handlePiPayment}
            disabled={isPiLoading || !product}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg hover:from-purple-700 hover:to-pink-600 h-11 font-semibold transition-all active:scale-97 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isPiLoading ? (
              <>
                <Spinner className="w-4 h-4" />
                {text.piPaymentProcessing}
              </>
            ) : (
              <>💳 {text.payment} (1 Pi)</>
            )}
          </Button>

          {/* Close Button */}
          <Button
            onClick={onClose}
            disabled={isPiLoading}
            variant="outline"
            className="w-full border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 h-11 font-medium transition-all active:scale-97 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {text.close}
          </Button>
        </div>
      </div>

      {/* Pi Payment Modal */}
      <PiPaymentModal
        isOpen={showPiPayment}
        onClose={() => setShowPiPayment(false)}
        onConfirm={(piAmount) => {
          console.log("[v0] Pi payment confirmed:", piAmount);
          onPayment();
          setShowPiPayment(false);
          onClose();
        }}
      />
    </div>
  );
}
