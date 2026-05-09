"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { usePiAuth } from "@/contexts/pi-auth-context";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { Header } from "@/components/test/header";
import { MBTI_DATA_ZH } from "@/lib/mbti-data-zh";
import { MBTI_DATA_ES } from "@/lib/mbti-data-es";
import { MBTI_DATA_FR } from "@/lib/mbti-data-fr";
import { MBTI_DATA_DE } from "@/lib/mbti-data-de";
import { MBTI_DATA_PT } from "@/lib/mbti-data-pt";
import { MBTI_DATA_HI } from "@/lib/mbti-data-hi";
import { MBTI_DATA_VI } from "@/lib/mbti-data-vi";
import { MBTI_DATA_EN } from "@/lib/mbti-data-en";
import { MBTI_DATA_TH } from "@/lib/mbti-data-th";
import { MBTI_DATA_JA } from "@/lib/mbti-data-ja";

const MBTI_DATA: Record<string, any> = {
  ISTJ: {
    title: "논리적이고 책임감 있는 실행가",
    personality: {
      core: "ISTJ는 신뢰성 있고 논리적인 사람입니다. 규칙을 중시하고 책임감 있게 일을 완수하며, 주어진 과제를 철저하게 마무리합니다. 현실적인 사고방식으로 효율적인 방법을 찾아내고, 안정적이고 예측 가능한 환경을 선호합니다. ISTJ는 일관성 있는 행동으로 주변 사람들로부터 깊은 신뢰를 얻으며, 자신의 약속을 어기지 않는 것을 가장 중요시합니다. 논리와 사실에 근거한 결정을 내리며, 감정보다는 합리성을 우선시하는 경향이 있습니다. 장기적인 계획을 세우고 단계별로 실행하는 것을 좋아하며, 예상치 못한 변화에는 불편함을 느낍니다.",
      strengths: ["뛰어난 신뢰성과 책임감", "체계적인 조직력과 계획성", "냉정한 분석과 문제해결 능력", "규칙 준수와 의무감"],
      weaknesses: ["변화에 대한 저항", "감정 표현의 서툼", "다른 관점에 대한 이해 부족", "경직된 사고"],
      growth: "새로운 경험에 좀 더 개방적인 자세를 가져보세요. 타인의 감정을 이해하려 노력하면 인관관계가 더욱 풍부해질 것입니다. 때로는 완벽함보다 유연성이 더 큰 성과를 만들 수 있다는 것을 배우고, 감정과 직관도 존중할 가치가 있다는 것을 깨닫는 것이 성장의 핵심입니다."
    },
    love: {
      expression: "ISTJ는 감정을 말로 잘 표현하지 않지만 행동으로 사랑을 보여줍니다. 장기적이고 안정적인 관계를 원하며, 약속을 철저히 지키고 상대에게 신뢰를 줍니다. 연애에서도 계획적이며 미래를 함께 그려가는 것을 중요시합니다. 작은 서프라이즈보다는 꾸준한 신뢰와 책임감으로 사랑을 표현하는 스타일입니다.",
      strengths: ["헌신적이고 책임감 있는 파트너", "오랜 기간 지속되는 관계 추구", "약속을 절대 어기지 않음", "계획적인 미래 설계"],
      conflict: "갈등 상황에서는 문제를 논리적으로 분석하고 합리적 해결책을 찾으려 합니다. 감정보다는 사실을 중심으로 대화하는 경향이 있어, 상대방이 감정 공감을 원한다면 먼저 말을 들어주는 것이 중요합니다. 상대의 감정을 존중하고 함께 해결책을 찾으려는 자세가 필요합니다.",
      idealPartner: "ESFP나 ESFJ는 ISTJ의 진지함을 밝은 에너지로 채워줄 수 있는 좋은 짝입니다."
    },
    career: {
      jobs: ["회계사", "공무원", "은행원", "프로젝트 관리자", "시스템 관리자"],
      style: "ISTJ는 명확한 지침과 구조 속에서 일합니다. 체계적으로 업무를 처리하고 기한을 절대 지키며, 동료들로부터 신뢰받는 직장인입니다. 효율성을 추구하고 예방 차원의 업무 관리를 잘합니다. 책임감 있게 맡겨진 역할을 완수하며, 일관된 성과를 내는 것을 목표로 합니다.",
      avoid: "모호한 지시, 자주 바뀌는 방침, 감정에 의존하는 의사결정 환경은 ISTJ에게 스트레스입니다. 창의성만 강조하고 구조가 없는 환경에서도 불편함을 느낍니다."
    },
    compatibility: {
      best: { type: "ESFP", reason: "밝은 에너지로 ISTJ의 진지함을 부드럽게 하고, ISTJ는 ESFP에게 안정성을 제공합니다." },
      good: ["ESFJ (공감과 배려)", "ISFJ (신뢰와 이해)"],
      challenge: { type: "ENFP", reason: "변화와 자유를 추구하는 ENFP와 ISTJ의 구조 지향성이 충돌할 수 있습니다." },
      caution: { type: "INFP", reason: "감정과 직관을 중시하는 INFP와 논리 중심의 ISTJ가 이해하기 어려울 수 있습니다." }
    }
  },
  ISFJ: {
    title: "따뜻하고 헌신적인 보호자",
    personality: {
      core: "ISFJ는 타인을 돌보는 것을 자신의 역할로 여기는 따뜻한 사람입니다. 세심한 배려와 공감 능력으로 주변 사람들의 필요를 파악하고 도움을 줍니다. 신뢰할 수 있고 헌신적이며, 조용하지만 강한 내적 가치관을 가지고 있습니다.",
      strengths: ["뛰어난 공감 능력과 배려심", "세심한 관찰력과 기억력", "헌신적인 태도", "조화로운 인간관계"],
      weaknesses: ["자기주장 부족", "비판에 대한 민감성", "과도한 책임감", "자신의 필요 무시"],
      growth: "때로는 자신의 필요도 중요하다는 것을 기억하세요. 모든 것을 다 할 수 없다는 것을 인정하고, 자신을 먼저 챙기는 것이 더 나은 도움을 줄 수 있습니다."
    },
    love: {
      expression: "ISFJ는 상대를 위한 작은 배려로 사랑을 표현합니다. 깊이 있는 감정을 가지고 있으며, 상대의 필요를 먼저 챙기는 헌신적인 파트너입니다.",
      strengths: ["상대의 작은 변화도 감지하고 챙김", "오랫동안 사랑을 유지하는 능력", "감정적 지지와 안정성 제공", "신뢰와 안정감"],
      conflict: "갈등 상황에서는 상대에게 상처 주는 것을 두려워해 자신의 진정한 감정을 표현하지 못할 수 있습니다. 솔직한 대화가 더 나은 관계로 이끈다는 것을 기억하세요.",
      idealPartner: "ESFP의 밝은 에너지와 ISFJ의 배려심이 잘 어울립니다."
    },
    career: {
      jobs: ["간호사", "교사", "상담사", "사회복지사", "비서"],
      style: "ISFJ는 팀 내에서 조화를 만드는 역할을 합니다. 타인의 필요를 파악하고 함께 일하는 것을 좋아하며, 세심하게 일을 처리합니다. 진정성 있는 업무 태도로 신뢰를 얻습니다.",
      avoid: "차가운 업무 환경, 자신의 기여를 무시하는 조직, 지속적인 갈등"
    },
    compatibility: {
      best: { type: "ESFP", reason: "ISFJ의 따뜻함을 받아주고 밝은 분위기로 힘을 주는 좋은 짝입니다." },
      good: ["ISTJ (신뢰와 안정성)", "ISFP (감정의 이해)"],
      challenge: { type: "ESTP", reason: "ISFJ의 신중함과 ESTP의 대담함이 충돌할 수 있습니다." },
      caution: { type: "INFJ", reason: "두 유형 모두 자신의 감정을 잘 표현하지 않아 오해가 생길 수 있습니다." }
    }
  },
  INFJ: {
    title: "통찰력 있는 이상주의자",
    personality: {
      core: "INFJ는 깊이 있는 통찰력과 강한 직관력을 가진 희귀한 유형입니다. 의미 있는 관계와 삶의 목적을 추구하며, 다른 사람의 감정을 민감하게 감지합니다. 이상주의적이지만 현실 감각도 뛰어나며, 자신의 신념을 위해 헌신합니다.",
      strengths: ["탁월한 통찰력과 직관", "깊이 있는 대화 능력", "타인을 위한 진정성", "창의적인 문제해결"],
      weaknesses: ["과도한 감정 몰입", "자신의 한계 인정 어려움", "완벽주의", "타인의 비판에 민감"],
      growth: "당신이 모든 것을 해결할 수 없다는 것을 받아들이세요. 때로는 다른 사람에게 의존하고 도움을 받는 것도 가치 있는 경험입니다."
    },
    love: {
      expression: "INFJ는 영혼이 맞는 사람과의 깊은 연결을 추구합니다. 감정 표현은 조용하지만 깊이 있으며, 상대의 영혼을 이해하려 합니다.",
      strengths: ["영혼 수준의 깊은 연결", "상대를 깊이 있게 이해", "변함없는 헌신", "감정적 직관력"],
      conflict: "갈등 상황에서는 과도하게 상황을 심각하게 받아들일 수 있습니다. 상대의 작은 행동도 큰 의미로 받아들이는 경향이 있으므로, 객관적인 관점을 유지하려 노력하세요.",
      idealPartner: "ENFP는 INFJ의 깊이를 이해하면서도 밝은 에너지로 부족한 부분을 채워줄 수 있습니다."
    },
    career: {
      jobs: ["심리상담사", "작가", "예술가", "사회운동가", "교육자"],
      style: "INFJ는 의미 있는 일을 추구합니다. 자신의 신념이 반영된 프로젝트에서 최고의 능력을 발휘하며, 타인의 성장을 돕는 일에 보람을 느낍니다.",
      avoid: "의미 없는 업무, 인간관계가 없는 일, 자신의 신념과 배치되는 환경"
    },
    compatibility: {
      best: { type: "ENFP", reason: "INFJ의 깊이와 ENFP의 창의성이 시너지를 만들어내는 완벽한 짝입니다." },
      good: ["INFP (감정의 깊이)", "INTJ (깊이 있는 대화)"],
      challenge: { type: "ESFJ", reason: "INFJ의 이상주의와 ESFJ의 실용성이 충돌할 수 있습니다." },
      caution: { type: "ESTP", reason: "INFJ의 감정 중심성과 ESTP의 실천성이 이해되기 어려울 수 있습니다." }
    }
  },
  INTJ: {
    title: "독립적인 전략가",
    personality: {
      core: "INTJ는 독립적이고 전략적인 사고 능력이 뛰어난 유형입니다. 큰 그림을 보며 목표를 향해 나아가고, 논리와 이성을 중시합니다. 자신의 능력에 자신감이 있으며, 다른 사람의 의견보다 자신의 판단을 신뢰합니다.",
      strengths: ["탁월한 전략적 사고", "강한 의지와 독립성", "효율적인 문제해결", "지적 깊이"],
      weaknesses: ["감정 표현의 부족", "타인의 의견에 대한 경청 부족", "완벽주의", "대인관계 어려움"],
      growth: "타인의 다양한 관점을 존중하고, 감정이 항상 비논리적인 것만은 아니라는 것을 배우세요. 따뜻한 관계가 당신의 인생을 더 풍요롭게 할 것입니다."
    },
    love: {
      expression: "INTJ는 감정을 말로 표현하지 않지만, 상대를 존경하고 신뢰할 때 깊은 헌신을 보여줍니다. 지적인 대화를 나눌 수 있는 파트너를 선호합니다.",
      strengths: ["깊이 있는 지적 대화", "변함없는 충성심", "상대의 성장을 지원", "독립적 공간 제공"],
      conflict: "갈등 상황에서 논리적으로만 분석하려 해 상대의 감정을 무시할 수 있습니다. 상대의 감정도 타당하다는 것을 인정하는 것이 관계를 개선합니다.",
      idealPartner: "ENFP나 INFP는 INTJ의 차가움을 따뜻하게 녹일 수 있습니다."
    },
    career: {
      jobs: ["경영컨설턴트", "소프트웨어 엔지니어", "과학자", "경영자", "투자전문가"],
      style: "INTJ는 전략적 계획과 효율적 실행을 주도합니다. 자신의 능력에 자신감이 있어 도전적인 프로젝트를 추진하며, 장기 비전을 제시합니다.",
      avoid: "감정적 업무 환경, 관료적 절차, 자신의 능력을 인정하지 않는 조직"
    },
    compatibility: {
      best: { type: "ENFP", reason: "INTJ의 전략성과 ENFP의 창의성이 만나 강력한 팀을 이룹니다." },
      good: ["INTP (지적 대화)", "ENTJ (비전 공유)"],
      challenge: { type: "ISFJ", reason: "INTJ의 차가움과 ISFJ의 배려심이 이해되기 어려울 수 있습니다." },
      caution: { type: "ESFJ", reason: "근본적으로 다른 가치관으로 갈등이 생길 수 있습니다." }
    }
  },
  ISTP: {
    title: "현실적인 분석가",
    personality: {
      core: "ISTP는 실용적이고 독립적인 문제해결자입니다. 손으로 무언가를 만들고 작동 원리를 이해하는 것을 좋아하며, 객관적으로 상황을 분석합니다. 효율성을 추구하고 불필요한 감정 표현을 피합니다.",
      strengths: ["뛰어난 실용성과 기술 감각", "논리적 분석력", "창의적 문제해결", "위기 상황에서의 냉정함"],
      weaknesses: ["감정 표현 부족", "사회성 부족", "장기 계획 어려움", "타인의 감정 이해 부족"],
      growth: "다른 사람과의 관계도 중요하다는 것을 배우세요. 감정을 표현하는 것이 약한 것이 아니라 인간관계를 깊게 하는 방법입니다."
    },
    love: {
      expression: "ISTP는 자신의 공간을 소중히 하며, 상대의 독립성을 존중합니다. 감정 표현은 서툴지만 필요한 순간에는 믿을 수 있는 파트너입니다.",
      strengths: ["상대의 독립성 존중", "신뢰 기반의 관계", "실질적인 도움 제공", "충동적이지 않은 신뢰성"],
      conflict: "갈등 상황에서는 감정보다 논리를 우선하며, 상대의 감정을 무시할 수 있습니다. 상대의 감정을 먼저 들어주는 것이 중요합니다.",
      idealPartner: "ESFP는 ISTP의 차가움을 밝은 에너지로 부드럽게 할 수 있습니다."
    },
    career: {
      jobs: ["기계공학자", "프로그래머", "정비공", "과학자", "파일럿"],
      style: "ISTP는 실제로 작동하는 것을 좋아합니다. 효율적인 방법을 찾고, 복잡한 시스템을 이해하며, 문제가 생기면 신속하게 해결합니다.",
      avoid: "이론만 많은 환경, 감정 중심의 업무 방식, 장시간의 인간관계 중심 업무"
    },
    compatibility: {
      best: { type: "ESFP", reason: "ESFP의 밝은 에너지와 ISTP의 실용성이 좋은 균형을 만듭니다." },
      good: ["ISFP (감정의 공유)", "ESTP (공통의 실용성)"],
      challenge: { type: "INFJ", reason: "ISTP의 객관성과 INFJ의 감정 중심이 충돌할 수 있습니다." },
      caution: { type: "ENFJ", reason: "감정 표현에 대한 이해 부족으로 갈등이 생길 수 있습니다." }
    }
  },
  ISFP: {
    title: "따뜻한 예술가",
    personality: {
      core: "ISFP는 감정이 풍부하고 미적 감각이 뛰어난 예술가입니다. 현재의 순간을 소중히 여기고, 진정성 있는 감정을 중시합니다. 부드럽고 겸손하지만 자신의 가치관에는 확고합니다.",
      strengths: ["뛰어난 미적 감각과 창의성", "타인을 위한 따뜻한 배려", "현재에 충실함", "진정성 있는 감정 표현"],
      weaknesses: ["자신감 부족", "충동적 결정", "비판에 민감함", "결정력 부족"],
      growth: "자신의 능력을 더 신뢰하고 자신감을 가져보세요. 당신의 독특한 관점과 창의성은 큰 가치가 있습니다."
    },
    love: {
      expression: "ISFP는 진정한 감정 연결을 추구합니다. 상대를 위해 예쁜 순간들을 만들고, 깊이 있는 감정을 나눕니다.",
      strengths: ["감정적으로 현실적이고 따뜻함", "상대를 위한 특별한 순간 만들기", "깊이 있는 감정 공유", "예민한 배려심"],
      conflict: "갈등 상황에서는 상대의 평가를 과하게 받아들일 수 있습니다. 자신의 감정도 타당하다는 것을 기억하세요.",
      idealPartner: "ENFP나 ESFP는 ISFP의 창의성을 이해하고 격려할 수 있습니다."
    },
    career: {
      jobs: ["디자이너", "음악가", "미술가", "상담사", "환경미화전문가"],
      style: "ISFP는 미적 가치를 중시하는 일에서 최고의 능력을 발휘합니다. 타인의 감정을 이해하고 섬세한 작업을 잘 처리합니다.",
      avoid: "차가운 업무 환경, 창의성이 없는 반복 업무, 감정을 무시하는 조직"
    },
    compatibility: {
      best: { type: "ENFP", reason: "ENFP의 열정과 ISFP의 감정이 아름다운 조화를 이룹니다." },
      good: ["ISFJ (공감과 배려)", "INFP (감정의 깊이)"],
      challenge: { type: "ISTJ", reason: "ISFP의 유연성과 ISTJ의 구조지향성이 충돌할 수 있습니다." },
      caution: { type: "INTJ", reason: "감정과 논리의 차이로 이해되기 어려울 수 있습니다." }
    }
  },
  INFP: {
    title: "이상적인 중재자",
    personality: {
      core: "INFP는 감정이 깊고 이상주의적인 중재자입니다. 각자의 독특성을 존중하고, 모든 사람 안에 선함이 있다고 믿습니다. 개인의 성장과 자기실현을 추구하며, 진정성 있는 삶을 살려고 노력합니다.",
      strengths: ["깊이 있는 공감 능력", "창의적 사고", "타협과 조화의 능력", "진정성"],
      weaknesses: ["결정 어려움", "과도한 감정 몰입", "현실성 부족", "갈등 회피"],
      growth: "어려운 결정도 내려야 한다는 것을 받아들이세요. 때로는 명확한 입장 표현이 더 나은 관계를 만들 수 있습니다."
    },
    love: {
      expression: "INFP는 상대의 영혼을 이해하려 하고, 진정한 감정 연결을 추구합니다. 로맨틱하고 이상주의적인 사랑을 원합니다.",
      strengths: ["영혼의 이해와 공감", "변함없는 사랑", "상대의 성장 지원", "감정적 안정성 제공"],
      conflict: "갈등 상황에서는 상대를 상처 줄까 두려워 문제를 회피할 수 있습니다. 솔직한 대화가 더 나은 관계를 만든다는 것을 배우세요.",
      idealPartner: "ENFJ는 INFP의 깊이를 이해하면서도 결단력으로 이끌 수 있는 좋은 짝입니다."
    },
    career: {
      jobs: ["작가", "심리상담사", "교육자", "사회운동가", "디자이너"],
      style: "INFP는 의미 있는 일에 열정을 쏟습니다. 타인의 성장을 돕는 일과 창의적인 작업에서 보람을 느끼며, 팀 내 조화로운 분위기를 만듭니다.",
      avoid: "의미 없는 반복 업무, 감정을 무시하는 환경, 개인의 가치를 부정하는 조직"
    },
    compatibility: {
      best: { type: "ENFJ", reason: "ENFJ의 리더십과 INFP의 감정이 훌륭한 균형을 이룹니다." },
      good: ["INFJ (감정의 깊이)", "ISFP (감정의 공유)"],
      challenge: { type: "ESTJ", reason: "INFP의 이상주의와 ESTJ의 실용성이 충돌할 수 있습니다." },
      caution: { type: "ISTP", reason: "감정과 논리의 근본적 차이로 이해되기 어려울 수 있습니다." }
    }
  },
  INTP: {
    title: "논리적인 사상가",
    personality: {
      core: "INTP는 호기심이 많고 이론적인 사고를 즐기는 사상가입니다. 복잡한 개념을 분석하고 이해하는 것을 좋아하며, 자신의 결론에 도달할 때까지 깊이 있게 탐구합니다. 독립적이고 자신의 생각을 신뢰합니다.",
      strengths: ["뛰어난 분석력과 논리성", "깊이 있는 이론적 사고", "창의적인 아이디어", "객관성"],
      weaknesses: ["사회성 부족", "실행력 약함", "감정 이해 어려움", "완벽주의"],
      growth: "이론만큼 실행도 중요합니다. 좋은 아이디어를 현실에서 구현하려 노력하세요. 또한 타인의 감정도 타당하다는 것을 인정해보세요."
    },
    love: {
      expression: "INTP는 지적인 대화를 통해 상대를 이해하려 합니다. 감정 표현은 어색하지만 상대의 생각을 존중하고 신뢰합니다.",
      strengths: ["깊이 있는 대화 능력", "상대의 지적 성장 지원", "독립적인 파트너십", "논리적 충성"],
      conflict: "갈등 상황에서 감정보다 논리를 앞세울 수 있습니다. 상대의 감정을 먼저 이해하려는 노력이 필요합니다.",
      idealPartner: "ENTJ나 INTJ는 INTP의 지적 수준을 이해하고 대화할 수 있습니다."
    },
    career: {
      jobs: ["연구원", "소프트웨어 개발자", "수학자", "철학자", "과학자"],
      style: "INTP는 자신의 관심 분야에서 깊이 있는 연구를 진행합니다. 이론적 기초 위에 창의적인 해결책을 제시하지만, 실행 단계에서는 지원이 필요할 수 있습니다.",
      avoid: "감정 중심의 업무 환경, 이론 없는 실행 업무, 창의성이 제약되는 환경"
    },
    compatibility: {
      best: { type: "ENTJ", reason: "ENTJ의 전략성과 INTP의 분석력이 강력한 시너지를 만듭니다." },
      good: ["INTJ (깊이 있는 사고)", "ENTP (지적 대화)"],
      challenge: { type: "ESFP", reason: "INTP의 분석성과 ESFP의 실행성이 충돌할 수 있습니다." },
      caution: { type: "ESFJ", reason: "근본적으로 다른 관심사로 이해되기 어려울 수 있습니다." }
    }
  },
  ESTP: {
    title: "대담한 사업가",
    personality: {
      core: "ESTP는 에너지가 넘치고 모험을 즐기는 사업가입니다. 현재의 순간에 집중하고, 변화하는 상황에 빠르게 적응합니다. 행동 지향적이며 실제 결과를 중시합니다.",
      strengths: ["뛰어난 적응력과 행동력", "현재 상황에 대한 민첩한 대응", "사교성과 카리스마", "문제 해결의 빠른 속도"],
      weaknesses: ["충동성", "장기 계획 부족", "타인의 감정 무시", "일관성 부족"],
      growth: "때로는 신중한 계획도 필요합니다. 충동적인 결정 전에 잠시 생각해보는 습관을 들여보세요. 타인의 감정을 더 고려하면 관계가 더 깊어질 것입니다."
    },
    love: {
      expression: "ESTP는 흥미로운 경험을 함께 나누고 싶어합니다. 직접적인 표현과 행동으로 사랑을 보여주며, 상대와의 신나는 모험을 추구합니다.",
      strengths: ["직접적이고 솔직한 표현", "함께하는 신나는 경험", "활력 있는 관계", "현재의 순간 즐기기"],
      conflict: "갈등 상황에서 상대의 감정을 무시하고 논쟁으로 치달을 수 있습니다. 상대의 말을 듣고 이해하려는 노력이 필요합니다.",
      idealPartner: "ISFP는 ESTP의 행동성을 부드럽게 하고 감정적 깊이를 더할 수 있습니다."
    },
    career: {
      jobs: ["영업사원", "기업가", "소방관", "정찰요원", "스포츠 선수"],
      style: "ESTP는 도전적인 상황에서 최고의 능력을 발휘합니다. 빠르게 변하는 환경에 적응하고, 실제 문제를 신속하게 해결합니다.",
      avoid: "반복적이고 지루한 업무, 감정 중심의 환경, 장기간의 준비 단계"
    },
    compatibility: {
      best: { type: "ISFP", reason: "ISFP의 감정과 ESTP의 행동력이 좋은 균형을 만듭니다." },
      good: ["ESFP (공통의 활력)", "ISFJ (감정의 이해)"],
      challenge: { type: "INFP", reason: "ESTP의 직선적 태도와 INFP의 감정 중심성이 충돌할 수 있습니다." },
      caution: { type: "INFJ", reason: "행동 중심 vs 감정 중심으로 이해되기 어려울 수 있습니다." }
    }
  },
  ESFP: {
    title: "생생한 연예인",
    personality: {
      core: "ESFP는 현재의 순간을 최대한 즐기는 생생한 성격입니다. 사교적이고 따뜻하며, 주변 사람들의 분위기를 밝게 만듭니다. 경험을 통해 배우고, 실제 감정 교류를 중시합니다.",
      strengths: ["뛰어난 사교성과 따뜻함", "현재의 즐거움 창출", "변화하는 상황에 유연함", "주변을 밝히는 카리스마"],
      weaknesses: ["장기 계획 부족", "일관성 부족", "깊이 있는 사고 부족", "책임감 미흡"],
      growth: "미래도 중요하다는 것을 기억하세요. 현재를 즐기면서도 책임 있는 선택을 하는 균형을 찾아보세요. 더 깊이 있는 생각을 하면 삶이 더 풍요로워질 것입니다."
    },
    love: {
      expression: "ESFP는 상대와 함께하는 즐거운 시간을 가장 중시합니다. 직접적이고 따뜻한 감정 표현으로 사랑을 보여주며, 신나는 경험을 함께 원합니다.",
      strengths: ["따뜻하고 직접적인 애정 표현", "함께 즐거운 시간 창출", "상대를 기쁘게 하려는 노력", "감정 공유의 즉각성"],
      conflict: "갈등 상황에서 진지한 대화보다 상황을 피하려 할 수 있습니다. 때로는 어려운 대화도 필요하다는 것을 인정하세요.",
      idealPartner: "ISTJ는 ESFP의 밝음을 받아주고 안정성을 제공하는 좋은 짝입니다."
    },
    career: {
      jobs: ["연예인", "판매원", "이벤트 기획자", "관광 가이드", "유흥업종"],
      style: "ESFP는 사람과 만나고 상호작용하는 일에서 빛납니다. 즐거운 분위기를 만들고 현재의 상황에 신속하게 대응하며 인기를 얻습니다.",
      avoid: "단조로운 작업 환경, 혼자 하는 장시간의 업무, 감정이 필요 없는 일"
    },
    compatibility: {
      best: { type: "ISTJ", reason: "ESFP의 밝음과 ISTJ의 안정성이 완벽한 조화를 이룹니다." },
      good: ["ISFJ (따뜻함과 배려)", "ESTP (공통의 활력)"],
      challenge: { type: "INFJ", reason: "ESFP의 표면성과 INFJ의 깊이가 충돌할 수 있습니다." },
      caution: { type: "INTJ", reason: "근본적으로 다른 가치관으로 이해되기 어려울 수 있습니다." }
    }
  },
  ENFP: {
    title: "열정적인 활동가",
    personality: {
      core: "ENFP는 호기심이 많고 가능성을 추구하는 활동가입니다. 새로운 아이디어와 경험을 좋아하며, 주변 사람들에게 영감을 줍니다. 낙관적이고 따뜻하며, 인간관계를 중시합니다.",
      strengths: ["뛰어난 창의성과 호기심", "사람들을 영감으로 이끄는 능력", "긍정적인 에너지", "적응 능력"],
      weaknesses: ["산만함", "결정 어려움", "책임감 부족", "깊이 있는 집중 어려움"],
      growth: "한 가지에 집중하는 법을 배우세요. 완성하는 것도 중요합니다. 좋은 의도와 완벽한 실행이 함께할 때 진정한 변화를 만들 수 있습니다."
    },
    love: {
      expression: "ENFP는 상대와의 모든 순간을 특별하게 만들고 싶어합니다. 열정적이고 솔직한 감정 표현으로 상대에게 활력을 줍니다.",
      strengths: ["열정적인 감정 표현", "끊임없는 신선한 경험 제시", "상대의 가능성을 믿어주기", "긍정적인 에너지"],
      conflict: "갈등 상황에서 심각한 대화를 회피하거나 과도하게 낙관할 수 있습니다. 때로는 현실을 직시하고 진지하게 문제를 해결해야 한다는 것을 기억하세요.",
      idealPartner: "INTJ는 ENFP의 창의성을 이해하면서도 그라운드를 제공할 수 있습니다."
    },
    career: {
      jobs: ["마케터", "트레이너", "창업가", "크리에이터", "상담가"],
      style: "ENFP는 다양한 프로젝트에서 아이디어를 제시하고 팀을 영감으로 이끕니다. 새로운 가능성을 발견하고 기존의 방식을 개선하려는 노력을 계속합니다.",
      avoid: "반복적인 작업, 창의성이 제한되는 환경, 감정 없는 의무"
    },
    compatibility: {
      best: { type: "INTJ", reason: "INTJ의 전략성과 ENFP의 창의성이 시너지를 만들어냅니다." },
      good: ["INFJ (감정의 깊이)", "INFP (감정의 공유)"],
      challenge: { type: "ISTJ", reason: "ENFP의 변화성과 ISTJ의 안정성이 충돌할 수 있습니다." },
      caution: { type: "ISTP", reason: "표현과 침묵의 차이로 이해되기 어려울 수 있습니다." }
    }
  },
  ENTP: {
    title: "독창적인 변론가",
    personality: {
      core: "ENTP는 독창적이고 논쟁을 좋아하는 변론가입니다. 다양한 관점에서 상황을 분석하고, 존재하는 방식에 의문을 제기합니다. 지적인 도전을 즐기고, 창의적인 해결책을 찾는 것을 좋아합니다.",
      strengths: ["뛰어난 논리성과 설득력", "다양한 관점의 분석", "창의적인 문제해결", "적응 능력"],
      weaknesses: ["논쟁적인 태도", "일관성 부족", "감정 이해 어려움", "현실성 부족"],
      growth: "모든 것이 논쟁 대상이 되어야 하는 것은 아닙니다. 때로는 상대를 이기기보다 이해하려는 태도가 더 가치 있을 수 있습니다. 타인의 감정도 존중하세요."
    },
    love: {
      expression: "ENTP는 지적인 대화와 신나는 논쟁을 통해 상대와 연결됩니다. 열정적이고 자극적인 관계를 추구하며, 상대의 생각을 존경합니다.",
      strengths: ["깊이 있는 지적 대화", "상대의 성장을 자극", "새로운 관점 제시", "열정적인 지원"],
      conflict: "갈등 상황에서 상대를 이기려 하거나 과도하게 논쟁할 수 있습니다. 상대의 감정도 타당하다는 것을 인정하는 것이 중요합니다.",
      idealPartner: "INTJ나 ENTJ는 ENTP의 지적 수준을 이해하고 대화할 수 있습니다."
    },
    career: {
      jobs: ["변호사", "기업가", "발명가", "컨설턴트", "저널리스트"],
      style: "ENTP는 기존의 방식에 의문을 제기하고 새로운 가능성을 제시합니다. 창의적인 전략으로 문제를 해결하며, 팀 내에서 자극적인 논의를 이끕니다.",
      avoid: "규칙만 중시하는 환경, 창의성이 억압되는 조직, 감정만 중시하는 업무"
    },
    compatibility: {
      best: { type: "INTJ", reason: "두 유형 모두 지적이며 장기적 비전을 공유할 수 있습니다." },
      good: ["INTP (깊이 있는 대화)", "ENTJ (전략 공유)"],
      challenge: { type: "ISFJ", reason: "논리 중심과 감정 중심의 차이로 갈등이 생길 수 있습니다." },
      caution: { type: "ESFJ", reason: "근본적 가치관 차이로 이해되기 어려울 수 있습니다." }
    }
  },
  ESTJ: {
    title: "강력한 리더",
    personality: {
      core: "ESTJ는 체계적이고 현실적이며 리더십 능력이 뛰어난 유형입니다. 규칙과 질서를 중시하고 효율성을 추구하며, 목표 달성을 위해 헌신합니다. 신뢰할 수 있고 책임감 있는 지도자입니다.",
      strengths: ["뛰어난 리더십과 조직력", "현실적이고 효율적인 사고", "강한 의지와 실행력", "책임감"],
      weaknesses: ["경직된 사고", "감정 표현 부족", "변화에 대한 저항", "타인의 감정 무시"],
      growth: "규칙도 때로는 유연하게 적용해야 합니다. 타인의 감정도 중요한 정보라는 것을 배우세요. 따뜻한 리더십이 더 큰 영향력을 만들 수 있습니다."
    },
    love: {
      expression: "ESTJ는 책임 있는 파트너입니다. 약속을 지키고 미래를 계획하며, 상대를 위한 안정적인 기반을 만들려고 노력합니다.",
      strengths: ["신뢰할 수 있는 약속 이행", "장기적 미래 계획", "책임 있는 태도", "안정적인 관계 추구"],
      conflict: "갈등 상황에서 논리적으로만 분석하려 상대의 감정을 무시할 수 있습니다. 상대의 감정 표현을 먼저 들어주는 것이 중요합니다.",
      idealPartner: "ISFP는 ESTJ의 엄격함을 부드럽게 하고 감정적 깊이를 더할 수 있습니다."
    },
    career: {
      jobs: ["경영자", "행정가", "군인", "프로젝트 관리자", "감독관"],
      style: "ESTJ는 조직을 이끌고 시스템을 구축합니다. 명확한 목표와 효율적인 프로세스로 팀을 움직이며, 결과 지향적으로 일합니다.",
      avoid: "모호한 지시, 감정 중심의 의사결정, 자주 바뀌는 방침"
    },
    compatibility: {
      best: { type: "ISFP", reason: "ISFP의 감정과 ESTJ의 리더십이 좋은 균형을 만듭니다." },
      good: ["ISTJ (신뢰와 안정)", "ESFJ (배려와 책임)"],
      challenge: { type: "INFP", reason: "ESTJ의 실용성과 INFP의 이상주의가 충돌할 수 있습니다." },
      caution: { type: "ENFP", reason: "계획성과 자유성의 차이로 갈등이 생길 수 있습니다." }
    }
  },
  ESFJ: {
    title: "따뜻한 후원자",
    personality: {
      core: "ESFJ는 타인을 돌보고 배려하는 따뜻한 후원자입니다. 조화로운 관계를 중시하고 집단의 필요를 자신의 책임으로 여깁니다. 사교적이고 신뢰할 수 있으며, 다른 사람의 인정과 감사를 받는 것을 의미 있게 느낍니다.",
      strengths: ["뛰어난 사교성과 배려심", "조화로운 관계 형성", "책임감과 헌신성", "타인의 필요에 민감함"],
      weaknesses: ["타인의 의견에 의존", "비판에 민감함", "자신의 필요 무시", "고집"],
      growth: "때로는 자신의 의견도 중요합니다. 모든 사람을 기쁘게 할 수 없다는 것을 받아들이세요. 자신을 먼저 챙기는 것이 더 나은 도움을 줄 수 있습니다."
    },
    love: {
      expression: "ESFJ는 상대와 함께 보내는 시간을 소중히 하고, 작은 배려로 사랑을 표현합니다. 가족 같은 따뜻한 관계를 원하며, 상대의 행복을 자신의 행복으로 여깁니다.",
      strengths: ["상대의 필요에 민감한 배려", "따뜻한 감정 표현", "함께 성장하려는 노력", "신뢰 있는 파트너"],
      conflict: "갈등 상황에서 상대를 상처 주는 것을 두려워해 자신의 의견을 표현하지 못할 수 있습니다. 솔직한 표현도 사랑의 일부라는 것을 기억하세요.",
      idealPartner: "ISFP는 ESFJ의 배려를 받아주고 감정적 깊이를 더할 수 있습니다."
    },
    career: {
      jobs: ["간호사", "교사", "인사담당자", "사회복지사", "고객서비스담당자"],
      style: "ESFJ는 팀 내에서 조화와 만족도를 높이는 역할을 합니다. 타인과의 관계를 중시하고 배려 있게 일하며, 조직의 문화를 형성합니다.",
      avoid: "냉정한 업무 환경, 자신의 기여가 무시되는 조직, 인간관계가 없는 일"
    },
    compatibility: {
      best: { type: "ISFP", reason: "ISFP의 미적 감각과 ESFJ의 배려심이 아름다운 조화를 이룹니다." },
      good: ["ISFJ (공감과 이해)", "ISTJ (신뢰와 안정)"],
      challenge: { type: "INTP", reason: "감정 중심과 논리 중심의 차이로 갈등이 생길 수 있습니다." },
      caution: { type: "INTJ", reason: "근본적으로 다른 가치관으로 이해되기 어려울 수 있습니다." }
    }
  },
  ENFJ: {
    title: "카리스마 있는 지도자",
    personality: {
      core: "ENFJ는 사교적이고 따뜻하면서도 강한 리더십을 가진 지도자입니다. 타인의 성장을 돕고 영감을 주는 것을 의미 있게 느끼며, 공감 능력과 설득력이 뛰어납니다. 조화로운 집단을 만드는 것을 좋아합니다.",
      strengths: ["뛰어난 리더십과 카리스마", "타인의 성장을 돕는 능력", "뛰어난 공감 능력", "효과적인 소통"],
      weaknesses: ["과도한 이상주의", "비판에 민감함", "타인의 의견 강요", "자신의 감정 무시"],
      growth: "모든 사람을 변화시킬 수 없다는 것을 받아들이세요. 때로는 타인의 선택을 존중하는 것도 필요합니다. 자신의 감정도 소중히 여겨보세요."
    },
    love: {
      expression: "ENFJ는 상대의 성장을 지원하고, 열정적이고 깊은 연결을 추구합니다. 상대가 최고의 버전이 되도록 격려하며, 진정한 감정 교류를 원합니다.",
      strengths: ["상대의 성장을 적극 지원", "열정적인 감정 표현", "깊이 있는 대화", "카리스마 있는 관계"],
      conflict: "갈등 상황에서 상대를 자신의 관점으로 설득하려 할 수 있습니다. 상대의 의견을 존중하고 이해하려는 자세가 중요합니다.",
      idealPartner: "INFP는 ENFJ의 리더십을 믿으면서도 감정적 깊이를 나눌 수 있습니다."
    },
    career: {
      jobs: ["리더", "강연가", "교육자", "상담가", "인사담당자"],
      style: "ENFJ는 팀을 이끌고 영감을 줍니다. 명확한 비전을 제시하고 타인의 성장을 지원하며, 카리스마 있는 리더십으로 조직을 발전시킵니다.",
      avoid: "감정이 없는 환경, 타인의 성장이 배제되는 일, 개인주의만 중시하는 조직"
    },
    compatibility: {
      best: { type: "INFP", reason: "INFP의 감정적 깊이와 ENFJ의 리더십이 완벽한 조화를 이룹니다." },
      good: ["ENFP (공통의 열정)", "INFJ (깊이 있는 대화)"],
      challenge: { type: "ISTP", reason: "감정과 현실의 차이로 이해되기 어려울 수 있습니다." },
      caution: { type: "INTP", reason: "감정 표현의 차이로 갈등이 생길 수 있습니다." }
    }
  },
  ENTJ: {
    title: "단호한 사령관",
    personality: {
      core: "ENTJ는 지적이고 단호하며 목표 달성에 집중하는 사령관입니다. 전략적 사고와 효율성을 추구하며, 타인을 이끌고 조직을 발전시키는 능력이 뛰어납니다. 자신감 있고 독립적이며 논리적입니다.",
      strengths: ["뛰어난 전략적 사고와 리더십", "강한 의지와 실행력", "효율적인 의사결정", "장기 비전 제시"],
      weaknesses: ["감정 표현 부족", "타인의 감정 무시", "지나친 자신감", "경직된 태도"],
      growth: "모든 것이 논리로 결정되는 것은 아닙니다. 타인의 감정도 중요한 정보라는 것을 배우세요. 따뜻한 리더십이 더 강력한 영향력을 만들 수 있습니다."
    },
    love: {
      expression: "ENTJ는 상대를 존경하고 신뢰할 때 깊은 헌신을 보여줍니다. 상대의 지적 능력을 높이 평가하며, 함께 성장할 수 있는 파트너를 원합니다.",
      strengths: ["명확한 목표와 비전 공유", "상대의 성장 지원", "신뢰할 수 있는 약속", "강한 의지"],
      conflict: "갈등 상황에서 논리로만 분석하려 상대의 감정을 무시할 수 있습니다. 상대의 감정도 타당하다는 것을 인정하는 것이 관계를 개선합니다.",
      idealPartner: "INTP나 ENFP는 ENTJ의 지적 능력을 이해하고 감정적 균형을 제공할 수 있습니다."
    },
    career: {
      jobs: ["CEO", "경영컨설턴트", "전략가", "투자가", "경영자"],
      style: "ENTJ는 조직의 미래를 설계하고 이끕니다. 전략적 계획으로 목표를 달성하며, 강한 리더십으로 팀을 움직이고 조직을 성장시킵니다.",
      avoid: "감정 중심의 환경, 모호한 지시, 자신의 능력을 제약하는 조직"
    },
    compatibility: {
      best: { type: "INTP", reason: "INTP의 분석력과 ENTJ의 전략성이 강력한 시너지를 만듭니다." },
      good: ["INTJ (깊이 있는 사고)", "ENTP (지적 대화)"],
      challenge: { type: "ISFJ", reason: "ENTJ의 차가움과 ISFJ의 배려심이 충돌할 수 있습니다." },
      caution: { type: "ESFP", reason: "근본적으로 다른 관심사로 이해되기 어려울 수 있습니다." }
    }
  }
};

