"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { Header } from "@/components/test/header";

const QUESTIONS = [
  { question: "처음 모임에 가면?", pair: "E/I", options: [{ label: "먼저 말 걸고 분위기 주도", value: "E" }, { label: "분위기를 살펴보고 천천히 참여", value: "I" }] },
  { question: "여행 계획을 세울 때?", pair: "S/N", options: [{ label: "구체적인 일정과 숙소 예약 먼저", value: "S" }, { label: "가능한 곳들을 생각하고 즉흥적으로", value: "N" }] },
  { question: "친구가 고민을 꺼낼 때?", pair: "T/F", options: [{ label: "구체적인 해결책을 제시", value: "T" }, { label: "먼저 공감하고 충분히 들어주기", value: "F" }] },
  { question: "주말을 보내는 방식은?", pair: "J/P", options: [{ label: "하고 싶은 일 계획 짜서 실행", value: "J" }, { label: "그때그때 하고 싶은 것 하기", value: "P" }] },
  { question: "새로운 프로젝트가 주어졌을 때?", pair: "E/I", options: [{ label: "팀원들과 함께 브레인스토밍하며 추진", value: "E" }, { label: "혼자 생각을 정리한 후 계획 수립", value: "I" }] },
  { question: "문제를 분석할 때 방식은?", pair: "S/N", options: [{ label: "현재의 사실과 구체적인 데이터 중시", value: "S" }, { label: "본질과 미래 가능성에 집중", value: "N" }] },
  { question: "다른 의견이 충돌할 때?", pair: "T/F", options: [{ label: "누가 맞는지 논리적으로 따져봄", value: "T" }, { label: "관계 유지를 하며 상대의 감정 고려", value: "F" }] },
  { question: "일할 때 마감 시간 임박하면?", pair: "J/P", options: [{ label: "미리미리 완성하려고 노력", value: "J" }, { label: "마지막에 집중력 발휘해서 해결", value: "P" }] },
  { question: "에너지가 필요할 때 주로 하는 것은?", pair: "E/I", options: [{ label: "사람들과 시간을 보내며 충전", value: "E" }, { label: "혼자만의 시간을 가지며 충전", value: "I" }] },
  { question: "새로운 정보를 학습할 때?", pair: "S/N", options: [{ label: "단계별로 차근차근 배우기", value: "S" }, { label: "전체 맥락을 먼저 파악한 후 배우기", value: "N" }] },
  { question: "결정을 내릴 때 무엇을 우선시하나요?", pair: "T/F", options: [{ label: "객관적인 기준과 효율성", value: "T" }, { label: "자신의 가치관과 주변 사람들의 영향", value: "F" }] },
  { question: "일정이 변경되면 어떻게 느껴지나요?", pair: "J/P", options: [{ label: "불편하고 다시 정리가 필요함", value: "J" }, { label: "새로운 가능성으로 설렘", value: "P" }] },
  { question: "중요한 회의에서 주로 역할은?", pair: "E/I", options: [{ label: "의견을 적극적으로 제시하는 편", value: "E" }, { label: "충분히 생각한 후 필요할 때 말하는 편", value: "I" }] },
  { question: "일 처리 방식으로 가장 가까운 것은?", pair: "S/N", options: [{ label: "정해진 프로세스를 따르기", value: "S" }, { label: "더 나은 방법이 없을까 항상 탐색", value: "N" }] },
  { question: "타인의 실수를 목격했을 때?", pair: "T/F", options: [{ label: "지적하고 개선하도록 유도", value: "T" }, { label: "조심스럽게 상황을 고려해서 말하기", value: "F" }] },
  { question: "새로운 환경에 적응할 때?", pair: "J/P", options: [{ label: "규칙과 질서를 빨리 파악하려 함", value: "J" }, { label: "자유로운 분위기를 원함", value: "P" }] },
];

const QUESTIONS_EN = [
  { question: "When you go to meet someone new?", pair: "E/I", options: [{ label: "Start a conversation and lead the mood", value: "E" }, { label: "Observe the atmosphere and participate slowly", value: "I" }] },
  { question: "When planning a trip?", pair: "S/N", options: [{ label: "Book specific schedules and accommodations first", value: "S" }, { label: "Think of possible places and go spontaneously", value: "N" }] },
  { question: "When a friend shares a concern?", pair: "T/F", options: [{ label: "Provide concrete solutions", value: "T" }, { label: "Empathize first and listen fully", value: "F" }] },
  { question: "How do you spend your weekends?", pair: "J/P", options: [{ label: "Plan what you want to do and execute it", value: "J" }, { label: "Do what you want in the moment", value: "P" }] },
  { question: "When given a new project?", pair: "E/I", options: [{ label: "Brainstorm with team members", value: "E" }, { label: "Organize thoughts alone then create a plan", value: "I" }] },
  { question: "When analyzing a problem?", pair: "S/N", options: [{ label: "Focus on current facts and concrete data", value: "S" }, { label: "Concentrate on essence and future possibilities", value: "N" }] },
  { question: "When opinions conflict?", pair: "T/F", options: [{ label: "Logically determine who is right", value: "T" }, { label: "Maintain relationship and consider feelings", value: "F" }] },
  { question: "When a deadline approaches at work?", pair: "J/P", options: [{ label: "Try to complete it early", value: "J" }, { label: "Focus hard at the last moment to resolve it", value: "P" }] },
  { question: "When you need energy?", pair: "E/I", options: [{ label: "Recharge by spending time with people", value: "E" }, { label: "Recharge by having alone time", value: "I" }] },
  { question: "When learning new information?", pair: "S/N", options: [{ label: "Learn step by step gradually", value: "S" }, { label: "Understand the big picture first then learn", value: "N" }] },
  { question: "When making decisions, what do you prioritize?", pair: "T/F", options: [{ label: "Objective criteria and efficiency", value: "T" }, { label: "Your values and influence of people around you", value: "F" }] },
  { question: "When plans change, how do you feel?", pair: "J/P", options: [{ label: "Uncomfortable and need to reorganize", value: "J" }, { label: "Excited about new possibilities", value: "P" }] },
  { question: "In an important meeting, what is your usual role?", pair: "E/I", options: [{ label: "Actively present opinions", value: "E" }, { label: "Think enough then speak when needed", value: "I" }] },
  { question: "In terms of work style, what is closest?", pair: "S/N", options: [{ label: "Follow established processes", value: "S" }, { label: "Always explore if there is a better way", value: "N" }] },
  { question: "When you witness someone else's mistake?", pair: "T/F", options: [{ label: "Point it out and guide improvement", value: "T" }, { label: "Speak carefully considering the situation", value: "F" }] },
  { question: "When adapting to a new environment?", pair: "J/P", options: [{ label: "Try to quickly grasp the rules and order", value: "J" }, { label: "Want a free atmosphere", value: "P" }] },
];

