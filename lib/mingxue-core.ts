/**
 * 동양 명리학 핵심 라이브러리
 * 천간지지, 오행, 납음오행, 십성 등 기본 개념 구현
 */

// 천간 (10가지)
export const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
export const HEAVENLY_STEMS_EN = ['jia', 'yi', 'bing', 'ding', 'wu', 'ji', 'geng', 'xin', 'ren', 'gui'];

// 지지 (12가지)
export const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
export const EARTHLY_BRANCHES_EN = ['zi', 'chou', 'yin', 'mao', 'chen', 'si', 'wu', 'wei', 'shen', 'you', 'xu', 'hai'];
export const ZODIAC_ANIMALS = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];

// 오행 (5가지)
export const FIVE_ELEMENTS = ['목', '화', '토', '금', '수'];
export const FIVE_ELEMENTS_EN = ['wood', 'fire', 'earth', 'metal', 'water'];
type Element = '목' | '화' | '토' | '금' | '수';

// 천간의 오행
const STEM_ELEMENTS: Record<string, Element> = {
  '甲': '목', '乙': '목',
  '丙': '화', '丁': '화',
  '戊': '토', '己': '토',
  '庚': '금', '辛': '금',
  '壬': '수', '癸': '수'
};

// 지지의 오행
const BRANCH_ELEMENTS: Record<string, Element> = {
  '子': '수', '丑': '토', '寅': '목', '卯': '목',
  '辰': '토', '巳': '화', '午': '화', '未': '토',
  '申': '금', '酉': '금', '戌': '토', '亥': '수'
};

// 납음오행 (干支 조합의 오행)
const NAYIN_ELEMENTS: Record<string, Element> = {
  '甲子': '금', '乙丑': '금',
  '丙寅': '화', '丁卯': '화',
  '戊辰': '목', '己巳': '목',
  '庚午': '토', '辛未': '토',
  '壬申': '수', '癸酉': '수',
  '甲戌': '火', '乙亥': '火',
  '丙子': '水', '丁丑': '水',
  '戊寅': '土', '己卯': '土',
  '庚辰': '金', '辛巳': '金',
  '壬午': '木', '癸未': '木',
  '甲申': '水', '乙酉': '水',
  '丙戌': '土', '丁亥': '土',
  '戊子': '火', '己丑': '火',
  '庚寅': '土', '辛卯': '土',
  '壬辰': '水', '癸巳': '水',
  '甲午': '金', '乙未': '金',
  '丙申': '火', '丁酉': '火',
  '戊戌': '土', '己亥': '土',
  '庚子': '木', '辛丑': '木',
  '壬寅': '金', '癸卯': '金',
  '甲辰': '水', '乙巳': '水',
  '丙午': '火', '丁未': '火',
  '戊申': '土', '己酉': '土',
  '庚戌': '金', '辛亥': '金',
  '壬子': '木', '癸丑': '木',
  '甲寅': '木', '乙卯': '木',
  '丙辰': '水', '丁巳': '水',
  '戊午': '火', '己未': '火',
  '庚申': '金', '辛酉': '金',
  '壬戌': '水', '癸亥': '水'
};

// 십성 (日干 기준으로 타 간지에 대한 관계)
type TenStar = '정인' | '정재' | '정관' | '정식' | '편인' | '편재' | '편관' | '편식' | '상관' | '비겁';

interface StemRelation {
  name: TenStar;
  meaning: string;
}

/**
 * 일간과 비교 천간의 십성 관계 계산
 * @param dayStem 일간 (예: '甲')
 * @param targetStem 비교 천간 (예: '乙')
 */
export function getTenStar(dayStem: string, targetStem: string): TenStar {
  const dayIdx = HEAVENLY_STEMS.indexOf(dayStem);
  const targetIdx = HEAVENLY_STEMS.indexOf(targetStem);
  
  if (dayIdx === -1 || targetIdx === -1) return '비겁';
  
  const diff = (targetIdx - dayIdx + 10) % 10;
  
  const tenStarMap: Record<number, TenStar> = {
    0: '비겁',  // 같은 천간
    1: '정관',  // 천간 관계
    2: '정인',
    3: '정재',
    4: '정식',
    5: '편관',
    6: '편인',
    7: '편재',
    8: '편식',
    9: '상관'
  };
  
  return tenStarMap[diff] || '비겁';
}