export function MbtiResultScreen({
  result,
  onRestart,
}: {
  result: string;
  onRestart: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"personality" | "love" | "career" | "compatibility">("personality");
  const { sdk } = usePiAuth();
  const { language } = useI18n();
  const [userBalance, setUserBalance] = useState<number>(0);
  const [loadingTab, setLoadingTab] = useState<string | null>(null);

  const selectedMBTI_DATA = language === "en" ? MBTI_DATA_EN : (language === "ja" ? MBTI_DATA_JA : (language === "zh" ? MBTI_DATA_ZH : (language === "es" ? MBTI_DATA_ES : (language === "fr" ? MBTI_DATA_FR : (language === "de" ? MBTI_DATA_DE : (language === "pt" ? MBTI_DATA_PT : (language === "hi" ? MBTI_DATA_HI : (language === "vi" ? MBTI_DATA_VI : (language === "th" ? MBTI_DATA_TH : MBTI_DATA)))))))));


  const data = selectedMBTI_DATA[result];
  if (!data) return null;

  // Fetch user balance on mount
  useEffect(() => {
    const fetchBalance = async () => {
      try {
        // 먼저 localStorage에서 프로필 데이터 조회
        const profileDataStr = localStorage.getItem("profileData");
        if (profileDataStr) {
          const profileData = JSON.parse(profileDataStr);
          if (profileData && profileData.points !== undefined) {
            setUserBalance(profileData.points);
            console.log("[v0] Points loaded from localStorage:", profileData.points);
            return;
          }
        }
        
        // localStorage에 없으면 SDK에서 조회
        if (sdk) {
          const balance = await sdk.state.userBalance();
          if (balance && balance.userBalance) {
            const pointBalance = balance.userBalance.find((item: any) => item.key === 'point');
            const points = pointBalance ? parseInt(pointBalance.balance) : 0;
            setUserBalance(points);
            console.log("[v0] Points loaded from SDK:", points);
          }
        }
      } catch (error) {
        console.error("[v0] Failed to fetch user balance:", error);
        // 오류 시 localStorage 재시도
        try {
          const profileDataStr = localStorage.getItem("profileData");
          if (profileDataStr) {
            const profileData = JSON.parse(profileDataStr);
            if (profileData && profileData.points !== undefined) {
              setUserBalance(profileData.points);
            }
          }
        } catch (e) {
          console.error("[v0] Failed to load from localStorage:", e);
        }
      }
    };

    fetchBalance();
    
    // 포인트 변경 감지를 위해 주기적으로 확인
    const interval = setInterval(fetchBalance, 2000);
    return () => clearInterval(interval);
  }, [sdk]);

  const handlePaidTabClick = (tabName: string) => {
    if (userBalance < 10) {
      return;
    }

    // 즉시 탭 열기
    setActiveTab(tabName as any);
    
    // 포인트 차감 처리
    try {
      const profileDataStr = localStorage.getItem("profileData");
      if (profileDataStr) {
        const profileData = JSON.parse(profileDataStr);
        const newPoints = Math.max(0, (profileData.points || 0) - 10);
        profileData.points = newPoints;
        localStorage.setItem("profileData", JSON.stringify(profileData));
        setUserBalance(newPoints);
        console.log("[v0] Points updated to:", newPoints);
      }
    } catch (error) {
      console.error("[v0] Failed to update localStorage:", error);
    }

    // SDK 결제 요청 (비동기이지만 UI 업데이트는 이미 완료)
    if (sdk) {
      sdk.payment.requestPayment({
        amount: '10',
        productId: 'mbti-analysis',
        memo: `MBTI ${tabName} 분석`
      }).catch((error) => {
        console.error("[v0] Payment request error:", error);
      });
    }
  };

  return (
    <div className="w-full">
      <Header />
      <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <div id="mbti-result-card" className="bg-white rounded-3xl shadow-xl p-8">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
            {getTranslation(language, "mbti.result.personality")}
          </h1>
          <div className="text-6xl font-bold text-purple-600 mb-4">{result}</div>
          <p className="text-xl text-gray-700 font-semibold">
            {data.title}
          </p>

          {/* 포인트 정보 */}
          <div className="mt-4 flex items-center justify-center">
            <span className="text-sm font-semibold text-gray-600">{getTranslation(language, "mbti.result.points")}: <span className="text-purple-600 font-bold">{userBalance}</span></span>
          </div>
        </div>

      {/* 무료 기본 정보 */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500 mb-8">
        <h3 className="text-lg font-bold text-purple-600 mb-3">{getTranslation(language, "mbti.result.traits")}</h3>
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {data.personality?.core || ""}
        </p>
      </div>

      {/* 탭 버튼 */}
      <div className="flex gap-2 mb-6 flex-wrap">
        <button
          onClick={() => setActiveTab("personality")}
          className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all text-sm ${
            activeTab === "personality"
              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {getTranslation(language, "mbti.result.traits")}
        </button>
        <button
          onClick={() => handlePaidTabClick("love")}
          disabled={userBalance < 10}
          className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all text-sm ${
            activeTab === "love"
              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              : "bg-gray-100 text-gray-700"
          } ${userBalance < 10 ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {getTranslation(language, "mbti.result.love")} {userBalance < 10 && `(${getTranslation(language, "common.locked")})`}
        </button>
        <button
          onClick={() => handlePaidTabClick("career")}
          disabled={userBalance < 10}
          className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all text-sm ${
            activeTab === "career"
              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              : "bg-gray-100 text-gray-700"
          } ${userBalance < 10 ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {getTranslation(language, "mbti.result.career")} {userBalance < 10 && `(${getTranslation(language, "common.locked")})`}
        </button>
        <button
          onClick={() => handlePaidTabClick("compatibility")}
          disabled={userBalance < 10}
          className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all text-sm ${
            activeTab === "compatibility"
              ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
              : "bg-gray-100 text-gray-700"
          } ${userBalance < 10 ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {getTranslation(language, "mbti.result.compatibility")} {userBalance < 10 && `(${getTranslation(language, "common.locked")})`}
        </button>
      </div>

      {/* 탭 콘텐츠 */}
      <div className="mb-8">
        {activeTab === "personality" && (
          <div className="space-y-4">
            <>
              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
                <h3 className="text-lg font-bold text-purple-600 mb-3">{getTranslation(language, "mbti.result.core")}</h3>
                <p className="text-gray-700 leading-relaxed line-clamp-none">
                  {data.personality.core}
                </p>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
                <h3 className="text-lg font-bold text-green-600 mb-3">{getTranslation(language, "mbti.result.strengths")}</h3>
                <ul className="space-y-2">
                  {data.personality.strengths.map((s, i) => (
                    <li key={i} className="text-gray-700 flex items-start gap-2">
                      <span className="text-green-600 font-bold">●</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-orange-500">
                <h3 className="text-lg font-bold text-orange-600 mb-3">{getTranslation(language, "mbti.result.weaknesses")}</h3>
                <ul className="space-y-2">
                  {data.personality.weaknesses.map((w, i) => (
                    <li key={i} className="text-gray-700 flex items-start gap-2">
                      <span className="text-orange-600 font-bold">●</span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
                <h3 className="text-lg font-bold text-blue-600 mb-3">{getTranslation(language, "mbti.result.growth")}</h3>
                <p className="text-gray-700 leading-relaxed">
                  {data.personality.growth}
                </p>
              </div>
            </>
          </div>
        )}

        {activeTab === "love" && (
          <div className="space-y-4">
            {userBalance < 10 ? (
              <div className="bg-yellow-50 rounded-2xl shadow-lg p-6 border-l-4 border-yellow-500 text-center">
                <h3 className="text-lg font-bold text-yellow-600 mb-2">{language === "en" ? "Insufficient Points" : language === "ja" ? "ポイント不足" : language === "zh" ? "积分不足" : language === "es" ? "Puntos insuficientes" : language === "fr" ? "Points insuffisants" : language === "de" ? "Unzureichende Punkte" : language === "pt" ? "Pontos insuficientes" : language === "hi" ? "अपर्याप्त अंक" : language === "vi" ? "Điểm Không Đủ" : language === "th" ? "คะแนนไม่เพียงพอ" : "포인트 부족"}</h3>
                <p className="text-gray-700">{language === "en" ? "A minimum of 10 points is required to view this section." : language === "ja" ? "このセクションを表示するには最低10ポイントが必要です。" : language === "zh" ? "查看此部分至少需要10个积分。" : language === "es" ? "Se requiere un mínimo de 10 puntos para ver esta sección." : language === "fr" ? "Un minimum de 10 points est requis pour afficher cette section." : language === "de" ? "Mindestens 10 Punkte sind erforderlich, um diesen Bereich anzuzeigen." : language === "pt" ? "Um mínimo de 10 pontos é necessário para ver esta seção." : language === "hi" ? "इस सेक्शन को देखने के लिए कम से कम 10 अंकों की आवश्यकता है।" : language === "vi" ? "Cần tối thiểu 10 điểm để xem phần này." : language === "th" ? "ต้องมีคะแนนอย่างน้อย 10 คะแนนเพื่อดูส่วนนี้" : "이 항목을 보려면 최소 10포인트가 필요합니다."}</p>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-pink-500">
                  <h3 className="text-lg font-bold text-pink-600 mb-3">{language === "en" ? "Love Expression" : language === "ja" ? "恋愛表現" : language === "zh" ? "爱情表达" : language === "es" ? "Expresión de atracción" : language === "fr" ? "Expression de l'amour" : language === "de" ? "Ausdruck von Zuneigung" : language === "pt" ? "Expressão de afeto" : language === "hi" ? "प्रेम अभिव्यक्ति" : language === "vi" ? "Biểu Hiện Tình Yêu" : language === "th" ? "การแสดงออกถึงความรัก" : "호감 표현"}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {data.love.expression}
                  </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-rose-500">
                  <h3 className="text-lg font-bold text-rose-600 mb-3">{language === "en" ? "Love Strengths" : language === "ja" ? "恋愛の長所" : language === "zh" ? "爱情優勢" : language === "es" ? "Ventajas de la relación" : language === "fr" ? "Forces romantiques" : language === "de" ? "Stärken in der Liebe" : language === "pt" ? "Pontos fortes do amor" : language === "hi" ? "प्रेम शक्तियां" : language === "vi" ? "Điểm Mạnh Trong Tình Yêu" : language === "th" ? "จุดแข็งในความรัก" : "연애의 장점"}</h3>
                  <ul className="space-y-2">
                    {data.love.strengths.map((s, i) => (
                      <li key={i} className="text-gray-700 flex items-start gap-2">
                        <span className="text-rose-600 font-bold">●</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-red-500">
                  <h3 className="text-lg font-bold text-red-600 mb-3">{language === "en" ? "Conflict Response" : language === "ja" ? "対立反応" : language === "zh" ? "冲突反应" : language === "es" ? "Reacción ante conflictos" : language === "fr" ? "Réaction aux conflits" : language === "de" ? "Konfliktverhalten" : language === "pt" ? "Resposta a conflitos" : language === "hi" ? "विरोध प्रतिक्रिया" : language === "vi" ? "Phản Ứng Khi Có Xung Đột" : language === "th" ? "การตอบสนองต่อความขัดแย้ง" : "갈등 반응"}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {data.love.conflict}
                  </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
                  <h3 className="text-lg font-bold text-purple-600 mb-3">{language === "en" ? "Ideal Partner" : language === "ja" ? "理想のパートナー" : language === "zh" ? "理想伴侣" : language === "es" ? "Pareja compatible" : language === "fr" ? "Partenaire idéal" : language === "de" ? "Passender Partner" : language === "pt" ? "Parceiro ideal" : language === "hi" ? "आदर्श साथी" : language === "vi" ? "Người Bạn Đời Lý Tưởng" : language === "th" ? "คู่ที่เหมาะสม" : "잘 맞는 상대"}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {data.love.idealPartner}
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "career" && (
          <div className="space-y-4">
            {userBalance < 10 ? (
              <div className="bg-yellow-50 rounded-2xl shadow-lg p-6 border-l-4 border-yellow-500 text-center">
                <h3 className="text-lg font-bold text-yellow-600 mb-2">{language === "en" ? "Insufficient Points" : language === "ja" ? "ポイント不足" : language === "zh" ? "积分不足" : language === "es" ? "Puntos insuficientes" : language === "fr" ? "Points insuffisants" : language === "de" ? "Unzureichende Punkte" : language === "pt" ? "Pontos insuficientes" : language === "hi" ? "अपर्याप्त अंक" : language === "vi" ? "Điểm Không Đủ" : language === "th" ? "คะแนนไม่เพียงพอ" : "포인트 부족"}</h3>
                <p className="text-gray-700">{language === "en" ? "A minimum of 10 points is required to view this section." : language === "ja" ? "このセクションを表示するには最低10ポイントが必要です。" : language === "zh" ? "查看此部分至少需要10个积分。" : language === "es" ? "Se requiere un mínimo de 10 puntos para ver esta sección." : language === "fr" ? "Un minimum de 10 points est requis pour afficher cette section." : language === "de" ? "Mindestens 10 Punkte sind erforderlich, um diesen Bereich anzuzeigen." : language === "pt" ? "Um mínimo de 10 pontos é necessário para ver esta seção." : language === "hi" ? "इस सेक्शन को देखने के लिए कम से कम 10 अंकों की आवश्यकता है।" : language === "vi" ? "Cần tối thiểu 10 điểm để xem phần này." : language === "th" ? "ต้องมีคะแนนอย่างน้อย 10 คะแนนเพื่อดูส่วนนี้" : "이 항목을 보려면 최소 10포인트가 필요합니다."}</p>
              </div>
            ) : (
              <>
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
                  <h3 className="text-lg font-bold text-blue-600 mb-3">{language === "en" ? "Recommended Careers" : language === "ja" ? "推奨職業" : language === "zh" ? "推荐职业" : language === "es" ? "Carreras recomendadas" : language === "fr" ? "Carrières recommandées" : language === "de" ? "Empfohlene Berufe" : language === "pt" ? "Carreiras recomendadas" : language === "hi" ? "अनुशंसित कैरियर" : language === "vi" ? "Nghề Nghiệp Được Khuyến Nghị" : language === "th" ? "อาชีพที่แนะนำ" : "추천 직업"}</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.career.jobs.map((job, i) => (
                      <span
                        key={i}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold"
                      >
                        {job}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-cyan-500">
                  <h3 className="text-lg font-bold text-cyan-600 mb-3">{language === "en" ? "Career Style" : language === "ja" ? "仕事スタイル" : language === "zh" ? "工作风格" : language === "es" ? "Estilo de trabajo" : language === "fr" ? "Style professionnel" : language === "de" ? "Arbeitsstil" : language === "pt" ? "Estilo profissional" : language === "hi" ? "कैरियर शैली" : language === "vi" ? "Phong Cách Làm Việc" : language === "th" ? "สไตล์อาชีพ" : "업무 스타일"}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {data.career.style}
                  </p>
                </div>
                <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-teal-500">
                  <h3 className="text-lg font-bold text-teal-600 mb-3">{language === "en" ? "Environments to Avoid" : language === "ja" ? "避けるべき環境" : language === "zh" ? "应避免的环境" : language === "es" ? "Ambiente a evitar" : language === "fr" ? "Environnements à éviter" : language === "de" ? "Zu vermeidendes Umfeld" : language === "pt" ? "Ambientes a evitar" : language === "hi" ? "बचने के लिए परिवेश" : language === "vi" ? "Môi Trường Nên Tránh" : language === "th" ? "สภาพแวดล้อมที่ต้องหลีกเลี่ยง" : "피해야 할 환경"}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {data.career.avoid}
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "compatibility" && (
          <div className="space-y-4">
            {userBalance < 10 ? (
              <div className="bg-yellow-50 rounded-2xl shadow-lg p-6 border-l-4 border-yellow-500 text-center">
                <h3 className="text-lg font-bold text-yellow-600 mb-2">{language === "en" ? "Insufficient Points" : language === "ja" ? "ポイント不足" : language === "zh" ? "积分不足" : language === "es" ? "Puntos insuficientes" : language === "fr" ? "Points insuffisants" : language === "de" ? "Unzureichende Punkte" : language === "pt" ? "Pontos insuficientes" : language === "hi" ? "अपर्याप्त अंक" : language === "vi" ? "Điểm Không Đủ" : language === "th" ? "คะแนนไม่เพียงพอ" : "포인트 부족"}</h3>
                <p className="text-gray-700">{language === "en" ? "A minimum of 10 points is required to view this section." : language === "ja" ? "このセクションを表示するには最低10ポイントが必要です。" : language === "zh" ? "查看此部分至少需要10个积分。" : language === "es" ? "Se requiere un mínimo de 10 puntos para ver esta sección." : language === "fr" ? "Un minimum de 10 points est requis pour afficher cette section." : language === "de" ? "Mindestens 10 Punkte sind erforderlich, um diesen Bereich anzuzeigen." : language === "pt" ? "Um mínimo de 10 pontos é necessário para ver esta seção." : language === "hi" ? "इस सेक्शन को देखने के लिए कम से कम 10 अंकों की आवश्यकता है।" : language === "vi" ? "Cần tối thiểu 10 điểm để xem phần này." : language === "th" ? "ต้องมีคะแนนอย่างน้อย 10 คะแนนเพื่อดูส่วนนี้" : "이 항목을 보려면 최소 10포인트가 필요합니다."}</p>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg p-6 border-l-4 border-green-500">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-green-600">{language === "en" ? "Best Match" : language === "ja" ? "最高相性" : language === "zh" ? "最佳匹配" : language === "es" ? "Mejor compatibilidad" : language === "fr" ? "Meilleure compatibilité" : language === "de" ? "Beste Kompatibilität" : language === "pt" ? "Melhor compatibilidade" : language === "hi" ? "सर्वश्रेष्ठ मेल" : language === "vi" ? "Cặp Tuyệt Vời" : language === "th" ? "จับคู่ที่ดีที่สุด" : "최고 궁합"}</h3>
                    <span className="text-2xl font-bold text-green-600">
                      {data.compatibility.best.type}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {data.compatibility.best.reason}
                  </p>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
                  <h3 className="text-lg font-bold text-blue-600 mb-3">{language === "en" ? "Good Matches" : language === "ja" ? "良い相性" : language === "zh" ? "良好匹配" : language === "es" ? "Buena compatibilidad" : language === "fr" ? "Bonnes compatibilités" : language === "de" ? "Gute Kompatibilität" : language === "pt" ? "Boas compatibilidades" : language === "hi" ? "अच्छे मेल" : language === "vi" ? "Cặp Tốt" : language === "th" ? "จับคู่ที่ดี" : "좋은 궁합"}</h3>
                  <p className="text-gray-700 leading-relaxed">
                    {data.compatibility.good.join(", ")}
                  </p>
                </div>

                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl shadow-lg p-6 border-l-4 border-yellow-500">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-yellow-600">{language === "en" ? "Challenging Match" : language === "ja" ? "課題相性" : language === "zh" ? "具有挑战的匹配" : language === "es" ? "Compatibilidad desafiante" : language === "fr" ? "Compatibilité challengeante" : language === "de" ? "Herausfordernde Kompatibilität" : language === "pt" ? "Compatibilidade desafiadora" : language === "hi" ? "चुनौतीपूर्ण मेल" : language === "vi" ? "Cặp Thử Thách" : language === "th" ? "จับคู่ที่ท้าทาย" : "도전 궁합"}</h3>
                    <span className="text-xl font-bold text-yellow-600">
                      {data.compatibility.challenge.type}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {data.compatibility.challenge.reason}
                  </p>
                </div>

                <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl shadow-lg p-6 border-l-4 border-red-500">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-red-600">{language === "en" ? "Caution Match" : language === "ja" ? "注意相性" : language === "zh" ? "注意匹配" : language === "es" ? "Compatibilidad a considerar" : language === "fr" ? "Compatibilité à surveiller" : language === "de" ? "Vorsichtige Kompatibilität" : language === "pt" ? "Compatibilidade com ressalva" : language === "hi" ? "सावधानी मेल" : language === "vi" ? "Cặp Cần Cảnh Báo" : language === "th" ? "จับคู่ที่ต้องระวัง" : "주의 궁합"}</h3>
                    <span className="text-xl font-bold text-red-600">
                      {data.compatibility.caution.type}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {data.compatibility.caution.reason}
                  </p>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      </div>

      {/* 공유 및 저장 버튼 */}
      <div className="space-y-4 mb-6">
      </div>

      {/* 버튼 */}
      <div className="flex gap-4">
        <Button
          onClick={onRestart}
          className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-6 rounded-2xl text-lg"
        >
          {getTranslation(language, "mbti.result.retake")}
        </Button>
        <Button
          onClick={() => window.location.href = "/"}
          variant="outline"
          className="flex-1 py-6 rounded-2xl text-lg"
        >
          {getTranslation(language, "mbti.result.home")}
        </Button>
      </div>
      </div>
    </div>
  );
}