const QUESTIONS_JA = [
  { question: "新しい人に会うときは?", pair: "E/I", options: [{ label: "最初に話しかけ、雰囲気をリード", value: "E" }, { label: "雰囲気を観察し、ゆっくり参加", value: "I" }] },
  { question: "旅行の計画を立てるとき?", pair: "S/N", options: [{ label: "具体的な日程と宿泊先を先に予約", value: "S" }, { label: "可能な場所を考え、即興で行く", value: "N" }] },
  { question: "友人が悩みを相談するとき?", pair: "T/F", options: [{ label: "具体的な解決策を提示", value: "T" }, { label: "まず共感し、十分に聞く", value: "F" }] },
  { question: "週末の過ごし方は?", pair: "J/P", options: [{ label: "したいことを計画して実行", value: "J" }, { label: "その時々にしたいことをする", value: "P" }] },
  { question: "新しいプロジェクトが与えられたら?", pair: "E/I", options: [{ label: "チームメンバーとブレインストーミング", value: "E" }, { label: "一人で考えを整理してから計画立案", value: "I" }] },
  { question: "問題を分析するとき?", pair: "S/N", options: [{ label: "現在の事実と具体的データに焦点", value: "S" }, { label: "本質と未来の可能性に集中", value: "N" }] },
  { question: "意見が対立するとき?", pair: "T/F", options: [{ label: "論理的に誰が正しいか判断", value: "T" }, { label: "関係を保ちながら感情を考慮", value: "F" }] },
  { question: "仕事で期限が迫ったら?", pair: "J/P", options: [{ label: "早めに完成させようと努力", value: "J" }, { label: "最後に集中力を発揮して解決", value: "P" }] },
  { question: "エネルギーが必要な時は?", pair: "E/I", options: [{ label: "人と過ごす時間で充電", value: "E" }, { label: "一人の時間を過ごして充電", value: "I" }] },
  { question: "新しい情報を学ぶとき?", pair: "S/N", options: [{ label: "段階的にゆっくり学ぶ", value: "S" }, { label: "全体像を先に理解してから学ぶ", value: "N" }] },
  { question: "意思決定するとき、何を優先しますか?", pair: "T/F", options: [{ label: "客観的な基準と効率性", value: "T" }, { label: "自分の価値観と周囲の影響", value: "F" }] },
  { question: "予定が変わると、どう感じますか?", pair: "J/P", options: [{ label: "不快で再度整理が必要", value: "J" }, { label: "新しい可能性でワクワク", value: "P" }] },
  { question: "重要な会議での自分の役割は?", pair: "E/I", options: [{ label: "積極的に意見を提示", value: "E" }, { label: "十分に考えてから必要な時に話す", value: "I" }] },
  { question: "仕事のやり方として最も近いのは?", pair: "S/N", options: [{ label: "確立されたプロセスに従う", value: "S" }, { label: "常により良い方法がないか探索", value: "N" }] },
  { question: "他人の間違いを目撃したら?", pair: "T/F", options: [{ label: "指摘して改善を促す", value: "T" }, { label: "状況を考慮して慎重に話す", value: "F" }] },
  { question: "新しい環境に適応するとき?", pair: "J/P", options: [{ label: "ルールと秩序をすぐに把握しようとする", value: "J" }, { label: "自由な雰囲気を求める", value: "P" }] },
];