/**
 * 생년월일 → 천간지지 변환 (양력)
 */
export function solarToBaZi(year: number, month: number, day: number): { year: string; month: string; day: string } {
  // 천간 계산: (연도 - 1900) % 10 + (월 - 1) % 10 + (일 - 1) % 10
  const stemIdx = (year - 4) % 10;
  const branchIdx = (year - 4) % 12;
  
  // 월의 천간 계산 (절기 기준)
  const monthStemBase = (stemIdx * 2 + month - 1) % 10;
  const monthBranchIdx = (month - 1) % 12;
  
  // 일의 천간 계산 (복잡한 음양력 변환 필요 - 간단 근사)
  const baseDayIdx = (((year - 4) * 365 + (year - 4) / 4 + getAccumulatedDays(month, day)) % 60);
  const dayStemIdx = baseDayIdx % 10;
  const dayBranchIdx = baseDayIdx % 12;
  
  return {
    year: HEAVENLY_STEMS[stemIdx] + EARTHLY_BRANCHES[branchIdx],
    month: HEAVENLY_STEMS[monthStemBase] + EARTHLY_BRANCHES[monthBranchIdx],
    day: HEAVENLY_STEMS[dayStemIdx] + EARTHLY_BRANCHES[dayBranchIdx]
  };
}

/**
 * 누적 일수 계산
 */
function getAccumulatedDays(month: number, day: number): number {
  const daysInMonth = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let total = 0;
  for (let i = 1; i < month; i++) {
    total += daysInMonth[i];
  }
  return total + day;
}

/**
 * 출생시간 → 시주(時支) 계산
 * 자시 23:00-01:00, 인시 03:00-05:00 등
 */
export function getHourBranch(hour: number): string {
  const branchIdx = Math.floor((hour + 1) / 2) % 12;
  return EARTHLY_BRANCHES[branchIdx];
}

/**
 * 천간의 오행 반환
 */
export function getStemElement(stem: string): Element {
  return STEM_ELEMENTS[stem] || '목';
}

/**
 * 지지의 오행 반환
 */
export function getBranchElement(branch: string): Element {
  return BRANCH_ELEMENTS[branch] || '수';
}

/**
 * 납음오행 계산
 */
export function getNayinElement(stem: string, branch: string): Element {
  const key = stem + branch;
  return (NAYIN_ELEMENTS[key] as Element) || '금';
}

/**
 * 오행 상생 관계
 */
const ELEMENT_GENERATION: Record<Element, Element> = {
  '목': '화',
  '화': '토',
  '토': '금',
  '금': '수',
  '수': '목'
};

/**
 * 오행 상극 관계
 */
const ELEMENT_DESTRUCTION: Record<Element, Element> = {
  '목': '토',
  '화': '금',
  '토': '수',
  '금': '화',
  '수': '목'
};

/**
 * 두 오행의 관계 반환
 */
export function getElementRelation(element1: Element, element2: Element): string {
  if (element1 === element2) return '비화';
  if (ELEMENT_GENERATION[element1] === element2) return '상생';
  if (ELEMENT_DESTRUCTION[element1] === element2) return '상극';
  return '무관';
}

/**
 * 사주 분석 객체
 */
export interface BaZiAnalysis {
  year: { stem: string; branch: string };
  month: { stem: string; branch: string };
  day: { stem: string; branch: string };
  hour: { stem: string; branch: string };
  dayMaster: string; // 일간
  dayMasterElement: Element; // 일간의 오행
  nayinElement: Element; // 납음오행
  strength: 'strong' | 'weak' | 'balanced'; // 강약
  elementBalance: Record<Element, number>; // 5행 밸런스
  tenStars: Record<string, TenStar>; // 십성 조합
}

/**
 * 사주 분석 수행
 */
