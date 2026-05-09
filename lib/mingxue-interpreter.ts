/**
 * 명리학 기반 개인화 해석 엔진
 * BaZi 분석을 바탕으로 운세, 궁합 등을 생성
 */

import {
  analyzeBaZi,
  CHARACTERISTIC_MAP,
  TENSTAR_MEANING,
  FIVE_ELEMENTS,
  type BaZiAnalysis
} from './mingxue-core';

interface PersonData {
  name: string;
  date: string; // "YYYY-MM-DD-양력" 형식
  time: string; // "HH:MM" 형식
  gender: string;
}

interface LanguageStrings {
  [key: string]: string;
}

// 다국어 번역 문구
const translations: Record<string, LanguageStrings> = {
  ko: {
    analyzing: "운세를 분석 중입니다.",
    characteristic: "님은",
    element_suffix: "의 특성을 가지고 있으며",
    early: "초년",
    middle: "중년",
    late: "말년",
    lifefortune: "평생운 정보를 분석 중입니다.",
    earlyDesc: "새로운 경험과 학습",
    middleDesc: "절정과 성숙",
    lateDesc: "완성과 보람",
    strong: "일간의 오행이 강해서 주도적인 결정과 추진력이 특징입니다.",
    weak: "일간의 오행이 약해서 신중함과 배려가 특징입니다.",
    balanced: "일간의 오행이 균형 잡혀 있어 판단력과 실행력이 조화를 이룹니다.",
    missingElements: "에게는",
    missingElementsDesc: "이(가) 부족한 경향이 있으므로, 이를 보충하는 노력이 운을 높이는 방법입니다.",
    analyzing_category: "정보를 분석 중입니다.",
    dayMaster: "일간",
    strength_label: "오행",
    strong_label: "강함",
    weak_label: "약함",
    balanced_label: "균형",
  },
  hi: {
    analyzing: "भाग्य विश्लेषण कर रहे हैं।",
    characteristic: "का",
    element_suffix: "तत्व की विशेषता है",
    early: "प्रारंभिक वर्ष",
    middle: "मध्य वर्ष",
    late: "बाद के वर्ष",
    lifefortune: "आजीवन भाग्य जानकारी विश्लेषण कर रहे हैं।",
    earlyDesc: "नई अनुभूति और शिक्षा",
    middleDesc: "शीर्ष और परिपक्वता",
    lateDesc: "पूर्णता और संतुष्टि",
    strong: "दिन का तत्व मजबूत है, इसलिए सक्रिय निर्णय लेना और कार्य करना विशेषता है।",
    weak: "दिन का तत्व कमजोर है, इसलिए सावधानी और देखभाल विशेषता है।",
    balanced: "दिन का तत्व संतुलित है, इसलिए निर्णय शक्ति और कार्य क्षमता समन्वित है।",
    missingElements: "के लिए",
    missingElementsDesc: "तत्व की कमी है, इसे पूरा करने के प्रयास भाग्य बढ़ाने का तरीका है।",
    analyzing_category: "जानकारी विश्लेषण कर रहे हैं।",
    dayMaster: "दिन का स्वामी",
    strength_label: "तत्व",
    strong_label: "मजबूत",
    weak_label: "कमजोर",
    balanced_label: "संतुलित",
  },
  en: {
    analyzing: "Analyzing fortune.",
    characteristic: "has",
    element_suffix: "characteristics",
    early: "Early Years",
    middle: "Middle Years",
    late: "Later Years",
    lifefortune: "Analyzing lifetime fortune information.",
    earlyDesc: "New experiences and learning",
    middleDesc: "Peak and maturity",
    lateDesc: "Completion and fulfillment",
    strong: "Day Master element is strong, characterized by proactive decision-making and initiative.",
    weak: "Day Master element is weak, characterized by caution and consideration.",
    balanced: "Day Master element is balanced, harmonizing judgment and action.",
    missingElements: "for",
    missingElementsDesc: "element is deficient, efforts to supplement it are ways to increase fortune.",
    analyzing_category: "Analyzing information.",
    dayMaster: "Day Master",
    strength_label: "Element",
    strong_label: "Strong",
    weak_label: "Weak",
    balanced_label: "Balanced",
  },
  ja: {
    analyzing: "運勢を分析中です。",
    characteristic: "は",
    element_suffix: "の特性を持っており",
    early: "初年",
    middle: "中年",
    late: "晩年",
    lifefortune: "平生運情報を分析中です。",
    earlyDesc: "新しい経験と学習",
    middleDesc: "絶頂と成熟",
    lateDesc: "完成と達成感",
    strong: "日干の五行が強いため、主導的な決定と推進力が特徴です。",
    weak: "日干の五行が弱いため、慎重さと配慮が特徴です。",
    balanced: "日干の五行がバランスしており、判断力と実行力が調和しています。",
    missingElements: "に対して",
    missingElementsDesc: "が不足しているため、これを補充する努力が運を高める方法です。",
    analyzing_category: "情報を分析中です。",
    dayMaster: "日干",
    strength_label: "五行",
    strong_label: "強い",
    weak_label: "弱い",
    balanced_label: "バランス",
  },
  zh: {
    analyzing: "运势分析中。",
    characteristic: "具有",
    element_suffix: "的特性",
    early: "少年",
    middle: "中年",
    late: "晚年",
    lifefortune: "平生运信息分析中。",
    earlyDesc: "新的经验和学习",
    middleDesc: "高峰和成熟",
    lateDesc: "完成和满足",
    strong: "日干五行强，主要特征是主动决策和推动力。",
    weak: "日干五行弱，主要特征是谨慎和体贴。",
    balanced: "日干五行平衡，判断力和执行力协调。",
    missingElements: "对于",
    missingElementsDesc: "五行不足，补充这些五行的努力是提高运势的方法。",
    analyzing_category: "信息分析中。",
    dayMaster: "日干",
    strength_label: "五行",
    strong_label: "强",
    weak_label: "弱",
    balanced_label: "平衡",
  },
  es: {
    analyzing: "Analizando fortuna.",
    characteristic: "tiene",
    element_suffix: "características",
    early: "Años Iniciales",
    middle: "Años Medios",
    late: "Años Posteriores",
    lifefortune: "Analizando información de fortuna de por vida.",
    earlyDesc: "Nuevas experiencias y aprendizaje",
    middleDesc: "Apogeo y madurez",
    lateDesc: "Realización y cumplimiento",
    strong: "El elemento del Maestro del Día es fuerte, caracterizado por toma de decisiones proactiva e iniciativa.",
    weak: "El elemento del Maestro del Día es débil, caracterizado por cautela y consideración.",
    balanced: "El elemento del Maestro del Día está equilibrado, armonizando juicio y acción.",
    missingElements: "para",
    missingElementsDesc: "El elemento es deficiente, los esfuerzos para complementarlo son formas de aumentar la fortuna.",
    analyzing_category: "Analizando información.",
    dayMaster: "Maestro del Día",
    strength_label: "Elemento",
    strong_label: "Fuerte",
    weak_label: "Débil",
    balanced_label: "Equilibrado",
  },
  fr: {
    analyzing: "Analyse de la fortune.",
    characteristic: "a",
    element_suffix: "caractéristiques",
    early: "Premières années",
    middle: "Années moyennes",
    late: "Années tardives",
    lifefortune: "Analyse des informations de fortune pour la vie.",
    earlyDesc: "Nouvelles expériences et apprentissage",
    middleDesc: "Apogée et maturité",
    lateDesc: "Accomplissement et satisfaction",
    strong: "L'élément du Maître du Jour est fort, caractérisé par une prise de décision proactive et une initiative.",
    weak: "L'élément du Maître du Jour est faible, caractérisé par la prudence et la considération.",
    balanced: "L'élément du Maître du Jour est équilibré, harmonisant le jugement et l'action.",
    missingElements: "pour",
    missingElementsDesc: "L'élément est déficient, les efforts pour le compléter sont des moyens d'augmenter la fortune.",
    analyzing_category: "Analyse des informations.",
    dayMaster: "Maître du Jour",
    strength_label: "Élément",
    strong_label: "Fort",
    weak_label: "Faible",
    balanced_label: "Équilibré",
  },
  de: {
    analyzing: "Schicksal wird analysiert.",
    characteristic: "hat",
    element_suffix: "Charakteristiken",
    early: "Frühe Jahre",
    middle: "Mittlere Jahre",
    late: "Späte Jahre",
    lifefortune: "Lebenszeitschicksal wird analysiert.",
    earlyDesc: "Neue Erfahrungen und Lernen",
    middleDesc: "Höhepunkt und Reife",
    lateDesc: "Erfüllung und Zufriedenheit",
    strong: "Das Tag-Herr-Element ist stark, charakterisiert durch proaktive Entscheidungsfindung und Initiative.",
    weak: "Das Tag-Herr-Element ist schwach, charakterisiert durch Vorsicht und Umsicht.",
    balanced: "Das Tag-Herr-Element ist ausgewogen, harmonisiert Urteil und Handlung.",
    missingElements: "für",
    missingElementsDesc: "Element ist mangelhaft, Bemühungen zur Ergänzung sind Wege, das Schicksal zu erhöhen.",
    analyzing_category: "Informationen werden analysiert.",
    dayMaster: "Tag-Herr",
    strength_label: "Element",
    strong_label: "Stark",
    weak_label: "Schwach",
    balanced_label: "Ausgewogen",
  },
  pt: {
    analyzing: "Analisando destino.",
    characteristic: "tem",
    element_suffix: "características",
    early: "Anos Iniciais",
    middle: "Meia-idade",
    late: "Anos Posteriores",
    lifefortune: "Analisando informações de destino vitalício.",
    earlyDesc: "Novas experiências e aprendizado",
    middleDesc: "Auge e maturidade",
    lateDesc: "Realização e satisfação",
    strong: "O elemento Mestre do Dia é forte, caracterizado por tomada de decisão proativa e iniciativa.",
    weak: "O elemento Mestre do Dia é fraco, caracterizado por cautela e consideração.",
    balanced: "O elemento Mestre do Dia está equilibrado, harmonizando julgamento e ação.",
    missingElements: "para",
    missingElementsDesc: "O elemento é deficiente, os esforços para complementá-lo são formas de aumentar o destino.",
    analyzing_category: "Analisando informações.",
    dayMaster: "Mestre do Dia",
    strength_label: "Elemento",
    strong_label: "Forte",
    weak_label: "Fraco",
    balanced_label: "Equilibrado",
  },
};