const QUESTIONS_ZH = [
  { question: "当你第一次见到某人时?", pair: "E/I", options: [{ label: "主动开始谈话并主导气氛", value: "E" }, { label: "观察气氛然后慢慢参与", value: "I" }] },
  { question: "在制定旅行计划时?", pair: "S/N", options: [{ label: "先预定具体的日程和住宿", value: "S" }, { label: "考虑可能的地方然后即兴前往", value: "N" }] },
  { question: "当朋友向你倾诉烦恼时?", pair: "T/F", options: [{ label: "提供具体的解决方案", value: "T" }, { label: "首先表示共鸣并充分倾听", value: "F" }] },
  { question: "你通常如何度过周末?", pair: "J/P", options: [{ label: "计划好想做的事情然后执行", value: "J" }, { label: "随时做想做的事情", value: "P" }] },
  { question: "当你被分配一个新项目时?", pair: "E/I", options: [{ label: "与团队成员一起进行头脑风暴", value: "E" }, { label: "一个人整理思路然后制定计划", value: "I" }] },
  { question: "在分析问题时?", pair: "S/N", options: [{ label: "关注现有事实和具体数据", value: "S" }, { label: "专注于本质和未来的可能性", value: "N" }] },
  { question: "当意见发生冲突时?", pair: "T/F", options: [{ label: "从逻辑上判断谁是对的", value: "T" }, { label: "维持关系同时考虑对方的感受", value: "F" }] },
  { question: "当工作的截止日期即将到来时?", pair: "J/P", options: [{ label: "努力尽早完成", value: "J" }, { label: "在最后时刻集中精力解决", value: "P" }] },
  { question: "当你需要能量时通常会?", pair: "E/I", options: [{ label: "通过与他人相处来充电", value: "E" }, { label: "通过独处时间来充电", value: "I" }] },
  { question: "当学习新信息时?", pair: "S/N", options: [{ label: "一步步逐渐学习", value: "S" }, { label: "先理解整体框架然后学习", value: "N" }] },
  { question: "在做决定时你会优先考虑什么?", pair: "T/F", options: [{ label: "客观标准和效率", value: "T" }, { label: "自己的价值观和周围人的影响", value: "F" }] },
  { question: "当计划改变时你会感到?", pair: "J/P", options: [{ label: "不舒适需要重新整理", value: "J" }, { label: "对新的可能性感到兴奋", value: "P" }] },
  { question: "在重要会议中你通常的角色是?", pair: "E/I", options: [{ label: "积极表达观点", value: "E" }, { label: "充分思考后在必要时说话", value: "I" }] },
  { question: "在工作方式上最接近你的是?", pair: "S/N", options: [{ label: "遵循既定的流程", value: "S" }, { label: "总是探索是否有更好的方法", value: "N" }] },
  { question: "当你目睹他人的错误时?", pair: "T/F", options: [{ label: "指出并促进改进", value: "T" }, { label: "谨慎地考虑情况后再说", value: "F" }] },
  { question: "当适应新环境时?", pair: "J/P", options: [{ label: "试图快速理解规则和秩序", value: "J" }, { label: "想要自由的气氛", value: "P" }] },
];

const QUESTIONS_ES = [
  { question: "¿Cuando conoces a alguien nuevo?", pair: "E/I", options: [{ label: "Inicias conversación y liderizas el ambiente", value: "E" }, { label: "Observas el ambiente y participas poco a poco", value: "I" }] },
  { question: "¿Cuando planificas un viaje?", pair: "S/N", options: [{ label: "Reservas itinerario específico y alojamiento primero", value: "S" }, { label: "Piensas en lugares posibles y vas espontáneamente", value: "N" }] },
  { question: "¿Cuando un amigo comparte una preocupación?", pair: "T/F", options: [{ label: "Proporcionas soluciones concretas", value: "T" }, { label: "Primero empatizas y escuchas completamente", value: "F" }] },
  { question: "¿Como pasas tus fines de semana?", pair: "J/P", options: [{ label: "Planificas lo que quieres hacer y lo ejecutas", value: "J" }, { label: "Haces lo que quieres en el momento", value: "P" }] },
  { question: "¿Cuando asignan nuevo proyecto?", pair: "E/I", options: [{ label: "Haces lluvia de ideas con compañeros de equipo", value: "E" }, { label: "Organizas tus pensamientos solo y luego planificas", value: "I" }] },
  { question: "¿Cuando analizas un problema?", pair: "S/N", options: [{ label: "Te enfocas en hechos actuales y datos concretos", value: "S" }, { label: "Te concentras en esencia y posibilidades futuras", value: "N" }] },
  { question: "¿Cuando las opiniones entran en conflicto?", pair: "T/F", options: [{ label: "Determinas lógicamente quien tiene razón", value: "T" }, { label: "Mantienes la relación considerando sentimientos", value: "F" }] },
  { question: "¿Cuando se acerca la fecha límite del trabajo?", pair: "J/P", options: [{ label: "Intentas terminar temprano", value: "J" }, { label: "Te concentras intensamente en el último momento", value: "P" }] },
  { question: "¿Cuando necesitas energía?", pair: "E/I", options: [{ label: "Te recargas pasando tiempo con personas", value: "E" }, { label: "Te recargas con tiempo a solas", value: "I" }] },
  { question: "¿Cuando aprendes información nueva?", pair: "S/N", options: [{ label: "Aprendes gradualmente paso a paso", value: "S" }, { label: "Entiendes el panorama general primero y luego aprendes", value: "N" }] },
  { question: "¿Cuando tomas decisiones, qué priorizas?", pair: "T/F", options: [{ label: "Criterios objetivos y eficiencia", value: "T" }, { label: "Tus valores e influencia de personas cercanas", value: "F" }] },
  { question: "¿Cuando cambian los planes?", pair: "J/P", options: [{ label: "Te sientes incómodo y necesitas reorganizar", value: "J" }, { label: "Te emociona las nuevas posibilidades", value: "P" }] },
  { question: "¿En una reunión importante, tu papel usualmente es?", pair: "E/I", options: [{ label: "Expresas activamente opiniones", value: "E" }, { label: "Piensas completamente y hablas cuando es necesario", value: "I" }] },
  { question: "¿En terminos de estilo de trabajo, lo más cercano es?", pair: "S/N", options: [{ label: "Seguir procesos establecidos", value: "S" }, { label: "Explorar si hay un camino mejor", value: "N" }] },
  { question: "¿Cuando presencias error de alguien?", pair: "T/F", options: [{ label: "Lo señalas y guías mejora", value: "T" }, { label: "Lo dices cuidadosamente considerando la situación", value: "F" }] },
  { question: "¿Cuando te adaptas a nuevo ambiente?", pair: "J/P", options: [{ label: "Intentas entender rápidamente reglas y orden", value: "J" }, { label: "Buscas una atmósfera más libre", value: "P" }] },
];