export function analyzeBaZi(year: number, month: number, day: number, hour: number): BaZiAnalysis {
  const bazi = solarToBaZi(year, month, day);
  const yearStem = bazi.year.charAt(0);
  const yearBranch = bazi.year.charAt(1);
  const monthStem = bazi.month.charAt(0);
  const monthBranch = bazi.month.charAt(1);
  const dayStem = bazi.day.charAt(0);
  const dayBranch = bazi.day.charAt(1);
  const hourStem = HEAVENLY_STEMS[(HEAVENLY_STEMS.indexOf(dayStem) * 2 + Math.floor(hour / 2)) % 10];
  const hourBranch = getHourBranch(hour);
  
  // 일간의 오행
  const dayMasterElement = getStemElement(dayStem);
  
  // 납음오행
  const nayinElement = getNayinElement(dayStem, dayBranch);
  
  // 오행 밸런스 계산
  const elementBalance: Record<Element, number> = {
    '목': 0, '화': 0, '토': 0, '금': 0, '수': 0
  };
  
  [yearStem, monthStem, dayStem, hourStem].forEach(stem => {
    const elem = getStemElement(stem);
    elementBalance[elem]++;
  });
  
  [yearBranch, monthBranch, dayBranch, hourBranch].forEach(branch => {
    const elem = getBranchElement(branch);
    elementBalance[elem] += 0.5;
  });
  
  // 강약 판정 (일간의 오행 수)
  const dayMasterCount = elementBalance[dayMasterElement];
  const strength: 'strong' | 'weak' | 'balanced' = 
    dayMasterCount >= 3 ? 'strong' : dayMasterCount <= 1.5 ? 'weak' : 'balanced';
  
  // 십성 분석 (월간, 일간, 시간 vs 일간)
  const tenStars: Record<string, TenStar> = {
    monthStar: getTenStar(dayStem, monthStem),
    dayStar: getTenStar(dayStem, dayStem),
    hourStar: getTenStar(dayStem, hourStem)
  };
  
  return {
    year: { stem: yearStem, branch: yearBranch },
    month: { stem: monthStem, branch: monthBranch },
    day: { stem: dayStem, branch: dayBranch },
    hour: { stem: hourStem, branch: hourBranch },
    dayMaster: dayStem,
    dayMasterElement,
    nayinElement,
    strength,
    elementBalance,
    tenStars
  };
}

/**
 * 특성 해석 맵
 */
export const CHARACTERISTIC_MAP: Record<Element, Record<'strong' | 'weak' | 'balanced', string>> = {
  '목': {
    strong: '진취적이고 도전정신이 강하며 지도력이 있습니다',
    weak: '타협하고 유연하며 주변을 배려하는 성향이 있습니다',
    balanced: '균형 잡힌 판단력으로 진취성과 배려를 조화롭게 발휘합니다'
  },
  '화': {
    strong: '명확하고 직관적이며 표현력이 뛰어납니다',
    weak: '신중하고 차분하며 내적 깊이가 있습니다',
    balanced: '외적 표현과 내적 생각의 균형을 잘 맞춥니다'
  },
  '토': {
    strong: '신뢰할 수 있고 책임감이 강하며 누군가를 돌보는 능력이 있습니다',
    weak: '마음이 열려있고 새로움을 추구하며 창의적입니다',
    balanced: '안정성과 유연성을 동시에 갖추고 있습니다'
  },
  '금': {
    strong: '원칙을 중시하고 독립심이 강하며 효율적입니다',
    weak: '부드럽고 타협하며 감정을 잘 표현합니다',
    balanced: '원칙과 감정의 균형을 잘 맞춥니다'
  },
  '수': {
    strong: '지혜롭고 민첩하며 변화에 잘 적응합니다',
    weak: '안정성을 추구하고 차분하며 깊이 있는 사고를 합니다',
    balanced: '적응력과 안정성을 모두 갖추고 있습니다'
  }
};

/**
 * 십성 의미 맵
 */
export const TENSTAR_MEANING: Record<TenStar, string> = {
  '비겁': '같은 성향, 경쟁, 형제자매',
  '정관': '지도자, 책임감, 제약',
  '정인': '부모, 보호, 학문',
  '정재': '배우자, 부, 현실적 이득',
  '정식': '자식, 창의성, 표현',
  '편관': '도전, 갈등, 발전',
  '편인': '할머니, 영영감, 신비성',
  '편재': '외래운, 변화, 기회',
  '편식': '기회, 도박성, 위험',
  '상관': '기술, 말, 조부모'
};