function getTranslation(language: string, key: string): string {
  return translations[language]?.[key] || translations['ko']?.[key] || key;
}

/**
 * PersonData에서 BaZi 분석 추출
 */
function parsePerson(person: PersonData): BaZiAnalysis | null {
  try {
    const dateStr = person.date.split('(')[0].trim();
    const [yearStr, monthStr, dayStr] = dateStr.split('-');
    const [hourStr, minStr] = person.time.split(':');
    
    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10);
    const day = parseInt(dayStr, 10);
    const hour = parseInt(hourStr, 10) + parseInt(minStr || '0', 10) / 60;
    
    if (isNaN(year) || isNaN(month) || isNaN(day)) {
      return null;
    }
    
    return analyzeBaZi(year, month, day, hour);
  } catch (error) {
    console.error('[v0] Failed to parse person data:', error);
    return null;
  }
}

/**
 * 개인의 핵심 특성 생성
 */
export function generatePersonCharacteristic(person: PersonData, language: string = 'ko'): string {
  const bazi = parsePerson(person);
  if (!bazi) return getTranslation(language, 'analyzing');
  
  const dayMasterElem = bazi.dayMasterElement;
  const strength = bazi.strength;
  const characteristic = CHARACTERISTIC_MAP[dayMasterElem][strength];
  
  const elementNames: Record<string, Record<string, string>> = {
    ko: { '목': '목(木)', '화': '화(火)', '토': '토(土)', '금': '금(金)', '수': '수(水)' },
    hi: { '목': 'लकड़ी', '화': 'आग', '토': 'पृथ्वी', '금': 'धातु', '수': 'जल' },
    en: { '목': 'Wood', '화': 'Fire', '토': 'Earth', '금': 'Metal', '수': 'Water' },
    ja: { '목': '木', '화': '火', '토': '土', '금': '金', '수': '水' },
    zh: { '목': '木', '화': '火', '토': '土', '금': '金', '수': '水' },
    es: { '목': 'Madera', '화': 'Fuego', '토': 'Tierra', '금': 'Metal', '수': 'Agua' },
    fr: { '목': 'Bois', '화': 'Feu', '토': 'Terre', '금': 'Métal', '수': 'Eau' },
    de: { '목': 'Holz', '화': 'Feuer', '토': 'Erde', '금': 'Metall', '수': 'Wasser' },
    pt: { '목': 'Madeira', '화': 'Fogo', '토': 'Terra', '금': 'Metal', '수': 'Água' },
  };
  
  const elemName = elementNames[language]?.[dayMasterElem] || dayMasterElem;
  return `${person.name}${getTranslation(language, 'characteristic')} ${elemName}${getTranslation(language, 'element_suffix')}`;
}