const QUESTIONS_FR = [
  { question: "Quand tu rencontres quelqu'un de nouveau?", pair: "E/I", options: [{ label: "Tu engages la conversation et diriges l'ambiance", value: "E" }, { label: "Tu observes l'ambiance et participes progressivement", value: "I" }] },
  { question: "Quand tu planifies un voyage?", pair: "S/N", options: [{ label: "Tu réserves l'itinéraire et l'hébergement d'abord", value: "S" }, { label: "Tu penses aux lieux possibles et pars spontanément", value: "N" }] },
  { question: "Quand un ami partage une préoccupation?", pair: "T/F", options: [{ label: "Tu fournis des solutions concrètes", value: "T" }, { label: "Tu empathises d'abord et écoutes complètement", value: "F" }] },
  { question: "Comment passes-tu tes fins de semaine?", pair: "J/P", options: [{ label: "Tu planifies ce que tu veux faire et l'exécutes", value: "J" }, { label: "Tu fais ce que tu veux au moment présent", value: "P" }] },
  { question: "Quand on te confie un nouveau projet?", pair: "E/I", options: [{ label: "Tu fais du brainstorming avec tes collègues", value: "E" }, { label: "Tu organises tes pensées seul puis planifies", value: "I" }] },
  { question: "Quand tu analyses un problème?", pair: "S/N", options: [{ label: "Tu te concentres sur les faits et les données concrètes", value: "S" }, { label: "Tu te concentres sur l'essence et les possibilités futures", value: "N" }] },
  { question: "Quand les opinions entrent en conflit?", pair: "T/F", options: [{ label: "Tu détermines logiquement qui a raison", value: "T" }, { label: "Tu maintiens la relation en considérant les sentiments", value: "F" }] },
  { question: "Quand la date limite du travail approche?", pair: "J/P", options: [{ label: "Tu essaies de terminer tôt", value: "J" }, { label: "Tu te concentres intensément au dernier moment", value: "P" }] },
  { question: "Quand tu as besoin d'énergie?", pair: "E/I", options: [{ label: "Tu te recharges en passant du temps avec les gens", value: "E" }, { label: "Tu te recharges en ayant du temps seul", value: "I" }] },
  { question: "Quand tu apprends des informations nouvelles?", pair: "S/N", options: [{ label: "Tu apprends progressivement étape par étape", value: "S" }, { label: "Tu comprends d'abord le panorama puis apprends", value: "N" }] },
  { question: "Quand tu prends des décisions, qu'est-ce que tu priorises?", pair: "T/F", options: [{ label: "Les critères objectifs et l'efficacité", value: "T" }, { label: "Tes valeurs et l'influence des proches", value: "F" }] },
  { question: "Quand les plans changent?", pair: "J/P", options: [{ label: "Tu te sens mal à l'aise et dois réorganiser", value: "J" }, { label: "Tu es excité par les nouvelles possibilités", value: "P" }] },
  { question: "Dans une réunion importante, ton rôle est habituellement?", pair: "E/I", options: [{ label: "Tu exprimes activement tes opinions", value: "E" }, { label: "Tu penses complètement et parles si nécessaire", value: "I" }] },
  { question: "En termes de style de travail, le plus proche est?", pair: "S/N", options: [{ label: "Suivre les processus établis", value: "S" }, { label: "Explorer s'il y a un meilleur chemin", value: "N" }] },
  { question: "Quand tu es témoin de l'erreur de quelqu'un?", pair: "T/F", options: [{ label: "Tu le signales et guides l'amélioration", value: "T" }, { label: "Tu le dis soigneusement en considérant la situation", value: "F" }] },
  { question: "Quand tu t'adaptes à un nouvel environnement?", pair: "J/P", options: [{ label: "Tu essaies rapidement de comprendre les règles et l'ordre", value: "J" }, { label: "Tu cherches une atmosphère plus libre", value: "P" }] },
];

const QUESTIONS_DE = [
  { question: "Wenn du jemanden Neuen triffst?", pair: "E/I", options: [{ label: "Du fängst ein Gespräch an und leitest die Stimmung", value: "E" }, { label: "Du beobachtest die Stimmung und beteiligst dich langsam", value: "I" }] },
  { question: "Wenn du eine Reise planst?", pair: "S/N", options: [{ label: "Du reservierst zuerst genaue Itinerare und Unterkunft", value: "S" }, { label: "Du denkst an mögliche Orte und gehst spontan hin", value: "N" }] },
  { question: "Wenn ein Freund mit dir eine Sorge teilt?", pair: "T/F", options: [{ label: "Du bietest konkrete Lösungen an", value: "T" }, { label: "Du empfindest zuerst Empathie und hörst vollständig zu", value: "F" }] },
  { question: "Wie verbringst du normalerweise deine Wochenenden?", pair: "J/P", options: [{ label: "Du planst was du tun möchtest und führest es aus", value: "J" }, { label: "Du tust was du im Moment möchtest", value: "P" }] },
  { question: "Wenn dir ein neues Projekt übertragen wird?", pair: "E/I", options: [{ label: "Du machst Brainstorming mit Teamkollegen", value: "E" }, { label: "Du organisierst deine Gedanken allein und planst dann", value: "I" }] },
  { question: "Wenn du ein Problem analysierst?", pair: "S/N", options: [{ label: "Du konzentrierst dich auf aktuelle Fakten und konkrete Daten", value: "S" }, { label: "Du konzentrierst dich auf Wesen und zukünftige Möglichkeiten", value: "N" }] },
  { question: "Wenn Meinungen kollidieren?", pair: "T/F", options: [{ label: "Du bestimmst logisch wer recht hat", value: "T" }, { label: "Du erhältst die Beziehung und berücksichtigst Gefühle", value: "F" }] },
  { question: "Wenn die Arbeitsfrist näher kommt?", pair: "J/P", options: [{ label: "Du versuchst frühzeitig fertig zu werden", value: "J" }, { label: "Du konzentrierst dich intensiv im letzten Moment", value: "P" }] },
  { question: "Wenn du Energie brauchst?", pair: "E/I", options: [{ label: "Du tankst auf indem du Zeit mit Menschen verbringst", value: "E" }, { label: "Du tankst auf indem du Zeit allein verbringst", value: "I" }] },
  { question: "Wenn du neue Informationen lernst?", pair: "S/N", options: [{ label: "Du lernst schrittweise graduell", value: "S" }, { label: "Du verstehst zuerst das große Ganze und lernst dann", value: "N" }] },
  { question: "Wenn du Entscheidungen triffst, was priorisierst du?", pair: "T/F", options: [{ label: "Objektive Kriterien und Effizienz", value: "T" }, { label: "Deine Werte und Einfluss von Menschen um dich herum", value: "F" }] },
  { question: "Wenn Pläne sich ändern, wie fühlst du dich?", pair: "J/P", options: [{ label: "Unbehagliech und brauchst Neuorganisation", value: "J" }, { label: "Aufgeregt über neue Möglichkeiten", value: "P" }] },
  { question: "In einer wichtigen Sitzung, welche Rolle hast du normalerweise?", pair: "E/I", options: [{ label: "Du drückst aktiv Meinungen aus", value: "E" }, { label: "Du denkst genug und sprichst wenn nötig", value: "I" }] },
  { question: "In Bezug auf Arbeitsstil, was ist am nächsten?", pair: "S/N", options: [{ label: "Befolge etablierte Prozesse", value: "S" }, { label: "Erkunde ob es einen besseren Weg gibt", value: "N" }] },
  { question: "Wenn du einen Fehler von jemand anderem siehst?", pair: "T/F", options: [{ label: "Du weist darauf hin und führst Verbesserung", value: "T" }, { label: "Du sagst es sorgfältig unter Berücksichtigung der Situation", value: "F" }] },
  { question: "Wenn du dich an eine neue Umgebung anpasst?", pair: "J/P", options: [{ label: "Du versuchst schnell Regeln und Ordnung zu verstehen", value: "J" }, { label: "Du möchtest eine freiere Atmosphäre", value: "P" }] },
];

