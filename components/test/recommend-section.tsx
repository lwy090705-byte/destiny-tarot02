"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/contexts/i18n-context";

interface UserReferralData {
  userId: string;
  nickname: string;
  referredUsers: Array<{
    timestamp: number;
  }>;
}

interface RankingEntry {
  rank: number;
  nickname: string;
  invites: number;
  timestamp: number;
}

export function RecommendSection() {
  const { language } = useI18n();
  const uiText =
    language === "ja"
      ? {
          shareInvite: "友達を招待して報酬を受け取りましょう",
          maxPerDay: "1日最大10人まで招待可能",
          myCode: "私の招待コード",
          inviteFriends: "友達を招待する",
          enterFriendCode: "友達の招待コード入力",
          enterCodePlaceholder: "友達の招待コードを入力してください",
          submit: "登録する",
          rewardTitle: "招待報酬",
          statusTitle: "マイ状況",
          invitedFriends: "招待した友達",
          totalPoints: "総ポイント",
          rankTitle: "今週の招待ランキング TOP10",
          loadingRank: "ランキングデータを読み込み中...",
          realtimeHint: "実ユーザーが増えるとリアルタイムランキングに自動反映されます",
          myRank: "私の順位",
          beforeParticipation: "参加前",
          usersUnit: "人",
          rankUnit: "位",
          thisWeek: "今週",
          loading: "読み込み中...",
          appInviteTitle: "運命とタロットアプリ招待",
          copied: "共有文がコピーされました！",
          emptyCode: "招待コードを入力してください。",
          ownCode: "自分のコードは入力できません。",
          alreadyUsed: "すでに招待コードを入力しました。",
          codeApplied: "✓ 招待コードが登録されました！ +10ポイント獲得",
          invalidCode: "存在しないコードです。",
          codeFailed: "コード登録に失敗しました。しばらくしてから再試行してください。",
        }
      : language === "ko"
        ? {
            shareInvite: "친구를 초대하고 보상을 받으세요",
            maxPerDay: "하루 최대 10명 초대 가능",
            myCode: "내 추천 코드",
            inviteFriends: "친구 초대하기",
            enterFriendCode: "친구 추천인 코드 입력",
            enterCodePlaceholder: "친구 추천인 코드를 입력하세요",
            submit: "등록하기",
            rewardTitle: "추천 보상",
            statusTitle: "내 현황",
            invitedFriends: "초대한 친구",
            totalPoints: "총 포인트",
            rankTitle: "이번주 초대 랭킹 TOP10",
            loadingRank: "랭킹 데이터를 불러오는 중...",
            realtimeHint: "실제 사용자 증가 시 자동으로 실시간 랭킹 반영",
            myRank: "내 순위",
            beforeParticipation: "참여 전",
            usersUnit: "명",
            rankUnit: "위",
            thisWeek: "이번주",
            loading: "로딩 중...",
            appInviteTitle: "운명과 타로 앱 초대",
            copied: "공유 문구가 복사되었습니다!",
            emptyCode: "추천인 코드를 입력해주세요.",
            ownCode: "자기 자신의 코드는 입력할 수 없습니다.",
            alreadyUsed: "이미 추천인 코드를 입력하셨습니다.",
            codeApplied: "✓ 추천인 코드가 등록되었습니다! +10 포인트 획득",
            invalidCode: "존재하지 않는 코드입니다.",
            codeFailed: "코드 등록에 실패했습니다. 잠시 후 다시 시도해주세요.",
          }
        : language === "zh"
          ? {
              shareInvite: "邀请朋友并获得奖励",
              maxPerDay: "每天最多可邀请10人",
              myCode: "我的推荐码",
              inviteFriends: "邀请朋友",
              enterFriendCode: "输入朋友的推荐码",
              enterCodePlaceholder: "请输入朋友的推荐码",
              submit: "提交",
              rewardTitle: "推荐奖励",
              statusTitle: "我的状态",
              invitedFriends: "邀请的朋友",
              totalPoints: "总积分",
              rankTitle: "本周邀请排名 TOP10",
              loadingRank: "正在加载排名数据...",
              realtimeHint: "随着真实用户增加，自动显示实时排名",
              myRank: "我的排名",
              beforeParticipation: "参加前",
              usersUnit: "",
              rankUnit: "",
              thisWeek: "本周",
              loading: "加载中...",
              appInviteTitle: "命运与塔罗应用邀请",
              copied: "分享文字已复制！",
              emptyCode: "请输入推荐码。",
              ownCode: "不能使用自己的推荐码。",
              alreadyUsed: "您已输入推荐码。",
              codeApplied: "✓ 推荐码已注册！获得 +10 积分",
              invalidCode: "无效的推荐码。",
              codeFailed: "推荐码注册失败。请稍后重试。",
            }
            : language === "es"
            ? {
                shareInvite: "Invita amigos y obtén recompensas",
                maxPerDay: "Hasta 10 invitaciones por día",
                myCode: "Mi código de referencia",
                inviteFriends: "Invitar amigos",
                enterFriendCode: "Ingresa el código de referencia del amigo",
                enterCodePlaceholder: "Ingresa el código de referencia de tu amigo",
                submit: "Enviar",
                rewardTitle: "Recompensas de referencia",
                statusTitle: "Mi estado",
                invitedFriends: "Amigos invitados",
                totalPoints: "Puntos totales",
                rankTitle: "Ranking de invitaciones de esta semana TOP10",
                loadingRank: "Cargando datos de clasificación...",
                realtimeHint: "Se cambia automáticamente a clasificación en tiempo real a medida que aumenta el recuento de usuarios",
                myRank: "Mi clasificación",
                beforeParticipation: "Antes de participar",
                usersUnit: "",
                rankUnit: "",
                thisWeek: "Esta semana",
                loading: "Cargando...",
                appInviteTitle: "Invitación a la aplicación Destiny & Tarot",
                copied: "¡Mensaje compartido copiado!",
                emptyCode: "Por favor ingresa un código de referencia.",
                ownCode: "No puedes usar tu propio código de referencia.",
                alreadyUsed: "Ya has ingresado un código de referencia.",
                codeApplied: "✓ ¡Código de referencia aplicado! +10 puntos",
                invalidCode: "Código inválido.",
                codeFailed: "Error al aplicar el código. Por favor intenta más tarde.",
              }
            : language === "fr"
              ? {
                  shareInvite: "Invitez des amis et obtenez des récompenses",
                  maxPerDay: "Jusqu'à 10 invitations par jour",
                  myCode: "Mon code de parrainage",
                  inviteFriends: "Inviter des amis",
                  enterFriendCode: "Entrez le code de parrainage de l'ami",
                  enterCodePlaceholder: "Entrez le code de parrainage de votre ami",
                  submit: "Soumettre",
                  rewardTitle: "Récompenses de parrainage",
                  statusTitle: "Mon statut",
                  invitedFriends: "Amis invités",
                  totalPoints: "Points totaux",
                  rankTitle: "Classement des invitations de cette semaine TOP10",
                  loadingRank: "Chargement des données de classement...",
                  realtimeHint: "Se change automáticamente en classement en tiempo real a medida que el número de usuarios aumenta",
                  myRank: "Mon classement",
                  beforeParticipation: "Avant de participer",
                  usersUnit: "",
                  rankUnit: "",
                  thisWeek: "Cette semaine",
                  loading: "Chargement...",
                  appInviteTitle: "Invitation à l'application Destin & Tarot",
                  copied: "Message partagé copié !",
                  emptyCode: "Veuillez entrer un code de parrainage.",
                  ownCode: "Vous ne pouvez pas utiliser votre propre code de parrainage.",
                  alreadyUsed: "Vous avez déjà entré un code de parrainage.",
                  codeApplied: "✓ Code de parrainage appliqué ! +10 points",
                  invalidCode: "Code invalide.",
                  codeFailed: "Erreur lors de l'application du code. Veuillez réessayer plus tard.",
                }
              : language === "pt"
                ? {
                    shareInvite: "Convide amigos e ganhe recompensas",
                    maxPerDay: "Até 10 convites por dia",
                    myCode: "Meu código de referência",
                    inviteFriends: "Convidar amigos",
                    enterFriendCode: "Digite o código de referência do amigo",
                    enterCodePlaceholder: "Digite o código de referência do seu amigo",
                    submit: "Enviar",
                    rewardTitle: "Recompensas de referência",
                    statusTitle: "Meu status",
                    invitedFriends: "Amigos convidados",
                    totalPoints: "Pontos totais",
                    rankTitle: "Ranking de convites desta semana TOP10",
                    loadingRank: "Carregando dados de classificação...",
                    realtimeHint: "Muda automaticamente para classificação em tempo real conforme o número de usuários aumenta",
                    myRank: "Minha classificação",
                    beforeParticipation: "Antes de participar",
                    usersUnit: "",
                    rankUnit: "",
                    thisWeek: "Esta semana",
                    loading: "Carregando...",
                    appInviteTitle: "Convite do aplicativo Destino e Tarô",
                    copied: "Mensagem compartilhada copiada!",
                    emptyCode: "Por favor, digite um código de referência.",
                    ownCode: "Você não pode usar seu próprio código de referência.",
                    alreadyUsed: "Você já inseriu um código de referência.",
                    codeApplied: "✓ Código de referência aplicado! +10 pontos",
                    invalidCode: "Código inválido.",
                    codeFailed: "Erro ao aplicar o código. Por favor, tente novamente mais tarde.",
                  }
                : language === "hi"
                ? {
                    shareInvite: "दोस्तों को आमंत्रित करें और पुरस्कार पाएं",
                    maxPerDay: "प्रति दिन अधिकतम 10 आमंत्रण",
                    myCode: "मेरा रेफरल कोड",
                    inviteFriends: "दोस्तों को आमंत्रित करें",
                    enterFriendCode: "दोस्त का रेफरल कोड दर्ज करें",
                    enterCodePlaceholder: "अपने दोस्त का रेफरल कोड दर्ज करें",
                    submit: "जमा करें",
                    rewardTitle: "रेफरल पुरस्कार",
                    statusTitle: "मेरी स्थिति",
                    invitedFriends: "आमंत्रित दोस्त",
                    totalPoints: "कुल अंक",
                    rankTitle: "इस सप्ताह आमंत्रण रैंकिंग TOP10",
                    loadingRank: "रैंकिंग डेटा लोड हो रहा है...",
                    realtimeHint: "उपयोगकर्ता संख्या बढ़ने के साथ रीयल-टाइम रैंकिंग स्वचालित रूप से प्रतिबिंबित होगी",
                    myRank: "मेरी रैंक",
                    beforeParticipation: "भाग लेने से पहले",
                    usersUnit: "",
                    rankUnit: "",
                    thisWeek: "इस सप्ताह",
                    loading: "लोड हो रहा है...",
                    appInviteTitle: "भाग्य और टैरो ऐप आमंत्रण",
                    copied: "साझा संदेश कॉपी किया गया!",
                    emptyCode: "कृपया रेफरल कोड दर्ज करें।",
                    ownCode: "आप अपना स्वयं का रेफरल कोड नहीं दे सकते।",
                    alreadyUsed: "आप पहले से ही रेफरल कोड दर्ज कर चुके हैं।",
                    codeApplied: "✓ रेफरल कोड पंजीकृत! +10 अंक प्राप्त",
                    invalidCode: "अमान्य कोड।",
                    codeFailed: "कोड पंजीकरण विफल। कृपया बाद में पुनः प्रयास करें।",
                  }
                : language === "vi"
                ? {
                    shareInvite: "Mời bạn bè và nhận phần thưởng",
                    maxPerDay: "Tối đa 10 lời mời mỗi ngày",
                    myCode: "Mã giới thiệu của tôi",
                    inviteFriends: "Mời Bạn Bè",
                    enterFriendCode: "Nhập mã giới thiệu của bạn bè",
                    enterCodePlaceholder: "Nhập mã giới thiệu của bạn bè",
                    submit: "Gửi",
                    rewardTitle: "Phần Thưởng Giới Thiệu",
                    statusTitle: "Trạng Thái Của Tôi",
                    invitedFriends: "Bạn bè được mời",
                    totalPoints: "Tổng điểm",
                    rankTitle: "Bảng Xếp Hạng Lời Mời Tuần Này TOP10",
                    loadingRank: "Đang tải dữ liệu xếp hạng...",
                    realtimeHint: "Tự động chuyển sang xếp hạng thực tế khi số lượng người dùng tăng",
                    myRank: "Xếp hạng của tôi",
                    beforeParticipation: "Trước khi tham gia",
                    usersUnit: "",
                    rankUnit: "",
                    thisWeek: "Tuần này",
                    loading: "Đang tải...",
                    appInviteTitle: "Mời Ứng Dụng Vận Mệnh & Tarot",
                    copied: "Tin nhắn chia sẻ đã sao chép!",
                    emptyCode: "Vui lòng nhập mã giới thiệu.",
                    ownCode: "Bạn không thể sử dụng mã giới thiệu của riêng mình.",
                    alreadyUsed: "Bạn đã nhập mã giới thiệu rồi.",
                    codeApplied: "✓ Mã giới thiệu đã áp dụng! +10 điểm",
                    invalidCode: "Mã không hợp lệ.",
                    codeFailed: "Không thể áp dụng mã. Vui lòng thử lại sau.",
                  }
                : language === "th"
                ? {
                    shareInvite: "เชิญเพื่อนและรับรางวัล",
                    maxPerDay: "สูงสุด 10 คนต่อวัน",
                    myCode: "รหัสของฉัน",
                    inviteFriends: "เชิญเพื่อน",
                    enterFriendCode: "ใส่รหัสของเพื่อน",
                    enterCodePlaceholder: "ใส่รหัสของเพื่อน",
                    submit: "ส่ง",
                    rewardTitle: "รางวัลการเชิญ",
                    statusTitle: "สถานะของฉัน",
                    invitedFriends: "เพื่อนที่เชิญแล้ว",
                    totalPoints: "คะแนนรวม",
                    rankTitle: "อันดับการเชิญสัปดาห์นี้ TOP10",
                    loadingRank: "กำลังโหลดข้อมูลอันดับ...",
                    realtimeHint: "เปลี่ยนเป็นอันดับแบบเรียลไทม์เมื่อจำนวนผู้ใช้เพิ่มขึ้น",
                    myRank: "อันดับของฉัน",
                    beforeParticipation: "ก่อนเข้าร่วม",
                    usersUnit: "",
                    rankUnit: "",
                    thisWeek: "สัปดาห์นี้",
                    loading: "กำลังโหลด...",
                    appInviteTitle: "เชิญแอป Destiny & Tarot",
                    copied: "คัดลอกข้อความแล้ว!",
                    emptyCode: "กรุณาใส่รหัส",
                    ownCode: "ไม่สามารถใช้รหัสของตัวเอง",
                    alreadyUsed: "คุณใส่รหัสแล้ว",
                    codeApplied: "✓ รหัสได้รับการลงทะเบียน! +10 คะแนน",
                    invalidCode: "รหัสไม่ถูกต้อง",
                    codeFailed: "การใส่รหัสล้มเหลว กรุณาลองใหม่",
                  }
                : {
                shareInvite: "Invite friends and get rewards",
                maxPerDay: "Up to 10 invites per day",
                myCode: "My referral code",
                inviteFriends: "Invite Friends",
                enterFriendCode: "Enter friend's referral code",
                enterCodePlaceholder: "Enter your friend's referral code",
                submit: "Submit",
                rewardTitle: "Referral Rewards",
                statusTitle: "My Status",
                invitedFriends: "Invited friends",
                totalPoints: "Total points",
                rankTitle: "This Week Invite Ranking TOP10",
                loadingRank: "Loading ranking data...",
                realtimeHint: "Automatically switches to real-time ranking as user count grows",
                myRank: "My rank",
                beforeParticipation: "Before participation",
                usersUnit: "",
                rankUnit: "",
                thisWeek: "This week",
                loading: "Loading...",
                appInviteTitle: "Destiny & Tarot App Invite",
                copied: "Share message copied!",
                emptyCode: "Please enter a referral code.",
                ownCode: "You cannot use your own referral code.",
                alreadyUsed: "You have already entered a referral code.",
                codeApplied: "✓ Referral code applied! +10 points",
                invalidCode: "Invalid code.",
                codeFailed: "Failed to apply code. Please try again later.",
              };
  const [currentTab] = useState("recommend");
  const [myCode, setMyCode] = useState<string>("");
  const [inviteCount, setInviteCount] = useState(0);
  const [point, setPoint] = useState(0);
  const [weeklyRankings, setWeeklyRankings] = useState<RankingEntry[]>([]);
  const [userRank, setUserRank] = useState(0);
  const [userInvitesThisWeek, setUserInvitesThisWeek] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRealData, setIsRealData] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [hasUsedCode, setHasUsedCode] = useState(false);
  const [codeMessage, setCodeMessage] = useState("");

  // 고유한 추천인 코드 생성 함수
  const generateReferralCode = (): string => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  // 사용자별 추천인 코드 초기화 (컴포넌트 마운트 시)
  useEffect(() => {
    const userId = localStorage.getItem("userId") || "user-" + Math.random().toString(36).substring(7);
    const codeKey = `referralCode_${userId}`;
    
    let userCode = localStorage.getItem(codeKey);
    if (!userCode) {
      // 기존 코드가 없으면 새로 생성
      userCode = generateReferralCode();
      localStorage.setItem(codeKey, userCode);
    }
    
    setMyCode(userCode);
    localStorage.setItem("userId", userId);
  }, []);

  // Sample ranking data for initial display
  const sampleRankings: RankingEntry[] = [
    { rank: 1, nickname: "LuckyPi", invites: 12, timestamp: Date.now() - 86400000 * 6 },
    { rank: 2, nickname: "MoonStar", invites: 10, timestamp: Date.now() - 86400000 * 5 },
    { rank: 3, nickname: "Star777", invites: 8, timestamp: Date.now() - 86400000 * 4 },
    { rank: 4, nickname: "DreamPi", invites: 7, timestamp: Date.now() - 86400000 * 3 },
    { rank: 5, nickname: "GoldPi", invites: 6, timestamp: Date.now() - 86400000 * 2 },
    { rank: 6, nickname: "BluePi", invites: 5, timestamp: Date.now() - 86400000 * 1 },
    { rank: 7, nickname: "HeroPi", invites: 4, timestamp: Date.now() },
    { rank: 8, nickname: "SkyPi", invites: 3, timestamp: Date.now() },
    { rank: 9, nickname: "PowerPi", invites: 2, timestamp: Date.now() + 1000 },
    { rank: 10, nickname: "NewPi", invites: 1, timestamp: Date.now() + 2000 }
  ];

  // 보상 계산 함수
  const calculateRewardPoints = (invites: number): number => {
    if (invites >= 10) return 500;
    if (invites >= 5) return 200;
    if (invites >= 1) return 30 * invites;
    return 0;
  };

  // Calculate week boundaries (Monday 00:00 to Sunday 23:59)
  const getWeekBoundaries = () => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    
    const monday = new Date(now.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    
    const sunday = new Date(monday);
    sunday.setDate(sunday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);
    
    return { weekStart: monday.getTime(), weekEnd: sunday.getTime() };
  };

  // Fetch and aggregate actual referral data
  useEffect(() => {
    const loadWeeklyRankings = async () => {
      try {
        setIsLoading(true);
        const { weekStart, weekEnd } = getWeekBoundaries();
        
        // Check if user has already used a referral code
        const userId = localStorage.getItem("userId") || "user-123";
        const usedCodeKey = `referralCodeUsed_${userId}`;
        const usedCode = localStorage.getItem(usedCodeKey);
        setHasUsedCode(!!usedCode);
        
        // Fetch all users' referral data
        const response = await fetch("/api/users/referrals");
        if (!response.ok) throw new Error("Failed to fetch referral data");
        
        const allUsers: UserReferralData[] = await response.json();
        
        // Aggregate weekly referral counts with tie-breaking by earliest timestamp
        const rankingMap = new Map<string, { invites: number; firstTimestamp: number; nickname: string }>();
        
        allUsers.forEach(user => {
          const weeklyReferrals = user.referredUsers.filter(
            ref => ref.timestamp >= weekStart && ref.timestamp <= weekEnd
          );
          
          if (weeklyReferrals.length > 0) {
            const firstTimestamp = Math.min(...weeklyReferrals.map(r => r.timestamp));
            rankingMap.set(user.userId, {
              invites: weeklyReferrals.length,
              firstTimestamp,
              nickname: user.nickname || `${language === "ja" ? "ユーザー" : language === "ko" ? "사용자" : language === "zh" ? "用户" : language === "es" ? "Usuario" : language === "fr" ? "Utilisateur" : language === "pt" ? "Usuário" : language === "hi" ? "उपयोगकर्ता" : language === "vi" ? "Người Dùng" : language === "th" ? "ผู้ใช้" : "User"}${user.userId.slice(0, 4)}`
            });
          }
        });
        
        // Sort by referral count (desc), then by earliest timestamp (asc)
        const sorted = Array.from(rankingMap.entries())
          .sort(([, a], [, b]) => {
            if (b.invites !== a.invites) return b.invites - a.invites;
            return a.firstTimestamp - b.firstTimestamp;
          })
          .slice(0, 10)
          .map((entry, index) => ({
            rank: index + 1,
            nickname: entry[1].nickname,
            invites: entry[1].invites,
            timestamp: entry[1].firstTimestamp
          }));
        
        setWeeklyRankings(sorted);
        setIsRealData(sorted.length > 0);
        
        // Calculate current user's rank and weekly invites
        const currentUserId = localStorage.getItem("userId") || "user-123";
        const currentUserData = allUsers.find(u => u.userId === currentUserId);
        
        if (currentUserData) {
          const userWeeklyInvites = currentUserData.referredUsers.filter(
            ref => ref.timestamp >= weekStart && ref.timestamp <= weekEnd
          ).length;
          
          // 현재 사용자 전체 초대 수 설정
          const totalInvites = currentUserData.referredUsers.length;
          setInviteCount(totalInvites);
          setPoint(calculateRewardPoints(totalInvites));
          
          setUserInvitesThisWeek(userWeeklyInvites);
          
          // Find current user's rank
          const userIndex = sorted.findIndex(e => e.nickname === (currentUserData.nickname || `${language === "ja" ? "ユーザー" : language === "ko" ? "사용자" : language === "zh" ? "用户" : language === "es" ? "Usuario" : language === "fr" ? "Utilisateur" : language === "pt" ? "Usuário" : language === "hi" ? "उपयोगकर्ता" : language === "vi" ? "Người Dùng" : language === "th" ? "ผู้ใช้" : "User"}${currentUserId.slice(0, 4)}`));;
          setUserRank(userIndex >= 0 ? userIndex + 1 : 100 + Math.floor(Math.random() * 900));
        } else {
          // 사용자 데이터가 없으면 기본값 설정
          setInviteCount(0);
          setPoint(0);
          setUserRank(0);
        }
      } catch (error) {
        console.error("[v0] Failed to load rankings:", error);
        // Show sample data as fallback
        setWeeklyRankings(sampleRankings);
        setIsRealData(false);
        
        // 샘플 데이터로 초대 수와 포인트 설정 (총 3명 초대)
        const sampleInviteCount = 3;
        setInviteCount(sampleInviteCount);
        setPoint(calculateRewardPoints(sampleInviteCount));
        setUserInvitesThisWeek(2);
        setUserRank(8);
      } finally {
        setIsLoading(false);
      }
    };

    loadWeeklyRankings();
    
    // Refresh rankings every 60 seconds for real-time updates
    const interval = setInterval(loadWeeklyRankings, 60000);
    return () => clearInterval(interval);
  }, []);

  // 안전한 기본값 처리
  const safeTab = currentTab || "홈";
  const safeCode = myCode || generateReferralCode(); // myCode가 없으면 새로 생성
  const safeInviteCount = inviteCount || 0;
  const safePoint = point || 0;

  // 추천 탭 분기
  if (safeTab === "recommend" || safeTab === "홈" || safeTab === "추천") {
    // 공유하기 - 텍스트만 공유
  const handleShare = () => {
    const shareText = language === "ja"
      ? `🔮 Pi Network の運命＆タロットアプリに招待します！\n\n今日の運勢 / タロット / 相性 / MBTI を楽しんでください。\n\n招待コード: ${safeCode}\n\n登録後に入力するとボーナスポイントを獲得！`
      : language === "en"
        ? `🔮 You're invited to the Pi Network Destiny & Tarot app!\n\nEnjoy Daily Fortune / Tarot / Compatibility / MBTI.\n\nReferral code: ${safeCode}\n\nEnter it after signup to get bonus points!`
        : language === "zh"
        ? `🔮 邀请您加入 Pi Network 命运与塔罗应用！\n\n享受今日运势 / 塔罗 / 配对 / MBTI。\n\n推荐码: ${safeCode}\n\n注册后输入即可获得奖励积分！`
        : language === "es"
        ? `🔮 ¡Te invito a la aplicación Destiny & Tarot de Pi Network!\n\nDisfruta de Fortuna diaria / Tarot / Compatibilidad / MBTI.\n\nCódigo de referencia: ${safeCode}\n\n¡Ingresa después del registro para obtener puntos de bonificación!`
        : language === "fr"
        ? `🔮 Je vous invite à l'application Destiny & Tarot du Pi Network!\n\nProfit Fortuna quotidienne / Tarot / Compatibilité / MBTI.\n\nCode de parrainage: ${safeCode}\n\nEntrez-le après l'inscription pour obtenir des points bonus!`
        : language === "pt"
        ? `🔮 Você está convidado para o aplicativo Destiny & Tarot do Pi Network!\n\nAproveite a Fortuna Diária / Tarô / Compatibilidade / MBTI.\n\nCódigo de referência: ${safeCode}\n\nDigite-o após o cadastro para ganhar pontos bônus!`
        : language === "hi"
        ? `🔮 Pi नेटवर्क भाग्य और टैरो ऐप में आमंत्रित हैं!\n\nदैनिक भाग्य / टैरो / संगतता / MBTI का आनंद लें।\n\nरेफरल कोड: ${safeCode}\n\nपंजीकरण के बाद दर्ज करने के लिए बोनस अंक प्राप्त करें!`
        : `🔮 파이네트워크 운명과 타로 앱에 초대합니다!\n\n오늘의 운세 / 타로 / 궁합 / MBTI를 즐겨보세요.\n\n추천인 코드: ${safeCode}\n\n가입 후 입력하면 보너스 포인트 지급!`;
      
      if (navigator.share) {
        navigator.share({
          title: uiText.appInviteTitle,
          text: shareText,
        }).catch((err) => {
          if (err.name !== "AbortError") {
            console.error("[v0] Share error:", err);
          }
        });
      } else {
        navigator.clipboard.writeText(shareText).then(() => {
          alert(uiText.copied);
        });
      }
    };

    // 추천인 코드 입력 및 등록
    const handleReferralCodeSubmit = async () => {
      if (!referralCode.trim()) {
        setCodeMessage(uiText.emptyCode);
        return;
      }

      const userId = localStorage.getItem("userId") || "user-123";
      
      // 자기 추천인 코드 입력 금지
      if (referralCode.toUpperCase() === safeCode) {
        setCodeMessage(uiText.ownCode);
        return;
      }

      // 이미 입력 완료 시 재입력 금지
      if (hasUsedCode) {
        setCodeMessage(uiText.alreadyUsed);
        return;
      }

      try {
        // API로 코드 유효성 검증 및 포인트 지급
        const response = await fetch("/api/referral/apply-code", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId,
            referralCode: referralCode.toUpperCase(),
          }),
        });

        const data = await response.json();

        if (response.ok) {
          // 성공
          setCodeMessage(uiText.codeApplied);
          setReferralCode("");
          setHasUsedCode(true);
          
          // 포인트 업데이트
          setPoint(prev => prev + 10);
          
          // localStorage에 코드 사용 기록
          const usedCodeKey = `referralCodeUsed_${userId}`;
          localStorage.setItem(usedCodeKey, referralCode.toUpperCase());

          // 메시지 3초 후 사라짐
          setTimeout(() => {
            setCodeMessage("");
          }, 3000);
        } else {
          setCodeMessage(data.message || uiText.invalidCode);
        }
      } catch (error) {
        console.error("[v0] Referral code error:", error);
        setCodeMessage(uiText.codeFailed);
      }
    };

    return (
      <div className="space-y-6" style={{ background: 'linear-gradient(180deg, #f3e5f5, #ffffff)', minHeight: '100vh', padding: '20px 20px 160px 20px', borderRadius: '16px' }}>
        {/* 상단 설명 */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-200">
          <p className="text-base font-semibold text-gray-800 mb-2">🎁 {uiText.shareInvite}</p>
          <p className="text-sm text-gray-600">{uiText.maxPerDay}</p>
        </div>

        {/* 내 추천 코드 */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">📌 {uiText.myCode}</p>
          <div className="bg-gray-100 rounded-xl px-4 py-3 font-mono text-sm font-bold text-gray-800 break-all">
            {safeCode}
          </div>
        </div>

        {/* 공유하기 버튼 */}
        <Button
          onClick={handleShare}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-4 rounded-2xl text-base transition-all"
        >
          🎁 {uiText.inviteFriends}
        </Button>

        {/* 추천인 코드 입력 */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">💝 {uiText.enterFriendCode}</p>
          <div className="space-y-3">
            <input
              type="text"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
              placeholder={uiText.enterCodePlaceholder}
              disabled={hasUsedCode}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-purple-500 font-mono text-sm disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
            />
            <Button
              onClick={handleReferralCodeSubmit}
              disabled={hasUsedCode || !referralCode.trim()}
              className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                hasUsedCode || !referralCode.trim()
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
              }`}
            >
              {uiText.submit}
            </Button>
            {codeMessage && (
              <div className={`text-sm text-center py-2 px-3 rounded-lg ${
                codeMessage.includes("✓") 
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}>
                {codeMessage}
              </div>
            )}
          </div>
        </div>

        {/* 추천 보상 */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">🏆 {uiText.rewardTitle}</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center py-2 px-3 bg-purple-50 rounded-lg">
              <span className="text-sm text-gray-700">1{uiText.usersUnit}</span>
              <span className="text-sm font-semibold text-purple-600">30P</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-purple-50 rounded-lg">
              <span className="text-sm text-gray-700">5{uiText.usersUnit}</span>
              <span className="text-sm font-semibold text-purple-600">200P</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-purple-50 rounded-lg">
              <span className="text-sm text-gray-700">10{uiText.usersUnit}</span>
              <span className="text-sm font-semibold text-purple-600">500P</span>
            </div>
          </div>
        </div>

        {/* 내 추천 현황 */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-3">📊 {uiText.statusTitle}</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 px-3 bg-blue-50 rounded-lg">
              <span className="text-sm text-gray-700">{uiText.invitedFriends}</span>
              <span className="text-lg font-bold text-blue-600">{safeInviteCount}{uiText.usersUnit}</span>
            </div>
            <div className="flex justify-between items-center py-2 px-3 bg-pink-50 rounded-lg">
              <span className="text-sm text-gray-700">{uiText.totalPoints}</span>
              <span className="text-lg font-bold text-pink-600">{safePoint}P</span>
            </div>
          </div>
        </div>

        {/* 이번주 초대 랭킹 TOP10 */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100">
          <p className="text-sm font-semibold text-gray-700 mb-4">🏆 {uiText.rankTitle}</p>
          
          {isLoading ? (
            <div className="py-8 text-center">
              <p className="text-sm text-gray-500">{uiText.loadingRank}</p>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                {(weeklyRankings.length > 0 ? weeklyRankings : sampleRankings).map((entry) => {
                  const isTop3 = entry.rank <= 3;
                  const medalEmoji = entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : entry.rank === 3 ? '🥉' : '';
                  
                  return (
                    <div
                      key={entry.rank}
                      className={`flex items-center justify-between py-3 px-4 rounded-xl transition-all ${
                        isTop3
                          ? entry.rank === 1
                            ? 'bg-gradient-to-r from-yellow-100 to-orange-100 border border-yellow-300'
                            : entry.rank === 2
                            ? 'bg-gradient-to-r from-gray-100 to-slate-100 border border-gray-300'
                            : 'bg-gradient-to-r from-orange-100 to-amber-100 border border-orange-300'
                          : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <span className={`text-lg font-bold w-8 text-center ${
                          isTop3 ? 'text-xl' : 'text-gray-500'
                        }`}>
                          {medalEmoji || entry.rank}
                        </span>
                        <span className={`text-sm font-semibold ${
                          isTop3 ? 'text-gray-800' : 'text-gray-700'
                        }`}>
                          {entry.nickname}
                        </span>
                      </div>
                      <span className={`text-sm font-bold ${
                        isTop3 ? 'text-gray-800' : 'text-gray-600'
                      }`}>
                        {entry.invites}{uiText.usersUnit}
                      </span>
                    </div>
                  );
                })}
              </div>

              {!isRealData && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-500 text-center">{uiText.realtimeHint}</p>
                </div>
              )}
            </>
          )}

          {/* 내 순위 */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between py-3 px-4 bg-purple-50 rounded-xl border border-purple-200">
              <span className="text-sm font-semibold text-gray-700">{uiText.myRank}</span>
              <div className="text-right">
                <div className="text-lg font-bold text-purple-600">
                  {isRealData ? `${userRank > 0 ? userRank : '-'}${uiText.rankUnit}` : uiText.beforeParticipation}
                </div>
                {isRealData && (
                  <div className="text-xs text-gray-600">{uiText.thisWeek} {userInvitesThisWeek}{uiText.usersUnit}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 안전 반환
  return (
    <div className="flex items-center justify-center py-12">
      <p className="text-gray-500">{uiText.loading}</p>
    </div>
  );
}