/**
 * 평생운 생성 (명리학 기반)
 */
export function generateLifeFortuneDetail(person: PersonData, period: 'early' | 'middle' | 'late', language: string = 'ko'): string {
  const bazi = parsePerson(person);
  if (!bazi) return getTranslation(language, 'lifefortune');
  
  const elemBalance = bazi.elementBalance;
  const dayMasterElem = bazi.dayMasterElement;
  const strength = bazi.strength;
  
  // 부족한 오행 찾기
  const missingElements = FIVE_ELEMENTS.filter(e => elemBalance[e] <= 1);
  const abundantElements = FIVE_ELEMENTS.filter(e => elemBalance[e] >= 3);
  
  const periodMap: Record<string, { label: string; desc: string }> = {
    early: { 
      label: getTranslation(language, 'early'), 
      desc: getTranslation(language, 'earlyDesc') 
    },
    middle: { 
      label: getTranslation(language, 'middle'), 
      desc: getTranslation(language, 'middleDesc') 
    },
    late: { 
      label: getTranslation(language, 'late'), 
      desc: getTranslation(language, 'lateDesc') 
    }
  };
  
  const p = periodMap[period];
  
  let fortuneText = `${person.name}${getTranslation(language, 'characteristic')}의 ${p.label}은 ${p.desc}의 시기입니다. `;
  
  if (strength === 'strong') {
    fortuneText += getTranslation(language, 'strong') + ' ';
  } else if (strength === 'weak') {
    fortuneText += getTranslation(language, 'weak') + ' ';
  } else {
    fortuneText += getTranslation(language, 'balanced') + ' ';
  }
  
  if (missingElements.length > 0) {
    fortuneText += `${person.name}${getTranslation(language, 'missingElements')}${missingElements.join(', ')}${getTranslation(language, 'missingElementsDesc')} `;
  }
  
  return fortuneText;
}

