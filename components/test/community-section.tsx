"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/contexts/i18n-context";

interface Comment {
  t: string;
}

interface Post {
  id: number;
  t: string;
  a: string;
  d: string;
  l: number;
  c?: string;
  cm?: number;
  commentsList?: Comment[];
}

interface CommunitySectionProps {
  userNickname?: string;
}

export function CommunitySection({ userNickname }: CommunitySectionProps) {
  const { language } = useI18n();
  const defaultPosts: Post[] =
    language === "ja"
      ? [
          { id: 1, t: "タロット運勢", a: "管理者", d: "2025-01-12", l: 142, c: "今日のタロット運勢を公開します。毎朝チェックしてみてください！", cm: 8, commentsList: [] },
          { id: 2, t: "四柱分析", a: "運勢王", d: "2025-01-11", l: 98, c: "正確な四柱分析の方法を紹介します。", cm: 5, commentsList: [] },
          { id: 3, t: "相性の核心", a: "恋愛達人", d: "2025-01-10", l: 215, c: "恋愛相性を見る方法を総まとめ！", cm: 12, commentsList: [] },
          { id: 4, t: "今日の運勢", a: "管理者", d: "2025-01-09", l: 77, c: "1月9日、今日の運勢です。", cm: 3, commentsList: [] },
          { id: 5, t: "恋愛タロット", a: "タロットラバー", d: "2025-01-08", l: 66, c: "恋愛を望む方にタロットアドバイスをお届けします。", cm: 7, commentsList: [] },
          { id: 6, t: "金運", a: "四柱マニア", d: "2025-01-07", l: 120, c: "金運を高める方法を見てみましょう。", cm: 6, commentsList: [] },
          { id: 7, t: "相性の特徴", a: "相性専門", d: "2025-01-06", l: 54, c: "各干支別の相性特徴を分析します。", cm: 2, commentsList: [] },
        ]
      : language === "ko"
        ? [
            { id: 1, t: "타로 운세", a: "관리자", d: "2025-01-12", l: 142, c: "오늘의 타로 운세를 공개합니다. 매일 아침 확인해보세요!", cm: 8, commentsList: [] },
            { id: 2, t: "사주 분석", a: "운세왕", d: "2025-01-11", l: 98, c: "정확한 사주 분석 방법을 알려드립니다.", cm: 5, commentsList: [] },
            { id: 3, t: "궁합 핵심", a: "연애고수", d: "2025-01-10", l: 215, c: "연애 궁합을 보는 방법 총정리!", cm: 12, commentsList: [] },
            { id: 4, t: "오늘 운세", a: "관리자", d: "2025-01-09", l: 77, c: "1월 9일 오늘의 운세입니다.", cm: 3, commentsList: [] },
            { id: 5, t: "연애 타로", a: "타로러버", d: "2025-01-08", l: 66, c: "연애를 원하시는 분들께 타로 조언을 드립니다.", cm: 7, commentsList: [] },
            { id: 6, t: "재물운", a: "사주덕후", d: "2025-01-07", l: 120, c: "금전운을 높이는 방법을 알아봅시다.", cm: 6, commentsList: [] },
            { id: 7, t: "궁합 특징", a: "궁합전문", d: "2025-01-06", l: 54, c: "각 띠별 궁합 특징을 분석합니다.", cm: 2, commentsList: [] },
          ]
      : language === "zh"
        ? [
            { id: 1, t: "塔罗运势", a: "管理员", d: "2025-01-12", l: 142, c: "发布今日塔罗运势。每天早上检查一下！", cm: 8, commentsList: [] },
            { id: 2, t: "八字分析", a: "运势王", d: "2025-01-11", l: 98, c: "介绍准确的八字分析方法。", cm: 5, commentsList: [] },
            { id: 3, t: "配对要点", a: "爱情高手", d: "2025-01-10", l: 215, c: "爱情配对方法总汇！", cm: 12, commentsList: [] },
            { id: 4, t: "今日运势", a: "管理员", d: "2025-01-09", l: 77, c: "1月9日的今日运势。", cm: 3, commentsList: [] },
            { id: 5, t: "爱情塔罗", a: "塔罗爱好者", d: "2025-01-08", l: 66, c: "为寻求爱情的人提供塔罗建议。", cm: 7, commentsList: [] },
            { id: 6, t: "财运", a: "八字达人", d: "2025-01-07", l: 120, c: "让我们看看提高财运的方法。", cm: 6, commentsList: [] },
            { id: 7, t: "配对特征", a: "配对专家", d: "2025-01-06", l: 54, c: "分析各生肖配对特征。", cm: 2, commentsList: [] },
          ]
      : language === "es"
        ? [
            { id: 1, t: "Fortuna de tarot", a: "Administrador", d: "2025-01-12", l: 142, c: "Se publica la fortuna de tarot de hoy. ¡Verifica cada mañana!", cm: 8, commentsList: [] },
            { id: 2, t: "Análisis de astrología", a: "Rey de Fortuna", d: "2025-01-11", l: 98, c: "Aprende cómo hacer análisis de astrología precisos.", cm: 5, commentsList: [] },
            { id: 3, t: "Conceptos de compatibilidad", a: "Maestro de Amor", d: "2025-01-10", l: 215, c: "¡Guía completa para verificar la compatibilidad romántica!", cm: 12, commentsList: [] },
            { id: 4, t: "Fortuna de hoy", a: "Administrador", d: "2025-01-09", l: 77, c: "Actualización de fortuna para el 9 de enero.", cm: 3, commentsList: [] },
            { id: 5, t: "Tarot amoroso", a: "Amante de tarot", d: "2025-01-08", l: 66, c: "Consejo de tarot para quienes buscan amor.", cm: 7, commentsList: [] },
            { id: 6, t: "Fortuna de riqueza", a: "Geek de astrología", d: "2025-01-07", l: 120, c: "Exploremos cómo mejorar tu fortuna de riqueza.", cm: 6, commentsList: [] },
            { id: 7, t: "Rasgos de compatibilidad", a: "Experto en parejas", d: "2025-01-06", l: 54, c: "Análisis de rasgos de compatibilidad por signos zodiacales.", cm: 2, commentsList: [] },
          ]
        : language === "fr"
          ? [
              { id: 1, t: "Fortune du tarot", a: "Admin", d: "2025-01-12", l: 142, c: "Découvrez la fortune du tarot d'aujourd'hui. Vérifiez chaque matin !", cm: 8, commentsList: [] },
              { id: 2, t: "Analyse astrologique", a: "Roi de la Fortune", d: "2025-01-11", l: 98, c: "Apprenez comment faire une analyse astrologique précise.", cm: 5, commentsList: [] },
              { id: 3, t: "Fondamentaux de compatibilité", a: "Maître de l'amour", d: "2025-01-10", l: 215, c: "Guide complet pour vérifier la compatibilité amoureuse !", cm: 12, commentsList: [] },
              { id: 4, t: "Fortune d'aujourd'hui", a: "Admin", d: "2025-01-09", l: 77, c: "Mise à jour de fortune pour le 9 janvier.", cm: 3, commentsList: [] },
              { id: 5, t: "Tarot amoureux", a: "Amoureux du tarot", d: "2025-01-08", l: 66, c: "Conseil de tarot pour ceux qui cherchent l'amour.", cm: 7, commentsList: [] },
              { id: 6, t: "Fortune de richesse", a: "Passionné d'astrologie", d: "2025-01-07", l: 120, c: "Explorez comment améliorer votre fortune de richesse.", cm: 6, commentsList: [] },
              { id: 7, t: "Traits de compatibilité", a: "Expert en appairage", d: "2025-01-06", l: 54, c: "Analyse des traits de compatibilité par signes zodiacaux.", cm: 2, commentsList: [] },
            ]
          : language === "pt"
            ? [
                { id: 1, t: "Fortuna de Tarot", a: "Admin", d: "2025-01-12", l: 142, c: "A fortuna de tarot de hoje está disponível. Verifique a cada manhã!", cm: 8, commentsList: [] },
                { id: 2, t: "Análise Saju", a: "Rei da Sorte", d: "2025-01-11", l: 98, c: "Aprenda como fazer análise de saju precisa.", cm: 5, commentsList: [] },
                { id: 3, t: "Compatibilidade Básica", a: "Mestre do Amor", d: "2025-01-10", l: 215, c: "Guia completo para verificar a compatibilidade romântica!", cm: 12, commentsList: [] },
                { id: 4, t: "Fortuna de Hoje", a: "Admin", d: "2025-01-09", l: 77, c: "Atualização de fortuna para 9 de janeiro.", cm: 3, commentsList: [] },
                { id: 5, t: "Tarot do Amor", a: "Amante de Tarot", d: "2025-01-08", l: 66, c: "Conselhos de tarot para quem busca amor.", cm: 7, commentsList: [] },
                { id: 6, t: "Sorte de Riqueza", a: "Entusiasta de Saju", d: "2025-01-07", l: 120, c: "Vamos explorar como melhorar sua sorte de riqueza.", cm: 6, commentsList: [] },
                { id: 7, t: "Traços de Compatibilidade", a: "Especialista em Pares", d: "2025-01-06", l: 54, c: "Análise de traços de compatibilidade por signos do zodíaco.", cm: 2, commentsList: [] },
              ]
            : language === "hi"
              ? [
                  { id: 1, t: "टैरो भाग्य", a: "व्यवस्थापक", d: "2025-01-12", l: 142, c: "आज का टैरो भाग्य अब उपलब्ध है। हर सुबह जांचें!", cm: 8, commentsList: [] },
                  { id: 2, t: "पूर्वी ज्योतिष विश्लेषण", a: "भाग्य राजा", d: "2025-01-11", l: 98, c: "सटीक ज्योतिष विश्लेषण कैसे करें सीखें।", cm: 5, commentsList: [] },
                  { id: 3, t: "संगतता बेसिक्स", a: "प्रेम गुरु", d: "2025-01-10", l: 215, c: "प्रेम संगतता की जांच के लिए संपूर्ण गाइड!", cm: 12, commentsList: [] },
                  { id: 4, t: "आज का भाग्य", a: "व्यवस्थापक", d: "2025-01-09", l: 77, c: "9 जनवरी के लिए भाग्य अपडेट।", cm: 3, commentsList: [] },
                  { id: 5, t: "प्रेम टैरो", a: "टैरो प्रेमी", d: "2025-01-08", l: 66, c: "प्रेम की तलाश करने वालों के लिए टैरो सलाह।", cm: 7, commentsList: [] },
                  { id: 6, t: "धन भाग्य", a: "ज्योतिष उत्साही", d: "2025-01-07", l: 120, c: "अपने धन भाग्य को बेहतर बनाने के तरीके जानें।", cm: 6, commentsList: [] },
                  { id: 7, t: "संगतता विशेषताएं", a: "मिलान विशेषज्ञ", d: "2025-01-06", l: 54, c: "राशि चक्र के संकेतों द्वारा संगतता विशेषताओं का विश्लेषण।", cm: 2, commentsList: [] },
                ]
              : [
                  { id: 1, t: "Tarot Fortune", a: "Admin", d: "2025-01-12", l: 142, c: "Today's tarot fortune is now available. Check it every morning!", cm: 8, commentsList: [] },
                  { id: 2, t: "Saju Analysis", a: "FortuneKing", d: "2025-01-11", l: 98, c: "Learn how to do accurate saju analysis.", cm: 5, commentsList: [] },
                  { id: 3, t: "Compatibility Basics", a: "LoveMaster", d: "2025-01-10", l: 215, c: "Complete guide to checking romantic compatibility!", cm: 12, commentsList: [] },
                  { id: 4, t: "Today's Fortune", a: "Admin", d: "2025-01-09", l: 77, c: "Fortune update for January 9.", cm: 3, commentsList: [] },
                  { id: 5, t: "Love Tarot", a: "TarotLover", d: "2025-01-08", l: 66, c: "Tarot advice for those seeking love.", cm: 7, commentsList: [] },
                  { id: 6, t: "Wealth Luck", a: "SajuGeek", d: "2025-01-07", l: 120, c: "Let's explore how to improve your wealth luck.", cm: 6, commentsList: [] },
                  { id: 7, t: "Compatibility Traits", a: "MatchExpert", d: "2025-01-06", l: 54, c: "Analyzing compatibility traits by zodiac signs.", cm: 2, commentsList: [] },
                ];

  const [postList, setPostList] = useState<Post[]>([]);
  const [sortTab, setSortTab] = useState<"latest" | "popular">("latest");
  const [currentTab, setCurrentTab] = useState<"list" | "write_post" | "post_detail">("list");
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [likedPosts, setLikedPosts] = useState<Record<number, boolean>>({});
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentPage, setCommentPage] = useState(1);

  // localStorage에서 게시글 로드 및 초기화
  useEffect(() => {
    try {
      const savedPosts = localStorage.getItem("communityPosts");
      if (savedPosts) {
        setPostList(JSON.parse(savedPosts));
      } else {
        // 첫 로드 시 기본 게시글 설정
        setPostList(defaultPosts);
        localStorage.setItem("communityPosts", JSON.stringify(defaultPosts));
      }
    } catch (error) {
      console.error("[v0] Failed to load community posts from localStorage:", error);
      setPostList(defaultPosts);
    }
  }, []);

  // 번역 데이터
  const translations = {
    ko: {
      title: "커뮤니티",
      latest: "최신",
      popular: "인기",
      writeButton: "+ 글쓰기",
      postTitle: "제목",
      postContent: "내용",
      submit: "등록",
      cancel: "취소",
      titlePlaceholder: "제목을 입력해주세요",
      contentPlaceholder: "내용을 입력해주세요",
      titleRequired: "제목을 입력해주세요.",
      submitted: "등록 완료",
      noPosts: "작성된 글이 없습니다.",
      author: "작성자",
      date: "작성일",
      likes: "좋아요",
      comments: "댓글",
      alreadyLiked: "이미 좋아요했습니다",
      backButton: "← 뒤로가기",
      summary: "한줄 요약",
      addComment: "💬 댓글 작성",
      commentPlaceholder: "댓글을 입력해주세요",
      previous: "[이전]",
      next: "[다음]",
      noComments: "아직 댓글이 없습니다.",
    },
    en: {
      title: "Community",
      latest: "Latest",
      popular: "Popular",
      writeButton: "+ Write",
      postTitle: "Title",
      postContent: "Content",
      submit: "Submit",
      cancel: "Cancel",
      titlePlaceholder: "Enter title",
      contentPlaceholder: "Enter content",
      titleRequired: "Please enter a title.",
      submitted: "Post submitted successfully.",
      noPosts: "No posts yet.",
      author: "Author",
      date: "Date",
      likes: "Likes",
      comments: "Comments",
      alreadyLiked: "Already liked",
      backButton: "← Back",
      summary: "Summary",
      addComment: "💬 Add Comment",
      commentPlaceholder: "Enter comment",
      previous: "[Previous]",
      next: "[Next]",
      noComments: "No comments yet.",
      writePost: "Write Post",
      completeLike: "Liked",
    },
    ja: {
      title: "コミュニティ",
      latest: "最新",
      popular: "人気",
      writeButton: "+ 投稿",
      postTitle: "タイトル",
      postContent: "内容",
      submit: "登録",
      cancel: "キャンセル",
      titlePlaceholder: "タイトルを入力してください",
      contentPlaceholder: "内容を入力してください",
      titleRequired: "タイトルを入力してください。",
      submitted: "投稿が完了しました。",
      noPosts: "投稿がありません。",
      author: "作成者",
      date: "作成日",
      likes: "いいね",
      comments: "コメント",
      alreadyLiked: "すでにいいねしました",
      backButton: "← 戻る",
      summary: "要約",
      addComment: "💬 コメント作成",
      commentPlaceholder: "コメントを入力してください",
      previous: "[前へ]",
      next: "[次へ]",
      noComments: "まだコメントがありません。",
      writePost: "投稿作成",
      completeLike: "いいね済み",
    },
    zh: {
      title: "社区",
      latest: "最新",
      popular: "热门",
      writeButton: "+ 发布",
      postTitle: "标题",
      postContent: "内容",
      submit: "提交",
      cancel: "取消",
      titlePlaceholder: "请输入标题",
      contentPlaceholder: "请输入内容",
      titleRequired: "请输入标题。",
      submitted: "帖子发布成功。",
      noPosts: "暂无帖子。",
      author: "作者",
      date: "发布日期",
      likes: "点赞",
      comments: "评论",
      alreadyLiked: "已点赞",
      backButton: "← 返回",
      summary: "摘要",
      addComment: "💬 添加评论",
      commentPlaceholder: "输入评论",
      previous: "[上一页]",
      next: "[下一页]",
      noComments: "暂无评论。",
      writePost: "发布帖子",
      completeLike: "已点赞",
    },
    es: {
      title: "Comunidad",
      latest: "Más reciente",
      popular: "Popular",
      writeButton: "+ Escribir",
      postTitle: "Título",
      postContent: "Contenido",
      submit: "Enviar",
      cancel: "Cancelar",
      titlePlaceholder: "Ingresa el título",
      contentPlaceholder: "Ingresa el contenido",
      titleRequired: "Por favor ingresa un título.",
      submitted: "La publicación se envió exitosamente.",
      noPosts: "Sin publicaciones aún.",
      author: "Autor",
      date: "Fecha",
      likes: "Likes",
      comments: "Comentarios",
      alreadyLiked: "Ya le diste like",
      backButton: "← Atrás",
      summary: "Resumen",
      addComment: "💬 Agregar comentario",
      commentPlaceholder: "Ingresa comentario",
      previous: "[Anterior]",
      next: "[Siguiente]",
      noComments: "Sin comentarios aún.",
      writePost: "Escribir publicación",
      completeLike: "Con like",
    },
    fr: {
      title: "Communauté",
      latest: "Récent",
      popular: "Populaire",
      writeButton: "+ Écrire",
      postTitle: "Titre",
      postContent: "Contenu",
      submit: "Soumettre",
      cancel: "Annuler",
      titlePlaceholder: "Entrez le titre",
      contentPlaceholder: "Entrez le contenu",
      titleRequired: "Veuillez entrer un titre.",
      submitted: "La publication a été soumise avec succès.",
      noPosts: "Pas encore de publications.",
      author: "Auteur",
      date: "Date",
      likes: "J'aime",
      comments: "Commentaires",
      alreadyLiked: "Déjà aimé",
      backButton: "← Retour",
      summary: "Résumé",
      addComment: "💬 Ajouter un commentaire",
      commentPlaceholder: "Entrez un commentaire",
      previous: "[Précédent]",
      next: "[Suivant]",
      noComments: "Pas encore de commentaires.",
      writePost: "Écrire une publication",
      completeLike: "Aimé",
    },
    pt: {
      title: "Comunidade",
      latest: "Mais recente",
      popular: "Popular",
      writeButton: "+ Escrever",
      postTitle: "Título",
      postContent: "Conteúdo",
      submit: "Enviar",
      cancel: "Cancelar",
      titlePlaceholder: "Digite o título",
      contentPlaceholder: "Digite o conteúdo",
      titleRequired: "Por favor, digite um título.",
      submitted: "A postagem foi enviada com sucesso.",
      noPosts: "Nenhuma postagem ainda.",
      author: "Autor",
      date: "Data",
      likes: "Curtir",
      comments: "Comentários",
      alreadyLiked: "Já curtiu",
      backButton: "← Voltar",
      summary: "Resumo",
      addComment: "💬 Adicionar comentário",
      commentPlaceholder: "Digite um comentário",
      previous: "[Anterior]",
      next: "[Próximo]",
      noComments: "Nenhum comentário ainda.",
      writePost: "Escrever postagem",
      completeLike: "Curtido",
    },
    hi: {
      title: "समुदाय",
      latest: "नवीनतम",
      popular: "लोकप्रिय",
      writeButton: "+ लिखें",
      postTitle: "शीर्षक",
      postContent: "सामग्री",
      submit: "सबमिट करें",
      cancel: "रद्द करें",
      titlePlaceholder: "शीर्षक दर्ज करें",
      contentPlaceholder: "सामग्री दर्ज करें",
      titleRequired: "कृपया एक शीर्षक दर्ज करें।",
      submitted: "पोस्ट सफलतापूर्वक सबमिट की गई।",
      noPosts: "अभी तक कोई पोस्ट नहीं।",
      author: "लेखक",
      date: "तारीख",
      likes: "पसंद",
      comments: "टिप्पणियां",
      alreadyLiked: "पहले से पसंद किया गया",
      backButton: "← वापस",
      summary: "सारांश",
      addComment: "💬 टिप्पणी जोड़ें",
      commentPlaceholder: "टिप्पणी दर्ज करें",
      previous: "[पिछला]",
      next: "[अगला]",
      noComments: "अभी तक कोई टिप्पणी नहीं।",
      writePost: "पोस्ट लिखें",
      completeLike: "पसंद किया गया",
    },
    vi: {
      title: "Cộng Đồng",
      latest: "Mới Nhất",
      popular: "Phổ Biến",
      writeButton: "+ Viết",
      postTitle: "Tiêu Đề",
      postContent: "Nội Dung",
      submit: "Gửi",
      cancel: "Hủy",
      titlePlaceholder: "Nhập tiêu đề",
      contentPlaceholder: "Nhập nội dung",
      titleRequired: "Vui lòng nhập tiêu đề.",
      submitted: "Bài viết đã được gửi thành công.",
      noPosts: "Chưa có bài viết.",
      author: "Tác Giả",
      date: "Ngày",
      likes: "Thích",
      comments: "Bình Luận",
      alreadyLiked: "Đã thích",
      backButton: "← Quay Lại",
      summary: "Tóm Tắt",
      addComment: "💬 Thêm Bình Luận",
      commentPlaceholder: "Nhập bình luận",
      previous: "[Trước]",
      next: "[Sau]",
      noComments: "Chưa có bình luận.",
      writePost: "Viết Bài",
      completeLike: "Đã Thích",
    },
    th: {
      title: "ชุมชน",
      latest: "ล่าสุด",
      popular: "นิยม",
      writeButton: "+ เขียน",
      postTitle: "ชื่อเรื่อง",
      postContent: "เนื้อหา",
      submit: "ส่ง",
      cancel: "ยกเลิก",
      titlePlaceholder: "กรุณาใส่ชื่อเรื่อง",
      contentPlaceholder: "กรุณาใส่เนื้อหา",
      titleRequired: "กรุณาใส่ชื่อเรื่อง",
      submitted: "โพสต์สำเร็จแล้ว",
      noPosts: "ยังไม่มีโพสต์",
      author: "ผู้เขียน",
      date: "วันที่",
      likes: "ถูกใจ",
      comments: "ความเห็น",
      alreadyLiked: "คุณถูกใจแล้ว",
      backButton: "← ย้อนกลับ",
      summary: "สรุป",
      addComment: "💬 เพิ่มความเห็น",
      commentPlaceholder: "ใส่ความเห็น",
      previous: "[ก่อนหน้า]",
      next: "[ถัดไป]",
      noComments: "ยังไม่มีความเห็น",
      writePost: "เขียนโพสต์",
      completeLike: "ถูกใจแล้ว",
    },
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  // 게시글 열기 (상세 보기)
  const openPost = (id: number) => {
    const post = postList.find((p) => p.id === id);
    if (post) {
      setCurrentPost(post);
      setCurrentTab("post_detail");
    }
  };

  // 상세 페이지에서 뒤로가기
  const backToList = () => {
    setCurrentTab("list");
    setCurrentPost(null);
    setCommentText("");
    setCommentPage(1);
  };

  // 댓글 추가
  const addComment = () => {
    if (!commentText.trim() || !currentPost) return;

    const updatedPostList = postList.map((post) =>
      post.id === currentPost.id
        ? {
            ...post,
            commentsList: [{ t: commentText.trim() }, ...(post.commentsList || [])],
            cm: (post.cm || 0) + 1,
          }
        : post
    );

    setPostList(updatedPostList);

    // 현재 포스트도 업데이트
    setCurrentPost((prev) =>
      prev
        ? {
            ...prev,
            commentsList: [{ t: commentText.trim() }, ...(prev.commentsList || [])],
            cm: (prev.cm || 0) + 1,
          }
        : null
    );

    // localStorage에 저장
    try {
      localStorage.setItem("communityPosts", JSON.stringify(updatedPostList));
    } catch (error) {
      console.error("[v0] Failed to save comment to localStorage:", error);
    }

    setCommentText("");
    setCommentPage(1);
  };

  // 댓글 페이지 이동
  const nextCommentPage = () => {
    if (currentPost?.commentsList && commentPage * 10 < currentPost.commentsList.length) {
      setCommentPage(commentPage + 1);
    }
  };

  const prevCommentPage = () => {
    if (commentPage > 1) {
      setCommentPage(commentPage - 1);
    }
  };

  // 좋아요 기능 (상세 페이지에서만 사용)
  const likePost = () => {
    if (!currentPost) return;
    
    const updatedPostList = postList.map((post) =>
      post.id === currentPost.id ? { ...post, l: post.l + 1 } : post
    );

    setPostList(updatedPostList);

    setCurrentPost((prev) =>
      prev ? { ...prev, l: prev.l + 1 } : null
    );

    // localStorage에 저장
    try {
      localStorage.setItem("communityPosts", JSON.stringify(updatedPostList));
    } catch (error) {
      console.error("[v0] Failed to save like to localStorage:", error);
    }

    setLikedPosts((prev) => ({
      ...prev,
      [currentPost.id]: true,
    }));
  };

  // 정렬된 게시글 목록
  const sortedPosts = sortTab === "latest"
    ? [...postList].sort((a, b) => new Date(b.d).getTime() - new Date(a.d).getTime())
    : [...postList].sort((a, b) => b.l - a.l);

  // 글쓰기 화면으로 이동
  const goWrite = () => {
    setCurrentTab("write_post");
  };

  // 글 등록 기능
  const submitPost = () => {
    if (!title.trim()) {
      alert(t.titleRequired);
      return;
    }

    const newPost: Post = {
      id: Date.now(),
      t: title.trim(),
      a: userNickname || (language === "ja" ? "匿名" : language === "ko" ? "익명" : language === "zh" ? "匿名" : language === "es" ? "Anónimo" : language === "fr" ? "Anonyme" : language === "de" ? "Anonym" : language === "pt" ? "Anônimo" : language === "hi" ? "गुमनाम" : "Anonymous"),
      d: new Date().toISOString().slice(0, 10),
      l: 0,
      c: content.trim(),
      cm: 0,
      commentsList: [],
    };

    const updatedPostList = [newPost, ...postList];
    setPostList(updatedPostList);
    
    // localStorage에 저장
    try {
      localStorage.setItem("communityPosts", JSON.stringify(updatedPostList));
    } catch (error) {
      console.error("[v0] Failed to save post to localStorage:", error);
    }
    
    setTitle("");
    setContent("");
    setCurrentTab("list");
    alert(t.submitted);
  };



  return (
    <div className="space-y-4" style={{ background: 'linear-gradient(180deg, #f3e5f5, #ffffff)', minHeight: '100vh', padding: '20px', borderRadius: '16px' }}>
      {/* 상세 페이지 */}
      {currentTab === "post_detail" && currentPost && (
        <div className="space-y-4">
          {/* 뒤로가기 버튼 */}
          <Button
            onClick={backToList}
            variant="outline"
            className="h-9 px-4 text-sm font-semibold rounded-lg border-gray-300 text-gray-700 hover:bg-gray-100"
          >
            {t.backButton}
          </Button>

          <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
            {/* 제목 */}
            <h3 className="text-xl font-bold text-gray-900 mb-6">📌 {currentPost.t}</h3>

            {/* 메타 정보 */}
            <div className="flex items-center justify-between text-xs text-gray-600 pb-4 border-b border-gray-100">
              <div className="flex gap-4">
                <span>👤 {currentPost.a}</span>
                <span>📅 {currentPost.d}</span>
              </div>
              <span className="text-red-600 font-semibold">❤️ {currentPost.l}</span>
            </div>

            {/* 좋아요 버튼 (댓글 위 위치) */}
            <div className="mt-4 mb-6">
              <Button
                onClick={likePost}
                disabled={likedPosts[currentPost.id]}
                className={`w-full h-10 rounded-lg font-semibold transition-all ${
                  likedPosts[currentPost.id]
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-red-500 hover:bg-red-600 text-white"
                }`}
              >
                {likedPosts[currentPost.id] ? `✓ ${t.completeLike}` : `👍 ${t.likes} ${currentPost.l}`}
              </Button>
            </div>
          </div>

          {/* 댓글 섹션 */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
            {/* 댓글 입력 폼 */}
            <div className="mb-6 pb-6 border-b border-gray-100">
              <label className="text-sm font-semibold text-gray-700 block mb-2">{t.addComment}</label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder={t.commentPlaceholder}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 h-10 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                />
                <Button
                  onClick={addComment}
                  className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg h-10 px-4 font-semibold"
                >
                  {t.submit}
                </Button>
              </div>
            </div>

            {/* 댓글 목록 */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-gray-900">📜 {t.comments}</h4>
              {!currentPost.commentsList || currentPost.commentsList.length === 0 ? (
                <p className="text-xs text-gray-500">{t.noComments}</p>
              ) : (
                <>
                  {(() => {
                    let comments = currentPost.commentsList || [];
                    if (comments.length > 100) {
                      comments = comments.slice(0, 100);
                    }
                    const view = comments.slice((commentPage - 1) * 10, commentPage * 10);
                    return view.map((comment, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700 border border-gray-200">
                        - {comment.t}
                      </div>
                    ));
                  })()}

                  {/* 댓글 페이지 네비게이션 */}
                  {currentPost.commentsList && currentPost.commentsList.length > 10 && (
                    <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 justify-center">
                      <Button
                        onClick={prevCommentPage}
                        disabled={commentPage === 1}
                        variant="outline"
                        className="h-8 text-xs rounded-lg px-3"
                      >
                        {t.previous}
                      </Button>
                      <span className="flex items-center justify-center text-xs text-gray-600 px-3 min-w-12">
                        {commentPage} / {Math.ceil((currentPost.commentsList.length > 100 ? 100 : currentPost.commentsList.length) / 10)}
                      </span>
                      <Button
                        onClick={nextCommentPage}
                        disabled={commentPage * 10 >= (currentPost.commentsList.length > 100 ? 100 : currentPost.commentsList.length)}
                        variant="outline"
                        className="h-8 text-xs rounded-lg px-3"
                      >
                        {t.next}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 목록 & 글쓰기 화면 */}
      {currentTab !== "post_detail" && (
        <>
          {/* 헤더 + 글쓰기 버튼 */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-purple-900">{t.title}</h2>
            <Button
              onClick={goWrite}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg h-9 px-4 text-sm font-semibold"
            >
              {t.writeButton}
            </Button>
          </div>

          {/* 글쓰기 화면 */}
          {currentTab === "write_post" && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
              <h3 className="text-lg font-bold text-purple-900 mb-4">{t.writePost}</h3>

              {/* 제목 입력 */}
              <div className="space-y-2 mb-4">
                <label className="text-sm font-semibold text-purple-800">{t.postTitle}</label>
                <Input
                  type="text"
                  placeholder={t.titlePlaceholder}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="h-10 rounded-lg border-2 border-purple-200 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>

              {/* 내용 입력 */}
              <div className="space-y-2 mb-4">
                <label className="text-sm font-semibold text-purple-800">{t.postContent}</label>
                <textarea
                  placeholder={t.contentPlaceholder}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full h-32 p-3 rounded-lg border-2 border-purple-200 focus:border-purple-500 focus:ring-purple-500 resize-none"
                />
              </div>

              {/* 버튼 */}
              <div className="flex gap-2">
                <Button
                  onClick={submitPost}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg h-10 font-semibold hover:from-purple-700 hover:to-pink-600"
                >
                  {t.submit}
                </Button>
                <Button
                  onClick={() => {
                    setTitle("");
                    setContent("");
                    setCurrentTab("list");
                  }}
                  variant="outline"
                  className="flex-1 rounded-lg h-10 font-semibold"
                >
                  {t.cancel}
                </Button>
              </div>
            </div>
          )}

          {/* 목록 화면 */}
          {currentTab === "list" && (
            <div className="space-y-3">
              {/* 탭 버튼 */}
              <div className="flex gap-2 mb-4">
                <Button
                  onClick={() => setSortTab("latest")}
                  variant={sortTab === "latest" ? "default" : "outline"}
                  className={`flex-1 h-9 rounded-lg font-semibold transition-all ${
                    sortTab === "latest"
                      ? "bg-purple-600 text-white hover:bg-purple-700"
                      : "bg-white text-purple-600 border border-purple-300 hover:bg-purple-50"
                  }`}
                >
                  {t.latest}
                </Button>
                <Button
                  onClick={() => setSortTab("popular")}
                  variant={sortTab === "popular" ? "default" : "outline"}
                  className={`flex-1 h-9 rounded-lg font-semibold transition-all ${
                    sortTab === "popular"
                      ? "bg-purple-600 text-white hover:bg-purple-700"
                      : "bg-white text-purple-600 border border-purple-300 hover:bg-purple-50"
                  }`}
                >
                  {t.popular}
                </Button>
              </div>

              {sortedPosts.length === 0 ? (
                <div className="bg-gray-50 rounded-2xl p-8 text-center border border-gray-200">
                  <p className="text-gray-500 text-sm">{t.noPosts}</p>
                </div>
              ) : (
                sortedPosts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-2xl p-4 border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
                    style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
                    onClick={() => openPost(post.id)}
                  >
                    {/* 제목 */}
                    <h4 className="text-base font-bold text-gray-900 mb-2 line-clamp-2">{post.t}</h4>

                    {/* 작성자, 날짜, 좋아요 수 */}
                    <div className="flex items-center justify-between text-xs text-gray-600 pb-3 border-b border-gray-100">
                      <div className="flex gap-3">
                        <span>{t.author}: {post.a}</span>
                        <span>{t.date}: {post.d}</span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-red-600 font-semibold">❤️ {post.l}</span>
                        <span className="text-blue-600 font-semibold">💬 {post.cm || 0}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