const QUESTIONS_PT = [
  { question: "Quando conhece alguém novo?", pair: "E/I", options: [{ label: "Você inicia conversa e lidera o ambiente", value: "E" }, { label: "Você observa o ambiente e participa gradualmente", value: "I" }] },
  { question: "Ao planejar uma viagem?", pair: "S/N", options: [{ label: "Você reserva itinerário específico e hospedagem primeiro", value: "S" }, { label: "Você pensa em lugares possíveis e vai espontaneously", value: "N" }] },
  { question: "Quando um amigo compartilha uma preocupação?", pair: "T/F", options: [{ label: "Você oferece soluções concretas", value: "T" }, { label: "Você empatiza primeiro e escuta completamente", value: "F" }] },
  { question: "Como você passa seus fins de semana?", pair: "J/P", options: [{ label: "Você planeja o que quer fazer e executa", value: "J" }, { label: "Você faz o que quer no momento", value: "P" }] },
  { question: "Quando um novo projeto é atribuído?", pair: "E/I", options: [{ label: "Você faz brainstorming com colegas de equipe", value: "E" }, { label: "Você organiza seus pensamentos sozinho e depois planeja", value: "I" }] },
  { question: "Ao analisar um problema?", pair: "S/N", options: [{ label: "Você se concentra em fatos atuais e dados concretos", value: "S" }, { label: "Você se concentra na essência e possibilidades futuras", value: "N" }] },
  { question: "Quando as opiniões entram em conflito?", pair: "T/F", options: [{ label: "Você determina logicamente quem está certo", value: "T" }, { label: "Você mantém o relacionamento considerando sentimentos", value: "F" }] },
  { question: "Quando o prazo do trabalho se aproxima?", pair: "J/P", options: [{ label: "Você tenta terminar cedo", value: "J" }, { label: "Você se concentra intensamente no último momento", value: "P" }] },
  { question: "Quando precisa de energia?", pair: "E/I", options: [{ label: "Você se recarrega passando tempo com pessoas", value: "E" }, { label: "Você se recarrega tendo tempo sozinho", value: "I" }] },
  { question: "Ao aprender informações novas?", pair: "S/N", options: [{ label: "Você aprende gradualmente passo a passo", value: "S" }, { label: "Você entende o quadro geral primeiro e depois aprende", value: "N" }] },
  { question: "Ao tomar decisões, o que você prioriza?", pair: "T/F", options: [{ label: "Critérios objetivos e eficiência", value: "T" }, { label: "Seus valores e influência de pessoas ao seu redor", value: "F" }] },
  { question: "Quando os planos mudam, como você se sente?", pair: "J/P", options: [{ label: "Desconfortável e precisa reorganizar", value: "J" }, { label: "Entusiasmado com novas possibilidades", value: "P" }] },
  { question: "Em uma reunião importante, qual é seu papel geralmente?", pair: "E/I", options: [{ label: "Você expressa opiniões ativamente", value: "E" }, { label: "Você pensa completamente e fala quando necessário", value: "I" }] },
  { question: "Em termos de estilo de trabalho, o mais próximo é?", pair: "S/N", options: [{ label: "Seguir processos estabelecidos", value: "S" }, { label: "Explorar se há um caminho melhor", value: "N" }] },
  { question: "Quando você presencia erro de outra pessoa?", pair: "T/F", options: [{ label: "Você aponta e orienta a melhora", value: "T" }, { label: "Você diz cuidadosamente considerando a situação", value: "F" }] },
  { question: "Ao se adaptar a um novo ambiente?", pair: "J/P", options: [{ label: "Você tenta entender rapidamente regras e ordem", value: "J" }, { label: "Você procura uma atmosfera mais livre", value: "P" }] },
];