/**
 * 개선된 카테고리별 운세 생성 (오행과 부족/과잉 분석 기반)
 */
export function generateAdvancedCategoryFortune(person: PersonData, category: string, language: string = 'ko'): string {
  const bazi = parsePerson(person);
  if (!bazi) return `${category} ${getTranslation(language, 'analyzing_category')}`;
  
  const dayMasterElem = bazi.dayMasterElement;
  const elemBalance = bazi.elementBalance;
  const deficient = FIVE_ELEMENTS.filter(e => elemBalance[e] <= 1);
  const excessive = FIVE_ELEMENTS.filter(e => elemBalance[e] >= 3);
  
  // 각 카테고리별 오행 의미
  const categoryElementMap: Record<string, Record<string, string>> = {
    overall: {
      '목': '사업과 활동으로 인한 재물 증가를 기대할 수 있습니다',
      '화': '명확한 판단과 직관력으로 좋은 투자 기회를 잡을 수 있습니다',
      '토': '신뢰와 안정적인 관리로 꾸준한 재정 증가를 이룹니다',
      '금': '원칙과 효율성으로 체계적인 자산 관리가 가능합니다',
      '수': '유연한 대응과 적응력으로 새로운 수익 기회를 만듭니다'
    },
    wealth: {
      '목': '활발한 활동이 건강을 유지하는 방법입니다',
      '화': '정신 건강과 정서 안정이 중요합니다',
      '토': '규칙적인 생활 관리로 건강을 유지할 수 있습니다',
      '금': '신체 관리와 예방이 핵심입니다',
      '수': '충분한 휴식과 정신 안정이 필요합니다'
    },
    business: {
      '목': '진취적 태도로 새로운 인연을 만들 수 있습니다',
      '화': '솔직한 감정 표현이 좋은 관계를 만듭니다',
      '토': '차분함과 배려로 안정적인 관계를 유지합니다',
      '금': '원칙 있는 태도가 상대의 신뢰를 얻습니다',
      '수': '유연함과 감정 표현으로 깊은 연결이 이루어집니다'
    },
    love: {
      '목': '창의성과 도전정신이 필요한 분야에서 성공합니다',
      '화': '표현력과 소통이 중심인 분야에 적합합니다',
      '토': '신뢰와 책임이 중요한 분야에서 능력을 발휘합니다',
      '금': '원칙과 체계가 필요한 분야에서 우수합니다',
      '수': '변화와 적응이 필요한 분야에서 빛납니다'
    },
    relationships: {
      '목': '지도력 있는 태도로 주변의 신뢰를 얻습니다',
      '화': '명확한 소통으로 좋은 인간관계를 만듭니다',
      '토': '따뜻한 배려로 사람들의 중심이 됩니다',
      '금': '원칙 있는 행동으로 신뢰받는 사람이 됩니다',
      '수': '유연함으로 다양한 사람들과 어울립니다'
    },
    health: {
      '목': '활발한 활동이 건강을 유지하는 방법입니다',
      '화': '정신 건강과 정서 안정이 중요합니다',
      '토': '규칙적인 생활 관리로 건강을 유지할 수 있습니다',
      '금': '신체 관리와 예방이 핵심입니다',
      '수': '충분한 휴식과 정신 안정이 필요합니다'
    }
  };
  
  const categoryText = categoryElementMap[category]?.[dayMasterElem] || `${category} 운세를 분석 중입니다`;
  
  // 부족/과잉 오행 고려
  let advice = '';
  if (deficient.length > 0) {
    advice += ` 특히 ${deficient.join(', ')} 오행을 보충하려는 노력이 도움이 됩니다.`;
  }
  if (excessive.length > 0) {
    advice += ` ${excessive.join(', ')} 오행을 조절하면 더욱 나은 결과를 얻을 수 있습니다.`;
  }
  
  return categoryText + advice;
}

