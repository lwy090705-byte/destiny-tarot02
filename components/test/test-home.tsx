"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { Header } from "./header";
import { ProfileManager } from "./profile-manager";
import { DailyFortuneSection } from "./daily-fortune-section";
import { TestMyungliSection } from "./test-myungli-section";
import { TestTarotSection } from "./test-tarot-section";
import { CompatibilitySection } from "./compatibility-section";
import { DonationSection } from "./donation-section";
import { CommunitySection } from "./community-section";
import { BottomNav } from "./bottom-nav";
import { BonusPage } from "./bonus-page";
import { RecommendSection } from "./recommend-section";
import { MbtiSection } from "./mbti-section";
import { InsufficientPointsModal } from "./insufficient-points-modal";
import { UpdateNoticeModal } from "./update-notice-modal";

function TestHomeContent() {
  const [userName, setUserName] = useState("");
  const [userGender, setUserGender] = useState("");
  const [activeCategory, setActiveCategory] = useState("myungli");
  const [currentTab, setCurrentTab] = useState("home");
  const [selectedProfile, setSelectedProfile] = useState<{ name: string; date: string; time: string; gender: string; calendarType?: string } | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<Array<{ name: string; date: string; time: string; gender: string; calendarType?: string }>>([]);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [lastBonusTime, setLastBonusTime] = useState(0);
  const [showInsufficientPointsModal, setShowInsufficientPointsModal] = useState(false);
  const [showUpdateNoticeModal, setShowUpdateNoticeModal] = useState(false);
  const guideTextRef = useRef<HTMLDivElement>(null);
  const attendanceCardsRef = useRef<HTMLDivElement>(null);
  
  // localStorage에서 저장된 데이터 또는 기본값 가져오기
  const getInitialProfileData = () => {
    try {
      const saved = localStorage.getItem("profileData");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error("[v0] Failed to load profile data on init:", error);
    }
    return {
      nickname: "",
      points: 0,
      visitCount: 0,
      lastVisitDate: "",
      consecutiveStreak: 0,
      fortuneCount: 0,
      attendanceBonus: 0,
      referralBonus: 0,
      eventBonus: 0,
      lastAttendanceClaimDate: "",
      bonusRemainingCount: 5,
      lastBonusResetDate: ""
    };
  };

  // 프로필 데이터 상태 관리 - 초기값을 localStorage에서 로드
  const [profileData, setProfileData] = useState(getInitialProfileData());
  
  const router = useRouter();
  const { language } = useI18n();
  const uiText =
    language === "ja"
      ? {
          alreadyClaimed: "本日の出席報酬はすでに受け取りました。明日またお越しください！",
          attendanceReceived: "出席報酬 +20P を受け取りました！",
          bonusExhausted: "本日のボーナス回数をすべて使用しました。明日またお越しください！",
          bonusReceived: (count: number) => `ボーナス +10P を受け取りました！ (残り回数: ${count})`,
          loading: "読み込み中...",
          profileInvalid: "プロフィールデータが正しくありません。",
          birthDateInvalid: "生年月日の形式が正しくありません。",
          paymentPreparing: "Pi決済機能は準備中です。",
          guideBonus: "ボーナス受け取りボタンを押してください。",
          selectBirth: "生年月日を選択してください。",
          fortuneLoadFailed: "運勢分析の読み込みに失敗しました",
          refreshOrRetry: "ページを更新するか、別のプロフィールをお試しください。",
          back: "← 戻る",
          user: "ユーザー",
          points: "ポイント",
          visit: "訪問",
          streak: "連続",
          fortune: "運勢",
          screenLoading: "画面読み込み中...",
          terms: "利用規約",
          privacy: "プライバシーポリシー",
          confirm: "確認",
          termsSummaryTitle: "利用規約",
          privacySummaryTitle: "プライバシーポリシー",
          termsSummaryBody: "本サービスは、東洋の占い、タロット、相性などのコンテンツを提供するもので、エンターテインメント及び参考用です。重要な意思決定の唯一の根拠として使用されてはいけません。",
          privacySummaryBody: "本アプリはサービス提供及び運営改善のためにアカウント/利用情報を収集することができ、個人情報はポリシー及び関連法令に従い処理されます。",
          termsFullBody: "本サービスは、東洋の占い、タロット、相性などのコンテンツを提供するプラットフォームです。すべてのコンテンツはエンターテインメント及び参考用であり、重要な意思決定の根拠として使用されてはいけません。本サービスの利用により、以下に同意するものとします:\n\n• 本サービスは合法的な目的のためにのみ使用される必要があります。\n• コンテンツの利用に基づく決定と結果についてはあなたが責任を負うものとします。\n• 違法または詐欺的な使用に対しては、サービスへのアクセスが制限される可能性があります。\n\nサービスコンテンツ(テキスト、画像など)は著作権で保護されており、無断複製及び配布は禁止されています。\n\n本サービスはPiおよびポイント(P)を含む仮想通貨システムを運営しており、関連ポリシーはサービス運営に従い変更される可能性があります。デジタルコンテンツの性質上、購入後の払い戻しは一般的に制限されています。\n\n本サービスは「現状のまま」提供され、使用中に生じたいかなる損害についても責任を負いません。\n\nこれらの利用規約は変更される可能性があり、変更についてはお知らせを通じて通知されます。",
          privacyFullBody: "あなたのプライバシーは私たちにとって重要です。私たちはサービス機能を提供し、ユーザー体験を改善するためにアカウント及び利用データを収集しています。データ処理は私たちのプライバシーポリシー及び適用される法律に従います。あなたの同意なしに第三者と個人情報を共有することはなく、法律で要求される場合を除きます。あなたは個人情報にアクセス、修正、または削除する権利があります。データ処理に関するお問い合わせについては、提供されたメールアドレスにお問い合わせください。"
        }
      : language === "zh"
          ? {
              alreadyClaimed: "您已经领取了今天的出席奖励。请明天再来！",
              attendanceReceived: "已获得出席奖励 +20P！",
              bonusExhausted: "您已经用完了今天的所有奖励机会。请明天再来！",
              bonusReceived: (count: number) => `已获得奖励 +10P！(剩余次数: ${count})`,
              loading: "加载中...",
              profileInvalid: "个人资料数据无效。",
              birthDateInvalid: "出生日期格式无效。",
              paymentPreparing: "Pi支付功能即将推出。",
              guideBonus: "请点击领取奖励按钮。",
              selectBirth: "请选择您的出生日期。",
              fortuneLoadFailed: "加载运势分析失败",
              refreshOrRetry: "请刷新页面或尝试其他个人资料。",
              back: "← 返回",
              user: "用户",
              anonymous: "匿名",
              points: "积分",
              visit: "访问",
              streak: "连续",
              fortune: "运势",
              screenLoading: "加载屏幕中...",
              terms: "服务条款",
              privacy: "隐私政策",
              confirm: "确认",
              termsSummaryTitle: "服务条款",
              privacySummaryTitle: "隐私政策",
              termsSummaryBody: "本服务提供东方运势、塔罗、配对等内容,仅供娱乐和参考之用。内容不得作为重要决策的唯一依据。",
              privacySummaryBody: "本应用可能收集账户和使用数据以提供和改进服务功能。数据处理遵循隐私政策和适用法规。",
              termsFullBody: "本服务是提供东方运势、塔罗、配对等内容的平台。所有内容仅供娱乐和参考之用,不得作为重要决策制定的依据。使用本服务即表示您同意以下条款:\n\n• 本服务仅限合法目的使用。\n• 您对基于内容使用的决策和后果负责。\n• 非法或欺诈使用可能导致服务访问受限。\n\n服务内容(文本、图像等)受著作权保护,未经授权的复制和传播被禁止。\n\n本服务运营虚拟货币系统,包括Pi和积分(P),相关政策可能根据服务运营情况而变更。由于数字内容的性质,购买后退款通常受限。\n\n本服务按\"现状\"提供,对使用中产生的任何损害不承担责任。\n\n这些条款可能被更改,更改将通过公告通知。",
              privacyFullBody: "您的隐私对我们很重要。我们收集账户和使用数据以提供服务功能和改进用户体验。数据处理遵循隐私政策和适用法规。未经您同意,我们不会与第三方共享您的个人信息,法律要求的情况除外。您有权访问、修改或删除您的个人信息。有关数据处理的查询,请通过提供的电子邮件地址与我们联系。"
            }
      : language === "ko"
          ? {
            alreadyClaimed: "이미 오늘 출석 보상을 받았습니다. 내일 다시 와주세요!",
            attendanceReceived: "출석 보상 +20P를 받았습니다!",
            bonusExhausted: "오늘의 보너스 기회를 모두 사용했습니다. 내일 다시 와주세요!",
            bonusReceived: (count: number) => `보너스 +10P를 받았습니다! (남은 횟수: ${count})`,
            loading: "로딩 중...",
            profileInvalid: "프로필 데이터가 올바르지 않습니다.",
            birthDateInvalid: "생년월일 형식이 올바르지 않습니다.",
            paymentPreparing: "파이결제 기능은 준비 중입니다.",
            guideBonus: "보너스 받기 버튼을 눌러주세요.",
            selectBirth: "생년월일을 선택하여 주세요.",
            fortuneLoadFailed: "운세 분석 로드 실패",
            refreshOrRetry: "페이지를 새로고침하거나 다른 프로필을 시도해주세요.",
            back: "← 뒤로가기",
            user: "사용자",
            anonymous: "익명",
            points: "포인트",
            visit: "방문",
            streak: "연속",
            fortune: "운세",
            screenLoading: "화면 로딩 중...",
            terms: "이용약관",
            privacy: "개인정보 방침",
            confirm: "확인",
            termsSummaryTitle: "이용 약관",
            privacySummaryTitle: "개인정보처리방침",
            termsSummaryBody: "본 서비스는 동양 운세, 타로, 궁합 등 콘텐츠를 제공하며 엔터테인먼트 및 참고용입니다. 중요한 의사결정의 단독 근거로 사용되어서는 안 됩니다.",
            privacySummaryBody: "본 앱은 서비스 제공 및 운영 개선을 위해 계정/이용 정보를 수집할 수 있으며, 개인정보는 정책 및 관련 법령에 따라 처리됩니다.",
          }
      : language === "es"
          ? {
              alreadyClaimed: "Ya reclamaste la recompensa de asistencia de hoy. ¡Por favor, vuelve mañana!",
              attendanceReceived: "¡Recompensa de asistencia +200P recibida!",
              bonusExhausted: "Usaste todas las oportunidades de bonificación para hoy. ¡Por favor, vuelve mañana!",
              bonusReceived: (count: number) => `¡Bonificación +10P recibida! (Restante: ${count})`,
              loading: "Cargando...",
              profileInvalid: "Los datos del perfil no son válidos.",
              birthDateInvalid: "El formato de la fecha de nacimiento no es válido.",
              paymentPreparing: "La función de pago Pi próximamente.",
              guideBonus: "Por favor, presiona el botón de recompensa de bonificación.",
              selectBirth: "Por favor, selecciona tu fecha de nacimiento.",
              fortuneLoadFailed: "Error al cargar el análisis de fortuna",
              refreshOrRetry: "Por favor, actualiza la página o intenta otro perfil.",
              back: "← Atrás",
              user: "Usuario",
              anonymous: "Anónimo",
              points: "Puntos",
              visit: "Visitas",
              streak: "Racha",
              fortune: "Fortunas",
              screenLoading: "Cargando pantalla...",
              terms: "Términos de servicio",
              privacy: "Política de privacidad",
              confirm: "Confirmar",
              termsSummaryTitle: "Términos de servicio",
              privacySummaryTitle: "Política de privacidad",
              termsSummaryBody: "Este servicio proporciona contenido de fortuna/tarot solo para propósitos de entretenimiento y referencia. El contenido no debe usarse como la única base para decisiones importantes.",
              privacySummaryBody: "La aplicación puede recopilar datos de cuenta y uso para proporcionar y mejorar las características del servicio. El manejo de datos sigue la política y las regulaciones aplicables.",
              termsFullBody: "Este servicio es una plataforma que proporciona fortuna oriental, tarot, compatibilidad y otros contenidos. Todo el contenido es solo para propósitos de entretenimiento y referencia y no debe usarse como base para la toma de decisiones importantes. Al usar el servicio, aceptas lo siguiente:\n\n• El servicio debe usarse solo para propósitos legales.\n• Eres responsable de las decisiones y consecuencias basadas en el uso del contenido.\n• El acceso al servicio puede ser restringido para uso ilegal o fraudulento.\n\nEl contenido del servicio (texto, imágenes, etc.) está protegido por derechos de autor, y la reproducción y distribución no autorizadas están prohibidas.\n\nEl servicio opera un sistema de moneda virtual que incluye Pi y Puntos (P), y las políticas relacionadas pueden cambiar según las operaciones del servicio. Debido a la naturaleza del contenido digital, los reembolsos generalmente están restringidos después de la compra.\n\nEl servicio se proporciona \"tal como está\" y no somos responsables de los daños incurridos durante el uso.\n\nEstos términos pueden ser cambiados, y los cambios serán notificados a través de anuncios.",
              privacyFullBody: "Tu privacidad es importante para nosotros. Recopilamos datos de cuenta y uso para proporcionar características de servicio y mejorar la experiencia del usuario. El manejo de datos sigue nuestra política de privacidad y las regulaciones aplicables. No compartimos tu información personal con terceros sin tu consentimiento, excepto según lo requerido por la ley. Tienes derecho a acceder, modificar o eliminar tu información personal. Para consultas sobre el manejo de datos, por favor contáctanos en la dirección de correo electrónico proporcionada."
            }
      : language === "fr"
          ? {
              alreadyClaimed: "Vous avez déjà réclamé la récompense d'assiduité d'aujourd'hui. Veuillez revenir demain !",
              attendanceReceived: "Récompense d'assiduité +200P reçue !",
              bonusExhausted: "Vous avez utilisé toutes les chances de bonus pour aujourd'hui. Veuillez revenir demain !",
              bonusReceived: (count: number) => `Bonus +10P reçu ! (Restant: ${count})`,
              loading: "Chargement...",
              profileInvalid: "Les données du profil ne sont pas valides.",
              birthDateInvalid: "Le format de la date de naissance n'est pas valide.",
              paymentPreparing: "La fonction de paiement Pi arrive bientôt.",
              guideBonus: "Veuillez appuyer sur le bouton de récompense bonus.",
              selectBirth: "Veuillez sélectionner votre date de naissance.",
              fortuneLoadFailed: "Échec du chargement de l'analyse de fortune",
              refreshOrRetry: "Veuillez actualiser la page ou essayer un autre profil.",
              back: "← Retour",
              user: "Utilisateur",
              anonymous: "Anonyme",
              points: "Points",
              visit: "Visites",
              streak: "Série",
              fortune: "Fortunes",
              screenLoading: "Chargement de l'écran...",
              terms: "Conditions d'utilisation",
              privacy: "Politique de confidentialité",
              confirm: "Confirmer",
              termsSummaryTitle: "Conditions d'utilisation",
              privacySummaryTitle: "Politique de confidentialité",
              termsSummaryBody: "Ce service fournit du contenu de fortune/tarot à titre de divertissement et de référence uniquement. Le contenu ne doit pas être utilisé comme seule base pour les décisions importantes.",
              privacySummaryBody: "L'application peut collecter des données de compte et d'utilisation pour fournir et améliorer les fonctionnalités du service. Le traitement des données suit la politique et les réglementations applicables.",
              termsFullBody: "Ce service est une plateforme fournissant la fortune orientale, le tarot, la compatibilité et d'autres contenus. Tout contenu est uniquement à titre de divertissement et de référence et ne doit pas être utilisé comme base pour la prise de décisions importantes. En utilisant le service, vous acceptez ce qui suit :\n\n• Le service doit être utilisé uniquement à des fins légales.\n• Vous êtes responsable des décisions et conséquences basées sur l'utilisation du contenu.\n• L'accès au service peut être restreint pour une utilisation illégale ou frauduleuse.\n\nLe contenu du service (texte, images, etc.) est protégé par le droit d'auteur, et la reproduction et la distribution non autorisées sont interdites.\n\nLe service fonctionne un système de monnaie virtuelle incluant Pi et Points (P), et les politiques connexes peuvent changer selon les opérations du service. En raison de la nature du contenu numérique, les remboursements sont généralement restreints après l'achat.\n\nLe service est fourni \"tel quel\" et nous ne sommes pas responsables des dommages encourus lors de l'utilisation.\n\nCes conditions peuvent être modifiées, et les modifications seront notifiées par des annonces.",
              privacyFullBody: "Votre vie privée est importante pour nous. Nous collectons des données de compte et d'utilisation pour fournir des fonctionnalités de service et améliorer l'expérience utilisateur. Le traitement des données suit notre politique de confidentialité et les réglementations applicables. Nous ne partageons pas vos informations personnelles avec des tiers sans votre consentement, sauf si la loi l'exige. Vous avez le droit d'accéder, de modifier ou de supprimer vos informations personnelles. Pour toute question concernant le traitement des données, veuillez nous contacter à l'adresse e-mail fournie."
            }
      : language === "de"
          ? {
              alreadyClaimed: "Du hast bereits die heutige Anwesenheitsprämie beansprucht. Bitte komme morgen wieder!",
              attendanceReceived: "Anwesenheitsprämie +200P erhalten!",
              bonusExhausted: "Du hast alle Bonuschancen für heute verwendet. Bitte komme morgen wieder!",
              bonusReceived: (count: number) => `Bonus +10P erhalten! (Verbleibend: ${count})`,
              loading: "Wird geladen...",
              profileInvalid: "Profildaten sind ungültig.",
              birthDateInvalid: "Geburtsdatumsformat ist ungültig.",
              paymentPreparing: "Pi-Zahlungsfunktion kommt bald.",
              guideBonus: "Bitte drücke den Bonusprämie-Button.",
              selectBirth: "Bitte wähle dein Geburtsdatum.",
              fortuneLoadFailed: "Fehler beim Laden der Vermögensanalyse",
              refreshOrRetry: "Bitte aktualisiere die Seite oder versuche ein anderes Profil.",
              back: "← Zurück",
              user: "Benutzer",
              anonymous: "Anonym",
              points: "Punkte",
              visit: "Besuche",
              streak: "Serie",
              fortune: "Vermögen",
              screenLoading: "Bildschirm wird geladen...",
              terms: "Nutzungsbedingungen",
              privacy: "Datenschutzrichtlinie",
              confirm: "Bestätigen",
              termsSummaryTitle: "Nutzungsbedingungen",
              privacySummaryTitle: "Datenschutzrichtlinie",
              termsSummaryBody: "Dieser Service bietet Vermögens-/Tarotiinhalte nur zu Unterhaltungs- und Referenzzwecken. Der Inhalt darf nicht als alleinige Grundlage für wichtige Entscheidungen verwendet werden.",
              privacySummaryBody: "Die App kann Konto- und Nutzungsdaten erfassen, um Servicefunktionen bereitzustellen und zu verbessern. Die Datenbehandlung folgt der Richtlinie und geltenden Bestimmungen.",
              termsFullBody: "Dieser Service ist eine Plattform, die östliches Vermögen, Tarot, Kompatibilität und andere Inhalte bereitstellt. Alle Inhalte dienen nur zu Unterhaltungs- und Referenzzwecken und dürfen nicht als Grundlage für wichtige Entscheidungsfindung verwendet werden. Durch die Nutzung des Services erklärst du dich mit folgendem einverstanden:\n\n• Der Service darf nur für legale Zwecke verwendet werden.\n• Du bist verantwortlich für Entscheidungen und Konsequenzen basierend auf der Inhaltsnutzung.\n• Der Zugriff auf den Service kann bei illegaler oder betrügerischer Nutzung eingeschränkt werden.\n\nDer Service-Inhalt (Text, Bilder, etc.) ist urheberrechtlich geschützt, und unbefugte Vervielfältigung und Verbreitung sind verboten.\n\nDer Service betreibt ein virtuelles Währungssystem mit Pi und Punkten (P), und zugehörige Richtlinien können sich je nach Service-Operationen ändern. Aufgrund der Natur digitaler Inhalte sind Rückerstattungen nach dem Kauf normalerweise eingeschränkt.\n\nDer Service wird \"wie besehen\" bereitgestellt, und wir sind nicht haftbar für Schäden, die während der Nutzung entstehen.\n\nDiese Bedingungen können geändert werden, und Änderungen werden durch Ankündigungen mitgeteilt.",
              privacyFullBody: "Deine Datenschutz ist uns wichtig. Wir erfassen Konto- und Nutzungsdaten, um Servicefunktionen bereitzustellen und das Benutzererlebnis zu verbessern. Die Datenbehandlung folgt unserer Datenschutzrichtlinie und geltenden Bestimmungen. Wir geben deine persönlichen Informationen ohne deine Zustimmung nicht an Dritte weiter, sofern nicht vom Gesetz gefordert. Du hast das Recht, auf deine persönlichen Informationen zuzugreifen, sie zu ändern oder zu löschen. Bei Fragen zur Datenbehandlung kontaktiere uns bitte unter der angegebenen E-Mail-Adresse."
            }
      : language === "pt"
          ? {
              alreadyClaimed: "Você já reclamou a recompensa de presença de hoje. Por favor, volte amanhã!",
              attendanceReceived: "Recompensa de presença +200P recebida!",
              bonusExhausted: "Você usou todas as chances de bônus de hoje. Por favor, volte amanhã!",
              bonusReceived: (count: number) => `Bônus +10P recebido! (Restante: ${count})`,
              loading: "Carregando...",
              profileInvalid: "Os dados do perfil são inválidos.",
              birthDateInvalid: "O formato da data de nascimento é inválido.",
              paymentPreparing: "A função de pagamento Pi em breve.",
              guideBonus: "Por favor, pressione o botão de bônus.",
              selectBirth: "Por favor, selecione sua data de nascimento.",
              fortuneLoadFailed: "Erro ao carregar a análise de destino",
              refreshOrRetry: "Por favor, atualize a página ou tente outro perfil.",
              back: "← Voltar",
              user: "Usuário",
              anonymous: "Anônimo",
              points: "Pontos",
              visit: "Visitas",
              streak: "Sequência",
              fortune: "Destino",
              screenLoading: "Carregando tela...",
              terms: "Termos de Serviço",
              privacy: "Política de Privacidade",
              confirm: "Confirmar",
              termsSummaryTitle: "Termos de Serviço",
              privacySummaryTitle: "Política de Privacidade",
              termsSummaryBody: "Este serviço fornece conteúdo de destino e tarô apenas para fins de entretenimento e referência. O conteúdo não deve ser usado como base única para decisões importantes.",
              privacySummaryBody: "O aplicativo pode coletar dados de conta e uso para fornecer e melhorar recursos de serviço. O processamento de dados segue a política e regulamentações aplicáveis.",
              termsFullBody: "Este serviço é uma plataforma que fornece destino oriental, tarô, compatibilidade e outros conteúdos. Todo conteúdo é apenas para fins de entretenimento e referência e não deve ser usado como base para tomar decisões importantes. Ao usar o serviço, você concorda com o seguinte:\n\n• O serviço deve ser usado apenas para fins legais.\n• Você é responsável por decisões e consequências baseadas no uso do conteúdo.\n• O acesso ao serviço pode ser restrito para uso ilegal ou fraudulento.\n\nO conteúdo do serviço (texto, imagens, etc.) é protegido por direitos autorais, e reprodução e distribuição não autorizadas são proibidas.\n\nO serviço opera um sistema de moeda virtual incluindo Pi e Pontos (P), e políticas relacionadas podem mudar de acordo com as operações do serviço. Devido à natureza do conteúdo digital, reembolsos geralmente são restritos após a compra.\n\nO serviço é fornecido \"no estado em que se encontra\" e não somos responsáveis por danos incorridos durante o uso.\n\nEstos termos podem ser alterados, e as alterações serão notificadas por anúncios.",
              privacyFullBody: "Sua privacidade é importante para nós. Coletamos dados de conta e uso para fornecer recursos de serviço e melhorar a experiência do usuário. O processamento de dados segue nossa política de privacidade e regulamentações aplicáveis. Não compartilhamos suas informações pessoais com terceiros sem seu consentimento, exceto quando exigido por lei. Você tem o direito de acessar, modificar ou excluir suas informações pessoais. Para dúvidas sobre processamento de dados, entre em contato conosco no endereço de e-mail fornecido."
            }
      : language === "hi"
          ? {
              alreadyClaimed: "आपने पहले ही आज का उपस्थिति पुरस्कार ले लिया है। कृपया कल वापस आएं!",
              attendanceReceived: "उपस्थिति पुरस्कार +200P प्राप्त हुआ!",
              bonusExhausted: "आपने आज के सभी बोनस मौके का उपयोग कर लिया है। कृपया कल वापस आएं!",
              bonusReceived: (count: number) => `बोनस +10P प्राप्त हुआ! (शेष: ${count})`,
              loading: "लोड हो रहा है...",
              profileInvalid: "प्रोफ़ाइल डेटा अमान्य है।",
              birthDateInvalid: "जन्म तारीख का प्रारूप अमान्य है।",
              paymentPreparing: "Pi भुगतान सुविधा जल्द आ रही है।",
              guideBonus: "कृपया बोनस पुरस्कार बटन दबाएं।",
              selectBirth: "कृपया अपनी जन्म तारीख चुनें।",
              fortuneLoadFailed: "भाग्य विश्लेषण लोड करने में विफल",
              refreshOrRetry: "कृपया पृष्ठ को रीफ्रेश करें या किसी अन्य प्रोफ़ाइल को आजमाएं।",
              back: "← वापस",
              user: "उपयोगकर्ता",
              anonymous: "गुमनाम",
              points: "अंक",
              visit: "दौरे",
              streak: "लगातार",
              fortune: "भाग्य",
              screenLoading: "स्क्रीन लोड हो रहा है...",
              terms: "सेवा की शर्तें",
              privacy: "गोपनीयता नीति",
              confirm: "पुष्टि करें",
              termsSummaryTitle: "सेवा की शर्तें",
              privacySummaryTitle: "गोपनीयता नीति",
              termsSummaryBody: "यह सेवा भाग्य/टैरो सामग्री केवल मनोरंजन और संदर्भ उद्देश्यों के लिए प्रदान करती है। सामग्री को महत्वपूर्ण निर्णयों के लिए एकमात्र आधार के रूप में उपयोग नहीं किया जाना चाहिए।",
              privacySummaryBody: "ऐप सेवा सुविधाएं प्रदान करने और सुधारने के लिए खाता और उपयोग डेटा एकत्र कर सकता है। डेटा हैंडलिंग नीति और लागू नियमों का पालन करती है।",
              termsFullBody: "यह सेवा पूर्वी भाग्य, टैरो, संगतता और अन्य सामग्री प्रदान करने वाला एक मंच है। सभी सामग्री केवल मनोरंजन और संदर्भ उद्देश्यों के लिए है और महत्वपूर्ण निर्णय लेने के लिए आधार के रूप में उपयोग नहीं की जानी चाहिए। सेवा का उपयोग करके, आप निम्नलिखित से सहमत हैं:\n\n• सेवा केवल कानूनी उद्देश्यों के लिए उपयोग की जानी चाहिए।\n• आप सामग्री के उपयोग के आधार पर निर्णय और परिणामों के लिए जिम्मेदार हैं।\n• अवैध या धोखाधड़ी वाले उपयोग के लिए सेवा तक पहुंच प्रतिबंधित की जा सकती है।\n\nसेवा सामग्री (पाठ, छवियां, आदि) कॉपीराइट द्वारा संरक्षित है, और अनधिकृत प्रजनन और वितरण निषिद्ध हैं।\n\nसेवा Pi और अंक (P) सहित एक आभासी मुद्रा प्रणाली संचालित करती है, और संबंधित नीतियां सेवा संचालन के अनुसार बदल सकती हैं। डिजिटल सामग्री की प्रकृति के कारण, खरीद के बाद आमतौर पर रिफंड प्रतिबंधित होते हैं।\n\nसेवा \"जैसी है\" प्रदान की जाती है और हम उपयोग के दौरान होने वाली किसी भी क्षति के लिए जिम्मेदार नहीं हैं।\n\nये शर्तें बदली जा सकती हैं, और परिवर्तन घोषणाओं के माध्यम से सूचित किए जाएंगे।",
              privacyFullBody: "आपकी गोपनीयता हमारे लिए महत्वपूर्ण है। हम सेवा सुविधाएं प्रदान करने और उपयोगकर्ता अनुभव में सुधार करने के लिए खाता और उपयोग डेटा एकत्र करते हैं। डेटा हैंडलिंग हमारी गोपनीयता नीति और लागू नियमों का पालन करती है। हम आपकी सहमति के बिना आपकी व्यक्तिगत जानकारी तीसरे पक्ष के साथ साझा नहीं करते हैं, सिवाय कानून द्वारा आवश्यक के। आपके पास अपनी व्यक्तिगत जानकारी तक पहुंचने, संशोधित करने या हटाने का अधिकार है। डेटा हैंडलिंग के बारे में पूछताछ के लिए, कृपया दिए गए ईमेल पते पर हमसे संपर्क करें।"
            }
      : language === "vi"
          ? {
              alreadyClaimed: "Bạn đã nhận phần thưởng điểm danh hôm nay. Vui lòng quay lại vào ngày mai!",
              attendanceReceived: "Nhận phần thưởng điểm danh +20P!",
              bonusExhausted: "Bạn đã dùng hết số lần thưởng hôm nay. Vui lòng quay lại vào ngày mai!",
              bonusReceived: (count: number) => `Nhận thưởng +10P! (Còn lại: ${count})`,
              loading: "Đang tải...",
              profileInvalid: "Dữ liệu hồ sơ không hợp lệ.",
              birthDateInvalid: "Định dạng ngày sinh không hợp lệ.",
              paymentPreparing: "Tính năng thanh toán Pi sắp có.",
              guideBonus: "Vui lòng nhấn nút thưởng.",
              selectBirth: "Vui lòng chọn ngày sinh của bạn.",
              fortuneLoadFailed: "Không thể tải phân tích vận mệnh",
              refreshOrRetry: "Vui lòng làm mới trang hoặc thử hồ sơ khác.",
              back: "← Quay lại",
              user: "Người dùng",
              anonymous: "Ẩn danh",
              points: "Điểm",
              visit: "Lượt truy cập",
              streak: "Liên tiếp",
              fortune: "Vận mệnh",
              screenLoading: "Đang tải màn hình...",
              terms: "Điều khoản dịch vụ",
              privacy: "Chính sách bảo mật",
              confirm: "Xác nhận",
              termsSummaryTitle: "Điều khoản dịch vụ",
              privacySummaryTitle: "Chính sách bảo mật",
              termsSummaryBody: "Dịch vụ này cung cấp nội dung vận mệnh/tarot chỉ cho mục đích giải trí và tham khảo. Nội dung không được sử dụng làm cơ sở duy nhất cho những quyết định quan trọng.",
              privacySummaryBody: "Ứng dụng có thể thu thập dữ liệu tài khoản và sử dụng để cung cấp và cải thiện các tính năng dịch vụ. Xử lý dữ liệu tuân theo chính sách và các quy định hiện hành.",
              termsFullBody: "Dịch vụ này là một nền tảng cung cấp vận mệnh phương Đông, tarot, tương hợp và nội dung khác. Tất cả nội dung chỉ cho mục đích giải trí và tham khảo và không được sử dụng làm cơ sở để đưa ra những quyết định quan trọng. Bằng cách sử dụng dịch vụ, bạn đồng ý với những điều sau:\n\n• Dịch vụ phải được sử dụng chỉ cho mục đích hợp pháp.\n• Bạn chịu trách nhiệm về các quyết định và hậu quả dựa trên cách sử dụng nội dung.\n• Quyền truy cập dịch vụ có thể bị hạn chế đối với việc sử dụng trái phép hoặc gian lận.\n\nNội dung dịch vụ (văn bản, hình ảnh, v.v.) được bảo vệ bởi bản quyền, và tái tạo và phân phối trái phép bị cấm.\n\nDịch vụ hoạt động một hệ thống tiền tệ ảo bao gồm Pi và Điểm (P), và các chính sách liên quan có thể thay đổi theo các hoạt động của dịch vụ. Do tính chất của nội dung kỹ thuật số, hoàn tiền thường bị hạn chế sau khi mua.\n\nDịch vụ được cung cấp \"như vậy\" và chúng tôi không chịu trách nhiệm về bất kỳ thiệt hại nào phát sinh trong quá trình sử dụng.\n\nCác điều khoản này có thể được thay đổi, và thay đổi sẽ được thông báo thông qua các thông báo.",
              privacyFullBody: "Quyền riêng tư của bạn rất quan trọng đối với chúng tôi. Chúng tôi thu thập dữ liệu tài khoản và sử dụng để cung cấp các tính năng dịch vụ và cải thiện trải nghiệm người dùng. Xử lý dữ liệu tuân theo chính sách bảo mật của chúng tôi và các quy định hiện hành. Chúng tôi không chia sẻ thông tin cá nhân của bạn với bên thứ ba mà không có sự đồng ý của bạn, trừ khi pháp luật yêu cầu. Bạn có quyền truy cập, sửa đổi hoặc xóa thông tin cá nhân của bạn. Để tìm hiểu về việc xử lý dữ liệu, vui lòng liên hệ với chúng tôi theo địa chỉ email được cung cấp."
            }
      : language === "th"
          ? {
              alreadyClaimed: "คุณได้รับรางวัลการเข้าชมของวันนี้แล้ว กรุณากลับมาใหม่พรุ่งนี้!",
              attendanceReceived: "ได้รับรางวัลการเข้าชม +20P!",
              bonusExhausted: "คุณใช้โอกาสโบนัสทั้งหมดของวันนี้แล้ว กรุณากลับมาใหม่พรุ่งนี้!",
              bonusReceived: (count: number) => `ได้รับโบนัส +10P! (เหลือ: ${count})`,
              loading: "กำลังโหลด...",
              profileInvalid: "ข้อมูลโปรไฟล์ไม่ถูกต้อง",
              birthDateInvalid: "รูปแบบวันเกิดไม่ถูกต้อง",
              paymentPreparing: "ฟีเจอร์การชำระเงิน Pi จะเปิดใช้งานในเร็วๆ นี้",
              guideBonus: "กรุณากดปุ่มรางวัลโบนัส",
              selectBirth: "กรุณาเลือกวันเกิดของคุณ",
              fortuneLoadFailed: "ไม่สามารถโหลดการวิเคราะห์โชคชะตา",
              refreshOrRetry: "กรุณารีเฟรชหน้าหรือลองโปรไฟล์อื่น",
              back: "← กลับ",
              user: "ผู้ใช้",
              anonymous: "ไม่ระบุชื่อ",
              points: "คะแนน",
              visit: "ครั้งการเข้าชม",
              streak: "สตรีค",
              fortune: "โชคชะตา",
              screenLoading: "กำลังโหลดหน้าจอ...",
              terms: "เงื่อนไขการให้บริการ",
              privacy: "นโยบายความเป็นส่วนตัว",
              confirm: "ยืนยัน",
              termsSummaryTitle: "เงื่อนไขการให้บริการ",
              privacySummaryTitle: "นโยบายความเป็นส่วนตัว",
              termsSummaryBody: "บริการนี้ให้บริการเนื้อหาโชคชะตา/ไพ่ยิปซีเพื่อวัตถุประสงค์ในการบันเทิงและอ้างอิงเท่านั้น ห้ามใช้เนื้อหาเป็นพื้นฐานเดียวสำหรับการตัดสินใจที่สำคัญ",
              privacySummaryBody: "แอปอาจรวบรวมข้อมูลบัญชีและการใช้งานเพื่อให้บริการและปรับปรุงคุณสมบัติของบริการ การจัดการข้อมูลปฏิบัติตามนโยบายและกฎระเบียบที่ใช้บังคับ",
              termsFullBody: "บริการนี้เป็นแพลตฟอร์มที่ให้บริการโชคชะตาตะวันออก ไพ่ยิปซี ความเข้ากันได้ และเนื้อหาอื่นๆ เนื้อหาทั้งหมดเพื่อวัตถุประสงค์ในการบันเทิงและอ้างอิงเท่านั้น และห้ามใช้เป็นพื้นฐานในการตัดสินใจที่สำคัญ โดยการใช้บริการ คุณยอมรับข้อตกลงต่อไปนี้:\n\n• ต้องใช้บริการเพื่อวัตถุประสงค์ที่ถูกกฎหมายเท่านั้น\n• คุณเป็นผู้รับผิดชอบสำหรับการตัดสินใจและผลที่ตามมาจากการใช้เนื้อหา\n• อาจมีการจำกัดการเข้าถึงบริการสำหรับการใช้งานที่ผิดกฎหมายหรือหลอกลวง\n\nเนื้อหาของบริการ (ข้อความ รูปภาพ ฯลฯ) ได้รับการปกป้องโดยลิขสิทธิ์ และการสำเนาและการแจกจ่ายโดยไม่ได้รับอนุญาตจะถูกห้าม\n\nบริการมีระบบสกุลเงินเสมือนซึ่งรวมถึง Pi และคะแนน (P) และนโยบายที่เกี่ยวข้องอาจเปลี่ยนแปลงตามการดำเนินงานของบริการ เนื่องจากลักษณะของเนื้อหาดิจิทัล โดยทั่วไปจะมีการจำกัดเงินคืนหลังจากการซื้อ\n\nบริการให้บริการ \"ตามที่เป็นอยู่\" และเราไม่รับผิดชอบต่อความเสียหายใดๆ ที่เกิดขึ้นระหว่างการใช้งาน\n\nข้อกำหนดเหล่านี้อาจเปลี่ยนแปลง และการเปลี่ยนแปลงจะได้รับการแจ้งให้ทราบผ่านประกาศ",
              privacyFullBody: "ความเป็นส่วนตัวของคุณสำคัญต่อเรา เรารวบรวมข้อมูลบัญชีและการใช้งานเพื่อให้บริการและปรับปรุงประสบการณ์ของผู้ใช้ การจัดการข้อมูลปฏิบัติตามนโยบายความเป็นส่วนตัวและกฎระเบียบที่ใช้บังคับของเรา เราไม่ใช้ส่วนข้อมูลส่วนบุคคลของคุณกับบุคคลที่สามโดยไม่ได้รับยินยอมจากคุณ ยกเว้นตามที่กฎหมายกำหนด คุณมีสิทธิ์ในการเข้าถึง แก้ไข หรือลบข้อมูลส่วนบุคคลของคุณ สำหรับคำถามเกี่ยวกับการจัดการข้อมูล กรุณาติดต่อเราที่ที่อยู่อีเมลที่ให้ไว้"
            }
      : {
            alreadyClaimed: "You already claimed today's attendance reward. Please come back tomorrow!",
            attendanceReceived: "Attendance reward +20P received!",
            bonusExhausted: "You used all bonus chances for today. Please come back tomorrow!",
            bonusReceived: (count: number) => `Bonus +10P received! (Remaining: ${count})`,
            loading: "Loading...",
            profileInvalid: "Profile data is invalid.",
            birthDateInvalid: "Birth date format is invalid.",
            paymentPreparing: "Pi payment feature is coming soon.",
            guideBonus: "Please press the bonus reward button.",
            selectBirth: "Please select your birth date.",
            fortuneLoadFailed: "Failed to load fortune analysis",
            refreshOrRetry: "Please refresh the page or try another profile.",
            back: "← Back",
            user: "User",
            anonymous: "Anonymous",
            points: "Points",
            visit: "Visits",
            streak: "Streak",
            fortune: "Fortunes",
            screenLoading: "Loading screen...",
            terms: "Terms of Service",
            privacy: "Privacy Policy",
            confirm: "Confirm",
            termsSummaryTitle: "Terms of Service",
            privacySummaryTitle: "Privacy Policy",
            termsSummaryBody: "This service provides fortune/tarot content for entertainment and reference purposes only. Content must not be used as the sole basis for important decisions.",
            privacySummaryBody: "The app may collect account and usage data to provide and improve service features. Data handling follows the policy and applicable regulations.",
            termsFullBody: "This service is a platform providing Eastern fortune, tarot, compatibility and other content. All content is for entertainment and reference purposes only and must not be used as the basis for important decision-making. By using the service, you agree to the following:\n\n• The service must be used only for lawful purposes.\n• You are responsible for decisions and consequences based on content use.\n• Service access may be restricted for illegal or fraudulent use.\n\nService content (text, images, etc.) is protected by copyright, and unauthorized reproduction and distribution are prohibited.\n\nThe service operates a virtual currency system including Pi and Points (P), and related policies may change according to service operations. Due to the nature of digital content, refunds are generally restricted after purchase.\n\nThe service is provided \"as is\" and we are not liable for any damages incurred during use.\n\nThese terms may be changed, and changes will be notified through announcements.",
            privacyFullBody: "Your privacy is important to us. We collect account and usage data to provide service features and improve user experience. The data handling follows our privacy policy and applicable regulations. We do not share your personal information with third parties without your consent, except as required by law. You have the right to access, modify, or delete your personal information. For inquiries about data handling, please contact us at the provided email address."
          };

  // 프로필 데이터 저장
  const saveProfileData = (data: typeof profileData) => {
    try {
      localStorage.setItem("profileData", JSON.stringify(data));
      setProfileData(data);
    } catch (error) {
      console.error("[v0] Failed to save profile data:", error);
    }
  };

  // 컴포넌트 마운트 시 일일 방문 체크
  React.useEffect(() => {
    checkDailyVisit();
  }, []);

  // 일일 방문 체크 (보너스 없음, 단순 카운트)
  const checkDailyVisit = () => {
    const today = new Date().toDateString();
    
    if (profileData.lastVisitDate !== today) {
      const newData = { ...profileData };
      newData.visitCount += 1;
      
      // 연속 방문 계산
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      if (profileData.lastVisitDate === yesterday) {
        newData.consecutiveStreak += 1;
      } else {
        newData.consecutiveStreak = 1;
      }
      
      newData.lastVisitDate = today;
      
      // 보너스 리셋 확인
      if (newData.lastBonusResetDate !== today) {
        newData.bonusRemainingCount = 5;
        newData.lastBonusResetDate = today;
      }
      
      saveProfileData(newData);
    }
  };

  // 출석 체크 보상 클레임 (하루 1회만)
  const claimAttendanceReward = () => {
    const today = new Date().toDateString();
    
    // 이미 오늘 클레임했는지 확인
    if (profileData.lastAttendanceClaimDate === today) {
      alert(uiText.alreadyClaimed);
      return false;
    }
    
    const DAILY_ATTENDANCE_REWARD = 200;
    const newData = { ...profileData };
    newData.attendanceBonus += DAILY_ATTENDANCE_REWARD;
    newData.points += DAILY_ATTENDANCE_REWARD;
    newData.lastAttendanceClaimDate = today;
    
    saveProfileData(newData);
    alert(uiText.attendanceReceived);
    return true;
  };

  // 보너스 보상 클레임 (하루 5회)
  const claimBonusReward = () => {
    const today = new Date().toDateString();
    
    // 매일 자정에 보너스 리셋
    if (profileData.lastBonusResetDate !== today) {
      profileData.bonusRemainingCount = 5;
      profileData.lastBonusResetDate = today;
    }
    
    // 남은 보너스 확인
    if (profileData.bonusRemainingCount <= 0) {
      alert(uiText.bonusExhausted);
      return false;
    }
    
    // 보너스 포인트는 10P (기준값)
    const newData = { ...profileData };
    newData.points += 10;
    newData.bonusRemainingCount -= 1;
    newData.lastBonusResetDate = today;
    
    saveProfileData(newData);
    alert(uiText.bonusReceived(newData.bonusRemainingCount));
    return true;
  };
  // 운세 사용 카운트 증가
  const incrementFortuneCount = () => {
    const newData = { ...profileData, fortuneCount: profileData.fortuneCount + 1 };
    saveProfileData(newData);
  };

  // 포인트 차감 함수 (콘텐츠 실행 시 10포인트 차감)
  const deductPoints = (contentName: string): boolean => {
    const requiredPoints = 10;
    
    if (profileData.points < requiredPoints) {
      setShowInsufficientPointsModal(true);
      return false;
    }
    
    const newData = { ...profileData };
    newData.points -= requiredPoints;
    saveProfileData(newData);
    
    console.log(`[v0] ${contentName} 실행 - 포인트 ${requiredPoints}P 차감`);
    return true;
  };
  const addPoints = (amount: number, source: "attendance" | "bonus" | "referral" | "event") => {
    const newData = { ...profileData };
    newData.points += amount;
    
    switch (source) {
      case "attendance":
        newData.attendanceBonus += amount;
        break;
      case "bonus":
        newData.bonus = (newData.bonus || 0) + amount;
        break;
      case "referral":
        newData.referralBonus += amount;
        break;
      case "event":
        newData.eventBonus += amount;
        break;
    }
    
    saveProfileData(newData);
  };

  // 레벨 계산
  const calculateLevel = (points: number): { level: number; name: string; nextLevel: number } => {
    if (points < 500) return { level: 1, name: language === "ja" ? "入門者" : language === "zh" ? "初学者" : language === "en" ? "Beginner" : language === "es" ? "Principiante" : language === "fr" ? "Débutant" : language === "de" ? "Anfänger" : language === "pt" ? "Iniciante" : language === "hi" ? "शुरुआती" : language === "vi" ? "Người mới" : language === "th" ? "มือใหม่" : "입문자", nextLevel: 500 };
    if (points < 1000) return { level: 2, name: language === "ja" ? "修練者" : language === "zh" ? "学徒" : language === "en" ? "Trainee" : language === "es" ? "Aprendiz" : language === "fr" ? "Apprenti" : language === "de" ? "Schüler" : language === "pt" ? "Praticante" : language === "hi" ? "प्रशिक्षु" : language === "vi" ? "Học viên" : language === "th" ? "ผู้ฝึกอบรม" : "수련생", nextLevel: 1000 };
    if (points < 2000) return { level: 3, name: language === "ja" ? "探求者" : language === "zh" ? "探索者" : language === "en" ? "Explorer" : language === "es" ? "Explorador" : language === "fr" ? "Explorateur" : language === "de" ? "Forscher" : language === "pt" ? "Explorador" : language === "hi" ? "खोजी" : language === "vi" ? "Nhà khám phá" : language === "th" ? "นักสำรวจ" : "탐구자", nextLevel: 2000 };
    if (points < 5000) return { level: 4, name: language === "ja" ? "解釈者" : language === "zh" ? "解读者" : language === "en" ? "Interpreter" : language === "es" ? "Intérprete" : language === "fr" ? "Interprète" : language === "de" ? "Analyst" : language === "pt" ? "Intérprete" : language === "hi" ? "विश्लेषक" : language === "vi" ? "Nhà phân tích" : language === "th" ? "นักวิเคราะห์" : "해석자", nextLevel: 5000 };
    if (points < 10000) return { level: 5, name: language === "ja" ? "賢者" : language === "zh" ? "智者" : language === "en" ? "Sage" : language === "es" ? "Sabio" : language === "fr" ? "Sage" : language === "de" ? "Weiser" : language === "pt" ? "Sábio" : language === "hi" ? "ज्ञानी" : language === "vi" ? "Chuyên gia" : language === "th" ? "ผู้เชี่ยวชาญ" : "현자", nextLevel: 10000 };
    return { level: 6, name: language === "ja" ? "マスター" : language === "zh" ? "大师" : language === "en" ? "Master" : language === "es" ? "Maestro" : language === "fr" ? "Maître" : language === "de" ? "Meister" : language === "pt" ? "Mestre" : language === "hi" ? "महारथी" : language === "vi" ? "Bậc thầy" : language === "th" ? "ผู้เชี่ยวชาญสูง" : "마스터", nextLevel: 10000 };
  };
  const getValidTab = (tab: string): string => {
    const validTabs = ["home", "donation", "community", "recommend", "profile", "bonus"];
    return validTabs.includes(tab) ? tab : "home";
  };

  const safeCurrentTab = getValidTab(currentTab);

  // 검은 화면 방지: 유효한 상태 확인
  if (!safeCurrentTab || safeCurrentTab === "") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg font-medium">{uiText.loading}</p>
        </div>
      </div>
    );
  }
  const selectProfile = (profile: { name: string; date: string; time: string; gender: string } | null) => {
    if (!profile) {
      setSelectedProfile(null);
      return;
    }

    try {
      // 필수 데이터 검증
      if (!profile.name || !profile.date || !profile.time) {
        alert(uiText.profileInvalid);
        return;
      }

      // 날짜 형식 검증
      const dateStr = profile.date.split("(")[0].trim();
      const dateParts = dateStr.split("-");
      
      if (dateParts.length < 3 || !dateParts[0] || !dateParts[1] || !dateParts[2]) {
        alert(uiText.birthDateInvalid);
        return;
      }

      // 값 안전 처리
      const safeProfile = {
        name: profile.name || "",
        date: profile.date || "",
        time: profile.time || "",
        gender: profile.gender || ""
      };

      setSelectedProfile(safeProfile);
      setUserName(safeProfile.name);
      setUserGender(safeProfile.gender);
      // 프로필 선택시 카테고리를 사주로 자동 설정하여 검은 화면 방지
      setActiveCategory("myungli");
    } catch (error) {
      console.error("Error in selectProfile:", error);
    }
  };

  const handleStart = () => {
    console.log("Test started");
  };

  const handleRedirect = () => {
    router.push("/redirect");
  };

  const handleWatchAd = () => {
    // 프로필 페이지로 이동
    setCurrentTab("profile");
    setShowInsufficientPointsModal(false);
    
    // "출석체크 · 보너스 받기" 섹션으로 스크롤
    setTimeout(() => {
      if (guideTextRef.current) {
        const element = guideTextRef.current;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetHeight = 60;
        
        window.scrollTo({
          top: Math.max(0, elementPosition - offsetHeight),
          behavior: 'smooth'
        });
        
        // 출석 카드에 강조 효과 적용
        setTimeout(() => {
          if (attendanceCardsRef.current) {
            attendanceCardsRef.current.style.animation = 'none';
            void attendanceCardsRef.current.offsetHeight;
            attendanceCardsRef.current.style.animation = 'pulse 0.6s ease-in-out forwards';
          }
        }, 500);
      }
    }, 100);
  };

  const handlePayment = () => {
    // 파이결제 기능 (향후 구현)
    alert(uiText.paymentPreparing);
    setShowInsufficientPointsModal(false);
  };

  // 뒤로가기 함수 (안전 처리)
  const goBack = () => {
    const validTabs = ["home", "donation", "community", "recommend", "profile"];
    setCurrentTab("home");
  };

  // 탭 변경 함수 (안전 처리)
  const handleTabChange = (tab: string) => {
    const validTabs = ["home", "donation", "community", "recommend", "profile"];
    if (validTabs.includes(tab)) {
      setCurrentTab(tab);
    }
  };

  const categoryTabs = [
    { id: "myungli", label: getTranslation(language, "tabs.myungli"), emoji: "🌙" },
    { id: "daily", label: getTranslation(language, "tabs.daily"), emoji: "📅" },
    { id: "compatibility", label: getTranslation(language, "tabs.compatibility"), emoji: "💕" },
    { id: "tarot", label: getTranslation(language, "tabs.tarot"), emoji: "✨" },
  ];

  return (
    <div style={{ 
      background: 'linear-gradient(180deg, #e6d9ff 0%, #6a1b9a 100%)',
      minHeight: '100vh', 
      paddingBottom: '80px', 
      scrollBehavior: 'smooth' 
    }} className="flex flex-col px-4 py-8">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="w-full max-w-2xl mx-auto flex-1">
        {/* Show home content only if currentTab is "home" */}
        {safeCurrentTab === "home" ? (
          <>
            {/* 📢 공지사항 버튼 */}
            <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', padding: '2px 16px', margin: '0' }}>
              <button
                onClick={() => setShowUpdateNoticeModal(true)}
                style={{
                  width: 'auto',
                  maxWidth: '140px',
                  padding: '10px 24px',
                  background: 'linear-gradient(135deg, #a855f7 0%, #d946ef 50%, #7c3aed 100%)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '24px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(168, 85, 247, 0.4)',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(168, 85, 247, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(168, 85, 247, 0.4)';
                }}
              >
                📢 {language === "en" ? "Notice" : language === "ja" ? "お知らせ" : language === "zh" ? "公告" : language === "es" ? "Aviso" : language === "fr" ? "Avis" : language === "de" ? "Mitteilung" : language === "pt" ? "Aviso" : language === "hi" ? "सूचना" : language === "vi" ? "Thông báo" : language === "th" ? "ประกาศ" : language === "ko" ? "공지사항" : "Notice"}
              </button>
            </div>

            {/* Profile Manager */}
            <ProfileManager
              userName={userName}
              userGender={userGender}
              onNameChange={setUserName}
              onGenderChange={setUserGender}
              selectedProfile={selectedProfile}
              onProfileSelect={selectProfile}
              savedProfiles={savedProfiles}
              onSavedProfilesChange={setSavedProfiles}
            />

            {/* Category Tiles - 2x2 Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {categoryTabs
                .filter(
                  (item, index, self) =>
                    index === self.findIndex(c => c.id === item.id)
                )
                .map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative rounded-2xl transition-all duration-200 active:scale-97 group flex flex-col items-center justify-center min-h-40 overflow-visible border-2 ${
                    activeCategory === tab.id
                      ? "bg-gradient-to-br from-purple-600 to-pink-500 shadow-xl shadow-purple-400/50"
                      : "bg-white hover:bg-white/80 hover:shadow-md"
                  }`}
                  style={{
                    boxShadow: activeCategory === tab.id 
                      ? "0 0 0 2px #D4AF37, 0 4px 12px rgba(0,0,0,0.08)" 
                      : "0 0 0 2px #D4AF37, 0 4px 12px rgba(0,0,0,0.08)",
                    borderColor: '#D4AF37'
                  }}
                >
                  {/* Content - Always on top with no background layer */}
                  <div 
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '100%',
                      paddingLeft: '16px',
                      paddingRight: '16px',
                      paddingTop: '24px',
                      paddingBottom: '24px',
                      textAlign: 'center',
                      gap: '8px',
                      width: '100%'
                    }}
                  >
                    <div 
                      style={{
                        fontSize: '48px',
                        transition: 'transform 200ms',
                        color: activeCategory === tab.id ? 'white' : '#9333ea'
                      }}
                      className="group-hover:scale-125"
                    >
                      {tab.emoji}
                    </div>
                    <p 
                      style={{
                        fontSize: '16px',
                        fontWeight: 'bold',
                        lineHeight: '1.25',
                        color: activeCategory === tab.id ? 'white' : '#1f2937'
                      }}
                    >
                      {tab.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* MBTI Card - Full Width Below Grid */}
            <div className="mb-6">
              <MbtiSection onExecute={() => deductPoints("MBTI")} />
            </div>

            {/* Daily Fortune Section - Expandable Below MBTI */}
            {activeCategory === "daily" && <DailyFortuneSection selectedProfile={selectedProfile} onExecute={() => deductPoints("일일운세")} />}

            {/* Myungli Section */}
            {activeCategory === "myungli" && selectedProfile && (
              <div style={{ display: 'flex', gap: '0' }}>
                <div style={{ width: '6px', backgroundColor: '#7b1fa2', borderRadius: '16px 0 0 16px' }}></div>
                <div className="bg-white rounded-r-2xl p-5 mb-4 border border-gray-100 border-l-0 flex-1" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                  <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 break-words">
                    ⭐ {getTranslation(language, "tabs.myungli")}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-6">
                    {getTranslation(language, "myungli.description")}
                  </p>
                  {(() => {
                    try {
                      return <TestMyungliSection selectedProfile={selectedProfile} profileData={profileData} onSaveProfile={saveProfileData} onExecute={() => deductPoints("동양사주")} />;
                    } catch (error) {
                      console.error("[v0] TestMyungliSection error:", error);
                      return (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                          <p className="font-semibold">{uiText.fortuneLoadFailed}</p>
                          <p className="text-sm mt-1">{uiText.refreshOrRetry}</p>
                        </div>
                      );
                    }
                  })()}
                </div>
              </div>
            )}

            {/* Myungli Section - No Profile Selected Message */}
            {activeCategory === "myungli" && !selectedProfile && (
              <div style={{ display: 'flex', gap: '0' }}>
                <div style={{ width: '6px', backgroundColor: '#7b1fa2', borderRadius: '16px 0 0 16px' }}></div>
                <div className="bg-white rounded-r-2xl p-5 mb-4 border border-gray-100 border-l-0 flex-1" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                  <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 break-words">
                    ⭐ {getTranslation(language, "tabs.myungli")}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {getTranslation(language, "myungli.description")}
                  </p>
                  <p className="text-gray-500 text-sm mt-4">{uiText.selectBirth}</p>
                </div>
              </div>
            )}

            {/* Tarot Section */}
            {activeCategory === "tarot" && (
              <div className="bg-white rounded-2xl p-5 mb-4 border border-gray-100" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 break-words">
                  🔮 {getTranslation(language, "tabs.tarot")}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-6">
                  {getTranslation(language, "tarot.description")}
                </p>
                <TestTarotSection onExecute={() => deductPoints("타로")} />
              </div>
            )}

            {/* Compatibility Section */}
            {activeCategory === "compatibility" && <CompatibilitySection savedProfiles={savedProfiles} onExecute={() => deductPoints("궁합")} />}
          </>
        ) : safeCurrentTab === "donation" ? (
          // 후원 페이지 (검은 화면 방지)
          <div style={{ display: 'flex', gap: '0' }}>
            <div style={{ width: '6px', backgroundColor: '#7b1fa2', borderRadius: '16px 0 0 16px' }}></div>
            <div className="bg-white rounded-r-2xl p-5 mb-4 border border-gray-100 border-l-0 flex-1" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
              <button onClick={goBack} className="flex items-center gap-1 text-sm mb-4" style={{ color: '#5a3df0', fontSize: '14px' }}>
                {uiText.back}
              </button>
              <DonationSection userNickname={userName} />
            </div>
          </div>
        ) : safeCurrentTab === "community" ? (
          // 커뮤니티 페이지 (검은 화면 방지)
          <div style={{ display: 'flex', gap: '0' }}>
            <div style={{ width: '6px', backgroundColor: '#7b1fa2', borderRadius: '16px 0 0 16px' }}></div>
            <div className="bg-white rounded-r-2xl p-5 mb-4 border border-gray-100 border-l-0 flex-1" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
              <button onClick={goBack} className="flex items-center gap-1 text-sm mb-4" style={{ color: '#5a3df0', fontSize: '14px' }}>
                {uiText.back}
              </button>
              <CommunitySection userNickname={userName} />
            </div>
          </div>
        ) : safeCurrentTab === "recommend" ? (
          // 추천 페이지
          <div style={{ display: 'flex', gap: '0' }}>
            <div style={{ width: '6px', backgroundColor: '#7b1fa2', borderRadius: '16px 0 0 16px' }}></div>
            <div className="bg-white rounded-r-2xl p-5 mb-4 border border-gray-100 border-l-0 flex-1" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
              <button onClick={goBack} className="flex items-center gap-1 text-sm mb-4" style={{ color: '#5a3df0', fontSize: '14px' }}>
                {uiText.back}
              </button>
              <RecommendSection />
            </div>
          </div>
        ) : safeCurrentTab === "profile" ? (
          // 프로필 페이지
          <div className="space-y-4" style={{ background: 'linear-gradient(180deg, #f3e5f5, #ffffff)', minHeight: '100vh', padding: '20px', borderRadius: '16px' }}>
            <button onClick={goBack} className="flex items-center gap-1 text-sm mb-4" style={{ color: '#5a3df0', fontSize: '14px' }}>
              {uiText.back}
            </button>

            {/* 안전한 기본값 설정 */}
            {(() => {
              const levelInfo = calculateLevel(profileData.points);
              const nextLevelTarget = levelInfo.nextLevel;
              const currentUserName = profileData.nickname || userName || uiText.user;

              return (
                <>
                  {/* 상단 프로필 */}
                  <div style={{ display: 'flex', gap: '0' }}>
                    <div style={{ width: '6px', backgroundColor: '#7b1fa2', borderRadius: '16px 0 0 16px' }}></div>
                    <div className="bg-white rounded-r-2xl p-6 border border-gray-100 border-l-0 flex-1" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex-1 min-w-0">
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <h2 className="text-2xl font-bold text-gray-900 break-words">
                              👤 {currentUserName}
                            </h2>
                            <p className="text-lg font-semibold text-purple-600">
                              Lv.{levelInfo.level} {levelInfo.name}
                            </p>
                          </div>
                        </div>
                    </div>

                    {/* 포인트 진행 바 */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-gray-700">{uiText.points}</span>
                        <span className="text-sm font-bold text-purple-600">{profileData.points}/{nextLevelTarget}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-purple-600 to-pink-500 h-full transition-all duration-500"
                          style={{ width: `${Math.min((profileData.points / nextLevelTarget) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                    </div>
                  </div>

                  {/* 통계 (4개) - 가로 한줄 with icons */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {[
                      { icon: '🪙', label: uiText.points, value: profileData.points },
                      { icon: '📅', label: uiText.visit, value: profileData.visitCount },
                      { icon: '🔥', label: uiText.streak, value: profileData.consecutiveStreak },
                      { icon: '✨', label: uiText.fortune, value: profileData.fortuneCount }
                    ].map((stat, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: '#fff',
                          borderRadius: '14px',
                          padding: '8px',
                          textAlign: 'center',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                          fontSize: '12px'
                        }}
                      >
                        <div style={{ fontSize: '20px', marginBottom: '4px' }}>
                          {stat.icon}
                        </div>
                        <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '2px' }}>
                          {stat.value}
                        </div>
                        <div style={{ color: '#666' }}>
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 새로운 안내 텍스트 */}
                  <div ref={guideTextRef} style={{ textAlign: 'center', marginTop: '24px', marginBottom: '12px' }}>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', marginBottom: '6px' }}>
                      {language === "en" ? "Daily Check-In · Get Bonus" : language === "ja" ? "出席チェック・ボーナス受取" : language === "zh" ? "出席签到·获取奖励" : language === "es" ? "Registro Diario · Obtener Bonificación" : language === "fr" ? "Présence quotidienne · Obtenir un bonus" : language === "de" ? "Tägliches Check-In · Bonus erhalten" : language === "pt" ? "Comprovação Diária · Obter Bônus" : language === "hi" ? "दैनिक चेक-इन · बोनस प्राप्त करें" : language === "vi" ? "Chứng chỉ hàng ngày · Nhận thưởng" : language === "th" ? "เช็คอิน รายวัน · รับโบนัส" : language === "ko" ? "출석체크 · 보너스 받기" : "เช็คอิน รายวัน · รับโบนัส"}
                    </div>
                    <div style={{ fontSize: '14px', color: '#999' }}>
                      {language === "en" ? "Earn points every day" : language === "ja" ? "毎日ポイントを獲得しましょう" : language === "zh" ? "每天获取积分" : language === "es" ? "Gana puntos todos los días" : language === "fr" ? "Gagnez des points chaque jour" : language === "de" ? "Jeden Tag Punkte verdienen" : language === "pt" ? "Ganhe pontos todos os dias" : language === "hi" ? "हर दिन अंक अर्जित करें" : language === "vi" ? "Kiếm điểm mỗi ngày" : language === "th" ? "ได้รับคะแนนทุกวัน" : language === "ko" ? "매일 포인트를 적립해보세요" : "ได้รับคะแนนทุกวัน"}
                    </div>
                  </div>

                  {/* 출석체크 & 보너스 받기 - 세로 배치 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }} ref={attendanceCardsRef}>
                    {/* 출석체크 */}
                    <div style={{
                      padding: '16px',
                      borderRadius: '16px',
                      background: 'linear-gradient(90deg, #4facfe, #6c5cff)',
                      color: '#fff',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      fontSize: '16px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      minHeight: '100px',
                      width: '100%'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 14px rgba(0,0,0,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
                    }}
                    onClick={claimAttendanceReward}
                    >
            <span style={{ fontSize: '16px', whiteSpace: 'nowrap', display: 'block' }}>📅 {language === "en" ? "Daily Check-In" : language === "ja" ? "出席チェック" : language === "zh" ? "出席体检" : language === "es" ? "Registro diario" : language === "fr" ? "Présence quotidienne" : language === "de" ? "Tägliches Check-In" : language === "pt" ? "Comprovação Diária" : language === "hi" ? "दैनिक चेक-इन" : language === "vi" ? "Phần thưởng hàng ngày" : language === "th" ? "เช็คอิน รายวัน" : language === "ko" ? "출석체크" : "เช็คอิน รายวัน"}</span>
  <div style={{ fontSize: '13px', opacity: 0.95 }}>+200P</div>
  <div style={{ fontSize: '12px', opacity: 0.9 }}>{language === "en" ? "Check in daily and" : language === "ja" ? "毎日チェックインして" : language === "zh" ? "每天签到并" : language === "es" ? "Registrate diariamente y" : language === "fr" ? "Connectez-vous chaque jour et" : language === "de" ? "Melden Sie sich täglich an und" : language === "pt" ? "Comprovação diária e" : language === "hi" ? "प्रतिदिन चेक-इन करें और" : language === "vi" ? "Chứng chỉ hàng ngày và" : language === "th" ? "เช็คอิน ทุกวันและ" : "매일 출석체크하고"}</div>
  <div style={{ fontSize: '12px', opacity: 0.9 }}>{language === "en" ? "earn points" : language === "ja" ? "ポイントを取得" : language === "zh" ? "获得积分" : language === "es" ? "gana puntos" : language === "fr" ? "gagnez des points" : language === "de" ? "verdienen Sie Punkte" : language === "pt" ? "ganhe pontos" : language === "hi" ? "अंक अर्जित करें" : language === "vi" ? "kiếm điểm" : language === "th" ? "ได้รับคะแนน" : language === "ko" ? "포인트 받기" : "ได้รับคะแนน"}</div>
                    </div>

                    {/* 보너스 받기 */}
                    <div style={{
                      padding: '16px',
                      borderRadius: '16px',
                      background: 'linear-gradient(135deg, #ff6a00, #ff3d00)',
                      color: '#fff',
                      textAlign: 'center',
                      fontWeight: 'bold',
                      fontSize: '16px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      minHeight: '100px',
                      width: '100%'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 14px rgba(0,0,0,0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.15)';
                    }}
                    onClick={() => setCurrentTab("bonus")}
                    >
  <span style={{ fontSize: '16px', whiteSpace: 'nowrap', display: 'block' }}>🎁 {language === "en" ? "Get Bonus" : language === "ja" ? "ボーナスを取得" : language === "zh" ? "获取奖励" : language === "es" ? "Obtener bonificación" : language === "fr" ? "Recevoir bonus" : language === "de" ? "Bonus erhalten" : language === "pt" ? "Obter Bônus" : language === "hi" ? "बोनस प्राप्त करें" : language === "vi" ? "Nhận thưởng" : language === "th" ? "รับโบนัส" : language === "ko" ? "보너스 받기" : "รับโบนัส"}</span>
  <div style={{ fontSize: '13px', opacity: 0.95 }}>{language === "en" ? "(5 per day)" : language === "ja" ? "(1日5回)" : language === "zh" ? "(每日5次)" : language === "es" ? "(5 al día)" : language === "fr" ? "(5 fois par jour)" : language === "de" ? "(5 pro Tag)" : language === "pt" ? "(5 por dia)" : language === "hi" ? "(प्रति दिन 5)" : language === "vi" ? "(5 lần mỗi ngày)" : language === "th" ? "(5 ครั้งต่อวัน)" : language === "ko" ? "(1일 5회)" : "(5 ครั้งต่อวัน)"}</div>
            <div style={{ fontSize: '12px', opacity: 0.9 }}>{language === "en" ? "Watch ads and" : language === "ja" ? "広告を視聴して" : language === "zh" ? "观看广告并" : language === "es" ? "Mira anuncios y" : language === "fr" ? "Regardez une publicité et" : language === "de" ? "Schaue Anzeigen und" : language === "pt" ? "Assista a anúncios e" : language === "hi" ? "विज्ञापन देखें और" : language === "vi" ? "Xem quảng cáo để nhận thưởng" : language === "th" ? "ชมโฆษณาและ" : language === "ko" ? "광고 시청 후" : "ชมโฆษณาและ"}</div>
  <div style={{ fontSize: '12px', opacity: 0.9 }}>{language === "en" ? "earn bonus" : language === "ja" ? "ボーナスを取得" : language === "zh" ? "获取奖励" : language === "es" ? "gana bonificación" : language === "fr" ? "recevez un bonus" : language === "de" ? "verdiene Bonus" : language === "pt" ? "ganhe bônus" : language === "hi" ? "बोनस अर्जित करें" : language === "vi" ? "kiếm thưởng" : language === "th" ? "รับโบนัส" : language === "ko" ? "보너스 받기" : "รับโบนัส"}</div>
                    </div>
                  </div>

                  {/* 레벨 시스템 */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 mt-6" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', color: '#333' }}>
                      👑 {language === "en" ? "Level System" : language === "ja" ? "レベルシステム" : language === "zh" ? "等级系统" : language === "es" ? "Sistema de niveles" : language === "fr" ? "Système de niveau" : language === "de" ? "Levelsystem" : language === "pt" ? "Sistema de Nível" : language === "hi" ? "स्तर प्रणाली" : language === "vi" ? "Hệ thống cấp độ" : language === "th" ? "ระบบเลเวล" : language === "ko" ? "레벨 시스템" : "ระบบเลเวล"}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { lv: 1, name: language === "en" ? "Beginner" : language === "ja" ? "入門者" : language === "zh" ? "初学者" : language === "es" ? "Principiante" : language === "fr" ? "Débutant" : language === "de" ? "Anfänger" : language === "pt" ? "Iniciante" : language === "hi" ? "शुरुआती" : language === "th" ? "ผู้เริ่มต้น" : language === "ko" ? "입문자" : "ผู้เริ่มต้น", points: 0 },
                        { lv: 2, name: language === "en" ? "Trainee" : language === "ja" ? "修練者" : language === "zh" ? "学徒" : language === "es" ? "Aprendiz" : language === "fr" ? "Apprenti" : language === "de" ? "Schüler" : language === "pt" ? "Praticante" : language === "hi" ? "प्रशिक्षु" : language === "th" ? "ผู้ฝึกอบรม" : language === "ko" ? "수련생" : "ผู้ฝึกอบรม", points: 500 },
                        { lv: 3, name: language === "en" ? "Explorer" : language === "ja" ? "探求者" : language === "zh" ? "探索者" : language === "es" ? "Explorador" : language === "fr" ? "Explorateur" : language === "de" ? "Forscher" : language === "pt" ? "Explorador" : language === "hi" ? "खोजी" : language === "th" ? "นักสำรวจ" : language === "ko" ? "탐구자" : "นักสำรวจ", points: 1000 },
                        { lv: 4, name: language === "en" ? "Analyst" : language === "ja" ? "解釈者" : language === "zh" ? "分析家" : language === "es" ? "Analista" : language === "fr" ? "Analyste" : language === "de" ? "Analyst" : language === "pt" ? "Intérprete" : language === "hi" ? "विश्लेषक" : language === "th" ? "นักวิเคราะห์" : language === "ko" ? "해석자" : "นักวิเคราะห์", points: 2000 },
                        { lv: 5, name: language === "en" ? "Sage" : language === "ja" ? "賢者" : language === "zh" ? "智者" : language === "es" ? "Sabio" : language === "fr" ? "Sage" : language === "de" ? "Weiser" : language === "pt" ? "Sábio" : language === "hi" ? "ज्ञानी" : language === "th" ? "ผู้ชาญฉลาด" : language === "ko" ? "현자" : "ผู้ชาญฉลาด", points: 5000 },
                        { lv: 6, name: language === "en" ? "Master" : language === "ja" ? "マスター" : language === "zh" ? "大师" : language === "es" ? "Maestro" : language === "fr" ? "Maître" : language === "de" ? "Meister" : language === "pt" ? "Mestre" : language === "hi" ? "महारथी" : language === "th" ? "ปรมาจารย์" : language === "ko" ? "마스터" : "ปรมาจารย์", points: 10000 }
                      ].map((levelItem) => (
                        <div
                          key={levelItem.lv}
                          style={{
                            color: levelInfo.level === levelItem.lv ? '#7b5cff' : '#666',
                            fontWeight: levelInfo.level === levelItem.lv ? 'bold' : '500',
                            fontSize: '14px',
                            padding: '8px 12px',
                            borderRadius: '8px',
                            backgroundColor: levelInfo.level === levelItem.lv ? '#f5f0ff' : 'transparent',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          {levelItem.lv}. {levelItem.name} {levelItem.points}P
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TOP 10 랭킹 - 포인트 기반 정렬 */}
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 mt-6" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', color: '#333' }}>
                      🏆 TOP 10
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {(() => {
                        // localStorage에서 모든 사용자 데이터 가져오기 및 정렬
                        try {
                          const allUsersData: { nickname: string; points: number }[] = [];
                          
                          // 현재 사용자 추가
                          allUsersData.push({
                            nickname: profileData.nickname || uiText.anonymous,
                            points: profileData.points
                          });
                          
                          // 샘플 데이터 추가 (실제 구현에서는 API에서 받음)
                          const sampleUsers = [
                            { nickname: '행복***', points: 5200 },
                            { nickname: '타로***', points: 4800 },
                            { nickname: '사주***', points: 4500 },
                            { nickname: '운세***', points: 4000 },
                            { nickname: '별빛***', points: 3500 },
                            { nickname: '달빛***', points: 3000 },
                            { nickname: '미래***', points: 2500 },
                            { nickname: '행운***', points: 2000 },
                            { nickname: '운명***', points: 1500 },
                            { nickname: '익명***', points: 1000 }
                          ];
                          
                          // 중복 제거하고 정렬
                          const uniqueUsers = [...allUsersData, ...sampleUsers];
                          const sorted = uniqueUsers
                            .filter((u, idx, arr) => arr.findIndex(x => x.nickname === u.nickname) === idx)
                            .sort((a, b) => b.points - a.points)
                            .slice(0, 10);
                          
                          return sorted.map((ranking, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '10px 12px',
                                borderRadius: '8px',
                                backgroundColor: idx === 0 ? '#fff8e1' : idx === 1 ? '#f3e5f5' : idx === 2 ? '#e0f2f1' : '#f5f5f5',
                                fontSize: '14px',
                                fontWeight: idx < 3 ? 'bold' : '500',
                                border: ranking.nickname === profileData.nickname ? '2px solid #7b5cff' : 'none'
                              }}
                            >
                              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: 1 }}>
                                <span style={{ 
                                  minWidth: '28px',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '14px',
                                  fontWeight: 'bold',
                                  color: idx === 0 ? '#ffd700' : idx === 1 ? '#c0c0c0' : idx === 2 ? '#cd7f32' : '#666'
                                }}>
                                  {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : idx + 1}
                                </span>
                                <span style={{ color: '#333' }}>
                                  {ranking.nickname}
                                </span>
                              </div>
                              <span style={{ 
                                color: idx === 0 ? '#ffd700' : idx === 1 ? '#c0c0c0' : idx === 2 ? '#cd7f32' : '#7b5cff',
                                fontWeight: 'bold'
                              }}>
                                {ranking.points}P
                              </span>
                            </div>
                          ));
                        } catch (error) {
                          return <div style={{ color: '#666' }}>{language === "en" ? "Unable to load ranking data." : language === "ja" ? "ランキングデータを読み込めません。" : language === "zh" ? "无法加载排名数据。" : language === "es" ? "No se pueden cargar los datos de clasificación." : language === "fr" ? "Impossible de charger les données de classement." : "랭킹 데이터를 불러올 수 없습니다."}</div>;
                        }
                      })()}
                    </div>
                  </div>


                  {/* 하단 메뉴 (필수만) */}
                  <div className="bg-white rounded-2xl p-4 border border-gray-100 mt-6" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                    <div className="space-y-3">
                      <button 
                        onClick={() => setShowTermsModal(true)}
                        className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2">
                        <span className="text-lg">📄</span>
                        <span className="text-sm font-medium text-gray-700">{uiText.terms}</span>
                      </button>
                      <button onClick={() => setShowPrivacyModal(true)} className="w-full text-left py-2 px-3 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-2">
                        <span className="text-lg">🔒</span>
                        <span className="text-sm font-medium text-gray-700">{uiText.privacy}</span>
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        ) : safeCurrentTab === "bonus" ? (
          // 보너스 페이지
          <BonusPage 
            bonusRemainingCount={profileData.bonusRemainingCount}
            lastBonusResetDate={profileData.lastBonusResetDate}
            onBonusUsed={(newCount: number, resetDate: string, pointsEarned: number) => {
              // 포인트 추가 및 카운트 업데이트
              const newData = { 
                ...profileData, 
                bonusRemainingCount: newCount, 
                lastBonusResetDate: resetDate,
                points: profileData.points + pointsEarned // 포인트 추가
              };
              saveProfileData(newData);
            }}
            onClose={() => setCurrentTab("home")}
            onScrollToCards={() => {
              if (guideTextRef.current) {
                // 안내 텍스트 섹션으로 스크롤 (모바일/데스크톱 동작 자동 최적화)
                const element = guideTextRef.current;
                const elementPosition = element.getBoundingClientRect().top + window.scrollY;
                const offsetHeight = 60; // 상단 여백
                
                window.scrollTo({
                  top: Math.max(0, elementPosition - offsetHeight),
                  behavior: 'smooth'
                });

                // 출석 카드에 강조 효과 적용
                setTimeout(() => {
                  if (attendanceCardsRef.current) {
                    // 기존 애니메이션 제거 후 재적용
                    attendanceCardsRef.current.style.animation = 'none';
                    void attendanceCardsRef.current.offsetHeight; // 리플로우 트리거
                    attendanceCardsRef.current.style.animation = 'pulse 0.6s ease-in-out forwards';
                  }
                }, 500);
              }
            }}
          />
        ) : (
          // 최종 안전망 (필수)
          <div className="text-center py-12 text-gray-500">
            <p>{uiText.screenLoading}</p>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} onTabChange={handleTabChange} />

      {/* Terms of Service Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">{uiText.terms}</h2>
              <button
                onClick={() => setShowTermsModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl font-light"
              >
                ×
              </button>
            </div>
            
            <div className="p-6 space-y-4 text-sm text-gray-700 leading-relaxed">
              {language !== "ko" ? (
                <div>
                  <h3 className="font-bold text-gray-800 mb-3">{uiText.termsSummaryTitle}</h3>
                  <p className="mb-4 whitespace-pre-line">{uiText.termsFullBody}</p>
                  <p className="font-semibold text-gray-800">
                    Contact: <a href="mailto:lwy2016@naver.com" className="text-purple-600 hover:text-purple-800">lwy2016@naver.com</a>
                  </p>
                </div>
              ) : (
              <div>
                <h3 className="font-bold text-gray-800 mb-3">이용 약관</h3>
                <p className="mb-4">
                  본 서비스는 동양 운세, 타로, 궁합 등 콘텐츠를 제공하는 플랫폼입니다. 모든 콘텐츠는 엔터테인먼트 및 참고용이며, 중요한 의사결정의 근거로 사용되어서는 안 됩니다. 서비스 이용 시 다음 사항에 동의한 것으로 간주됩니다.
                </p>

                <div className="space-y-2 mb-4">
                  <p>• 서비스는 적법한 목적으로만 이용해야 합니다.</p>
                  <p>• 콘텐츠 이용에 따른 판단과 책임은 사용자에게 있습니다.</p>
                  <p>• 불법 또는 부정 이용 시 서비스 이용이 제한될 수 있습니다.</p>
                </div>

                <p className="mb-4">
                  서비스 내 콘텐츠(텍스트, 이미지 등)는 저작권의 보호를 받으며, 무단 복제 및 배포를 금지합니다.
                </p>

                <p className="mb-4">
                  서비스는 파이(Pi) 및 포인트(P)를 포함한 재화 시스템을 운영할 수 있으며, 관련 정책은 서비스 운영에 따라 변경될 수 있습니다. 디지털 콘텐츠 특성상 결제 후 환불은 원칙적으로 제한됩니다.
                </p>

                <p className="mb-4">
                  서비스는 "있는 그대로" 제공되며, 이용 중 발생하는 손해에 대해 책임을 지지 않습니다.
                </p>

                <p className="mb-4">
                  본 약관은 변경될 수 있으며, 변경 시 공지를 통해 안내됩니다.
                </p>

                <p className="font-semibold text-gray-800">
                  문의: <a href="mailto:lwy2016@naver.com" className="text-purple-600 hover:text-purple-800">lwy2016@naver.com</a>
                </p>
              </div>
              )}
            </div>

            <div className="bg-gray-50 border-t border-gray-200 p-4">
              <button
                onClick={() => setShowTermsModal(false)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                {uiText.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">{uiText.privacy}</h2>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl font-light"
              >
                ×
              </button>
            </div>
            
            <div className="p-6 space-y-4 text-sm text-gray-700 leading-relaxed">
              {language !== "ko" ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-gray-800 mb-2">{uiText.privacySummaryTitle}</h3>
                    <p className="whitespace-pre-line">{uiText.privacyFullBody}</p>
                  </div>
                  <div>
                    <p className="font-semibold">
                      Email: <a href="mailto:lwy2016@naver.com" className="text-purple-600 hover:text-purple-800">lwy2016@naver.com</a>
                    </p>
                  </div>
                </div>
              ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">1. 수집하는 개인정보 항목</h3>
                  <p className="mb-3">본 앱은 서비스 제공을 위해 다음과 같은 정보를 수집할 수 있습니다.</p>
                  <div className="space-y-1 ml-4">
                    <p>• 이메일, 닉네임</p>
                    <p>• 서비스 이용 기록, 접속 로그</p>
                    <p>• 기기 정보(모델명, OS 정보 등)</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">2. 개인정보 수집 및 이용 목적</h3>
                  <p className="mb-3">수집된 개인정보는 다음의 목적을 위해 사용됩니다.</p>
                  <div className="space-y-1 ml-4">
                    <p>• 서비스 제공 및 운영</p>
                    <p>• 사용자 식별 및 관리</p>
                    <p>• 포인트 지급 및 보너스 기능 제공</p>
                    <p>• 광고 및 콘텐츠 제공</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">3. 개인정보 보관 및 이용 기간</h3>
                  <p>이용자의 개인정보는 회원 탈퇴 시까지 보관되며, 목적 달성 후 지체 없이 삭제됩니다.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">4. 개인정보의 제3자 제공</h3>
                  <p className="mb-2">본 앱은 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다.</p>
                  <p>단, 광고 서비스 제공 및 앱 운영을 위해 필요한 경우 일부 정보가 외부 서비스에 제공될 수 있습니다.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">5. 개인정보 처리 위탁</h3>
                  <p>서비스 향상을 위해 일부 업무를 외부에 위탁할 수 있으며, 이 경우 관련 법령에 따라 안전하게 관리됩니다.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">6. 이용자의 권리</h3>
                  <p>이용자는 언제든지 자신의 개인정보를 조회, 수정, 삭제 요청할 수 있습니다.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">7. 개인정보 보호</h3>
                  <p>본 앱은 개인정보 보호를 위해 기술적, 관리적 보호 조치를 적용하고 있습니다.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">8. 정책 변경</h3>
                  <p>본 개인정보처리방침은 변경될 수 있으며, 변경 시 앱 내 공지를 통해 안내합니다.</p>
                </div>

                <div>
                  <h3 className="font-bold text-gray-800 mb-2">9. 문의</h3>
                  <p className="mb-2">개인정보 관련 문의는 아래 이메일로 연락 바랍니다.</p>
                  <p className="font-semibold">이메일: <a href="mailto:lwy2016@naver.com" className="text-purple-600 hover:text-purple-800">lwy2016@naver.com</a></p>
                </div>
              </div>
              )}
            </div>

            <div className="bg-gray-50 border-t border-gray-200 p-4">
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                {uiText.confirm}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Insufficient Points Modal */}
      <InsufficientPointsModal
        isOpen={showInsufficientPointsModal}
        onClose={() => setShowInsufficientPointsModal(false)}
        onWatchAd={handleWatchAd}
        onPayment={handlePayment}
        currentPoints={profileData.points}
      />

      {/* Update Notice Modal */}
      <UpdateNoticeModal
        isOpen={showUpdateNoticeModal}
        onClose={() => setShowUpdateNoticeModal(false)}
      />
    </div>
  );
}

export function TestHome() {
  return <TestHomeContent />;
}