const QUESTIONS_VI = [
  { question: "Khi bạn gặp ai đó mới?", pair: "E/I", options: [{ label: "Bạn chủ động bắt chuyện và dẫn dắt bầu không khí", value: "E" }, { label: "Bạn quan sát bầu không khí rồi tham gia dần dần", value: "I" }] },
  { question: "Khi lên kế hoạch du lịch?", pair: "S/N", options: [{ label: "Bạn đặt trước lịch trình cụ thể và chỗ ở", value: "S" }, { label: "Bạn suy nghĩ về các địa điểm có thể và đi ngay tức thì", value: "N" }] },
  { question: "Khi bạn bè chia sẻ lo lắng?", pair: "T/F", options: [{ label: "Bạn cung cấp những giải pháp cụ thể", value: "T" }, { label: "Bạn đồng cảm trước tiên rồi lắng nghe đầy đủ", value: "F" }] },
  { question: "Bạn thường dành cuối tuần như thế nào?", pair: "J/P", options: [{ label: "Lên kế hoạch những gì muốn làm rồi thực hiện", value: "J" }, { label: "Làm những gì muốn vào lúc đó", value: "P" }] },
  { question: "Khi được giao dự án mới?", pair: "E/I", options: [{ label: "Bạn tham gia động não với các thành viên trong nhóm", value: "E" }, { label: "Bạn sắp xếp suy nghĩ một mình rồi lập kế hoạch", value: "I" }] },
  { question: "Khi phân tích vấn đề?", pair: "S/N", options: [{ label: "Bạn tập trung vào những sự kiện hiện tại và dữ liệu cụ thể", value: "S" }, { label: "Bạn tập trung vào bản chất và khả năng trong tương lai", value: "N" }] },
  { question: "Khi có xung đột ý kiến?", pair: "T/F", options: [{ label: "Bạn phán xét logic xem ai đúng", value: "T" }, { label: "Bạn duy trì mối quan hệ bằng cách xem xét cảm xúc", value: "F" }] },
  { question: "Khi thời hạn công việc sắp tới?", pair: "J/P", options: [{ label: "Bạn cố gắng hoàn thành sớm", value: "J" }, { label: "Bạn tập trung mạnh mẽ vào phút cuối cùng", value: "P" }] },
  { question: "Khi cần năng lượng?", pair: "E/I", options: [{ label: "Bạn lấy năng lượng bằng cách dành thời gian với người khác", value: "E" }, { label: "Bạn lấy năng lượng bằng cách dành thời gian một mình", value: "I" }] },
  { question: "Khi học thông tin mới?", pair: "S/N", options: [{ label: "Bạn học từng bước một cách dần dần", value: "S" }, { label: "Bạn hiểu toàn cảnh trước rồi mới học", value: "N" }] },
  { question: "Khi đưa ra quyết định, bạn ưu tiên cái gì?", pair: "T/F", options: [{ label: "Những tiêu chí khách quan và hiệu quả", value: "T" }, { label: "Những giá trị của bạn và ảnh hưởng của những người xung quanh", value: "F" }] },
  { question: "Khi kế hoạch thay đổi, bạn cảm thấy thế nào?", pair: "J/P", options: [{ label: "Không thoải mái và cần sắp xếp lại", value: "J" }, { label: "Phấn khích về những khả năng mới", value: "P" }] },
  { question: "Trong cuộc họp quan trọng, vai trò của bạn thường là?", pair: "E/I", options: [{ label: "Bạn chủ động trình bày ý kiến", value: "E" }, { label: "Bạn suy nghĩ đầy đủ rồi nói khi cần thiết", value: "I" }] },
  { question: "Về phong cách làm việc, cái nào gần nhất?", pair: "S/N", options: [{ label: "Tuân theo các quy trình đã thiết lập", value: "S" }, { label: "Luôn tìm cách tốt hơn", value: "N" }] },
  { question: "Khi bạn chứng kiến lỗi của ai đó?", pair: "T/F", options: [{ label: "Bạn chỉ ra và hướng dẫn cải thiện", value: "T" }, { label: "Bạn nói cẩn thận xem xét tình huống", value: "F" }] },
  { question: "Khi thích nghi với môi trường mới?", pair: "J/P", options: [{ label: "Bạn cố gắng nhanh chóng hiểu quy tắc và trật tự", value: "J" }, { label: "Bạn muốn một bầu không khí tự do hơn", value: "P" }] },
];