/**
 * 개인 사주 상세 분석 (일간 강약, 십성, 운세 지표)
 */
export function generateDetailedBaziAnalysis(person: PersonData): string {
  const bazi = parsePerson(person);
  if (!bazi) return `${person.name}님의 사주를 분석 중입니다.`;
  
  const dayMasterElem = bazi.dayMasterElement;
  const strength = bazi.strength;
  const elemBalance = bazi.elementBalance;
  
  // 십성 분석
  const tenStarDesc = analyzeTenStars(bazi.tenStars);
  
  // 오행 밸런스 분석
  const elementAnalysis = analyzeElementBalance(elemBalance);
  
  let analysis = `${person.name}님의 사주:\n\n`;
  analysis += `[일간]: ${bazi.dayMaster} (${dayMasterElem} 오행, ${strength === 'strong' ? '강함' : strength === 'weak' ? '약함' : '균형'})\n`;
  analysis += `${elementAnalysis}\n`;
  analysis += `${tenStarDesc}\n`;
  
  return analysis;
}

/**
 * 십성 상세 분석
 */
function analyzeTenStars(tenStars: Record<string, any>): string {
  const meanings = Object.entries(tenStars)
    .map(([key, star]) => `- ${key}: ${star}`)
    .join('\n');
  
  return `[십성 구성]\n${meanings}`;
}

/**
 * 오행 밸런스 상세 분석
 */
function analyzeElementBalance(balance: Record<string, number>): string {
  let analysis = '[오행 분포]\n';
  
  const sorted = Object.entries(balance)
    .sort(([, a], [, b]) => b - a);
  
  sorted.forEach(([elem, count]) => {
    const bar = '■'.repeat(Math.round(count));
    analysis += `${elem}: ${bar} (${count.toFixed(1)})\n`;
  });
  
  return analysis;
}
  const bazi1 = parsePerson(person1);
  const bazi2 = parsePerson(person2);
  
  if (!bazi1 || !bazi2) {
    return `${person1.name}님과 ${person2.name}님의 궁합을 분석 중입니다.`;
  }
  
  // 납음오행 기반 궁합 점수 계산
  const nayinScore = calculateNayinCompatibility(bazi1, bazi2);
  
  // 오행 상생/상극 분석
  const elem1 = bazi1.dayMasterElement;
  const elem2 = bazi2.dayMasterElement;
  const elementRelation = getElementRelationText(elem1, elem2);
  
  // 강약 조화
  const strengthHarmony = analyzeStrengthHarmony(bazi1.strength, bazi2.strength);
  
  let description = `${person1.name}님과 ${person2.name}님의 납음오행 궁합은 ${nayinScore}점으로 ${
    nayinScore >= 70 ? '매우 좋습니다' : nayinScore >= 50 ? '좋습니다' : '보완이 필요합니다'
  }. `;
  
  description += `${elem1} 오행의 ${person1.name}님과 ${elem2} 오행의 ${person2.name}님은 ${elementRelation}. `;
  description += `${strengthHarmony}`;
  
  return description;
}

