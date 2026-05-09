"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useI18n } from "@/contexts/i18n-context";
import { usePiAuth } from "@/contexts/pi-auth-context";
import { PRODUCT_CONFIG } from "@/lib/product-config";
import type { Product, SDKLiteError } from "@/lib/sdklite-types";
import { X } from "lucide-react";

interface PiPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (piAmount: number) => void;
}

export function PiPaymentModal({
  isOpen,
  onClose,
  onConfirm,
}: PiPaymentModalProps) {
  const { language } = useI18n();
  const { sdk, products } = usePiAuth();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });

  // Get product from PRODUCT_CONFIG
  const productId = PRODUCT_CONFIG.PRODUCT_69fc514f4a1227ec9ffc863a;
  const product: Product | undefined = products?.find((p) => p.id === productId);

  const text =
    language === "ko"
      ? {
          title: "Pi 충전",
          description: "포인트를 충전하세요 (1파이 = 100포인트)",
          selectAmount: "금액을 선택해주세요",
          quick1: "1 Pi",
          quick5: "5 Pi",
          quick10: "10 Pi",
          quick20: "20 Pi",
          payButton: "결제하기",
          cancelButton: "취소",
          successMessage: "결제가 완료되었습니다!",
          errorMessage: "결제 실패. 다시 시도해주세요.",
          processingMessage: "결제 진행 중...",
          productNotFound: "상품을 찾을 수 없습니다.",
          purchase_cancelled: "결제가 취소되었습니다.",
          purchase_error: "결제 오류가 발생했습니다.",
          product_not_found: "상품을 찾을 수 없습니다.",
        }
      : language === "ja"
        ? {
            title: "Pi チャージ",
            description: "ポイントをチャージしてください (1Pi = 100ポイント)",
            selectAmount: "金額を選択してください",
            quick1: "1 Pi",
            quick5: "5 Pi",
            quick10: "10 Pi",
            quick20: "20 Pi",
            payButton: "支払う",
            cancelButton: "キャンセル",
            successMessage: "支払いが完了しました!",
            errorMessage: "支払い失敗。もう一度お試しください。",
            processingMessage: "支払い処理中...",
            productNotFound: "商品が見つかりません。",
            purchase_cancelled: "支払いがキャンセルされました。",
            purchase_error: "支払いエラーが発生しました。",
            product_not_found: "商品が見つかりません。",
          }
        : {
            title: "Add Pi to Your Balance",
            description: "Recharge your points (1 Pi = 100 points)",
            selectAmount: "Please select an amount",
            quick1: "1 Pi",
            quick5: "5 Pi",
            quick10: "10 Pi",
            quick20: "20 Pi",
            payButton: "Pay",
            cancelButton: "Cancel",
            successMessage: "Payment successful!",
            errorMessage: "Payment failed. Please try again.",
            processingMessage: "Processing payment...",
            productNotFound: "Product not found.",
            purchase_cancelled: "Payment cancelled.",
            purchase_error: "Payment error occurred.",
            product_not_found: "Product not found.",
          };

  const handleQuickSelect = (amount: number) => {
    setSelectedAmount(amount);
  };

  const handlePayment = async () => {
    if (!selectedAmount) {
      setStatusMessage({
        type: "error",
        message: text.selectAmount,
      });
      setTimeout(() => {
        setStatusMessage({ type: null, message: "" });
      }, 3000);
      return;
    }

    if (!product) {
      setStatusMessage({
        type: "error",
        message: text.productNotFound,
      });
      setTimeout(() => {
        setStatusMessage({ type: null, message: "" });
      }, 3000);
      return;
    }

    if (!sdk) {
      setStatusMessage({
        type: "error",
        message: text.errorMessage,
      });
      setTimeout(() => {
        setStatusMessage({ type: null, message: "" });
      }, 3000);
      return;
    }

    setIsProcessing(true);
    try {
      // Call makePurchase with product slug
      const result = await sdk.makePurchase(product.slug);

      if (result.ok) {
        console.log("[v0] Payment successful:", result);
        setStatusMessage({
          type: "success",
          message: text.successMessage,
        });
        setTimeout(() => {
          onConfirm(selectedAmount);
          setSelectedAmount(null);
          setStatusMessage({ type: null, message: "" });
          setIsProcessing(false);
          onClose();
        }, 2000);
      } else {
        console.error("[v0] Payment failed:", result);
        setStatusMessage({
          type: "error",
          message: text.errorMessage,
        });
        setIsProcessing(false);
        setTimeout(() => {
          setStatusMessage({ type: null, message: "" });
        }, 3000);
      }
    } catch (error) {
      console.error("[v0] Payment error:", error);
      const err = error as SDKLiteError;
      let errorMsg = text.errorMessage;

      if (err?.code === "purchase_cancelled") {
        errorMsg = text.purchase_cancelled;
      } else if (err?.code === "product_not_found") {
        errorMsg = text.product_not_found;
      } else if (err?.code === "purchase_error") {
        errorMsg = text.purchase_error;
      }

      setStatusMessage({
        type: "error",
        message: errorMsg,
      });
      setIsProcessing(false);
      setTimeout(() => {
        setStatusMessage({ type: null, message: "" });
      }, 3000);
    }
  };

  const handleClose = () => {
    setSelectedAmount(null);
    setStatusMessage({ type: null, message: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      {/* Modal Container */}
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{text.title}</h2>
            <p className="text-sm text-gray-600">{text.description}</p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={isProcessing}
          >
            <X size={24} />
          </button>
        </div>

        {/* Status Message */}
        {statusMessage.type && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm text-center font-medium ${
              statusMessage.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {statusMessage.message}
          </div>
        )}

        {/* Quick Select Buttons */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-gray-700 mb-3 uppercase">{text.selectAmount}</p>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: text.quick1, value: 1 },
              { label: text.quick5, value: 5 },
              { label: text.quick10, value: 10 },
              { label: text.quick20, value: 20 },
            ].map((item) => (
              <Button
                key={item.value}
                onClick={() => handleQuickSelect(item.value)}
                disabled={isProcessing}
                variant={selectedAmount === item.value ? "default" : "outline"}
                className={`h-12 text-sm font-semibold transition-all ${
                  selectedAmount === item.value
                    ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white border-0"
                    : "border-gray-300 text-gray-700 hover:bg-gray-50"
                } disabled:opacity-50`}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Price Display */}
        {selectedAmount && product && (
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 mb-6 text-center border border-purple-200">
            <p className="text-xs text-gray-600 mb-1">선택한 금액</p>
            <p className="text-2xl font-bold text-purple-600">{selectedAmount} Pi</p>
            <p className="text-xs text-gray-500 mt-2">= {selectedAmount * 100} 포인트</p>
          </div>
        )}

        {/* Product Info */}
        {product && (
          <div className="bg-gray-50 rounded-lg p-3 mb-6 text-center">
            <p className="text-xs text-gray-600 mb-1">상품</p>
            <p className="text-sm font-semibold text-gray-900">{product.name}</p>
            <p className="text-xs text-gray-500 mt-1">{product.description}</p>
          </div>
        )}

        {/* Payment Buttons */}
        <div className="space-y-3">
          {/* Pay Button */}
          <Button
            onClick={handlePayment}
            disabled={!selectedAmount || !product || isProcessing}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg hover:from-purple-700 hover:to-pink-600 h-11 font-semibold transition-all active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Spinner className="w-4 h-4" />
                {text.processingMessage}
              </>
            ) : (
              <>💳 {text.payButton}</>
            )}
          </Button>

          {/* Cancel Button */}
          <Button
            onClick={handleClose}
            disabled={isProcessing}
            variant="outline"
            className="w-full border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 h-11 font-medium transition-all active:scale-98 disabled:opacity-50"
          >
            {text.cancelButton}
          </Button>
        </div>
      </div>
    </div>
  );
}