const QUESTIONS_HI = [
  { question: "जब आप किसी नए व्यक्ति से मिलते हैं?", pair: "E/I", options: [{ label: "आप बातचीत शुरू करते हैं और माहौल को नेतृत्व देते हैं", value: "E" }, { label: "आप माहौल को देखते हैं और धीरे-धीरे भाग लेते हैं", value: "I" }] },
  { question: "जब आप यात्रा की योजना बनाते हैं?", pair: "S/N", options: [{ label: "आप पहले विशिष्ट यात्रा कार्यक्रम और आवास बुक करते हैं", value: "S" }, { label: "आप संभावित स्थानों के बारे में सोचते हैं और तुरंत जाते हैं", value: "N" }] },
  { question: "जब कोई मित्र अपनी चिंता साझा करता है?", pair: "T/F", options: [{ label: "आप ठोस समाधान प्रदान करते हैं", value: "T" }, { label: "आप पहले सहानुभूति दिखाते हैं और पूरी तरह सुनते हैं", value: "F" }] },
  { question: "आप आमतौर पर सप्ताहांत कैसे बिताते हैं?", pair: "J/P", options: [{ label: "आप करना चाहते हैं उसकी योजना बनाते और निष्पादित करते हैं", value: "J" }, { label: "आप वह करते हैं जो आप इसी क्षण करना चाहते हैं", value: "P" }] },
  { question: "जब आपको एक नई परियोजना सौंपी जाती है?", pair: "E/I", options: [{ label: "आप टीम के सदस्यों के साथ विचार-मंथन करते हैं", value: "E" }, { label: "आप अकेले अपने विचारों को व्यवस्थित करते हैं और फिर योजना बनाते हैं", value: "I" }] },
  { question: "जब आप किसी समस्या का विश्लेषण करते हैं?", pair: "S/N", options: [{ label: "आप वर्तमान तथ्यों और ठोस डेटा पर ध्यान केंद्रित करते हैं", value: "S" }, { label: "आप सार और भविष्य की संभावनाओं पर ध्यान केंद्रित करते हैं", value: "N" }] },
  { question: "जब विचार टकराते हैं?", pair: "T/F", options: [{ label: "आप तार्किक रूप से निर्धारित करते हैं कि कौन सही है", value: "T" }, { label: "आप रिश्ते को बनाए रखते हुए भावनाओं पर विचार करते हैं", value: "F" }] },
  { question: "जब काम की समय सीमा निकट आती है?", pair: "J/P", options: [{ label: "आप जल्दी पूरा करने का प्रयास करते हैं", value: "J" }, { label: "आप अंतिम क्षण में तीव्र ध्यान से समाधान करते हैं", value: "P" }] },
  { question: "जब आपको ऊर्जा की आवश्यकता होती है?", pair: "E/I", options: [{ label: "आप लोगों के साथ समय बिताकर ऊर्जा प्राप्त करते हैं", value: "E" }, { label: "आप अकेले समय बिताकर ऊर्जा प्राप्त करते हैं", value: "I" }] },
  { question: "जब आप नई जानकारी सीखते हैं?", pair: "S/N", options: [{ label: "आप धीरे-धीरे चरणबद्ध तरीके से सीखते हैं", value: "S" }, { label: "आप पहले बड़ी तस्वीर को समझते हैं फिर सीखते हैं", value: "N" }] },
  { question: "जब आप निर्णय लेते हैं तो आप क्या प्राथमिकता देते हैं?", pair: "T/F", options: [{ label: "उद्देश्यपूर्ण मानदंड और दक्षता", value: "T" }, { label: "अपने मूल्य और आसपास के लोगों का प्रभाव", value: "F" }] },
  { question: "जब योजनाएं बदलती हैं तो आप कैसा महसूस करते हैं?", pair: "J/P", options: [{ label: "असहज और पुनः व्यवस्था की आवश्यकता", value: "J" }, { label: "नई संभावनाओं को लेकर उत्साहित", value: "P" }] },
  { question: "महत्वपूर्ण बैठक में आपकी भूमिका आमतौर पर क्या है?", pair: "E/I", options: [{ label: "आप सक्रिय रूप से विचार प्रस्तुत करते हैं", value: "E" }, { label: "आप पूरी तरह सोचते हैं और जब आवश्यक हो तो बोलते हैं", value: "I" }] },
  { question: "काम की शैली के संदर्भ में सबसे निकटतम क्या है?", pair: "S/N", options: [{ label: "स्थापित प्रक्रियाओं का पालन करना", value: "S" }, { label: "हमेशा बेहतर तरीका खोजना", value: "N" }] },
  { question: "जब आप किसी की त्रुटि देखते हैं?", pair: "T/F", options: [{ label: "आप इसे इंगित करते हैं और सुधार का मार्गदर्शन करते हैं", value: "T" }, { label: "आप स्थिति को ध्यान में रखते हुए सावधानीपूर्वक बोलते हैं", value: "F" }] },
  { question: "जब आप नए वातावरण में अनुकूल होते हैं?", pair: "J/P", options: [{ label: "आप नियमों और व्यवस्था को जल्दी समझने का प्रयास करते हैं", value: "J" }, { label: "आप अधिक स्वतंत्र माहौल चाहते हैं", value: "P" }] },
];

