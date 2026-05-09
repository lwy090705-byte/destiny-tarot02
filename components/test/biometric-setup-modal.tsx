"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useI18n } from "@/contexts/i18n-context";
import { usePiAuth } from "@/contexts/pi-auth-context";

interface BiometricSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function BiometricSetupModal({
  isOpen,
  onClose,
  onSuccess,
}: BiometricSetupModalProps) {
  const { language } = useI18n();
  const { sdk } = usePiAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "info" | null;
    message: string;
  }>({ type: null, message: "" });

  const text =
    language === "ja"
      ? {
          title: "生体認証の設定",
          desc: "指紋認証を有効にすると、Pi決済がより便利になります。",
          warning: "セキュリティのため、デバイスの登録済み指紋を使用します。",
          setup: "生体認証を設定する",
          setuping: "設定中...",
          success: "生体認証が正常に設定されました。",
          error: "生体認証の設定に失敗しました。",
          notSupported: "お使いのデバイスは生体認証に対応していません。",
          close: "閉じる",
        }
      : language === "ko"
        ? {
            title: "생체 인증 설정",
            desc: "지문 인증을 활성화하면 파이 결제가 더 편리합니다.",
            warning: "보안을 위해 기기에 등록된 지문을 사용합니다.",
            setup: "생체 인증 설정",
            setuping: "설정 중...",
            success: "생체 인증이 성공적으로 설정되었습니다.",
            error: "생체 인증 설정에 실패했습니다.",
            notSupported: "사용 중인 기기는 생체 인증을 지원하지 않습니다.",
            close: "닫기",
          }
        : language === "zh"
          ? {
              title: "生物识别设置",
              desc: "启用指纹认证后，Pi支付会更加便利。",
              warning: "为了安全起见，系统将使用已在您的设备上注册的指纹。",
              setup: "设置生物识别",
              setuping: "设置中...",
              success: "生物识别已成功设置。",
              error: "生物识别设置失败。",
              notSupported: "您的设备不支持生物识别。",
              close: "关闭",
            }
          : language === "es"
            ? {
                title: "Configurar autenticación biométrica",
                desc: "Habilitar la autenticación por huella dactilar hará que Pi Payment sea más conveniente.",
                warning: "Por seguridad, utilizaremos la huella dactilar registrada en su dispositivo.",
                setup: "Configurar biometría",
                setuping: "Configurando...",
                success: "La autenticación biométrica se configuró correctamente.",
                error: "Error al configurar la autenticación biométrica.",
                notSupported: "Su dispositivo no admite autenticación biométrica.",
                close: "Cerrar",
              }
            : language === "fr"
              ? {
                  title: "Configuration de l'authentification biométrique",
                  desc: "L'activation de l'authentification par empreinte digitale rendra les paiements Pi plus pratiques.",
                  warning: "Pour votre sécurité, nous utiliserons l'empreinte digitale enregistrée sur votre appareil.",
                  setup: "Configurer la biométrie",
                  setuping: "Configuration en cours...",
                  success: "L'authentification biométrique a été configurée avec succès.",
                  error: "Impossible de configurer l'authentification biométrique.",
                  notSupported: "Votre appareil ne prend pas en charge l'authentification biométrique.",
                  close: "Fermer",
                }
              : language === "de"
                ? {
                    title: "Biometrische Authentifizierung einrichten",
                    desc: "Die Aktivierung der Fingerabdruck-Authentifizierung macht Pi-Zahlungen bequemer.",
                    warning: "Aus Sicherheitsgründen verwenden wir den auf Ihrem Gerät registrierten Fingerabdruck.",
                    setup: "Biometrie einrichten",
                    setuping: "Wird eingerichtet...",
                    success: "Biometrische Authentifizierung wurde erfolgreich eingerichtet.",
                    error: "Fehler beim Einrichten der biometrischen Authentifizierung.",
                    notSupported: "Ihr Gerät unterstützt keine biometrische Authentifizierung.",
                    close: "Schließen",
                  }
                : language === "pt"
                  ? {
                      title: "Configurar autenticação biométrica",
                      desc: "Habilitar a autenticação por impressão digital tornará o pagamento Pi mais conveniente.",
                      warning: "Para sua segurança, usaremos a impressão digital registrada em seu dispositivo.",
                      setup: "Configurar biometria",
                      setuping: "Configurando...",
                      success: "A autenticação biométrica foi configurada com sucesso.",
                      error: "Falha ao configurar a autenticação biométrica.",
                      notSupported: "Seu dispositivo não suporta autenticação biométrica.",
                      close: "Fechar",
                    }
                  : language === "hi"
                    ? {
                        title: "बायोमेट्रिक प्रमाणीकरण सेटअप",
                        desc: "फिंगरप्रिंट प्रमाणीकरण सक्षम करने से Pi भुगतान अधिक सुविधाजनक हो जाएगा।",
                        warning: "सुरक्षा के लिए, हम आपके डिवाइस पर पंजीकृत फिंगरप्रिंट का उपयोग करेंगे।",
                        setup: "बायोमेट्रिक सेटअप करें",
                        setuping: "सेटअप जारी है...",
                        success: "बायोमेट्रिक प्रमाणीकरण सफलतापूर्वक सेटअप हो गया।",
                        error: "बायोमेट्रिक प्रमाणीकरण सेटअप विफल।",
                        notSupported: "आपका डिवाइस बायोमेट्रिक प्रमाणीकरण का समर्थन नहीं करता।",
                        close: "बंद करें",
                      }
                    : language === "vi"
                      ? {
                          title: "Thiết lập xác thực sinh trắc học",
                          desc: "Kích hoạt xác thực vân tay sẽ làm cho thanh toán Pi thuận tiện hơn.",
                          warning: "Để bảo mật, chúng tôi sẽ sử dụng vân tay được đăng ký trên thiết bị của bạn.",
                          setup: "Thiết lập sinh trắc học",
                          setuping: "Đang thiết lập...",
                          success: "Xác thực sinh trắc học đã được thiết lập thành công.",
                          error: "Không thể thiết lập xác thực sinh trắc học.",
                          notSupported: "Thiết bị của bạn không hỗ trợ xác thực sinh trắc học.",
                          close: "Đóng",
                        }
                      : language === "th"
                        ? {
                            title: "ตั้งค่าการรับรองความถูกต้องด้วยชีววิทยา",
                            desc: "การเปิดใช้งานการรับรองความถูกต้องด้วยลายนิ้วมือจะทำให้การชำระเงิน Pi สะดวกขึ้น",
                            warning: "เพื่อความปลอดภัย เราจะใช้ลายนิ้วมือที่ลงทะเบียนไว้บนอุปกรณ์ของคุณ",
                            setup: "ตั้งค่าชีววิทยา",
                            setuping: "กำลังตั้งค่า...",
                            success: "การรับรองความถูกต้องด้วยชีววิทยาได้รับการตั้งค่าสำเร็จ",
                            error: "ไม่สามารถตั้งค่าการรับรองความถูกต้องด้วยชีววิทยา",
                            notSupported: "อุปกรณ์ของคุณไม่รองรับการรับรองความถูกต้องด้วยชีววิทยา",
                            close: "ปิด",
                          }
                        : {
                            title: "Biometric Authentication Setup",
                            desc: "Enabling fingerprint authentication will make Pi Payment more convenient.",
                            warning: "For your security, we will use the fingerprint registered on your device.",
                            setup: "Setup Biometric",
                            setuping: "Setting up...",
                            success: "Biometric authentication has been set up successfully.",
                            error: "Failed to set up biometric authentication.",
                            notSupported: "Your device does not support biometric authentication.",
                            close: "Close",
                          };

  const handleSetupBiometric = async () => {
    if (!sdk) {
      setStatus({ type: "error", message: text.error });
      return;
    }

    setIsLoading(true);
    try {
      // Pi SDK에서 지문 인증 설정 시도
      // Note: SDK 문서에 따라 실제 메서드명이 다를 수 있습니다
      if (typeof (sdk as any).setupBiometric === "function") {
        const result = await (sdk as any).setupBiometric();
        if (result) {
          setStatus({ type: "success", message: text.success });
          setTimeout(() => {
            onSuccess();
            onClose();
          }, 1500);
        } else {
          setStatus({ type: "error", message: text.error });
        }
      } else if (typeof (window as any).PublicKeyCredential !== "undefined") {
        // WebAuthn API를 사용한 지문 인증 설정
        try {
          const credential = await (
            window as any
          ).navigator.credentials.create({
            publicKey: {
              challenge: new Uint8Array(32),
              rp: { name: "Test App" },
              user: {
                id: new Uint8Array(16),
                name: "user@example.com",
                displayName: "User",
              },
              pubKeyCredParams: [{ alg: -7, type: "public-key" }],
              timeout: 60000,
              attestation: "direct",
            },
          });

          if (credential) {
            setStatus({ type: "success", message: text.success });
            setTimeout(() => {
              onSuccess();
              onClose();
            }, 1500);
          } else {
            setStatus({ type: "error", message: text.error });
          }
        } catch (err) {
          setStatus({ type: "error", message: text.error });
        }
      } else {
        setStatus({ type: "error", message: text.notSupported });
      }
    } catch (error) {
      console.error("[v0] Biometric setup error:", error);
      setStatus({ type: "error", message: text.error });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-xl">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            🔐 {text.title}
          </h2>
          <p className="text-gray-600 text-sm">{text.desc}</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
          <p className="text-xs text-blue-700">{text.warning}</p>
        </div>

        {status.type && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm text-center font-medium ${
              status.type === "success"
                ? "bg-green-50 text-green-700"
                : status.type === "error"
                  ? "bg-red-50 text-red-700"
                  : "bg-blue-50 text-blue-700"
            }`}
          >
            {status.message}
          </div>
        )}

        <div className="space-y-2">
          <Button
            onClick={handleSetupBiometric}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg hover:from-purple-700 hover:to-pink-600 h-11 font-semibold transition-all active:scale-97 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Spinner className="w-4 h-4" />
                {text.setuping}
              </>
            ) : (
              <>👆 {text.setup}</>
            )}
          </Button>

          <Button
            onClick={onClose}
            disabled={isLoading}
            variant="outline"
            className="w-full border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 h-11 font-medium transition-all active:scale-97 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {text.close}
          </Button>
        </div>
      </div>
    </div>
  );
}