/**
 * 납음오행 기반 궁합 점수
 */
function calculateNayinCompatibility(bazi1: BaZiAnalysis, bazi2: BaZiAnalysis): number {
  const elem1 = bazi1.nayinElement;
  const elem2 = bazi2.nayinElement;
  
  const elementScore: Record<string, number> = {
    '목': 1, '화': 2, '토': 3, '금': 4, '수': 5
  };
  
  const diff = Math.abs((elementScore[elem1] || 0) - (elementScore[elem2] || 0));
  
  // 차이가 작을수록 점수가 높음
  const baseScore = 100 - diff * 15;
  
  // 강약이 보완적이면 추가 점수
  const complementary = (bazi1.strength === 'strong' && bazi2.strength === 'weak') ||
                       (bazi1.strength === 'weak' && bazi2.strength === 'strong');
  
  return Math.min(100, Math.max(50, baseScore + (complementary ? 10 : 0)));
}

/**
 * 오행 관계 텍스트
 */
function getElementRelationText(elem1: string, elem2: string): string {
  const relations: Record<string, Record<string, string>> = {
    '목': { '화': '상생의 관계로 자연스러운 조화가 이루어집니다', '토': '상극의 관계로 의견 차이가 있을 수 있습니다', '목': '같은 성향으로 생각이 통합니다', '금': '상극의 관계로 보완이 필요합니다', '수': '상생의 관계로 서로를 도울 수 있습니다' },
    '화': { '토': '상생의 관계로 자연스러운 조화가 이루어집니다', '금': '상극의 관계로 의견 차이가 있을 수 있습니다', '화': '같은 성향으로 생각이 통합니다', '수': '상극의 관계로 보완이 필요합니다', '목': '상생의 관계로 서로를 도울 수 있습니다' },
    '토': { '금': '상생의 관계로 자연스러운 조화가 이루어집니다', '수': '상극의 관계로 의견 차이가 있을 수 있습니다', '토': '같은 성향으로 생각이 통합니다', '목': '상극의 관계로 보완이 필요합니다', '화': '상생의 관계로 서로를 도울 수 있습니다' },
    '금': { '수': '상생의 관계로 자연스러운 조화가 이루어집니다', '목': '상극의 관계로 의견 차이가 있을 수 있습니다', '금': '같은 성향으로 생각이 통합니다', '화': '상극의 관계로 보완이 필요합니다', '토': '상생의 관계로 서로를 도울 수 있습니다' },
    '수': { '목': '상생의 관계로 자연스러운 조화가 이루어집니다', '화': '상극의 관계로 의견 차이가 있을 수 있습니다', '수': '같은 성향으로 생각이 통합니다', '토': '상극의 관계로 보완이 필요합니다', '금': '상생의 관계로 서로를 도울 수 있습니다' }
  };
  
  return relations[elem1]?.[elem2] || '오행 관계를 분석 중입니다';
}

/**
 * 강약 조화 분석
 */
function analyzeStrengthHarmony(strength1: string, strength2: string): string {
  if (strength1 === 'strong' && strength2 === 'weak') {
    return '일방이 주도적이고 다른 일방이 이를 보완하는 구조로, 역할 분담이 명확합니다.';
  } else if (strength1 === 'weak' && strength2 === 'strong') {
    return '일방이 이를 이끌고 다른 일방이 보조하는 구조로, 조화로운 파트너십이 가능합니다.';
  } else if (strength1 === strength2) {
    return '비슷한 에너지를 가지고 있어 깊은 이해가 이루어질 수 있습니다.';
  } else {
    return '오행의 강약이 균형 잡혀 있어 안정적인 관계가 가능합니다.';
  }
}