const QUESTIONS_TH = [
  { question: "เมื่อคุณพบผู้คนใหม่?", pair: "E/I", options: [{ label: "คุณเริ่มสนทนา และนำบรรยากาศ", value: "E" }, { label: "คุณสังเกตการณ์บรรยากาศ และเข้าร่วมอย่างช้าๆ", value: "I" }] },
  { question: "เมื่อวางแผนท่องเที่ยว?", pair: "S/N", options: [{ label: "คุณจองตารางเวลาและที่พักเฉพาะเจาะจงก่อน", value: "S" }, { label: "คุณคิดถึงสถานที่ที่เป็นไปได้ และไปทันที", value: "N" }] },
  { question: "เมื่อเพื่อนแบ่งปันความกังวล?", pair: "T/F", options: [{ label: "คุณให้วิธีแก้ปัญหาเฉพาะเจาะจง", value: "T" }, { label: "คุณเห็นอกเห็นใจก่อน แล้วฟังอย่างเต็มที่", value: "F" }] },
  { question: "คุณใช้เวลาวันหยุดสุดสัปดาห์อย่างไร?", pair: "J/P", options: [{ label: "วางแผนสิ่งที่อยากทำ แล้วดำเนินการ", value: "J" }, { label: "ทำสิ่งที่อยากทำในขณะนั้น", value: "P" }] },
  { question: "เมื่อมอบหมายโครงการใหม่?", pair: "E/I", options: [{ label: "คุณระดมสมองกับสมาชิกในทีม", value: "E" }, { label: "คุณจัดระเบียบความคิดคนเดียว แล้ววางแผน", value: "I" }] },
  { question: "เมื่อวิเคราะห์ปัญหา?", pair: "S/N", options: [{ label: "คุณมุ่งเน้นที่ข้อเท็จจริงและข้อมูลที่เป็นรูปธรรม", value: "S" }, { label: "คุณมุ่งเน้นที่สาระสำคัญและความเป็นไปได้ในอนาคต", value: "N" }] },
  { question: "เมื่อความเห็นขัดแย้งกัน?", pair: "T/F", options: [{ label: "คุณตัดสินโดยใช้เหตุผล ว่าใครถูก", value: "T" }, { label: "คุณรักษาความสัมพันธ์ โดยพิจารณาความรู้สึก", value: "F" }] },
  { question: "เมื่อกำหนดเวลาการทำงานใกล้มา?", pair: "J/P", options: [{ label: "คุณพยายามจบลงเร็ว", value: "J" }, { label: "คุณมุ่งเน้นอย่างรุนแรงในช่วงวินาทีสุดท้าย", value: "P" }] },
  { question: "เมื่อคุณต้องการพลังงาน?", pair: "E/I", options: [{ label: "คุณได้รับพลังงานจากการใช้เวลากับผู้คน", value: "E" }, { label: "คุณได้รับพลังงานจากการใช้เวลาเพียงลำพัง", value: "I" }] },
  { question: "เมื่อเรียนรู้ข้อมูลใหม่?", pair: "S/N", options: [{ label: "คุณเรียนรู้ทีละขั้นตอนอย่างค่อยเป็นค่อยไป", value: "S" }, { label: "คุณเข้าใจภาพรวมก่อน แล้วเรียนรู้", value: "N" }] },
  { question: "เมื่อตัดสินใจ คุณให้ความสำคัญกับอะไร?", pair: "T/F", options: [{ label: "เกณฑ์ที่เป็นกลาง และประสิทธิภาพ", value: "T" }, { label: "ค่านิยมของคุณ และอิทธิพลของผู้คนรอบตัว", value: "F" }] },
  { question: "เมื่อแผนเปลี่ยนแปลง คุณรู้สึกอย่างไร?", pair: "J/P", options: [{ label: "ไม่สบายใจ และต้องจัดระเบียบใหม่", value: "J" }, { label: "ตื่นเต้นกับความเป็นไปได้ใหม่", value: "P" }] },
  { question: "ในการประชุมสำคัญ บทบาทของคุณปกติเป็นอย่างไร?", pair: "E/I", options: [{ label: "คุณแสดงความเห็นอย่างแข็งขัน", value: "E" }, { label: "คุณคิดอย่างเต็มที่ แล้วพูดเมื่อจำเป็น", value: "I" }] },
  { question: "ในแง่ของสไตล์การทำงาน ข้อใดใกล้เคียงที่สุด?", pair: "S/N", options: [{ label: "ปฏิบัติตามกระบวนการที่กำหนดไว้", value: "S" }, { label: "ค้นหาวิธีที่ดีกว่าเสมอ", value: "N" }] },
  { question: "เมื่อคุณเห็นความผิดพลาดของคนอื่น?", pair: "T/F", options: [{ label: "คุณชี้ให้เห็น และแนะนำการปรับปรุง", value: "T" }, { label: "คุณพูดอย่างระมัดระวัง พิจารณาสถานการณ์", value: "F" }] },
  { question: "เมื่อปรับตัวให้เข้ากับสภาพแวดล้อมใหม่?", pair: "J/P", options: [{ label: "คุณพยายามเข้าใจกฎและลำดับด้วยเร็ว", value: "J" }, { label: "คุณต้องการบรรยากาศที่เสรีมากขึ้น", value: "P" }] },
];

export function MbtiTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const router = useRouter();
  const { language } = useI18n();

  const questions = language === "en" ? QUESTIONS_EN : (language === "ja" ? QUESTIONS_JA : (language === "zh" ? QUESTIONS_ZH : (language === "es" ? QUESTIONS_ES : (language === "fr" ? QUESTIONS_FR : (language === "de" ? QUESTIONS_DE : (language === "pt" ? QUESTIONS_PT : (language === "hi" ? QUESTIONS_HI : (language === "vi" ? QUESTIONS_VI : (language === "th" ? QUESTIONS_TH : QUESTIONS)))))))));
  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate result
      const counts: Record<string, number> = {
        E: 0, I: 0,
        S: 0, N: 0,
        T: 0, F: 0,
        J: 0, P: 0,
      };

      newAnswers.forEach(ans => {
        counts[ans]++;
      });

      const mbtiResult = 
        (counts.E > counts.I ? "E" : "I") +
        (counts.S > counts.N ? "S" : "N") +
        (counts.T > counts.F ? "T" : "F") +
        (counts.J > counts.P ? "J" : "P");

      setResult(mbtiResult);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  };

  if (result) {
    return <MbtiResult result={result} onRestart={handleRestart} />;
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="w-full">
      <Header />
      <div className="w-full max-w-2xl mx-auto px-4 py-8 min-h-[calc(100vh-200px)] flex flex-col">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {getTranslation(language, "mbti.test.question")} {currentQuestion + 1} {getTranslation(language, "mbti.test.of")} {questions.length}
        </h2>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center mb-8">
        <p className="text-2xl font-semibold text-gray-800 mb-8 text-center">
          {question.question}
        </p>

        <div className="space-y-4">
          {question.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(option.value)}
              className={`w-full p-6 font-semibold border-2 border-gray-300 rounded-2xl hover:border-purple-600 hover:bg-purple-50 transition-all ${language === "es" ? "text-sm md:text-base line-clamp-2" : "text-lg"}`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="text-center text-sm text-gray-600">
        {question.pair} {getTranslation(language, "mbti.test.traitQuestion")}
      </div>
      </div>
    </div>
  );
}

import { MbtiResultScreen } from "./mbti-result";

function MbtiResult({ result, onRestart }: { result: string; onRestart: () => void }) {
  const router = useRouter();
  
  return (
    <MbtiResultScreen result={result} onRestart={onRestart} />
  );
}
