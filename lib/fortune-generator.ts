import { translations } from './translations';

export interface UserData {
  name: string;
  gender: string;
  date: string;
  time: string;
}

// 영어 데이터를 태국어로 자동 변환하는 매핑
const englishToThaiTranslationMap: Record<string, string> = {
  // 색상 관련
  "Red": "แดง",
  "Blue": "น้ำเงิน",
  "Green": "เขียว",
  "Yellow": "เหลือง",
  "Pink": "ชมพู",
  "Purple": "ม่วง",
  "Black": "ดำ",
  "White": "ขาว",
  "Orange": "ส้ม",
  "Gold": "ทอง",
  "Silver": "เงิน",
  "Gray": "เทา",
  "Turquoise": "ลาจวร",
  
  // 방향 관련
  "East": "ตะวันออก",
  "West": "ตะวันตก",
  "North": "เหนือ",
  "South": "ใต้",
  "Northeast": "ตะวันออกเฉียงเหนือ",
  "Northwest": "ตะวันตกเฉียงเหนือ",
  "Southeast": "ตะวันออกเฉียงใต้",
  "Southwest": "ตะวันตกเฉียงใต้",
  
  // 시간 관련
  "Morning": "เช้า",
  "Afternoon": "บ่าย",
  "Evening": "เย็น",
  "Night": "กลางคืน",
  "Midnight": "เที่ยงคืน",
  "Noon": "เที่ยง",
  "Dawn": "พระอรุณ",
  "Dusk": "พระสงค์",
  "AM": "ก่อนเที่ยง",
  "PM": "หลังเที่ยง",
  "Early morning": "เช้าตรู่",
  "Late evening": "เย็นตรู่",
  
  // 활동/활동 관련
  "Reading": "การอ่าน",
  "Writing": "การเขียน",
  "Traveling": "การเดินทาง",
  "Travel": "การเดินทาง",
  "Exercise": "การออกกำลังกาย",
  "Meditation": "การทำสมาธิ",
  "Meeting": "การประชุม",
  "Negotiation": "การเจรจา",
  "Celebration": "การเฉลิมฉลอง",
  "Rest": "การพักผ่อน",
  "Work": "การทำงาน",
  "Study": "การศึกษา",
  "Learning": "การเรียนรู้",
  "Socializing": "การติดสังคม",
  "Shopping": "การช้อปปิ้ง",
  "Cooking": "การปรุงอาหาร",
  "Praying": "การสวดมนต์",
  "Resting": "การพักผ่อน",
  "Relaxing": "การผ่อนคลาย",
  "Thinking": "การคิด",
  "Planning": "การวางแผน",
  "Walk": "การเดิน",
  "Walking": "การเดิน",
  "Talk": "บทสนทนา",
  "Talking": "การพูดคุย",
  "Dinner": "อาหารเย็น",
  "Gathering": "การรวมตัว",
  "Conversation": "บทสนทนา",
  "Dine": "ทานอาหาร",
  
  // 숫자/금액
  "1": "1",
  "2": "2",
  "3": "3",
  "4": "4",
  "5": "5",
  "6": "6",
  "7": "7",
  "8": "8",
  "9": "9",
  "0": "0",
  "10": "10",
  
  // 요일
  "Monday": "วันจันทร์",
  "Tuesday": "วันอังคาร",
  "Wednesday": "วันพุธ",
  "Thursday": "วันพฤหัสบดี",
  "Friday": "วันศุกร์",
  "Saturday": "วันเสาร์",
  "Sunday": "วันอาทิตย์",
  
  // 월
  "January": "มกราคม",
  "February": "กุมภาพันธ์",
  "March": "มีนาคม",
  "April": "เมษายน",
  "May": "พฤษภาคม",
  "June": "มิถุนายน",
  "July": "กรกฎาคม",
  "August": "สิงหาคม",
  "September": "กันยายน",
  "October": "ตุลาคม",
  "November": "พฤศจิกายน",
  "December": "ธันวาคม",
  
  // 공통 단어
  "Color": "สี",
  "Direction": "ทิศทาง",
  "Time": "เวลา",
  "Activity": "กิจกรรม",
  "Lucky": "โชคดี",
  "Unlucky": "โชคร้าย",
  "Good": "ดี",
  "Bad": "ไม่ดี",
  "Excellent": "ยอดเยี่ยม",
  "Poor": "ไม่ดี",
  "Positive": "เชิงบวก",
  "Negative": "เชิงลบ",
  "Strong": "แข็งแกร่ง",
  "Weak": "อ่อนแอ",
  "Lucky Color": "สีโชค",
  "Lucky Time": "เวลาโชค",
  "Lucky Direction": "ทิศโชค",
  "Lucky Activity": "กิจกรรมโชค",
};

// 영어 텍스트를 태국어로 자동 변환하는 함수
export function translateEnglishToThai(text: string): string {
  if (!text) return text;
  
  let result = text;
  
  // 사전에 있는 단어들을 정확히 매핑 (대소문자 구분)
  Object.entries(englishToThaiTranslationMap).forEach(([english, thai]) => {
    // 단어 경계를 고려한 정규식 사용 - 원본 케이스 유지
    const regex = new RegExp(`\\b${english}\\b`, 'g');
    result = result.replace(regex, thai);
    
    // 소문자 버전도 처리
    const englishLower = english.toLowerCase();
    if (englishLower !== english) {
      const regexLower = new RegExp(`\\b${englishLower}\\b`, 'g');
      result = result.replace(regexLower, thai);
    }
  });
  
  return result;
}

// 생년월일 기반 사주 계산
function generateUserHash(userData: UserData): number {
  const dateStr = userData.date.replace(/[^0-9]/g, '');
  const timeStr = userData.time.replace(/[^0-9]/g, '');
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = ((hash << 5) - hash) + dateStr.charCodeAt(i);
  }
  for (let i = 0; i < timeStr.length; i++) {
    hash = ((hash << 5) - hash) + timeStr.charCodeAt(i);
  }
  if (userData.gender === 'male') hash ^= 12345;
  else if (userData.gender === 'female') hash ^= 54321;
  return Math.abs(hash);
}

// 평생운 - 인생 흐름 중심
export function generateLifelongFortune(userData: UserData, category: string, period: string, language: string = 'ko'): string {
  const hash = generateUserHash(userData);
  const periodHash = hash ^ (period.charCodeAt(0) * 7919);
  const categoryHash = periodHash ^ (category.charCodeAt(0) * 1009);

  const lifelongTemplatesKo: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `${userData.name}님의 초년운은 새로움과 도전 정신으로 가득합니다. 이 시기는 기초를 다지고 인생의 방향을 설정하는 중요한 기간으로, 사주의 활동적 기운이 새로운 경험과 학습을 격려합니다. 도전을 두려워하지 않고 다양한 경험을 쌓으면, 이것이 평생의 자산이 될 것입니다.`,
        `초년의 ${userData.name}님은 꿈과 희망으로 가득한 시절입니다. 사주에 나타나는 성장의 기운이 지속적인 발전을 촉진하며, 이 시기의 노력이 인생의 기초를 결정짓게 됩니다. 긍정적인 마음과 용기를 가지고 앞을 향해 나아가세요.`,
        `${userData.name}님의 초년은 가능성의 시기입니다. 사주팔자에 나타나는 왕성한 에너지가 모든 새로운 시도를 뒷받침하며, 이 시기의 선택과 노력이 미래를 결정합니다. 제약 없이 자신의 잠재력을 개발하세요.`
      ],
      wealth: [
        `초년의 재물운은 축적의 시기입니다. ${userData.name}님은 작은 수입부터 시작하지만, 저축과 투자 습관을 형성하는 것이 중요합니다. 사주의 기운상 이 시기에 형성한 금전 관리 습관이 평생을 좌우할 것입니다.`,
        `초년 재물운은 제한적이지만 성장 잠재력이 있습니다. 꾸준한 노력으로 소득을 늘려나가고, 신중한 소비 습관을 들이면 중년 이후 풍요로운 재정을 기대할 수 있습니다.`,
        `${userData.name}님의 초년 재물 기운은 미래 부의 기초를 다지는 시기입니다. 작은 수입이라도 현명하게 관리하고 투자한다면, 인생 후반에 큰 자산으로 변할 것입니다.`
      ],
      business: [
        `초년의 사업운은 학습과 경험의 시기입니다. ${userData.name}님은 이 시기에 다양한 업계와 직무를 경험하며 자신의 적성을 찾아야 합니다. 사주의 성장 기운이 빠른 학습과 적응을 지원할 것입니다.`,
        `초년 사업운은 기초 구축의 중요성을 강조합니다. 큰 성공보다는 꾸준한 성장과 경험 축적이 중요한 시기로, 이 과정이 중년 이후의 사업 성공을 결정짓습니다.`,
        `${userData.name}님의 초년 사업 기운은 탐색과 개척의 시대입니다. 다양한 시도를 통해 자신의 강점을 발견하고, 미래 사업의 방향을 설정하세요.`
      ],
      love: [
        `초년의 애정운은 설렘과 순수함의 시기입니다. ${userData.name}님은 이 시기에 첫 만남과 설레는 감정을 경험하게 됩니다. 사주의 긍정적 기운이 좋은 인연을 불러올 것이며, 이 시기의 감정이 평생의 감정 패턴을 형성합니다.`,
        `초년 애정운은 새로움의 시기입니다. 연애를 통해 자신을 알아가고, 감정의 성숙 과정을 경험하게 됩니다. 이 시기의 관계들이 인생 경험을 풍요롭게 만들 것입니다.`,
        `${userData.name}님의 초년 애정 기운은 순수하고 밝습니다. 자신감과 진심으로 관계를 맺으면, 평생 소중한 인연들이 함께할 것입니다.`
      ],
      health: [
        `초년의 건강운은 최적입니다. ${userData.name}님의 신체와 정신이 가장 활발한 시기로, 이 시기에 형성한 건강 습관이 평생을 좌우합니다. 규칙적인 운동과 올바른 생활습관을 유지하세요.`,
        `초년 건강운은 활력과 면역력으로 가득합니다. 이 시기의 건강 자산이 중년과 말년의 건강을 결정하므로, 예방과 관리에 신경 쓰세요.`,
        `${userData.name}님의 초년 건강은 우수합니다. 신체 능력이 최고조인 만큼, 이를 활용한 생활 습관 형성이 중요합니다.`
      ],
      relationships: [
        `초년의 대인운은 인맥 형성의 중요한 시기입니다. ${userData.name}님은 학교, 직장 등에서 다양한 사람을 만나며 인생의 소중한 인연들을 만나게 됩니다. 이 시기의 만남들이 평생의 관계 네트워크를 형성합니다.`,
        `초년 대인운은 개방성과 호기심으로 가득합니다. 많은 사람을 만나고 다양한 관계를 경험하며, 자신의 사회적 위치를 찾아가는 시기입니다.`,
        `${userData.name}님의 초년 대인 기운은 긍정적입니다. 열린 마음으로 사람들을 대하면, 평생의 소중한 친구와 동료들을 만나게 될 것입니다.`
      ]
    },
    middle: {
      overall: [
        `${userData.name}님의 중년운은 성숙과 책임의 시기입니다. 초년과 달리 직업과 가정에서의 책임감이 증가하며, 사주의 안정적 기운이 모든 일의 실현을 지원합니다. 이 시기의 선택과 행동이 인생의 최고 성과를 결정짓는 중요한 시점입니다.`,
        `중년의 ${userData.name}님은 경험의 축적으로 인한 현명함을 갖추게 됩니다. 사주에 나타나는 성숙한 기운이 복잡한 상황의 판단과 해결을 가능케 하며, 이 시기가 인생의 황금기가 될 것입니다.`,
        `${userData.name}님의 중년은 결실의 시기입니다. 초년의 노력이 눈에 띄는 성과로 나타나기 시작하며, 사주의 풍요로운 기운이 모든 영역에서 성공을 가져다줄 것입니다.`
      ],
      wealth: [
        `중년의 재물운은 축적의 결실입니다. ${userData.name}님의 노력이 수익으로 변환되며, 자산이 눈에 띄게 증가하는 시기입니다. 사주의 기운상 현명한 투자 결정이 큰 부를 가져다줄 것입니다.`,
        `중년 재물운은 풍요의 시기입니다. 초년의 기초와 노력이 본격적인 경제적 성공으로 나타나며, 이 기간의 재정 관리가 말년의 안정을 결정합니다.`,
        `${userData.name}님의 중년 재물 기운은 성공적입니다. 사주팔자에 나타나는 풍요로운 에너지를 현명하게 활용하면, 인생 최고의 부를 축적할 수 있습니다.`
      ],
      business: [
        `중년의 사업운은 성공과 확장의 시기입니다. ${userData.name}님은 초년의 경험을 바탕으로 본격적인 사업 확대를 추진할 수 있으며, 사주의 적극적 기운이 모든 사업을 뒷받침할 것입니다.`,
        `중년 사업운은 최고조입니다. 경험과 능력이 정점에 달하며, 새로운 사업 기회와 파트너십이 자연스럽게 나타날 것입니다. 이 시기의 결정과 행동이 사업의 미래를 결정합니다.`,
        `${userData.name}님의 중년 사업 기운은 성공을 암시합니다. 사주에 나타나는 강한 추진력이 모든 사업 목표의 달성을 지원할 것입니다.`
      ],
      love: [
        `중년의 애정운은 깊이와 안정입니다. ${userData.name}님의 관계가 성숙해지고, 진정한 사랑의 의미를 깨닫는 시기입니다. 사주의 안정적 기운이 오래된 관계의 우정과 신뢰를 더욱 깊게 만들 것입니다.`,
        `중년 애정운은 책임과 헌신의 시기입니다. 배우자나 가족과의 관계에서 진정한 사랑의 의미를 실천하게 되며, 이것이 평생의 행복을 결정짓습니다.`,
        `${userData.name}님의 중년 애정 기운은 성숙합니다. 초년의 열정에서 중년의 깊이로 옮겨가며, 진정한 인생 동반자와의 관계가 강해질 것입니다.`
      ],
      health: [
        `중년의 건강운은 관리의 중요성을 강조합니다. ${userData.name}님의 신체가 쇠퇴의 신호를 보내기 시작하므로, 적극적인 건강 관리가 필요합니다. 사주의 기운상 현명한 예방 활동이 말년의 건강을 결정할 것입니다.`,
        `중년 건강운은 조심이 필요합니다. 이 시기의 건강 관리 소홀이 나중에 큰 질환으로 이어질 수 있으므로, 정기 검진과 운동을 우선시하세요.`,
        `${userData.name}님의 중년 건강은 예방과 관리가 중요한 시기입니다. 조기 발견과 적절한 치료로 말년까지 건강한 삶을 보낼 수 있습니다.`
      ],
      relationships: [
        `중년의 대인운은 영향력과 신뢰입니다. ${userData.name}님은 초년의 인맥을 바탕으로 사회적 지위와 영향력을 갖게 됩니다. 사주의 기운상 이 시기의 인간관계가 인생 최고의 자산이 될 것입니다.`,
        `중년 대인운은 성숙과 신뢰의 시기입니다. 오랜 관계들이 견고해지고, 새로운 중요한 인맥도 형성될 것입니다.`,
        `${userData.name}님의 중년 대인 기운은 리더십입니다. 사주에 나타나는 영향력 있는 에너지로 많은 사람의 신뢰를 얻게 될 것입니다.`
      ]
    },
    late: {
      overall: [
        `${userData.name}님의 말년운은 풍요와 지혜의 시기입니다. 평생의 노력이 완성되고, 사주에 나타나는 원숙한 기운이 인생을 돌아보고 의미를 찾는 시간을 제공합니다. 이 시기는 후손에게 지혜를 전하고 평온한 삶을 누리는 황금기입니다.`,
        `말년의 ${userData.name}님은 인생의 성과를 누리는 시기입니다. 초년의 꿈이 중년의 노력으로 실현되어, 이제 그 결실을 즐기고 여유를 찾을 수 있게 됩니다. 사주의 안정적 기운이 평온한 말년을 보장할 것입니다.`,
        `${userData.name}님의 말년은 지혜와 자부심으로 가득합니다. 사주팔자에 나타나는 완성의 기운이 인생 전체를 의미 있게 정리하도록 도와줄 것입니다.`
      ],
      wealth: [
        `말년의 재물운은 안정적입니다. ${userData.name}님이 중년에 축적한 부가 평온한 말년을 뒷받침하며, 사주의 기운상 자산이 안정적으로 유지될 것입니다. 후손에게 남겨줄 유산을 정리하는 시기입니다.`,
        `말년 재물운은 보전의 시기입니다. 새로운 부의 축적보다는 현재의 자산을 지키고, 필요한 곳에 나누는 것이 중요합니다.`,
        `${userData.name}님의 말년 재물 기운은 충분합니다. 사주에 나타나는 안정적 에너지로 경제적 걱정 없는 여생을 보낼 수 있습니다.`
      ],
      business: [
        `말년의 사업운은 완성과 정리의 시기입니다. ${userData.name}님은 평생의 사업을 매듭짓고, 필요하면 후대에 이양하는 것을 고려할 수 있습니다. 사주의 기운상 이 시기의 결정이 사업의 미래를 결정할 것입니다.`,
        `말년 사업운은 수확의 시기입니다. 평생의 사업이 최고의 수익을 거두는 시기이며, 이를 즐기고 다음 세대에 전수하는 것이 중요합니다.`,
        `${userData.name}님의 말년 사업 기운은 완성입니다. 사주팔자에 나타나는 원숙한 에너지가 평생 사업을 의미 있게 마무리하도록 도와줄 것입니다.`
      ],
      love: [
        `말년의 애정운은 깊은 사랑의 결실입니다. ${userData.name}님과 배우자는 수십 년의 세월 속에서 진정한 사랑의 의미를 완성하게 됩니다. 사주의 기운상 이 시기의 관계가 평생 가장 아름다울 것입니다.`,
        `말년 애정운은 감사와 나눔입니다. 가족과 함께하는 시간의 소중함을 깨닫고, 평온한 사랑 속에서 여생을 보내게 될 것입니다.`,
        `${userData.name}님의 말년 애정 기운은 완성입니다. 평생 함께한 사람들과의 사랑이 깊어지고, 가족의 곁에서 진정한 행복을 느낄 것입니다.`
      ],
      health: [
        `말년의 건강운은 관리에 따라 좌우됩니다. ${userData.name}님은 중년의 건강 관리가 말년의 건강을 결정했음을 깨닫게 됩니다. 사주의 기운상 현재의 상태를 유지하기 위한 꾸준한 관리가 중요합니다.`,
        `말년 건강운은 안정적입니다. 현명한 중년의 건강 관리가 말년까지 영향을 미치며, 계속된 주의와 관리로 건강한 여생을 보낼 수 있습니다.`,
        `${userData.name}님의 말년 건강은 안정입니다. 사주에 나타나는 기운상 평온한 노년을 보낼 가능성이 높습니다.`
      ],
      relationships: [
        `말년의 대인운은 레거시와 기여의 시기입니다. ${userData.name}님은 평생 만나온 사람들과의 관계를 정리하고, 후대에 지혜를 전하는 역할을 하게 됩니다. 사주의 기운상 이 시기의 나눔이 가장 의미 깊을 것입니다.`,
        `말년 대인운은 감사의 시기입니다. 평생의 인맥들과의 관계를 돌아보며, 서로에 대한 감사와 사랑을 표현하는 시간입니다.`,
        `${userData.name}님의 말년 대인 기운은 완성입니다. 평생 만나온 사람들과의 관계가 가장 아름다운 형태로 정리될 것입니다.`
      ]
    }
  };

  const lifelongTemplatesEn: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `${userData.name}'s early years are filled with new beginnings and pioneering spirit. This is a crucial time to lay your foundation and set life direction. Your destiny's active energy encourages new experiences and learning. Embrace challenges without fear and gather diverse experiences—these will become lifelong assets.`,
        `The early years of your life are bright with dreams and hope. The growth energy appearing in your destiny supports continuous development. Your efforts now determine your life's foundation. Move forward with positivity and courage.`,
        `This is a time of infinite possibilities for you. Your destiny shows strong energy supporting all new endeavors. Your choices and efforts now determine your future. Develop your potential without limits.`
      ],
      wealth: [
        `Early-stage wealth fortune is a time of accumulation. You start with modest income, but building savings and investment habits is crucial. How you manage finances now will influence your entire life.`,
        `Your early wealth fortune is limited but has growth potential. Steadily increase income and develop careful spending habits—this leads to prosperity later.`,
        `This is when you lay the financial foundation for future wealth. Even small income, wisely managed and invested, becomes substantial assets in later years.`
      ],
      business: [
        `Early career is a time of learning and experience. You should experience various industries and roles to discover your calling. Your destiny's growth energy supports rapid learning and adaptation.`,
        `Early business fortune emphasizes foundational building. Steady growth and experience accumulation matter more than quick success—this determines later business achievements.`,
        `This is an era of exploration. Through diverse attempts, discover your strengths and set your future business direction.`
      ],
      love: [
        `Early love brings excitement and innocence. You experience first meetings and thrilling emotions. Your destiny's positive energy brings good relationships, and these feelings shape your lifetime patterns.`,
        `Early love is a time of novelty. Through romance, understand yourself and experience emotional growth. These relationships enrich your life journey.`,
        `Your early love energy is pure and bright. Genuine and sincere relationships will bring lifelong connections.`
      ],
      health: [
        `Early health is optimal. Your body and mind are most active now—habits formed now last a lifetime. Maintain regular exercise and healthy lifestyle.`,
        `Early health is full of vitality and immunity. These health assets determine middle and old-age health, so focus on prevention and care.`,
        `Your early health is excellent. Your physical abilities peak now—building good habits using this energy is essential.`
      ],
      relationships: [
        `Early relationships are an important time for networking. You meet important people through school and work—these meetings form your lifetime relationship foundation.`,
        `Your early relationships overflow with openness and curiosity. You meet many people and experience diverse connections while finding your social place.`,
        `Your early relationship energy is positive. Treating people with an open heart brings lifelong friends and colleagues.`
      ]
    },
    middle: {
      overall: [
        `Your middle years bring maturity and responsibility. Unlike early years, job and family duties increase, and your destiny's stable energy supports achievement. Your choices and actions now determine your life's peak results.`,
        `Middle age brings wisdom from accumulated experience. Your destiny's mature energy enables sound judgment in complex situations—this becomes your life's golden period.`,
        `Your middle years are harvest time. Early efforts show visible success, and your destiny's abundant energy brings success in all areas.`
      ],
      wealth: [
        `Middle-age wealth is the reward of accumulation. Your effort converts to profit and assets grow noticeably. Wise investment decisions now bring great wealth.`,
        `Middle-age wealth is abundant. Your foundation and effort produce real economic success—how you manage finances now determines later stability.`,
        `Your middle wealth fortune is successful. Wisely use your destiny's prosperous energy to accumulate maximum wealth.`
      ],
      business: [
        `Middle business is success and expansion. Based on early experience, you can expand significantly, and your destiny's active energy supports all ventures.`,
        `Middle business peaks. Experience and ability peak while new opportunities and partnerships naturally appear. Your decisions now determine business future.`,
        `Your middle business energy signals success. Your destiny's strong drive supports achieving all business goals.`
      ],
      love: [
        `Middle love brings depth and stability. Your relationships mature and you grasp true love's meaning. Your destiny's stable energy deepens old relationships.`,
        `Middle love is responsibility and devotion. You practice genuine love with family—this determines lifetime happiness.`,
        `Your middle love energy is mature. Shifting from early passion to middle depth, your soulmate relationship strengthens.`
      ],
      health: [
        `Middle health demands active management. Your body shows decline signs—serious health maintenance is needed. Your destiny shows wise prevention determines old-age health.`,
        `Middle health requires caution. Neglecting health now leads to serious illness later—prioritize checkups and exercise.`,
        `Middle health requires prevention and management. Early detection and proper treatment ensure healthy later years.`
      ],
      relationships: [
        `Middle relationships bring influence and trust. Based on early connections, you gain social status and influence. Your destiny indicates this period's relationships become your greatest assets.`,
        `Middle relationships mature with trust. Long-term bonds solidify and important new connections form.`,
        `Your middle relationship energy is leadership. Your destiny's influential energy gains many people's trust.`
      ]
    },
    late: {
      overall: [
        `Your later years bring abundance and wisdom. Lifetime efforts complete as your destiny's mature energy offers time for reflection. This is a golden period to share wisdom and enjoy peace.`,
        `Your later years bring life reward-harvesting. Early dreams realized through middle effort, you now enjoy results and find leisure. Your destiny's stable energy guarantees peaceful later years.`,
        `Your later years overflow with wisdom and pride. Your destiny's completion energy helps meaningfully arrange your entire life.`
      ],
      wealth: [
        `Late wealth is stable. The assets you accumulated in middle age support your peaceful later years. Your destiny shows stable maintenance—organize your inheritance.`,
        `Late wealth is preservation time. Focus on protecting current assets rather than accumulation, sharing where needed.`,
        `Your late wealth energy is sufficient. Your destiny's stable force allows worry-free retirement years.`
      ],
      business: [
        `Late business is completion and arrangement. You close your lifetime business and consider passing it forward. Your destiny shows your decision determines the business future.`,
        `Late business is harvest time. Your lifetime business brings peak profit—enjoy it and pass legacy forward.`,
        `Your late business energy is completion. Your destiny's mature wisdom helps meaningfully close your lifetime business.`
      ],
      love: [
        `Late love brings deep relationship fruition. You and your partner complete love's meaning through decades. Your destiny shows this period's relationship becomes most beautiful.`,
        `Late love is gratitude and sharing. You realize family time's preciousness and spend retirement in peaceful love.`,
        `Your late love energy is completion. Lifetime love deepens and you feel true happiness with family.`
      ],
      health: [
        `Late health depends on management. You realize middle health choices determined your later health. Your destiny shows steady maintenance matters.`,
        `Late health is stable. Wise middle-age health management extends to old age—continued care ensures healthy retirement.`,
        `Your late health is stable. Your destiny indicates peaceful aging prospects.`
      ],
      relationships: [
        `Late relationships bring legacy and contribution. You finalize lifelong relationships and mentor next generation. Your destiny shows this period's sharing becomes most meaningful.`,
        `Late relationships are gratitude time. You reflect on lifetime connections and express mutual appreciation.`,
        `Your late relationship energy is completion. Lifetime relationships arrange in beautiful completion.`
      ]
    }
  };

  const lifelongTemplatesJa: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `${userData.name}さんの初年運は新しさと挑戦精神に満ちています。この時期は基礎を築き、人生の方向を決定する重要な時期で、四柱に現れた活動的な気が新しい経験と学習を励ましています。挑戦を恐れず様々な経験を積むと、これが生涯の財産になるでしょう。`,
        `初年の${userData.name}さんは夢と希望に満ちた時期です。四柱に現れた成長の気が継続的な発展を促進し、この時期の努力が人生の基礎を決定します。前向きな心と勇気を持ち、前に進んでください。`,
        `${userData.name}さんの初年は可能性の時期です。四柱八字に現れた旺盛なエネルギーがすべての新しい試みを支え、この時期の選択と努力が未来を決定します。制約なく自分の潜在力を開発してください。`
      ],
      wealth: [
        `初年の財運は積み立ての時期です。${userData.name}さんは小さな収入から始まりますが、貯蓄と投資習慣を形成することが重要です。四柱の気からこの時期に形成した金銭管理習慣が生涯を左右するでしょう。`,
        `初年財運は限定的ですが、成長の可能性があります。着実な努力で収入を増やし、慎重な支出習慣を身につけると、中年以降の豊かな財政が期待できます。`,
        `${userData.name}さんの初年財運は未来の富の基礎を築く時期です。小さな収入でも賢く管理し投資すれば、人生後半には大きな資産に変わるでしょう。`
      ],
      business: [
        `初年の事業運は学習と経験の時期です。${userData.name}さんはこの時期に様々な業界と職務を経験し、自分の適性を見つけるべきです。四柱の成長の気が迅速な学習と適応を支援するでしょう。`,
        `初年事業運は基礎構築の重要性を強調しています。大きな成功より着実な成長と経験の積み重ねが重要な時期で、このプロセスが中年以降の事業成功を決定します。`,
        `${userData.name}さんの初年事業運は探索と開拓の時代です。様々な試みを通じて自分の強点を発見し、未来事業の方向を設定してください。`
      ],
      love: [
        `初年の愛情運は高ぶりと純粋さの時期です。${userData.name}さんはこの時期に初めての出会いとときめく感情を経験します。四柱の肯定的気が良い縁を呼び、この時期の感情が生涯の感情パターンを形成します。`,
        `初年愛情運は新しさの時期です。恋愛を通じて自分を知り、感情の成熟プロセスを経験します。この時期の関係が人生経験を豊かにするでしょう。`,
        `${userData.name}さんの初年愛情気は純粋で明るいです。自信と誠実さで関係を築くと、生涯の大切な縁が一緒になるでしょう。`
      ],
      health: [
        `初年の健康運は最適です。${userData.name}さんの身体と精神が最も活発な時期で、この時期に形成した健康習慣が生涯を左右します。規則的な運動と正しい生活習慣を維持してください。`,
        `初年健康運は活力と免疫力に満ちています。この時期の健康資産が中年と老年の健康を決定するので、予防と管理に気をつけてください。`,
        `${userData.name}さんの初年健康は優秀です。身体能力が最高潮なので、これを活かした生活習慣形成が重要です。`
      ],
      relationships: [
        `初年の対人運は人脈形成の重要な時期です。${userData.name}さんは学校、職場などで様々な人に会い、人生の大切な縁を作ります。この時期の出会いが生涯の関係ネットワークを形成します。`,
        `初年対人運は開放性と好奇心に満ちています。多くの人に会い、様々な関係を経験し、自分の社会的位置を見つけていく時期です。`,
        `${userData.name}さんの初年対人気は肯定的です。心を開いて人々に向き合うと、生涯の大切な友人と同僚に会うでしょう。`
      ]
    },
    middle: {
      overall: [
        `${userData.name}さんの中年運は成熟と責任の時期です。初年と異なり、職業と家庭での責任が増し、四柱の安定的気がすべての事の実現を支援します。この時期の選択と行動が人生の最高成果を決定する重要な時点です。`,
        `中年の${userData.name}さんは経験の蓄積による賢さを備えます。四柱に現れた成熟した気が複雑な状況の判断と解決を可能にし、この時期が人生の黄金期になるでしょう。`,
        `${userData.name}さんの中年は結実の時期です。初年の努力が目立つ成果として現れ始め、四柱の豊かな気がすべての領域で成功をもたらすでしょう。`
      ],
      wealth: [
        `中年の財運は積み立ての結実です。${userData.name}さんの努力が収益に変わり、資産が目立って増える時期です。四柱の気からして賢い投資判断が大きな富をもたらすでしょう。`,
        `中年財運は豊かさの時期です。初年の基礎と努力が本格的な経済的成功として現れ、この期間の財政管理が老年の安定を決定します。`,
        `${userData.name}さんの中年財運は成功的です。四柱八字に現れた豊かなエネルギーを賢く活かすと、人生最高の富を積み立てられます。`
      ],
      business: [
        `中年の事業運は成功と拡張の時期です。${userData.name}さんは初年の経験を基に本格的な事業拡大を推進でき、四柱の積極的気がすべての事業を支援するでしょう。`,
        `中年事業運は最高潮です。経験と能力が頂点に達し、新しい事業機会とパートナーシップが自然に現れるでしょう。この時期の決定と行動が事業の未来を決定します。`,
        `${userData.name}さんの中年事業気は成功を示唆しています。四柱に現れた強い推進力がすべての事業目標の達成を支援するでしょう。`
      ],
      love: [
        `中年の愛情運は深さと安定です。${userData.name}さんの関係が成熟し、真実の愛の意味を悟る時期です。四柱の安定的気が長い関係の友情と信頼をより深くするでしょう。`,
        `中年愛情運は責任と献身の時期です。配偶者や家族との関係で真実の愛の意味を実践し、これが生涯の幸せを決定します。`,
        `${userData.name}さんの中年愛情気は成熟しています。初年の情熱から中年の深さに移行し、真実の人生伴侶との関係が強くなるでしょう。`
      ],
      health: [
        `中年の健康運は管理の重要性を強調しています。${userData.name}さんの身体が衰退の信号を見せ始めるので、積極的な健康管理が必要です。四柱の気からして賢い予防活動が老年の健康を決定するでしょう。`,
        `中年健康運は慎重さが必要です。この時期の健康管理の怠慢が後に大きな病気につながる可能性があるので、定期検診と運動を優先してください。`,
        `${userData.name}さんの中年健康は予防と管理が重要な時期です。早期発見と適切な治療で老年まで健康な人生を送られます。`
      ],
      relationships: [
        `中年の対人運は影響力と信頼です。${userData.name}さんは初年の人脈を基に社会的地位と影響力を得ます。四柱の気からしてこの時期の人間関係が人生最高の資産になるでしょう。`,
        `中年対人運は成熟と信頼の時期です。長い関係が堅牢になり、新しい重要な人脈も形成されるでしょう。`,
        `${userData.name}さんの中年対人気はリーダーシップです。四柱に現れた影響力あるエネルギーで多くの人の信頼を得るでしょう。`
      ]
    },
    late: {
      overall: [
        `${userData.name}さんの老年運は豊かさと知恵の時期です。生涯の努力が完成し、四柱に現れた円熟した気が人生を振り返り意味を見つける時間をもたらします。この時期は後継者に知恵を伝え、平穏な人生を楽しむ黄金期です。`,
        `老年の${userData.name}さんは人生の成果を享受する時期です。初年の夢が中年の努力で実現され、今その結実を楽しみ余裕を見つけられます。四柱の安定的気が平穏な老年を保証するでしょう。`,
        `${userData.name}さんの老年は知恵と自負心に満ちています。四柱八字に現れた完成の気が人生全体を意味深く整理するのを助けるでしょう。`
      ],
      wealth: [
        `老年の財運は安定しています。初年の努力が完全な形で実現される時期です。${userData.name}さんは蓄積した資産を楽しみ、これを上手に活かして余生を過ごすことになります。`,
        `老年財運は保全の時期です。現在の資産を守ることに注力し、必要な所に分け与えることが重要です。`,
        `${userData.name}さんの老年財運は十分です。四柱の気から安定した老後が期待できます。`
      ],
      business: [
        `老年の事業運は完成と整理です。${userData.name}さんは生涯の事業を閉じ、後継者に引き継ぐことを考えます。四柱のあなたの決定が事業の未来を決定します。`,
        `老年事業運は収穫の時期です。生涯の事業がピーク収益をもたらします。これを楽しみ、遺産を前に進めてください。`,
        `${userData.name}さんの老年事業気は完成しています。四柱に現れた成熟した知恵があなたの生涯事業を意味深く終わらせるのを助けるでしょう。`
      ],
      love: [
        `老年の愛情運は深い関係の結実をもたらします。あなたとパートナーが数十年の愛を通じて愛の意味を完成させます。四柱に現れた気からこの時期の関係が最も美しくなるでしょう。`,
        `老年愛情運は感謝と分かち合いです。あなたは家族の時間の貴さに気づき、平穏な愛の中で老後を過ごします。`,
        `${userData.name}さんの老年愛情気は完成しています。生涯の愛がより深まり、家族との真実の幸せを感じるでしょう。`
      ],
      health: [
        `老年の健康は管理に依存しています。あなたが知っていた中年の健康選択があなたの後年の健康を決定したことに気付きます。四柱に現れた気から継続的な管理が重要です。`,
        `老年健康は安定しています。賢い中年の健康管理が老年まで続いています。継続的なケアで健康な老後年が保証されます。`,
        `${userData.name}さんの老年健康は安定しています。四柱から平穏な加齢の見通しが期待できます。`
      ],
      relationships: [
        `老年の対人運は遺産と貢献をもたらします。${userData.name}さんは生涯の関係を完成させ、次世代を指導します。四柱に現れた気からこの時期の分かち合いが最も意味深くなるでしょう。`,
        `老年対人運は感謝の時期です。あなたは生涯の関係を振り返り、相互感謝を表現します。`,
        `${userData.name}さんの老年対人気は完成です。生涯の関係が美しく完成されます。`
      ]
    }
  };

  const lifelongTemplatesZh: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `${userData.name}的少年运充满了新鲜感和挑战精神。这是您基础形成的重要阶段，八字中的活跃能量鼓励新的经验和学习。不要害怕挑战，积累多样的经验，这将成为您一生的财富。`,
        `${userData.name}的少年时期充满梦想和希望。八字中出现的成长之气促进持续发展，这一时期的努力将决定您人生的基础。怀着积极的心态和勇气向前迈进。`,
        `${userData.name}的少年是充满可能性的时期。八字中显示的旺盛能量支持所有的新尝试，这一时期的选择和努力将决定您的未来。不受限制地开发您的潜能。`
      ],
      wealth: [
        `少年的财运是积累的时期。${userData.name}从小额收入开始，但形成储蓄和投资习惯很重要。八字中显示，这一时期形成的财务管理习惯将影响您的整个人生。`,
        `少年财运有限但具有增长潜力。通过不懈的努力增加收入，养成谨慎的支出习惯，可以期待中年以后的经济繁荣。`,
        `${userData.name}的少年财运是为未来财富奠定基础的时期。即使收入微薄，如果管理得当并进行投资，也会在人生后期转化为大笔资产。`
      ],
      business: [
        `少年的事业运是学习和经验的时期。${userData.name}应该在这一时期体验各种行业和职务，找到自己的专长。八字中的成长之气将支持快速学习和适应。`,
        `少年事业运强调基础建设的重要性。稳步增长和经验积累比快速成功更重要，这个过程将决定中年以后的事业成功。`,
        `${userData.name}的少年事业运是探索和开拓的时代。通过各种尝试发现自己的优势，确定未来事业的方向。`
      ],
      love: [
        `少年的爱情运是激动和纯真的时期。${userData.name}将在这一时期经历初恋和美妙的感情。八字中的积极能量将招致好的缘分，这一时期的感情将形成您终身的感情模式。`,
        `少年爱情运是新奇的时期。通过恋爱了解自己，经历感情的成熟过程。这一时期的关系将丰富您的人生经验。`,
        `${userData.name}的少年爱情气息纯净而明亮。以自信和真诚建立关系，将遇到终身的珍贵缘分。`
      ],
      health: [
        `少年的健康运是最优的。${userData.name}的身体和精神最为活跃，这一时期形成的健康习惯将影响您的整个人生。维持规律的运动和正确的生活方式。`,
        `少年健康运充满活力和免疫力。这一时期的健康资产决定中年和老年的健康，要注意预防和管理。`,
        `${userData.name}的少年健康状况优秀。身体能力处于最高峰，利用这一点形成良好的生活习惯很重要。`
      ],
      relationships: [
        `少年的人际运是人脉形成的重要时期。${userData.name}在学校和工作等场所遇见各种人，建立人生中重要的缘分。这一时期的相遇形成您终身的关系网络。`,
        `少年人际运充满开放性和好奇心。遇见许多人，体验各种关系，找到自己的社会地位。`,
        `${userData.name}的少年人际气息是积极的。以开放的心态对待人们，将遇到终身的珍贵朋友和同事。`
      ]
    },
    middle: {
      overall: [
        `${userData.name}的中年运是成熟和责任的时期。与少年不同，职业和家庭的责任增加，八字中的稳定能量将支持所有事情的实现。这一时期的选择和行动是决定人生最高成就的关键时刻。`,
        `中年的${userData.name}具备通过经验积累而获得的智慧。八字中显示的成熟之气使得复杂状况的判断和解决成为可能，这一时期将成为人生的黄金期。`,
        `${userData.name}的中年是成果的时期。少年的努力开始显示出显著的成果，八字中丰富的能量将在所有领域带来成功。`
      ],
      wealth: [
        `中年的财运是积累的成果。${userData.name}的努力转化为收益，资产显著增加。八字中的能量表明明智的投资决定将带来巨大财富。`,
        `中年财运是丰富的时期。少年的基础和努力转化为真正的经济成功，这一时期的财务管理决定老年的稳定。`,
        `${userData.name}的中年财运是成功的。八字中显示的丰富能量，如果明智地利用，可以积累人生最大的财富。`
      ],
      business: [
        `中年的事业运是成功和扩张的时期。${userData.name}可以在少年经验的基础上推进事业的本格扩大，八字中的积极能量将支持所有事业。`,
        `中年事业运处于最高峰。经验和能力达到顶点，新的事业机会和伙伴关系自然出现。这一时期的决定和行动决定事业的未来。`,
        `${userData.name}的中年事业气息预示着成功。八字中显示的强大推动力将支持所有事业目标的实现。`
      ],
      love: [
        `中年的爱情运是深度和稳定。${userData.name}的关系成熟了，您将领悟真爱的含义。八字中的稳定能量将使长期关系的友谊和信任更加深化。`,
        `中年爱情运是责任和献身的时期。在与配偶或家人的关系中实践真爱的含义，这决定您一生的幸福。`,
        `${userData.name}的中年爱情气息是成熟的。从少年的激情过渡到中年的深度，与真正的人生伴侣的关系将变得更强。`
      ],
      health: [
        `中年的健康运强调管理的重要性。${userData.name}的身体开始显示衰退的信号，需要积极的健康管理。八字中的能量表明明智的预防活动将决定老年的健康。`,
        `中年健康运需要谨慎。这一时期的健康管理不足可能导致后来的严重疾病，要优先进行定期检查和运动。`,
        `${userData.name}的中年健康是预防和管理重要的时期。通过早期发现和适当治疗，可以度过健康的晚年。`
      ],
      relationships: [
        `中年的人际运是影响力和信任。${userData.name}在少年人脉的基础上获得社会地位和影响力。八字中的能量表明这一时期的人际关系将成为人生最大的资产。`,
        `中年人际运是成熟和信任的时期。长期的关系变得牢固，新的重要人脉也会形成。`,
        `${userData.name}的中年人际气息是领导力。八字中显示的有影响力的能量将获得许多人的信任。`
      ]
    },
    late: {
      overall: [
        `${userData.name}的晚年运是丰富和智慧的时期。终身的努力完成了，八字中显示的成熟能量为反思人生和寻求意义提供时间。这一时期是向后代传递智慧并享受平静人生的黄金期。`,
        `晚年的${userData.name}是享受人生成果的时期。少年的梦想通过中年的努力实现了，现在可以享受成果并寻求闲适。八字中的稳定能量保证平静的晚年。`,
        `${userData.name}的晚年充满智慧和自豪感。八字中显示的完成之气将帮助您有意义地整理整个人生。`
      ],
      wealth: [
        `晚年的财运是稳定的。${userData.name}在中年积累的资产支持平静的晚年。八字中的能量表明资产将稳定维持，这是整理遗产的时期。`,
        `晚年财运是保全的时期。注重保护当前资产而不是新的积累，将所需的部分分享给他人很重要。`,
        `${userData.name}的晚年财运是充足的。八字中的稳定能量确保经济无忧的晚年生活。`
      ],
      business: [
        `晚年的事业运是完成和整理。${userData.name}可以考虑结束终身事业，如有必要，将其传给后代。八字中的能量表明您的决定将决定事业的未来。`,
        `晚年事业运是丰收的时期。终身事业带来最高的收益，享受这一点并将遗产传承给后一代很重要。`,
        `${userData.name}的晚年事业气息是完成。八字中显示的成熟智慧将帮助您有意义地结束终身的事业。`
      ],
      love: [
        `晚年的爱情运带来深层关系的结晶。您和伴侣在数十年的岁月中完成了爱的含义。八字中显示的气息表明这一时期的关系将变得最美。`,
        `晚年爱情运是感激和分享。您将意识到与家人相处时光的珍贵，在平静的爱中度过晚年。`,
        `${userData.name}的晚年爱情气息是完成。终身的爱将更加深化，您将与家人感受到真正的幸福。`
      ],
      health: [
        `晚年的健康取决于管理。您将意识到中年的健康选择决定了晚年的健康。八字中显示的能量表明持续的管理很重要。`,
        `晚年健康是稳定的。聪慧的中年健康管理延续到老年，继续的关怀保证健康的晚年。`,
        `${userData.name}的晚年健康是稳定的。八字中显示的能量预示着平静的老年生活前景。`
      ],
      relationships: [
        `晚年的人际运是遗产和贡献。${userData.name}将整理终身的关系，指导下一代。八字中显示的能量表明这一时期的分享将变得最有意义。`,
        `晚年人际运是感激的时期。您将回顾终身的关系，表达相互的感激。`,
        `${userData.name}的晚年人际气息是完成。终身的关系将美好地完成。`
      ]
    }
  };

  const lifelongTemplatesFr: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `Les premières années de ${userData.name} sont remplies de nouvelles expériences et d'esprit pionnier. C'est une période importante pour établir votre fondation et définir la direction de votre vie. L'énergie active de votre carte astrale encourage les nouvelles expériences et l'apprentissage. Embrassez les défis sans crainte et accumulez des expériences diverses qui deviendront vos atouts pour la vie.`,
        `Les premières années de ${userData.name} brillent de rêves et d'espoir. L'énergie de croissance dans votre carte astrale soutient votre développement continu. Vos efforts maintenant déterminent la base de votre vie. Avancez avec positivité et courage.`,
        `C'est une période de possibilités infinies pour ${userData.name}. Votre carte astrale montre une énergie forte qui soutient tous les nouveaux efforts. Vos choix et efforts maintenant déterminent votre avenir. Développez votre potentiel sans limites.`
      ],
      wealth: [
        `La fortune financière des premières années est une période d'accumulation. Vous commencez avec des revenus modestes, mais construire des habitudes d'épargne et d'investissement est crucial. La façon dont vous gérez les finances maintenant influencera toute votre vie.`,
        `Votre fortune financière initiale est limitée mais a un potentiel de croissance. Augmentez progressivement les revenus et développez des habitudes de dépense prudentes, ce qui conduit à la prospérité future.`,
        `C'est le moment où vous établissez la fondation financière pour la richesse future. Même les petits revenus, gérés sagement et investis, se transforment en actifs substantiels dans les années ultérieures.`
      ],
      business: [
        `Le début de votre carrière est une période d'apprentissage et d'expérience. Vous devez expérimenter diverses industries et rôles pour découvrir votre vocation. L'énergie de croissance dans votre carte astrale soutient l'apprentissage rapide et l'adaptation.`,
        `La fortune professionnelle initiale souligne la construction de fondations. La croissance constante et l'accumulation d'expérience sont plus importantes que le succès rapide, ce qui détermine les réalisations professionnelles futures.`,
        `C'est une ère d'exploration et de découverte. Par des tentatives diverses, découvrez vos forces et établissez la direction de votre futur professionnel.`
      ],
      love: [
        `L'amour des premières années apporte de l'excitation et de la pureté. Vous vivez les premières rencontres et les émotions exaltantes. L'énergie positive dans votre carte astrale attire de bonnes relations, et ces sentiments forment les schémas émotionnels de votre vie.`,
        `L'amour précoce est une période de nouveauté et de découverte. Par l'amour, vous vous comprenez mieux et expérimentez la croissance émotionnelle. Ces relations enrichissent votre parcours de vie.`,
        `Votre énergie amoureuse précoce est pure et rayonnante. Les relations authentiques et sincères apporteront des connexions durables pour la vie.`
      ],
      health: [
        `La fortune sanitaire des premières années est optimale. ${userData.name}'s corps et esprit sont à leur apogée. Les habitudes de vie saines formées à ce moment détermineront votre santé tout au long de la vie. Maintenez une activité physique régulière et de bonnes habitudes de vie.`,
        `La fortune sanitaire initiale est remplie de vitalité et d'immunité. Cet atout de santé détermine votre santé future. Prêtez attention à la prévention et à la gestion de la santé.`,
        `Votre santé initiale est excellente. Votre énergie physique est à son maximum. Il est crucial de former des habitudes de vie saines pour en profiter.`
      ],
      relationships: [
        `La fortune interpersonnelle des premières années est une période importante pour former des réseaux sociaux. Vous rencontrez de nombreuses personnes à l'école et au travail, ce qui crée d'importantes connexions pour la vie. Ces rencontres forment votre réseau de relations à vie.`,
        `La fortune interpersonnelle initiale est pleine d'ouverture et de curiosité. Vous rencontrez de nombreuses personnes et expérimentez diverses relations, en trouvant votre place sociale.`,
        `Votre énergie interpersonnelle précoce est positive. Si vous traitez les autres avec un cœur ouvert, vous rencontrerez d'importants amis et collègues pour la vie.`
      ]
    },
    middle: {
      overall: [
        `Les années moyennes de ${userData.name} sont une période de maturité et de responsabilité. Contrairement aux premières années, les responsabilités au travail et en famille augmentent. L'énergie stable dans votre carte astrale soutient la réalisation de tous les objectifs. Cette période est crucial et déterminera vos plus grands accomplissements de la vie.`,
        `Les années moyennes de ${userData.name} vous apportent la sagesse accumulée. L'énergie mûre dans votre carte astral permet un jugement et une résolution des situations complexes. Cette période sera l'âge d'or de votre vie.`,
        `Les années moyennes sont une période de récolte. Vos efforts initiaux commencent à donner des résultats visibles, et l'énergie abondante de votre carte astrale apportera le succès dans tous les domaines.`
      ],
      wealth: [
        `La fortune financière des années moyennes est le fruit de l'accumulation. Vos efforts se traduisent en revenus importants et vos actifs augmentent de façon remarquable. L'énergie de votre carte astrale suggère que les décisions d'investissement judicieuses apporteront une grande richesse.`,
        `La fortune financière des années moyennes est une période de prospérité. Les efforts initiaux apportent un succès économique réel. La gestion financière prudente pendant cette période détermine la stabilité de vos années ultérieures.`,
        `Votre fortune financière des années moyennes est prospère. L'énergie abondante de votre carte astrale, utilisée sagement, vous permet d'accumuler les plus grandes richesses de votre vie.`
      ],
      business: [
        `La fortune professionnelle des années moyennes est une période de succès et d'expansion. Sur la base de votre expérience initiale, vous pouvez agrandir significativement votre entreprise. L'énergie active de votre carte astral soutient tous vos efforts professionnels.`,
        `La fortune professionnelle des années moyennes est à son apogée. L'expérience et les compétences culminent. Les nouvelles opportunités commerciales et partenariats apparaissent naturellement.`,
        `Votre fortune professionnelle des années moyennes annonce le succès. L'énergie forte de votre carte astral soutient l'accomplissement de tous les objectifs professionnels.`
      ],
      love: [
        `La fortune amoureuse des années moyennes apporte profondeur et stabilité. Votre relation mûrit et vous comprenez le vrai sens de l'amour. L'énergie stable de votre carte astral rend les relations anciennes plus profondes et de confiance.`,
        `La fortune amoureuse des années moyennes est une période de responsabilité et de dévouement. Vous expérimentez le vrai sens de l'amour dans la relation avec votre partenaire et votre famille.`,
        `Votre fortune amoureuse des années moyennes mûrit. Vous passez de la passion initiale à la profondeur. Votre relation de partenaire pour la vie s'approfondit.`
      ],
      health: [
        `La fortune sanitaire des années moyennes souligne l'importance de la gestion. Votre corps commence à montrer les signes de l'âge. La gestion proactive de la santé maintenant détermine votre santé aux années ultérieures.`,
        `La fortune sanitaire des années moyennes nécessite de la vigilance. Les habitudes de santé négligées durant cette période peuvent mener à des maladies graves plus tard. Les examens réguliers et l'exercice sont prioritaires.`,
        `Votre santé des années moyennes dépend de la prévention et de la gestion. La détection précoce et le traitement approprié vous permettent de rester en bonne santé jusqu'aux années ultérieures.`
      ],
      relationships: [
        `La fortune interpersonnelle des années moyennes apporte influence et confiance. Sur la base de votre réseau initial, vous gagnez une position sociale et une influence. Cette période apporte vos relations les plus précieuses.`,
        `La fortune interpersonnelle des années moyennes est une période de maturité et de confiance. Les relations anciennes deviennent solides. De nouveaux réseaux importants se forment aussi.`,
        `Votre fortune interpersonnelle des années moyennes est un leadership. L'énergie influente de votre carte astral gagne la confiance de nombreuses personnes.`
      ]
    },
    late: {
      overall: [
        `Les années tardives de ${userData.name} sont une période de prospérité et de sagesse. Tous vos efforts de la vie se complètent. L'énergie mûre de votre carte astral vous offre le temps de réfléchir et de trouver du sens. C'est l'âge d'or où vous léguerez la sagesse aux générations futures et profiterez d'une vie paisible.`,
        `Les années tardives de ${userData.name} sont le moment de récolter vos accomplissements. Vos rêves initiaux se réalisent par vos efforts. Vous pouvez maintenant profiter des fruits et trouver la tranquillité. L'énergie stable de votre carte astral assure une vieillesse paisible.`,
        `Les années tardives sont le moment où vous complétez et composez votre vie. Les efforts de vos années antérieures se manifestent comme stabilité et confort. C'est l'apogée de votre vie.`
      ],
      wealth: [
        `La fortune de riche tard est stable. Les actifs que vous avez accumulés aux années moyennes soutiennent vos années paisibles. Votre carte astral montre une maintenance stable. Organisez votre héritage.`,
        `La fortune de riche tardif est une période de préservation. Concentrez-vous sur la protection des actifs actuels plutôt que l'accumulation. Partagez généralement si nécessaire.`,
        `Votre énergie de fortune tardive est suffisante. La force stable dans votre carte astral vous permet de passer vos années de retraite sans préoccupations.`
      ],
      business: [
        `La fortune professionnelle tardive est accomplissement et arrangement. Vous terminez votre carrière de vie et envisagez de transmettre. Votre carte astral montre que votre décision détermine l'avenir de l'entreprise.`,
        `La fortune professionnelle tardive est le moment de la récolte. Votre carrière professionnelle apporte des gains maximaux. Profitez-en et transmettez le legs en avant.`,
        `Votre énergie professionnelle tardive est accomplissement. La sagesse mûre dans votre carte astral aide à conclure significativement votre carrière.`
      ],
      love: [
        `La fortune amoureuse tardive apporte l'accomplissement de relations profondes. Vous et votre partenaire complétez le sens de l'amour à travers les décennies. Votre carte astral montre que la relation de cette période devient la plus belle.`,
        `La fortune amoureuse tardive est la gratitude et le partage. Vous réalisez le prix du temps en famille et profitez de la retraite dans l'amour paisible.`,
        `Votre énergie amoureuse tardive est accomplissement. L'amour de toute une vie s'approfondit et vous ressentez le vrai bonheur en famille.`
      ],
      health: [
        `La fortune sanitaire tardive dépend de la gestion. Vous réalisez que les choix de santé aux années moyennes ont déterminé votre santé tardive. Votre carte astral montre que la gestion continue importe.`,
        `La fortune sanitaire tardive est stable. La gestion de santé judicieuse aux années moyennes s'étend à la vieillesse. Les soins continus assurent les années de retraite saines.`,
        `Votre santé tardive est stable. Votre carte astral indique des perspectives de vieillissement paisible.`
      ],
      relationships: [
        `La fortune interpersonnelle tardive apporte l'héritage et la contribution. Vous finalisez les relations de toute une vie et conseillez la prochaine génération. Votre carte astral montre que le partage de cette période devient le plus significatif.`,
        `La fortune interpersonnelle tardive est une période de gratitude. Vous réfléchissez aux connexions de toute une vie et exprimez une appréciation mutuelle.`,
        `Votre énergie interpersonnelle tardive est accomplissement. Les relations de toute une vie s'arrangent en accomplissement beau.`
      ]
    }
  };

  const lifelongTemplatesEs: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `Los años iniciales de ${userData.name} están llenos de nuevos comienzos y espíritu pionero. Este es un período crucial para establecer tu base y fijar la dirección de la vida. La energía activa de tu carta astral fomenta nuevas experiencias y aprendizaje. Abraza los desafíos sin temor y acumula experiencias diversas, que se convertirán en activos de por vida.`,
        `Los años iniciales de tu vida están radiantes de sueños y esperanza. La energía de crecimiento en tu carta astral respalda el desarrollo continuo. Tus esfuerzos ahora determinan la base de tu vida. Avanza con positividad y coraje.`,
        `Este es un tiempo de infinitas posibilidades para ti. Tu carta astral muestra energía fuerte que respalda todos los nuevos empeños. Tus elecciones y esfuerzos ahora determinan tu futuro. Desarrolla tu potencial sin limitaciones.`
      ],
      wealth: [
        `La fortuna de riqueza en los años iniciales es un período de acumulación. Comienzas con ingresos modestos, pero construir hábitos de ahorro e inversión es crucial. Cómo manejas las finanzas ahora influirá en tu vida entera.`,
        `Tu fortuna de riqueza inicial es limitada pero tiene potencial de crecimiento. Aumenta constantemente los ingresos y desarrolla hábitos de gasto cuidadoso, esto lleva a prosperidad posterior.`,
        `Este es cuando estableces el cimiento financiero para la riqueza futura. Incluso el ingreso pequeño, administrado sabiamente e invertido, se convierte en activos sustanciales en años posteriores.`
      ],
      business: [
        `El inicio de tu carrera es un período de aprendizaje y experiencia. Deberías experimentar varias industrias y roles para descubrir tu vocación. La energía de crecimiento en tu carta astral respalda el aprendizaje rápido y adaptación.`,
        `La fortuna empresarial inicial enfatiza la construcción de cimientos. El crecimiento constante y la acumulación de experiencia importan más que el éxito rápido, esto determina los logros empresariales posteriores.`,
        `Esta es una era de exploración. A través de diversos intentos, descubre tus fortalezas y establece la dirección de tu futuro negocio.`
      ],
      love: [
        `El amor en los años iniciales trae emoción e inocencia. Experimentas primeros encuentros y emociones emocionantes. La energía positiva en tu carta astral trae buenas relaciones, y estos sentimientos forman patrones emocionales de por vida.`,
        `El amor temprano es un tiempo de novedad. A través del romance, te entiendes a ti mismo y experimentas el crecimiento emocional. Estas relaciones enriquecen tu jornada de vida.`,
        `Tu energía amorosa temprana es pura y radiante. Las relaciones genuinas y sinceras traerán conexiones de por vida.`
      ],
      health: [
        `Tu salud temprana es óptima. Tu cuerpo y mente son más activos ahora, los hábitos formados ahora duran una vida. Mantén ejercicio regular y estilo de vida saludable.`,
        `Tu salud temprana está llena de vitalidad e inmunidad. Estos activos de salud determinan la salud de mediana edad y vejez, así que enfócate en prevención y cuidado.`,
        `Tu salud temprana es excelente. Tus capacidades físicas alcanzan su punto máximo ahora, construir buenos hábitos usando esta energía es esencial.`
      ],
      relationships: [
        `Las relaciones tempranas son un tiempo importante para la construcción de redes. Conoces personas importantes a través de escuela y trabajo, estos encuentros forman tu base de relaciones de por vida.`,
        `Tus relaciones tempranas rebosan de apertura y curiosidad. Conoces muchas personas y experimentas diversas conexiones mientras encuentras tu lugar social.`,
        `Tu energía de relación temprana es positiva. Tratar a otros con un corazón abierto trae amigos y colegas de por vida.`
      ]
    },
    middle: {
      overall: [
        `Tus años medios traen madurez y responsabilidad. A diferencia de los años iniciales, los deberes de trabajo y familia aumentan, y la energía estable en tu carta astral respalda los logros. Tus elecciones y acciones ahora determinan los resultados máximos de tu vida.`,
        `La mediana edad te trae sabiduría de la experiencia acumulada. La energía madura en tu carta astral permite un juicio sólido en situaciones complejas, este se convierte en el período de oro de tu vida.`,
        `Tus años medios son tiempo de cosecha. Los esfuerzos iniciales muestran éxito visible, y la energía abundante en tu carta astral trae éxito en todos los áreas.`
      ],
      wealth: [
        `La riqueza de mediana edad es la recompensa de la acumulación. Tu esfuerzo se convierte en ganancia y los activos crecen notablemente. Las decisiones de inversión sabias traerán gran riqueza ahora.`,
        `La riqueza de mediana edad es abundante. Tu base y esfuerzo producen éxito económico real, cómo administras finanzas ahora determina la estabilidad posterior.`,
        `Tu fortuna de riqueza de mediana edad es exitosa. Utiliza sabiamente la energía próspera en tu carta astral para acumular riqueza máxima.`
      ],
      business: [
        `El negocio de mediana edad es éxito y expansión. Basado en la experiencia inicial, puedes expandir significativamente, y la energía activa en tu carta astral respalda todos los emprendimientos.`,
        `El negocio de mediana edad alcanza su punto máximo. La experiencia y capacidad alcanzan su apogeo mientras nuevas oportunidades y asociaciones aparecen naturalmente. Tus decisiones ahora determinan el futuro del negocio.`,
        `Tu energía empresarial de mediana edad señala éxito. La fuerza de impulso fuerte en tu carta astral respalda lograr todos los objetivos empresariales.`
      ],
      love: [
        `El amor de mediana edad trae profundidad y estabilidad. Tus relaciones maduran y comprendes el verdadero significado del amor. La energía estable en tu carta astral profundiza la amistad y confianza de relaciones largas.`,
        `El amor de mediana edad es responsabilidad y dedicación. Practicas el amor genuino con la familia, esto determina la felicidad de por vida.`,
        `Tu energía amorosa de mediana edad es madura. Cambiando de la pasión inicial a la profundidad de mediana edad, tu relación de alma gemela se fortalece.`
      ],
      health: [
        `La salud de mediana edad requiere gestión activa. Tu cuerpo muestra signos de declive, la gestión de salud seria es necesaria. La energía en tu carta astral muestra que la prevención sabia determina la salud de vejez.`,
        `La salud de mediana edad requiere precaución. Descuidar la salud ahora lleva a enfermedad seria después, prioriza chequeos y ejercicio.`,
        `La salud de mediana edad requiere prevención y gestión. La detección temprana y el tratamiento apropiado aseguran años posteriores saludables.`
      ],
      relationships: [
        `Las relaciones de mediana edad traen influencia y confianza. Basado en conexiones iniciales, ganas estatus social e influencia. La energía en tu carta astral indica que las relaciones de este período se convierte en tu mayor activo.`,
        `Las relaciones de mediana edad maduran con confianza. Los bonos largos se solidifican e importantes nuevas conexiones se forman.`,
        `Tu energía de relación de mediana edad es liderazgo. La energía influyente en tu carta astral gana la confianza de muchas personas.`
      ]
    },
    late: {
      overall: [
        `Tus años posteriores traen abundancia y sabiduría. Los esfuerzos de toda la vida se completan a medida que la energía madura en tu carta astral ofrece tiempo para reflexión. Este es el período de oro para compartir sabiduría y disfrutar de paz.`,
        `Tus años posteriores traen cosecha de recompensa de vida. Los sueños iniciales realizados a través del esfuerzo de mediana edad, ahora disfrutas resultados y encuentras ocio. La energía estable en tu carta astral garantiza años posteriores pacíficos.`,
        `Tus años posteriores rebozan de sabiduría y orgullo. La energía de culminación en tu carta astral ayuda a organizar significativamente tu vida entera.`
      ],
      wealth: [
        `La riqueza tardía es estable. Los activos que acumulaste en mediana edad respaldan tus años posteriores pacíficos. Tu carta astral muestra mantenimiento estable, organiza tu herencia.`,
        `La riqueza tardía es tiempo de preservación. Enfócate en proteger activos actuales en lugar de acumulación, comparte donde sea necesario.`,
        `Tu energía de riqueza tardía es suficiente. La fuerza estable en tu carta astral permite años de retiro sin preocupaciones.`
      ],
      business: [
        `El negocio tardío es culminación y arreglo. Cierras tu negocio de vida y consideras pasarlo adelante. Tu carta astral muestra que tu decisión determina el futuro del negocio.`,
        `El negocio tardío es tiempo de cosecha. Tu negocio de vida trae ganancia máxima, disfrútalo y pasa el legado adelante.`,
        `Tu energía empresarial tardía es culminación. La sabiduría madura en tu carta astral ayuda a cerrar significativamente tu negocio de vida.`
      ],
      love: [
        `El amor tardío trae culminación de relación profunda. Tú y tu pareja completan el significado del amor a través de décadas. Tu carta astral muestra que la relación de este período se convierte en lo más hermoso.`,
        `El amor tardío es gratitud y compartir. Realizas la preciosidad del tiempo familiar y pasas retiro en amor pacífico.`,
        `Tu energía amorosa tardía es culminación. El amor de toda la vida se profundiza y sientes verdadera felicidad con la familia.`
      ],
      health: [
        `La salud tardía depende de la gestión. Realizas que las elecciones de salud de mediana edad determinaron tu salud posterior. Tu carta astral muestra que la gestión continuada importa.`,
        `La salud tardía es estable. La gestión de salud sabia de mediana edad se extiende a la vejez, el cuidado continuado asegura años de retiro saludables.`,
        `Tu salud tardía es estable. Tu carta astral indica perspectivas de envejecimiento pacífico.`
      ],
      relationships: [
        `Las relaciones tardías traen legado y contribución. Finalizas relaciones de toda la vida y asesor la siguiente generación. Tu carta astral muestra que el compartir de este período se convierte en lo más significativo.`,
        `Las relaciones tardías son tiempo de gratitud. Reflexionas sobre conexiones de toda la vida y expresas apreciación mutua.`,
        `Tu energía de relación tardía es culminación. Las relaciones de toda la vida se organizan en culminación hermosa.`
      ]
    }
  };

  const lifelongTemplatesDe: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `Die frühen Jahre von ${userData.name} sind voller neuer Anfänge und Pioniergeist. Dies ist eine entscheidende Zeit, dein Fundament zu legen und die Richtung deines Lebens festzulegen. Die aktive Energie deiner Astrologie fördert neue Erfahrungen und Lernen. Umarme Herausforderungen ohne Angst und sammle vielfältige Erfahrungen, die zu lebenslangen Vermögenswerten werden.`,
        `Die frühen Jahre deines Lebens sind strahlend vor Träumen und Hoffnung. Die Wachstumsenergie in deinem Schicksal unterstützt kontinuierliche Entwicklung. Deine Bemühungen jetzt bestimmen die Grundlage deines Lebens. Schreite mit Positivität und Mut voran.`,
        `Dies ist eine Zeit unendlicher Möglichkeiten für dich. Dein Schicksal zeigt starke Energie, die alle neuen Unternehmungen unterstützt. Deine Wahlen und Bemühungen jetzt bestimmen deine Zukunft. Entfalte dein Potenzial ohne Grenzen.`
      ],
      wealth: [
        `Das Vermögensglück in den frühen Jahren ist eine Akkumulationsphase. Du beginnst mit bescheidenen Einnahmen, aber das Aufbauen von Spar- und Anlagegewohnheiten ist entscheidend. Wie du deine Finanzen jetzt verwaltest, wird dein ganzes Leben beeinflussen.`,
        `Dein frühes Vermögensglück ist begrenzt, aber hat Wachstumspotenzial. Erhöhe kontinuierlich die Einnahmen und entwickle sorgfältige Ausgabengewohnheiten, dies führt später zu Wohlstand.`,
        `Dies ist, wenn du die finanzielle Grundlage für zukünftigen Reichtum aufbaust. Selbst kleines Einkommen, weise verwaltet und investiert, wird sich später in erhebliche Vermögenswerte verwandeln.`
      ],
      business: [
        `Der Anfang deiner Karriere ist eine Phase des Lernens und der Erfahrung. Du solltest verschiedene Branchen und Rollen ausprobieren, um deine Berufung zu entdecken. Die Wachstumsenergie in deinem Schicksal unterstützt schnelles Lernen und Anpassung.`,
        `Das frühe Unternehmensglück betont die Grundlagenbau. Konstantes Wachstum und Ansammlung von Erfahrung sind wichtiger als schneller Erfolg, dies bestimmt später wirtschaftliche Erfolge.`,
        `Dies ist eine Ära der Erkundung. Durch verschiedene Versuche entdecke deine Stärken und lege die Richtung deines zukünftigen Unternehmens fest.`
      ],
      love: [
        `Die Liebe in den frühen Jahren bringt Aufregung und Unschuld. Du erlebst erste Begegnungen und aufregende Gefühle. Die positive Energie in deinem Schicksal bringt gute Beziehungen, und diese Gefühle prägen lebenslange emotionale Muster.`,
        `Frühe Liebe ist eine Zeit der Neuheit. Durch Romantik lernst du dich selbst kennen und erlebst emotionales Wachstum. Diese Beziehungen bereichern deine Lebensreise.`,
        `Deine frühe Liebesenergie ist rein und strahlend. Aufrichtige und echte Beziehungen bringen Verbindungen fürs Leben.`
      ],
      health: [
        `Deine frühe Gesundheit ist optimal. Dein Körper und Geist sind jetzt am aktivsten, die gebildeten Gewohnheiten halten ein Leben lang. Behältè regelmäßige Bewegung und einen gesunden Lebensstil.`,
        `Deine frühe Gesundheit ist voller Vitalität und Immunität. Diese Gesundheitsvermögenswerte bestimmen die Gesundheit mittlerer und später Jahre, konzentriere dich daher auf Prävention und Pflege.`,
        `Deine frühe Gesundheit ist ausgezeichnet. Deine physischen Fähigkeiten erreichen jetzt ihren Höhepunkt, gute Gewohnheiten mit dieser Energie aufzubauen ist wesentlich.`
      ],
      relationships: [
        `Frühe Beziehungen sind eine wichtige Zeit für Netzwerkbau. Du triffst wichtige Menschen durch Schule und Arbeit, diese Begegnungen bilden deine lebenslange Beziehungsbasis.`,
        `Deine frühen Beziehungen sind voller Offenheit und Neugier. Du triffst viele Menschen und erlebst verschiedene Verbindungen, während du deinen sozialen Platz findest.`,
        `Deine frühe Beziehungsenergie ist positiv. Menschen mit offenem Herzen zu behandeln bringt lebenslange Freunde und Kollegen.`
      ]
    },
    middle: {
      overall: [
        `Deine mittleren Jahre bringen Reife und Verantwortung. Anders als frühe Jahre nehmen Arbeits- und Familienpflichten zu, und die stabile Energie in deinem Schicksal unterstützt Leistungen. Deine Wahlen und Handlungen jetzt bestimmen maximale Lebensresultate.`,
        `Die mittleren Jahre bringen dir Weisheit durch angesammelte Erfahrung. Die reife Energie in deinem Schicksal ermöglicht solide Urteile in komplexen Situationen, dies wird zur Blütezeit deines Lebens.`,
        `Deine mittleren Jahre sind Erntezeit. Frühe Bemühungen zeigen sichtbaren Erfolg, und die reichliche Energie in deinem Schicksal bringt Erfolg in allen Bereichen.`
      ],
      wealth: [
        `Der Reichtum mittlerer Jahre ist die Belohnung für Ansammlung. Deine Anstrengung wird zu Gewinn und Vermögen wächst merklich. Weise Investitionsentscheidungen werden jetzt großen Reichtum bringen.`,
        `Der Reichtum mittlerer Jahre ist reichlich. Deine Grundlage und Anstrengung produzieren echten wirtschaftlichen Erfolg, wie du Finanzen verwaltest, bestimmt späteren Wohlstand.`,
        `Dein Vermögensglück mittlerer Jahre ist erfolgreich. Nutze weise die wohlhabende Energie in deinem Schicksal, um maximalen Reichtum zu akkumulieren.`
      ],
      business: [
        `Das Geschäft mittlerer Jahre ist Erfolg und Expansion. Basierend auf früher Erfahrung kannst du erheblich expandieren, und die aktive Energie in deinem Schicksal unterstützt alle Unternehmungen.`,
        `Das Geschäft mittlerer Jahre erreicht seinen Höhepunkt. Erfahrung und Fähigkeit erreichen ihren Gipfel, während neue Chancen und Partnerschaften natürlich erscheinen. Deine Entscheidungen jetzt bestimmen die Zukunft des Unternehmens.`,
        `Deine mittlere Unternehmensenergie signalisiert Erfolg. Die starke Antriebskraft in deinem Schicksal unterstützt alle Geschäftsziele zu erreichen.`
      ],
      love: [
        `Die Liebe mittlerer Jahre ist Tiefe und Stabilität. Deine Beziehung reift, und du erkennst die wahre Bedeutung von Liebe. Die stabile Energie in deinem Schicksal macht alte Beziehungen vertiefender vertraut.`,
        `Die Liebe mittlerer Jahre ist Zeit der Verantwortung und Hingabe. In Ehe- oder Familienbeziehungen praktizierst du die echte Bedeutung von Liebe, dies bestimmt lebenslange Glück.`,
        `Deine mittlere Liebesenergie ist reif. Du bewegst dich von früher Leidenschaft zu mittlerer Tiefe, und die Beziehung mit einem echten Lebenspartner wird stärker.`
      ],
      health: [
        `Die Gesundheit mittlerer Jahre betont die Wichtigkeit der Verwaltung. Dein Körper zeigt erste Verfallssignale, daher ist aktives Gesundheitsmanagement notwendig. Die weise Prävention wird später Gesundheit bestimmen.`,
        `Die Gesundheit mittlerer Jahre erfordert Vorsicht. Vernachlässigung der Gesundheit in dieser Phase kann später zu großen Krankheiten führen, daher Vorsorgeuntersuchung und Bewegung priorisieren.`,
        `Deine mittlere Gesundheit ist eine Zeit, wo Prävention und Verwaltung entscheidend sind. Frühe Entdeckung und richtige Behandlung ermöglichen gesunde späte Jahre.`
      ],
      relationships: [
        `Beziehungen mittlerer Jahre sind Einfluss und Vertrauen. Du gewinnst gesellschaftliche Position und Einfluss basierend auf frühen Netzwerken. Diese Beziehungen werden dein größtes Lebenvermögen.`,
        `Beziehungen mittlerer Jahre sind Reife und Vertrauen. Lange Beziehungen werden robust, und neue wichtige Netzwerke bilden sich auch.`,
        `Deine mittlere Beziehungsenergie ist Führung. Die einflussreiche Energie in deinem Schicksal gewinnt vielen Menschen Vertrauen.`
      ]
    },
    late: {
      overall: [
        `Deine späten Jahre sind Zeit des Wohlstands und der Weisheit. Lebenslange Anstrengung vollendet sich, und die reife Energie in deinem Schicksal bietet Zeit, sein Leben zu reflektieren und Bedeutung zu finden. Dies ist die Blütezeit, Weisheit an Nachkommen weiterzugeben und ein ruhiges Leben zu genießen.`,
        `Die späten Jahre bringen dir die Ergebnisse deines ganzen Lebens zu genießen. Frühe Träume realisieren sich durch mittlere Anstrengung, jetzt kannst du die Früchte ernten und Leichtigkeit finden. Die stabile Energie in deinem Schicksal verspricht ruhige späte Jahre.`,
        `Deine späten Jahre sind Erfüllung und Segen. Lebenslange Bemühungen manifestieren sich in diesem Stadium. Die wohlhabende Energie in deinem Schicksal garantiert diese Zeit als Goldene Jahre deines Lebens.`
      ],
      wealth: [
        `Der Reichtum später Jahre ist die Frucht reifer Akkumulation. Dein ganzes Leben Sparsamkeit und Investitionen haben sich zu erheblichem Vermögen verwandelt. Mit weiser Verwaltung kannst du diesen Wohlstand genießen und an kommende Generationen weitergeben.`,
        `Der Reichtum später Jahre bietet Sicherheit und Komfort. Deine früheren Bemühungen haben sich in stabilen Wohlstand gewandelt. Konzentriere dich auf Konservierung und weise Nutzung deines Vermögens.`,
        `Dein Vermögensglück später Jahre ist erfüllt. Die Ernte deines ganzen Lebens wirtschaftlicher Anstrengung wird sich manifestieren, und du kannst diese Frucht mit Ruhe genießen.`
      ],
      business: [
        `Das Geschäft später Jahre ist Konsolidierung und Nachlass-Hinterlassenschaft. Frühere Expansionen stabilisieren sich, und du legst den Grund für Geschäftsvermächtnis. Die Übergabe an die nächste Generation wird zu wichtigem Thema.`,
        `Das Geschäft später Jahre ist Zeit der Stabilität und Wiederkehr. Jahrelange Geschäftstätigkeit zeigt stabile Gewinnströme. Die Fokus verschiebt sich von Expansion zu nachhaltigen Operationen und sinnvolle Nachfolge.`,
        `Das Geschäft später Jahre bietet ruhige Operationen. Die etablierten Geschäftsprozesse rennen sanft, und du kannst Ruhe finden in dem, was du gebaut hast.`
      ],
      love: [
        `Die Liebe später Jahre ist tiefe Verbindung und gegenseitige Zuneigung. Mit langen Jahren zusammen haben Paare echte Verständnis und Vertrauen. Die Liebe verwandelt sich von Leidenschaft zu ruhiger gegenseitiger Abhängigkeit.`,
        `Die Liebe später Jahre ist Zeit der Dankbarkeit und Erfüllung. Lange Zeit zusammen mit einem Partner bringt Verständnis und Akzeptanz. Diese Phase ist voller ruhiger Glückseligkeit.`,
        `Die Liebe später Jahre ist erfüllt und ruhig. Du genießt tiefe Beziehungen zu deinem Partner, Familie und engen Freunden.`
      ],
      health: [
        `Die Gesundheit später Jahre erfordert Aufmerksamkeit und Fürsorge. Während dein Körper natürlicherweise abklingt, ermöglicht richtige Medizin und Unterstützung ein Leben voller Würde. Konzentriere dich auf Komfort und Qualität.`,
        `Die Gesundheit später Jahre ist Zeit für weise Verwaltung. Mit medizinischer Unterstützung und Lebensstiländerungen kannst du diese Jahre aktiv und erfüllt verbringen.`,
        `Die Gesundheit später Jahre bedarf Sorgfalt und Liebe. Mit adäquater Unterstützung kannst du diese Phase mit Ruhe und Vergnügen genießen.`
      ],
      relationships: [
        `Beziehungen später Jahre sind Zeit der Dankbarkeit. Du reflektierst auf lebenslange Verbindungen und drückst gegenseitige Wertschätzung aus. Familie und enge Freunde werden zum Zentrum deines Daseins.`,
        `Beziehungen später Jahre sind Zeit der Erfüllung. Die Beziehungen, die du während deines Lebens gebaut hast, organisieren sich in erfüllter Abschluss.`,
        `Beziehungen später Jahre sind erfüllt und ruhig. Du genießt tiefe Verbindungen mit deiner Familie und denjenigen, die du geliebt hast.`
      ]
    }
  };

  const lifelongTemplatesPt: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `Os anos iniciais de ${userData.name} estão cheios de novos começos e espírito pioneiro. Este é um período crucial para estabelecer a base e definir a direção da vida. A energia ativa do seu destino encoraja novas experiências e aprendizado. Abraçar desafios sem medo e acumular experiências diversas - isso se tornará um ativo vitalício.`,
        `Os anos iniciais da vida de ${userData.name} são brilhantes com sonhos e esperança. A energia de crescimento que aparece no seu destino suporta desenvolvimento contínuo. Seus esforços agora determinam a base da sua vida. Avance com positividade e coragem.`,
        `Este é um tempo de possibilidades infinitas para você. Seu destino mostra energia forte apoiando todos os novos empreendimentos. Suas escolhas e esforços agora determinam seu futuro. Desenvolva seu potencial sem limites.`
      ],
      wealth: [
        `A fortuna financeira inicial é um tempo de acumulação. Você começa com renda modesta, mas construir hábitos de poupança e investimento é crucial. Como você gerencia as finanças agora influenciará toda a sua vida.`,
        `Sua fortuna financeira inicial é limitada, mas tem potencial de crescimento. Aumente a renda constantemente e desenvolva hábitos de gastos cuidadosos - isso leva à prosperidade posterior.`,
        `Este é quando você estabelece a fundação financeira para a riqueza futura. Mesmo com pequena renda, gerenciada e investida com sabedoria, torna-se um ativo substancial nos anos posteriores.`
      ],
      business: [
        `A carreira inicial é um tempo de aprendizado e experiência. Você deve experimentar vários setores e cargos para descobrir sua vocação. A energia de crescimento do seu destino apoia aprendizado e adaptação rápidos.`,
        `A fortuna comercial inicial enfatiza a construção fundamental. O crescimento constante e a acumulação de experiência importam mais que sucesso rápido - isso determina realizações comerciais posteriores.`,
        `Esta é uma era de exploração. Através de diversas tentativas, descubra seus pontos fortes e defina sua direção comercial futura.`
      ],
      love: [
        `O amor inicial traz emoção e inocência. Você experimenta primeiros encontros e emoções emocionantes. A energia positiva do seu destino traz bons relacionamentos, e esses sentimentos moldam seus padrões vitalícios.`,
        `O amor inicial é um tempo de novidade. Através do romance, entenda-se a si mesmo e experimente crescimento emocional. Esses relacionamentos enriquecem sua jornada de vida.`,
        `Sua energia amorosa inicial é pura e brilhante. Relacionamentos genuínos e sinceros trarão conexões vitalícias.`
      ],
      health: [
        `A saúde inicial é ótima. Seu corpo e mente estão mais ativos agora - hábitos formados agora duram toda a vida. Mantenha exercício regular e estilo de vida saudável.`,
        `A saúde inicial está cheia de vitalidade e imunidade. Esses ativos de saúde determinam a saúde na meia-idade e na velhice, então foque em prevenção e cuidados.`,
        `Sua saúde inicial é excelente. Suas habilidades físicas atingem o pico agora - construir bons hábitos usando essa energia é essencial.`
      ],
      relationships: [
        `Os relacionamentos iniciais são um tempo importante para construir redes. Você conhece pessoas importantes na escola e no trabalho - esses encontros formam a base de seus relacionamentos vitalícios.`,
        `Seus relacionamentos iniciais transbordam abertura e curiosidade. Você encontra muitas pessoas e experimenta conexões diversas enquanto encontra seu lugar social.`,
        `Sua energia de relacionamento inicial é positiva. Tratar as pessoas com um coração aberto traz amigos e colegas vitalícios.`
      ]
    },
    middle: {
      overall: [
        `Seus anos de meia-idade trazem maturidade e responsabilidade. Diferente dos anos iniciais, os deveres profissionais e familiares aumentam, e a energia estável do seu destino apoia a realização. Suas escolhas e ações agora determinam os resultados máximos da sua vida.`,
        `A meia-idade traz sabedoria de experiência acumulada. A energia madura do seu destino permite julgamento sólido em situações complexas - este se torna seu período dourado da vida.`,
        `Seus anos de meia-idade são tempo de colheita. Os esforços iniciais mostram sucesso visível, e a energia abundante do seu destino traz sucesso em todas as áreas.`
      ],
      wealth: [
        `A riqueza da meia-idade é a recompensa da acumulação. Seu esforço se converte em lucro e os ativos crescem notavelmente. Decisões de investimento sábias agora trazem grande riqueza.`,
        `A riqueza da meia-idade é abundante. Sua fundação e esforço produzem sucesso econômico real - como você gerencia as finanças agora determina a estabilidade posterior.`,
        `Sua fortuna financeira da meia-idade é bem-sucedida. Use a energia próspera do seu destino com sabedoria para acumular riqueza máxima.`
      ],
      business: [
        `O negócio da meia-idade é sucesso e expansão. Com base na experiência inicial, você pode expandir significativamente, e a energia ativa do seu destino apoia todos os empreendimentos.`,
        `O negócio da meia-idade atinge o auge. Experiência e habilidade atingem o pico enquanto novas oportunidades e parcerias aparecem naturalmente. Suas decisões agora determinam o futuro dos negócios.`,
        `Sua energia comercial da meia-idade sinaliza sucesso. A energia forte do seu destino apoia a realização de todas as metas comerciais.`
      ],
      love: [
        `O amor da meia-idade traz profundidade e estabilidade. Seus relacionamentos amadurecem e você compreende o significado do amor verdadeiro. A energia estável do seu destino aprofunda relacionamentos antigos.`,
        `O amor da meia-idade é responsabilidade e devoção. Você pratica amor genuíno com a família - isso determina a felicidade vitalícia.`,
        `Sua energia amorosa da meia-idade é madura. Mudando da paixão inicial para a profundidade da meia-idade, seu relacionamento com a alma gêmea se fortalece.`
      ],
      health: [
        `A saúde da meia-idade requer gerenciamento ativo. Seu corpo mostra sinais de declínio - cuidados sérios com a saúde são necessários. Seu destino mostra que prevenção sábia determina a saúde na velhice.`,
        `A saúde da meia-idade requer cautela. Negligenciar a saúde agora leva a doenças sérias depois - priorize exames e exercícios.`,
        `A saúde da meia-idade requer prevenção e gerenciamento. Detecção precoce e tratamento apropriado garantem anos posteriores saudáveis.`
      ],
      relationships: [
        `Os relacionamentos da meia-idade trazem influência e confiança. Com base em conexões iniciais, você ganha status social e influência. Seu destino indica que os relacionamentos deste período se tornam seus maiores ativos.`,
        `Os relacionamentos da meia-idade amadurecem com confiança. Vínculos de longo prazo se solidificam e novas conexões importantes se formam.`,
        `Sua energia de relacionamento da meia-idade é liderança. A energia influente do seu destino ganha confiança de muitas pessoas.`
      ]
    },
    late: {
      overall: [
        `Seus anos posteriores trazem abundância e sabedoria. Os esforços vitalícios se completam enquanto a energia madura do seu destino oferece tempo para reflexão. Este é um período dourado para compartilhar sabedoria e desfrutar da paz.`,
        `Seus anos posteriores trazem colheita de recompensas da vida. Sonhos iniciais realizados através de esforço da meia-idade, você agora desfruta dos resultados e encontra lazer. A energia estável do seu destino garante anos posteriores pacíficos.`,
        `Seus anos posteriores transbordam sabedoria e orgulho. A energia de conclusão do seu destino ajuda a arranjar sua vida inteira significativamente.`
      ],
      wealth: [
        `A riqueza posterior é estável. Os ativos que você acumulou na meia-idade suportam seus anos posteriores pacíficos. Seu destino mostra manutenção estável - organize sua herança.`,
        `A riqueza posterior é tempo de preservação. Foque em proteger os ativos atuais em vez de acumulação, compartilhando onde necessário.`,
        `Sua energia de riqueza posterior é suficiente. A força estável do seu destino permite anos de aposentadoria sem preocupações.`
      ],
      business: [
        `Os negócios posteriores são conclusão e arranjo. Você encerra seus negócios vitalícios e considera transmiti-lo. Seu destino mostra que sua decisão determina o futuro dos negócios.`,
        `Os negócios posteriores são tempo de colheita. Seus negócios vitalícios trazem lucro máximo - desfrute e transmita o legado adiante.`,
        `Sua energia comercial posterior é conclusão. A sabedoria madura do seu destino ajuda a encerrar seus negócios vitalícios significativamente.`
      ],
      love: [
        `O amor posterior traz frutificação de relacionamento profundo. Você e seu parceiro completam o significado do amor através de décadas. Seu destino mostra que o relacionamento deste período se torna o mais belo.`,
        `O amor posterior é gratidão e compartilhamento. Você realiza o valor do tempo em família e passa a aposentadoria em amor pacífico.`,
        `Sua energia amorosa posterior é conclusão. O amor vitalício se aprofunda e você sente verdadeira felicidade com a família.`
      ],
      health: [
        `A saúde posterior depende do gerenciamento. Você realiza que as escolhas de saúde da meia-idade determinaram sua saúde posterior. Seu destino mostra que a manutenção constante importa.`,
        `A saúde posterior é estável. O gerenciamento sábio de saúde da meia-idade se estende à velhice - cuidado contínuo garante aposentadoria saudável.`,
        `Sua saúde posterior é estável. Seu destino indica perspectivas de envelhecimento pacífico.`
      ],
      relationships: [
        `Os relacionamentos posteriores trazem legado e contribuição. Você finaliza relacionamentos vitalícios e é mentor da próxima geração. Seu destino mostra que o compartilhamento deste período se torna o mais significativo.`,
        `Os relacionamentos posteriores são tempo de gratidão. Você reflete sobre conexões vitalícias e expressa apreciação mútua.`,
        `Sua energia de relacionamento posterior é conclusão. Relacionamentos vitalícios se arranjam em conclusão bela.`
      ]
    }
  };

  const lifelongTemplatesHi: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `${userData.name} के प्रारंभिक वर्ष नई शुरुआत और अग्रणी भावना से भरे हुए हैं। यह आपकी नींव बनाने और जीवन की दिशा निर्धारित करने का महत्वपूर्ण समय है। आपके भाग्य की सक्रिय ऊर्जा नई अनुभूतियों और सीखने को प्रोत्साहित करती है। चुनौतियों से भयभीत न हों और विविध अनुभव एकत्र करें - ये आपके जीवन भर की संपत्ति बन जाएंगी।`,
        `${userData.name} के प्रारंभिक वर्ष सपने और आशा से चमकते हैं। आपके भाग्य में दिखने वाली वृद्धि की ऊर्जा निरंतर विकास का समर्थन करती है। अभी के आपके प्रयास आपके जीवन की नींव को निर्धारित करते हैं। सकारात्मकता और साहस के साथ आगे बढ़ें।`,
        `यह ${userData.name} के लिए अनंत संभावनाओं का समय है। आपके भाग्य में दिखने वाली शक्तिशाली ऊर्जा सभी नई कोशिशों का समर्थन करती है। आपकी पसंद और प्रयास अब आपका भविष्य निर्धारित करते हैं। अपनी क्षमता को बिना किसी सीमा के विकसित करें।`
      ],
      wealth: [
        `प्रारंभिक चरण में धन भाग्य संचय का समय है। ${userData.name} मामूली आय से शुरुआत करते हैं, लेकिन बचत और निवेश की आदतें बनाना महत्वपूर्ण है। इस अवधि में आप जो वित्तीय आदतें बनाते हैं वह आपके पूरे जीवन को प्रभावित करेंगी।`,
        `प्रारंभिक धन भाग्य सीमित है लेकिन विकास की संभावना है। स्थिर प्रयास से आय बढ़ाएं और सावधान खर्च की आदत डालें - यह भविष्य में समृद्धि की ओर ले जाता है।`,
        `यह ${userData.name} के लिए भविष्य की संपत्ति की नींव बनाने का समय है। यहां तक कि मामूली आय भी, यदि बुद्धिमानी से प्रबंधित और निवेश की जाए, बाद के वर्षों में बड़ी संपत्ति में परिणत हो जाती है।`
      ],
      business: [
        `प्रारंभिक करियर सीखने और अनुभव का समय है। ${userData.name} को इस अवधि में विभिन्न उद्योगों और भूमिकाओं का अनुभव करना चाहिए। आपके भाग्य की वृद्धि ऊर्जा तीव्र सीखने और अनुकूलन का समर्थन करेगी।`,
        `प्रारंभिक व्यावसायिक भाग्य नींव बनाने के महत्व पर बल देता है। स्थिर वृद्धि और अनुभव संचय तेजी से सफलता से अधिक महत्वपूर्ण हैं - यह भविष्य की व्यावसायिक सफलता को निर्धारित करता है।`,
        `यह ${userData.name} के लिए खोज और अन्वेषण का युग है। विविध प्रयासों के माध्यम से अपनी शक्तियां खोजें और अपने भविष्य के व्यवसाय की दिशा निर्धारित करें।`
      ],
      love: [
        `प्रारंभिक प्रेम रोमांच और शुद्धता लाता है। ${userData.name} इस अवधि में पहली मुलाकात और रोमांचक भावनाओं का अनुभव करते हैं। आपके भाग्य की सकारात्मक ऊर्जा अच्छे रिश्ते लाएगी, और ये भावनाएं आपके जीवनभर के भावनात्मक पैटर्न बनाती हैं।`,
        `प्रारंभिक प्रेम नवीनता का समय है। प्रेम के माध्यम से अपने आप को जानें और भावनात्मक परिपक्वता का अनुभव करें। ये रिश्ते आपके जीवन के अनुभव को समृद्ध करते हैं।`,
        `${userData.name} की प्रारंभिक प्रेम ऊर्जा शुद्ध और उज्ज्वल है। आत्मविश्वास और ईमानदारी के साथ रिश्ते बनाएं - यह जीवनभर के कीमती रिश्ते लाएगा।`
      ],
      health: [
        `प्रारंभिक स्वास्थ्य भाग्य सर्वोत्तम है। ${userData.name} का शरीर और मन सबसे सक्रिय होते हैं - इस अवधि में बनी स्वास्थ्य आदतें आपके पूरे जीवन को प्रभावित करेंगी। नियमित व्यायाम और स्वस्थ जीवनयापन बनाए रखें।`,
        `प्रारंभिक स्वास्थ्य जीवन शक्ति और रोग प्रतिरोधक क्षमता से भरा है। ये स्वास्थ्य संपत्ति मध्यम और वृद्ध आयु के स्वास्थ्य को निर्धारित करती है - रोकथाम और देखभाल पर ध्यान दें।`,
        `${userData.name} का प्रारंभिक स्वास्थ्य उत्कृष्ट है। आपकी शारीरिक क्षमता शिखर पर है - इसका उपयोग करके स्वस्थ जीवन की आदतें बनाना महत्वपूर्ण है।`
      ],
      relationships: [
        `प्रारंभिक सामाजिक भाग्य नेटवर्किंग के लिए महत्वपूर्ण समय है। ${userData.name} स्कूल, काम आदि में विभिन्न लोगों से मिलते हैं - ये जीवन के महत्वपूर्ण रिश्ते आपके पूरे जीवन के रिश्ते नेटवर्क को बनाते हैं।`,
        `प्रारंभिक सामाजिक भाग्य खुलापन और जिज्ञासा से भरा है। कई लोगों से मिलें और विविध संबंधों का अनुभव करें, अपना सामाजिक स्थान खोजते हुए।`,
        `${userData.name} की प्रारंभिक सामाजिक ऊर्जा सकारात्मक है। खुले दिल से लोगों के साथ बातचीत करें - यह जीवनभर के कीमती मित्र और सहकर्मी लाएगा।`
      ]
    },
    middle: {
      overall: [
        `${userData.name} के मध्य वर्ष परिपक्वता और जिम्मेदारी का समय हैं। प्रारंभिक वर्षों के विपरीत, कार्य और पारिवारिक जिम्मेदारियां बढ़ती हैं, और आपके भाग्य की स्थिर ऊर्जा सभी कार्यों का समर्थन करती है। इस अवधि की पसंद और कार्य आपके जीवन की सबसे बड़ी उपलब्धि को निर्धारित करते हैं।`,
        `${userData.name} के मध्य वर्ष अनुभव संचय से आने वाली बुद्धिमत्ता लाते हैं। आपके भाग्य में दिखने वाली परिपक्व ऊर्जा जटिल परिस्थितियों के निर्णय और समाधान को संभव बनाती है - यह आपके जीवन का स्वर्ण काल बन जाता है।`,
        `${userData.name} के मध्य वर्ष फसल का समय हैं। प्रारंभिक प्रयास ध्यान देने योग्य परिणाम दिखाना शुरू कर देते हैं, और आपके भाग्य की प्रचुर ऊर्जा सभी क्षेत्रों में सफलता लाएगी।`
      ],
      wealth: [
        `मध्य वर्ष का धन भाग्य संचय का फल है। ${userData.name} का प्रयास लाभ में रूपांतरित होता है और संपत्ति में उल्लेखनीय वृद्धि होती है। आपके भाग्य की ऊर्जा से बुद्धिमान निवेश निर्णय बड़ी संपत्ति लाएंगे।`,
        `मध्य वर्ष का धन भाग्य समृद्धि का समय है। प्रारंभिक नींव और प्रयास वास्तविक आर्थिक सफलता लाते हैं - इस अवधि का वित्तीय प्रबंधन वृद्ध आयु की स्थिरता को निर्धारित करता है।`,
        `${userData.name} का मध्य वर्ष का धन भाग्य सफल है। आपके भाग्य की प्रचुर ऊर्जा का बुद्धिमानी से उपयोग करके आप अपने जीवन की सबसे बड़ी संपत्ति जमा कर सकते हैं।`
      ],
      business: [
        `मध्य वर्ष का व्यावसायिक भाग्य सफलता और विस्तार है। ${userData.name} प्रारंभिक अनुभव के आधार पर महत्वपूर्ण व्यावसायिक विस्तार को आगे बढ़ा सकते हैं, और आपके भाग्य की सक्रिय ऊर्जा सभी व्यावसायिक प्रयासों का समर्थन करेगी।`,
        `मध्य वर्ष का व्यावसायिक भाग्य शिखर पर है। अनुभव और योग्यता अपनी सीमा तक पहुंचती हैं, जबकि नई व्यावसायिक अवसरें और साझेदारियां स्वाभाविक रूप से दिखाई देती हैं। इस अवधि के निर्णय आपके व्यवसाय का भविष्य निर्धारित करते हैं।`,
        `${userData.name} के मध्य वर्ष का व्यावसायिक ऊर्जा सफलता का संकेत देती है। आपके भाग्य की शक्तिशाली प्रेरक ऊर्जा सभी व्यावसायिक लक्ष्यों की उपलब्धि का समर्थन करेगी।`
      ],
      love: [
        `मध्य वर्ष का प्रेम गहराई और स्थिरता लाता है। ${userData.name} का रिश्ता परिपक्व होता है और आप सच्चे प्रेम का अर्थ समझते हैं। आपके भाग्य की स्थिर ऊर्जा पुराने रिश्तों की मित्रता और विश्वास को और गहरा करेगी।`,
        `मध्य वर्ष का प्रेम जिम्मेदारी और समर्पण का समय है। आप अपने साथी या परिवार के साथ सच्चे प्रेम का अर्थ व्यवहार में लाते हैं - यह आपके पूरे जीवन की खुशी को निर्धारित करता है।`,
        `${userData.name} की मध्य वर्ष की प्रेम ऊर्जा परिपक्व है। आप प्रारंभिक जुनून से मध्य वर्ष की गहराई में स्थानांतरित होते हैं, और आपका सच्चा जीवन साथी का रिश्ता मजबूत होता है।`
      ],
      health: [
        `मध्य वर्ष का स्वास्थ्य भाग्य प्रबंधन के महत्व पर बल देता है। ${userData.name} का शरीर गिरावट के संकेत दिखाना शुरू करता है - सक्रिय स्वास्थ्य प्रबंधन आवश्यक है। आपके भाग्य की ऊर्जा से बुद्धिमान रोकथाम वृद्ध आयु के स्वास्थ्य को निर्धारित करेगी।`,
        `मध्य वर्ष का स्वास्थ्य सावधानी की मांग करता है। इस अवधि में स्वास्थ्य प्रबंधन की उपेक्षा बाद में गंभीर बीमारी की ओर ले जा सकती है - नियमित परीक्षा और व्यायाम को प्राथमिकता दें।`,
        `${userData.name} का मध्य वर्ष का स्वास्थ्य रोकथाम और प्रबंधन का महत्वपूर्ण समय है। जल्दी पता लगाना और उचित उपचार वृद्ध आयु तक स्वस्थ जीवन सुनिश्चित करता है।`
      ],
      relationships: [
        `मध्य वर्ष का सामाजिक भाग्य प्रभाव और विश्वास लाता है। ${userData.name} प्रारंभिक नेटवर्क के आधार पर सामाजिक स्थिति और प्रभाव प्राप्त करते हैं। आपके भाग्य की ऊर्जा से इस अवधि के रिश्ते आपकी सबसे बड़ी संपत्ति बन जाते हैं।`,
        `मध्य वर्ष का सामाजिक भाग्य परिपक्वता और विश्वास का समय है। लंबे रिश्ते मजबूत होते हैं, और नई महत्वपूर्ण नेटवर्किंग भी होती है।`,
        `${userData.name} की मध्य वर्ष की सामाजिक ऊर्जा नेतृत्व है। आपके भाग्य की प्रभावशाली ऊर्जा कई लोगों का विश्वास हासिल करेगी।`
      ]
    },
    late: {
      overall: [
        `${userData.name} के वृद्ध वर्ष समृद्धि और बुद्धिमत्ता का समय हैं। जीवनभर का प्रयास पूरा होता है, और आपके भाग्य की परिपक्व ऊर्जा आपको प्रतिबिंबित करने और अर्थ खोजने का समय देती है। यह सवर्ण काल है जहां आप अगली पीढ़ी को बुद्धिमत्ता दें और शांतिपूर्ण जीवन का आनंद लें।`,
        `${userData.name} के वृद्ध वर्ष जीवन की सफलता का पुरस्कार प्राप्त करने का समय हैं। प्रारंभिक सपने मध्य वर्ष के प्रयास के माध्यम से साकार होते हैं, अब आप परिणामों का आनंद ले सकते हैं और विश्राम पा सकते हैं। आपके भाग्य की स्थिर ऊर्जा शांतिपूर्ण वृद्ध आयु की गारंटी देती है।`,
        `${userData.name} के वृद्ध वर्ष बुद्धिमत्ता और आत्मविश्वास से भरे हैं। आपके भाग्य की पूर्णता ऊर्जा आपके पूरे जीवन को सार्थक रूप से व्यवस्थित करने में मदद करेगी।`
      ],
      wealth: [
        `वृद्ध वर्ष का धन भाग्य स्थिर है। ${userData.name} ने मध्य वर्ष में जो संपत्ति जमा की है वह शांतिपूर्ण वृद्ध आयु का समर्थन करती है। आपके भाग्य की ऊर्जा स्थिर रखरखाव दिखाती है - अपनी विरासत को व्यवस्थित करने का समय है।`,
        `वृद्ध वर्ष का धन भाग्य संरक्षण का समय है। वर्तमान संपत्ति की सुरक्षा पर ध्यान केंद्रित करें, आवश्यक स्थानों पर साझा करें।`,
        `${userData.name} का वृद्ध वर्ष का धन भाग्य पर्याप्त है। आपके भाग्य की स्थिर ऊर्जा चिंता मुक्त सेवानिवृत्ति वर्षों को संभव बनाती है।`
      ],
      business: [
        `वृद्ध वर्ष का व्यावसायिक भाग्य पूर्णता और व्यवस्था है। ${userData.name} अपने जीवनभर के व्यवसाय को समाप्त कर सकते हैं और यदि आवश्यक हो तो अगली पीढ़ी को हस्तांतरित कर सकते हैं। आपके भाग्य की ऊर्जा दिखाती है कि आपका निर्णय व्यवसाय का भविष्य निर्धारित करेगा।`,
        `वृद्ध वर्ष का व्यावसायिक भाग्य फसल का समय है। आपका जीवनभर का व्यवसाय अधिकतम लाभ लाता है - इसका आनंद लें और विरासत को आगे बढ़ाएं।`,
        `${userData.name} की वृद्ध वर्ष की व्यावसायिक ऊर्जा पूर्णता है। आपके भाग्य की परिपक्व बुद्धिमत्ता आपके जीवनभर के व्यवसाय को सार्थक रूप से समाप्त करने में सहायता करेगी।`
      ],
      love: [
        `वृद्ध वर्ष का प्रेम गहरे रिश्ते का फल लाता है। आप और आपका साथी दशकों के माध्यम से प्रेम का अर्थ पूरा करते हैं। आपके भाग्य की ऊर्जा दिखाती है कि इस अवधि का रिश्ता सबसे सुंदर होगा।`,
        `वृद्ध वर्ष का प्रेम कृतज्ञता और साझाकरण है। आप परिवार के साथ समय की कीमत समझते हैं और शांतिपूर्ण प्रेम में सेवानिवृत्ति बिताते हैं।`,
        `${userData.name} की वृद्ध वर्ष की प्रेम ऊर्जा पूर्णता है। जीवनभर का प्रेम और गहरा होता है, और आप परिवार के साथ सच्ची खुशी महसूस करते हैं।`
      ],
      health: [
        `वृद्ध वर्ष का स्वास्थ्य प्रबंधन पर निर्भर करता है। आप महसूस करते हैं कि मध्य वर्ष के स्वास्थ्य विकल्प ने आपके वृद्ध वर्ष के स्वास्थ्य को निर्धारित किया है। आपके भाग्य की ऊर्जा निरंतर प्रबंधन के महत्व को दिखाती है।`,
        `वृद्ध वर्ष का स्वास्थ्य स्थिर है। मध्य वर्ष की बुद्धिमान स्वास्थ्य प्रबंधन वृद्ध आयु तक विस्तारित होती है - निरंतर देखभाल स्वस्थ सेवानिवृत्ति सुनिश्चित करती है।`,
        `${userData.name} का वृद्ध वर्ष का स्वास्थ्य स्थिर है। आपके भाग्य की ऊर्जा शांतिपूर्ण बुढ़ापे की संभावना का संकेत देती है।`
      ],
      relationships: [
        `वृद्ध वर्ष का सामाजिक भाग्य विरासत और योगदान लाता है। ${userData.name} जीवनभर के रिश्तों को पूरा करते हैं और अगली पीढ़ी का मार्गदर्शन करते हैं। आपके भाग्य की ऊर्जा दिखाती है कि इस अवधि की साझाकरण सबसे सार्थक होगी।`,
        `वृद्ध वर्ष का सामाजिक भाग्य कृतज्ञता का समय है। आप जीवनभर के रिश्तों को प्रतिबिंबित करते हैं और परस्पर कृतज्ञता व्यक्त करते हैं।`,
        `${userData.name} की वृद्ध वर्ष की सामाजिक ऊर्जा पूर्णता है। जीवनभर के रिश्ते सुंदर पूर्णता में व्यवस्थित होते हैं।`
      ]
    }
  };

  const lifelongTemplatesVi: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `Vận mệnh tuổi trẻ của ${userData.name} tràn đầy sự bắt đầu mới và tinh thần tiên phong. Đây là thời kỳ quan trọng để xây dựng nền tảng và định hướng cho cuộc sống. Khí vận trong tứ trụ của bạn khuyến khích những trải nghiệm mới và học hỏi. Đừng sợ thử thách và tích lũy những trải nghiệm đa dạng - chúng sẽ trở thành tài sản suốt đời của bạn.`,
        `Tuổi trẻ của ${userData.name} tỏa sáng bởi những giấc mơ và hy vọng. Khí vận phát triển trong tứ trụ của bạn hỗ trợ sự tiến bộ liên tục. Những nỗ lực của bạn bây giờ sẽ định hình nền tảng của cuộc sống. Hãy tiến về phía trước với tích cực và can đảm.`,
        `Đây là thời kỳ của vô hạn khả năng dành cho ${userData.name}. Khí vận mạnh mẽ trong tứ trụ hỗ trợ mọi nỗ lực mới. Những lựa chọn và nỗ lực của bạn hiện tại sẽ xác định tương lai. Phát triển tiềm năng của mình mà không bị hạn chế.`
      ],
      wealth: [
        `Vận may tài lộc ở tuổi trẻ là thời kỳ tích lũy. ${userData.name} bắt đầu từ thu nhập khiêm tốn, nhưng việc xây dựng thói quen tiết kiệm và đầu tư là rất quan trọng. Những thói quen tài chính bạn tạo lập trong giai đoạn này sẽ ảnh hưởng đến cả đời bạn.`,
        `Vận may tài lộc tuổi trẻ có hạn nhưng có tiềm năng phát triển. Tăng thu nhập thông qua nỗ lực ổn định và rèn luyện thói quen tiêu thụ thận trọng - điều này sẽ dẫn đến sự giàu có trong tương lai.`,
        `Đây là thời kỳ xây dựng nền tảng cho của cải trong tương lai cho ${userData.name}. Ngay cả thu nhập nhỏ, nếu được quản lý và đầu tư khôn ngoan, sẽ trở thành tài sản lớn trong những năm tới.`
      ],
      business: [
        `Vận may sự nghiệp ở tuổi trẻ là thời kỳ học tập và trải nghiệm. ${userData.name} nên trải qua các ngành và vai trò khác nhau trong giai đoạn này. Khí vận phát triển trong tứ trụ sẽ hỗ trợ học tập và thích ứng nhanh chóng.`,
        `Vận may sự nghiệp tuổi trẻ nhấn mạnh tầm quan trọng của việc xây dựng nền tảng. Tăng trưởng ổn định và tích lũy kinh nghiệm quan trọng hơn thành công nhanh chóng - điều này sẽ xác định thành công sự nghiệp trong tương lai.`,
        `Đây là thời đại khám phá và khai phá cho ${userData.name}. Khám phá điểm mạnh của bạn thông qua các nỗ lực đa dạng và định hình hướng đi cho sự nghiệp tương lai.`
      ],
      love: [
        `Vận may tình yêu ở tuổi trẻ tràn đầy hồi hộp và sự thuần khiết. ${userData.name} trải qua những lần gặp gỡ đầu tiên và cảm giác rôm rả. Khí vận tích cực trong tứ trụ sẽ mang lại những duyên lành, và những cảm xúc này hình thành những mô hình cảm xúc suốt đời.`,
        `Vận may tình yêu tuổi trẻ là thời kỳ của sự mới mẻ. Tìm hiểu bản thân thông qua tình yêu và trải qua quá trình trưởng thành cảm xúc. Những mối quan hệ này sẽ làm phong phú thêm cuộc sống của bạn.`,
        `Khí vận tình yêu tuổi trẻ của ${userData.name} là sạch sẽ và tươi sáng. Xây dựng mối quan hệ với sự tự tin và thành thực - điều này sẽ mang lại những mối duyên quý giá suốt đời.`
      ],
      health: [
        `Vận may sức khỏe ở tuổi trẻ là tối ưu. Cơ thể và tâm trí của ${userData.name} ở trong trạng thái năng động nhất - những thói quen sức khỏe hình thành trong giai đoạn này sẽ ảnh hưởng đến cả đời bạn. Duy trì luyện tập thường xuyên và lối sống lành mạnh.`,
        `Vận may sức khỏe tuổi trẻ tràn đầy sinh lực và miễn dịch mạnh. Tài sản sức khỏe này sẽ xác định sức khỏe ở tuổi trung niên và già - hãy chú ý đến phòng ngừa và chăm sóc.`,
        `Sức khỏe tuổi trẻ của ${userData.name} là xuất sắc. Khả năng thể chất của bạn ở đỉnh cao - việc sử dụng nó để hình thành những thói quen sống lành mạnh là quan trọng.`
      ],
      relationships: [
        `Vận may giao tiếp ở tuổi trẻ là thời kỳ quan trọng để xây dựng mạng lưới. ${userData.name} gặp gỡ những người khác nhau ở trường học, nơi làm việc, v.v. - những mối duyên quan trọng của cuộc sống hình thành toàn bộ mạng lưới quan hệ của bạn.`,
        `Vận may giao tiếp tuổi trẻ tràn đầy sự cởi mở và tò mò. Gặp gỡ nhiều người và trải qua các mối quan hệ đa dạng, tìm vị trí xã hội của mình.`,
        `Khí vận giao tiếp tuổi trẻ của ${userData.name} là tích cực. Tương tác với mọi người với lòng cởi mở - điều này sẽ mang lại những người bạn và đồng nghiệp quý giá suốt đời.`
      ]
    },
    middle: {
      overall: [
        `Vận mệnh tuổi trung niên của ${userData.name} là thời kỳ của sự trưởng thành và trách nhiệm. Trái ngược với tuổi trẻ, trách nhiệm ở nơi làm việc và gia đình tăng lên, và khí vận ổn định trong tứ trụ hỗ trợ hiện thực hóa mọi việc. Những lựa chọn và hành động trong giai đoạn này xác định thành tích lớn nhất của cuộc sống.`,
        `Tuổi trung niên của ${userData.name} mang đến sự khôn ngoan từ tích lũy kinh nghiệm. Khí vận trưởng thành trong tứ trụ cho phép phán đoán và giải quyết tình huống phức tạp - giai đoạn này trở thành thời kỳ vàng của cuộc sống.`,
        `Tuổi trung niên của ${userData.name} là thời kỳ gặt hái. Những nỗ lực tuổi trẻ bắt đầu cho kết quả đáng chú ý, và khí vận phong phú trong tứ trụ sẽ mang lại thành công trong mọi lĩnh vực.`
      ],
      wealth: [
        `Vận may tài lộc tuổi trung niên là kết quả của tích lũy. Những nỗ lực của ${userData.name} chuyển đổi thành lợi nhuận và tài sản tăng lên đáng kể. Những quyết định đầu tư khôn ngoan dưới khí vận trong tứ trụ sẽ mang lại của cải lớn.`,
        `Vận may tài lộc tuổi trung niên là thời kỳ của sự phong phú. Nền tảng tuổi trẻ và nỗ lực chuyển đổi thành thành công kinh tế thực tế - quản lý tài chính trong thời kỳ này xác định sự ổn định tuổi già.`,
        `Khí vận tài lộc tuổi trung niên của ${userData.name} là thành công. Sử dụng khí vận phong phú trong tứ trụ một cách khôn ngoan, bạn có thể tích lũy của cải lớn nhất của cuộc sống.`
      ],
      business: [
        `Vận may sự nghiệp tuổi trung niên là thời kỳ của thành công và mở rộng. ${userData.name} có thể thúc đẩy việc mở rộng sự nghiệp đáng kể dựa trên kinh nghiệm tuổi trẻ, và khí vận chủ động trong tứ trụ sẽ hỗ trợ mọi nỗ lực kinh doanh.`,
        `Vận may sự nghiệp tuổi trung niên ở đỉnh cao. Kinh nghiệm và khả năng đạt đến đỉnh, trong khi những cơ hội kinh doanh mới và hợp tác xuất hiện một cách tự nhiên. Những quyết định và hành động trong giai đoạn này xác định tương lai của sự nghiệp.`,
        `Khí vận sự nghiệp tuổi trung niên của ${userData.name} biểu thị thành công. Khí vận mạnh mẽ thúc đẩy trong tứ trụ sẽ hỗ trợ đạt được tất cả các mục tiêu kinh doanh.`
      ],
      love: [
        `Vận may tình yêu tuổi trung niên là sâu sắc và ổn định. Mối quan hệ của ${userData.name} trưởng thành và bạn nhận ra ý nghĩa của tình yêu thực sự. Khí vận ổn định trong tứ trụ sẽ làm cho tình bạn và lòng tin trong những mối quan hệ lâu dài trở nên sâu sắc hơn.`,
        `Vận may tình yêu tuổi trung niên là thời kỳ của trách nhiệm và cống hiến. Bạn thực hành ý nghĩa của tình yêu thực sự với vợ/chồng hoặc gia đình - điều này xác định hạnh phúc suốt đời.`,
        `Khí vận tình yêu tuổi trung niên của ${userData.name} là trưởng thành. Bạn chuyển đổi từ nhiệt huyết tuổi trẻ sang sâu sắc ở tuổi trung niên, và mối quan hệ với bạn đời thực sự sẽ mạnh hơn.`
      ],
      health: [
        `Vận may sức khỏe tuổi trung niên nhấn mạnh tầm quan trọng của quản lý. Cơ thể của ${userData.name} bắt đầu cho thấy những dấu hiệu suy thoái, quản lý sức khỏe chủ động là cần thiết. Những hoạt động phòng ngừa khôn ngoan dưới khí vận trong tứ trụ sẽ xác định sức khỏe tuổi già.`,
        `Vận may sức khỏe tuổi trung niên đòi hỏi sự cẩn thận. Sự bất chú trong quản lý sức khỏe ở giai đoạn này có thể dẫn đến bệnh tật nghiêm trọng sau này - ưu tiên kiểm tra định kỳ và tập luyện.`,
        `Sức khỏe tuổi trung niên của ${userData.name} là thời kỳ quan trọng của phòng ngừa và quản lý. Phát hiện sớm và điều trị thích hợp sẽ đảm bảo cuộc sống khỏe mạnh cho đến tuổi già.`
      ],
      relationships: [
        `Vận may giao tiếp tuổi trung niên là ảnh hưởng và lòng tin. ${userData.name} dựa trên mạng lưới tuổi trẻ để có địa vị xã hội và ảnh hưởng. Khí vận trong tứ trụ cho thấy mối quan hệ ở giai đoạn này sẽ trở thành tài sản lớn nhất của cuộc sống.`,
        `Vận may giao tiếp tuổi trung niên là thời kỳ của trưởng thành và lòng tin. Những mối quan hệ lâu dài trở nên vững chắc, và những mạng lưới quan trọng mới cũng sẽ được hình thành.`,
        `Khí vận giao tiếp tuổi trung niên của ${userData.name} là lãnh đạo. Khí vận có ảnh hưởng trong tứ trụ sẽ giúp bạn nhận được lòng tin của nhiều người.`
      ]
    },
    late: {
      overall: [
        `Vận mệnh tuổi già của ${userData.name} là thời kỳ của sự phong phú và trí tuệ. Những nỗ lực suốt đời được hoàn thành, và khí vận trưởng thành trong tứ trụ cung cấp thời gian để suy ngẫm và tìm ý nghĩa. Đây là thời kỳ vàng để truyền trí tuệ cho thế hệ tới và tận hưởng cuộc sống yên bình.`,
        `Tuổi già của ${userData.name} là thời kỳ gặt hái thành công suốt đời. Những giấc mơ tuổi trẻ được thực hiện thông qua nỗ lực tuổi trung niên, bây giờ bạn có thể tận hưởng kết quả và yên nghỉ. Khí vận ổn định trong tứ trụ đảm bảo tuổi già yên bình.`,
        `Tuổi già của ${userData.name} tràn đầy trí tuệ và tự tin. Khí vận hoàn chỉnh trong tứ trụ sẽ giúp bạn sắp xếp cuộc sống một cách có ý nghĩa.`
      ],
      wealth: [
        `Vận may tài lộc tuổi già là ổn định. ${userData.name} với những tài sản tích lũy ở tuổi trung niên đủ để hỗ trợ tuổi già yên bình. Khí vận trong tứ trụ cho thấy sự duy trì ổn định - đây là thời kỳ để sắp xếp di sản.`,
        `Vận may tài lộc tuổi già là thời kỳ của sự bảo tồn. Tập trung vào bảo vệ tài sản hiện tại, chia sẻ ở những nơi cần thiết.`,
        `Vận may tài lộc tuổi già của ${userData.name} là đủ. Khí vận ổn định trong tứ trụ giúp tuổi hưu trưởng yên bình.`
      ],
      business: [
        `Vận may sự nghiệp tuổi già là hoàn thiện và sắp xếp. ${userData.name} có thể kết thúc sự nghiệp suốt đời và chuyển giao cho thế hệ tới nếu cần. Khí vận trong tứ trụ cho thấy quyết định của bạn sẽ xác định tương lai của sự nghiệp.`,
        `Vận may sự nghiệp tuổi già là thời kỳ gặt hái. Sự nghiệp suốt đời của bạn mang lại lợi nhuận tối đa - tận hưởng nó và chuyển giao di sản.`,
        `Khí vận sự nghiệp tuổi già của ${userData.name} là hoàn thiện. Trí tuệ trưởng thành trong tứ trụ sẽ giúp bạn kết thúc sự nghiệp một cách có ý nghĩa.`
      ],
      love: [
        `Vận may tình yêu tuổi già mang lại kết quả của mối quan hệ sâu sắc. Bạn và bạn đời hoàn thành ý nghĩa của tình yêu qua những thập kỷ. Khí vận trong tứ trụ cho thấy mối quan hệ ở giai đoạn này sẽ là đẹp nhất.`,
        `Vận may tình yêu tuổi già là lòng biết ơn và chia sẻ. Bạn suy ngẫm lại mối quan hệ suốt đời và thể hiện lòng biết ơn lẫn nhau.`,
        `Khí vận tình yêu tuổi già của ${userData.name} là hoàn thiện. Tình yêu suốt đời trở nên sâu sắc hơn, và bạn cảm thấy hạnh phúc thực sự với gia đình.`
      ],
      health: [
        `Vận may sức khỏe tuổi già phụ thuộc vào quản lý. Bạn nhận thấy rằng những lựa chọn sức khỏe ở tuổi trung niên đã xác định sức khỏe tuổi già. Khí vận trong tứ trụ cho thấy tầm quan trọng của quản lý liên tục.`,
        `Vận may sức khỏe tuổi già là ổn định. Quản lý sức khỏe khôn ngoan ở tuổi trung niên kéo dài đến tuổi già - chăm sóc liên tục đảm bảo tuổi hưu trưởng khỏe mạnh.`,
        `Sức khỏe tuổi già của ${userData.name} là ổn định. Khí vận trong tứ trụ biểu thị khả năng có tuổi già yên bình.`
      ],
      relationships: [
        `Vận may giao tiếp tuổi già mang lại di sản và đóng góp. ${userData.name} hoàn thành mối quan hệ suốt đời và hướng dẫn thế hệ tới. Khí vận trong tứ trụ cho thấy chia sẻ ở giai đoạn này sẽ có ý nghĩa nhất.`,
        `Vận may giao tiếp tuổi già là thời kỳ của lòng biết ơn. Bạn suy ngẫm lại mối quan hệ suốt đời và thể hiện lòng biết ơn lẫn nhau.`,
        `Khí vận giao tiếp tuổi già của ${userData.name} là hoàn thiện. Mối quan hệ suốt đời được sắp xếp một cách đẹp đẽ với sự hoàn chỉnh.`
      ]
    }
  };

  const lifelongTemplatesTh: Record<string, Record<string, string[]>> = {
    early: {
      overall: [
        `${userData.name}สวสดี ยุคเยาวชนของคุณเต็มไปด้วยจุดเริ่มต้นใหม่และจิตสำนึกผู้บุกเบิก นี่คือช่วงเวลาสำคัญในการสร้างรากฐานและกำหนดทิศทางชีวิต ศาสตร์ลักษณ์ของคุณแสดงพลังงานที่กระตือรือร้นในการส่งเสริมประสบการณ์และการเรียนรู้ใหม่ๆ อย่ากลัวความท้าทาย และสะสมประสบการณ์ที่หลากหลาย - สิ่งเหล่านี้จะกลายเป็นสินทรัพย์ตลอดชีวิต`,
        `ยุคเยาวชนของ ${userData.name} ส่องแสงด้วยความฝันและหวัง พลังงานการเติบโตที่ปรากฏในลักษณ์ของคุณส่งเสริมการพัฒนาอย่างต่อเนื่อง ความพยายามของคุณในขณะนี้จะสร้างรากฐานของชีวิตของคุณ เดินหน้าไปด้วยความเป็นบวกและความกล้าหาญ`,
        `นี่คือช่วงเวลาของความเป็นไปได้ที่ไม่มีที่สิ้นสุดสำหรับ ${userData.name} พลังงานที่แข็งแกร่งในลักษณ์ของคุณสนับสนุนความพยายามใหม่ทั้งหมด ตัวเลือกและความพยายามของคุณในตอนนี้จะกำหนดอนาคต พัฒนาศักยภาพของคุณโดยไม่受任何ข้อจำกัด`
      ],
      wealth: [
        `โชคชะตาด้านการเงินในยุคเยาวชนคือช่วงเวลาแห่งการสะสม ${userData.name} เริ่มต้นจากรายได้ที่เพียบ แต่การสร้างนิสัยการออมและการลงทุนเป็นสิ่งสำคัญ นิสัยทางการเงินที่คุณสร้างสร้างในช่วงเวลานี้จะส่งผลต่อชีวิตทั้งหมดของคุณ`,
        `โชคชะตาด้านการเงินในยุคเยาวชนมีจำกัด แต่มีศักยภาพในการเติบโต เพิ่มรายได้อย่างต่อเนื่องและฝึกนิสัยการใช้จ่ายอย่างระมัดระวัง - สิ่งนี้จะนำไปสู่ความมั่งคั่งในอนาคต`,
        `นี่คือช่วงเวลาในการสร้างรากฐานสำหรับความมั่งคั่งในอนาคตสำหรับ ${userData.name} แม้แต่รายได้เพียบ หากได้รับการจัดการและลงทุนอย่างชาญฉลาด ก็จะกลายเป็นทรัพย์สินจำนวนมากในปีต่อๆ ไป`
      ],
      business: [
        `โชคชะตาด้านอาชีพในยุคเยาวชนคือช่วงเวลาแห่งการเรียนรู้และประสบการณ์ ${userData.name} ควรสัมผัสอุตสาหกรรมและบทบาทต่างๆ ในช่วงเวลานี้ พลังงานการเติบโตในลักษณ์ของคุณจะสนับสนุนการเรียนรู้และการปรับตัวอย่างรวดเร็ว`,
        `โชคชะตาด้านอาชีพในยุคเยาวชนเน้นความสำคัญของการสร้างรากฐาน การเติบโตอย่างต่อเนื่องและการสะสมประสบการณ์มีความสำคัญมากกว่าความสำเร็จอย่างรวดเร็ว - สิ่งนี้จะกำหนดความสำเร็จด้านอาชีพในอนาคต`,
        `นี่คือยุคแห่งการสำรวจและการพิชิตสำหรับ ${userData.name} ค้นพบจุดแข็งของคุณผ่านความพยายามที่หลากหลายและกำหนดทิศทางของอาชีพอนาคตของคุณ`
      ],
      love: [
        `โชคชะตาด้านความรักในยุคเยาวชนเต็มไปด้วยความตื่นเต้นและความบริสุทธิ์ ${userData.name} ประสบการพบปะคนแรกและความรู้สึกที่หวิวไหว พลังงานเชิงบวกในลักษณ์ของคุณจะนำความสัมพันธ์ที่ดีมา และความรู้สึกเหล่านี้สร้างรูปแบบอารมณ์ตลอดชีวิต`,
        `โชคชะตาด้านความรักในยุคเยาวชนคือช่วงเวลาแห่งความใหม่ เข้าใจตัวเองผ่านความรัก และประสบการณ์ความเป็นผู้ใหญ่ทางอารมณ์ ความสัมพันธ์เหล่านี้จะทำให้ชีวิตของคุณมีความสมบูรณ์มากขึ้น`,
        `พลังงานความรักในยุคเยาวชนของ ${userData.name} บริสุทธิ์และสดใส สร้างความสัมพันธ์ด้วยความมั่นใจและความจริงใจ - สิ่งนี้จะนำความสัมพันธ์ที่มีค่าตลอดชีวิต`
      ],
      health: [
        `โชคชะตาด้านสุขภาพในยุคเยาวชนเหมาะสมที่สุด ร่างกายและจิตใจของ ${userData.name} ในสภาพที่กระตือรือร้นที่สุด - นิสัยสุขภาพที่สร้างสร้างในช่วงเวลานี้จะส่งผลต่อชีวิตทั้งหมดของคุณ รักษาการออกกำลังกายอย่างสม่ำเสมอและวิถีชีวิตที่มีสุขภาพ`,
        `โชคชะตาด้านสุขภาพในยุคเยาวชนเต็มไปด้วยชีวิตชีวาและภูมิคุ้มกัน ทรัพย์สินสุขภาพนี้จะกำหนดสุขภาพในวัยกลางคนและสูงอายุ - ให้ความสนใจต่อการป้องกันและการดูแล`,
        `สุขภาพในยุคเยาวชนของ ${userData.name} ยอดเยี่ยม ความสามารถทางกายของคุณอยู่ที่จุดสูงสุด - การใช้มันเพื่อสร้างนิสัยชีวิตที่มีสุขภาพเป็นสิ่งสำคัญ`
      ],
      relationships: [
        `โชคชะตาด้านความสัมพันธ์ในยุคเยาวชนคือช่วงเวลาสำคัญในการสร้างเครือข่าย ${userData.name} พบปะคนต่างๆ ที่โรงเรียน ที่ทำงาน ฯลฯ - ความสัมพันธ์ที่สำคัญในชีวิตเหล่านี้สร้างเครือข่ายความสัมพันธ์ตลอดชีวิตของคุณ`,
        `โชคชะตาด้านความสัมพันธ์ในยุคเยาวชนเต็มไปด้วยการเปิดกว้างและความสงสัย พบปะผู้คนหลายคนและประสบการณ์ความสัมพันธ์ที่หลากหลายขณะที่หาตำแหน่งทางสังคมของคุณ`,
        `พลังงานความสัมพันธ์ในยุคเยาวชนของ ${userData.name} เป็นบวก โต้ตอบกับผู้คนด้วยหัวใจที่เปิดกว้าง - สิ่งนี้จะนำมิตรสหาย และเพื่อนร่วมงานที่มีค่าตลอดชีวิต`
      ]
    },
    middle: {
      overall: [
        `${userData.name}วัยกลางคนของคุณคือช่วงเวลาแห่งความสำเร็จและความรับผิดชอบ ต่างจากยุคเยาวชน ความรับผิดชอบที่ทำงานและครอบครัวเพิ่มขึ้น และพลังงานที่มั่นคงในลักษณ์ของคุณสนับสนุนการทำให้เป็นจริง ตัวเลือกและการกระทำในช่วงเวลานี้กำหนดความสำเร็จที่ยิ่งใหญ่ที่สุดของชีวิต`,
        `วัยกลางคนของ ${userData.name} นำความเข้าใจอันชาญฉลาดจากการสะสมประสบการณ์ พลังงานที่บ่งบอกอย่างลึกซึ้งในลักษณ์ของคุณช่วยให้สามารถตัดสินใจและแก้ไขสถานการณ์ที่ซับซ้อน - ช่วงเวลานี้กลายเป็นยุคทองของชีวิต`,
        `วัยกลางคนของ ${userData.name} คือช่วงเวลาแห่งการเก็บเกี่ยว ความพยายามของยุคเยาวชนเริ่มแสดงผลลัพธ์ที่ชัดเจน และพลังงานที่อุดมสมบูรณ์ในลักษณ์ของคุณจะนำความสำเร็จในทุกด้าน`
      ],
      wealth: [
        `โชคชะตาด้านการเงินวัยกลางคนเป็นผลจากการสะสม ความพยายามของ ${userData.name} เปลี่ยนเป็นกำไร และทรัพย์สินเพิ่มขึ้นอย่างเห็นได้ชัด การตัดสินใจลงทุนที่ชาญฉลาดตามพลังงานในลักษณ์จะนำความมั่งคั่งจำนวนมาก`,
        `โชคชะตาด้านการเงินวัยกลางคนคือช่วงเวลาแห่งความอุดมสมบูรณ์ รากฐานของยุคเยาวชนและความพยายามเปลี่ยนเป็นความสำเร็จทางเศรษฐกิจจริง - การจัดการทางการเงินในช่วงเวลานี้กำหนดความเสถียรของวัยสูงอายุ`,
        `พลังงานด้านการเงินวัยกลางคนของ ${userData.name} เป็นสำเร็จ ใช้พลังงานที่อุดมสมบูรณ์ในลักษณ์อย่างชาญฉลาด คุณสามารถสะสมความมั่งคั่งที่ยิ่งใหญ่ที่สุดของชีวิต`
      ],
      business: [
        `โชคชะตาด้านอาชีพวัยกลางคนคือช่วงเวลาแห่งความสำเร็จและการขยาย ${userData.name} สามารถผลักดันการขยายอาชีพอย่างมีนัยสำคัญบนพื้นฐานของประสบการณ์ยุคเยาวชน และพลังงานที่กระตือรือร้นในลักษณ์จะสนับสนุนความพยายามด้านธุรกิจทั้งหมด`,
        `โชคชะตาด้านอาชีพวัยกลางคนอยู่ที่จุดสูงสุด ประสบการณ์และความสามารถถึงจุดสูงสุด ในขณะที่โอกาสด้านธุรกิจใหม่และความเป็นคู่ค้าปรากฏตามธรรมชาติ ตัดสินใจและการกระทำในช่วงเวลานี้กำหนดอนาคตของธุรกิจ`,
        `พลังงานด้านอาชีพวัยกลางคนของ ${userData.name} บ่งบอกถึงความสำเร็จ พลังงานแรงกระตุ้นที่แข็งแกร่งในลักษณ์จะสนับสนุนการบรรลุเป้าหมายด้านธุรกิจทั้งหมด`
      ],
      love: [
        `โชคชะตาด้านความรักวัยกลางคนเป็นความลึกซึ้งและเสถียรภาพ ความสัมพันธ์ของ ${userData.name} เป็นผู้ใหญ่ และคุณเข้าใจความหมายของความรักที่แท้จริง พลังงานที่มั่นคงในลักษณ์จะทำให้มิตรภาพและความไว้วางใจในความสัมพันธ์ที่오래ยาวนานลึกซึ้งขึ้น`,
        `โชคชะตาด้านความรักวัยกลางคนคือช่วงเวลาแห่งความรับผิดชอบและการอุทิศตน คุณฝึกความหมายของความรักที่แท้จริงกับคู่ชีวิตหรือครอบครัว - สิ่งนี้กำหนดความสุขตลอดชีวิต`,
        `พลังงานความรักวัยกลางคนของ ${userData.name} บ่งบอกถึงความสำเร็จ คุณเปลี่ยนจากความหลงใหลของยุคเยาวชนไปสู่ความลึกซึ้งของวัยกลางคน และความสัมพันธ์กับคู่ชีวิตที่แท้จริงจะแข็งแกร่งขึ้น`
      ],
      health: [
        `โชคชะตาด้านสุขภาพวัยกลางคนเน้นความสำคัญของการจัดการ ร่างกายของ ${userData.name} เริ่มแสดงสัญญาณของการเสื่อม - การจัดการสุขภาพที่กระตือรือร้นจำเป็น พลังงานในลักษณ์บ่งชี้ว่าการป้องกันที่ชาญฉลาดจะกำหนดสุขภาพของวัยสูงอายุ`,
        `โชคชะตาด้านสุขภาพวัยกลางคนต้องระมัดระวัง การทำให้ประเมินการจัดการสุขภาพในช่วงเวลานี้อาจนำไปสู่โรคร้ายแรงในภายหลัง - ให้ความสำคัญกับการตรวจสอบตามระยะเวลาและการออกกำลังกาย`,
        `สุขภาพวัยกลางคนของ ${userData.name} คือช่วงเวลาสำคัญของการป้องกันและการจัดการ การตรวจหาเร็วและการรักษาที่เหมาะสมรับประกันชีวิตที่มีสุขภาพสูงอายุ`
      ],
      relationships: [
        `โชคชะตาด้านความสัมพันธ์วัยกลางคนนำอิทธิพลและความไว้วางใจ ${userData.name} ได้รับสถานะทางสังคมและอิทธิพลบนพื้นฐานของเครือข่ายยุคเยาวชน พลังงานในลักษณ์บ่งชี้ว่าความสัมพันธ์ของช่วงเวลานี้กลายเป็นสินทรัพย์ที่ยิ่งใหญ่ที่สุดของคุณ`,
        `โชคชะตาด้านความสัมพันธ์วัยกลางคนเป็นความสำเร็จและความไว้วางใจ ความสัมพันธ์ที่ยาวนานเข้มแข็ง และความเป็นคู่ค้าที่สำคัญใหม่ยังจะเกิดขึ้น`,
        `พลังงานความสัมพันธ์วัยกลางคนของ ${userData.name} คือการนำ พลังงานที่มีอิทธิพลในลักษณ์จะได้รับความไว้วางใจของผู้คนจำนวนมาก`
      ]
    },
    late: {
      overall: [
        `${userData.name}วัยสูงอายุของคุณคือช่วงเวลาแห่งความอุดมสมบูรณ์และปัญญา ความพยายามตลอดชีวิตสมบูรณ์ และพลังงานที่บ่งบอกอย่างลึกซึ้งในลักษณ์ของคุณให้เวลาในการไตร่ตรองและค้นหาความหมาย นี่คือยุคทองในการบอกปัญญาให้กับรุ่นถัดไปและสุขสันต์ของชีวิตสงบ`,
        `วัยสูงอายุของ ${userData.name} คือช่วงเวลาแห่งการเก็บเกี่ยวความสำเร็จชีวิต ความฝันยุคเยาวชนสำเร็จผ่านความพยายามวัยกลางคน ตอนนี้คุณสามารถเพลิดเพลินกับผลลัพธ์และพบการหยุดพัก พลังงานที่มั่นคงในลักษณ์รับประกันวัยสูงอายุที่สงบ`,
        `วัยสูงอายุของ ${userData.name} เต็มไปด้วยปัญญาและความภูมิใจ พลังงานแห่งความสมบูรณ์ในลักษณ์จะช่วยคุณจัดระเบียบชีวิตทั้งหมดอย่างมีความหมาย`
      ],
      wealth: [
        `โชคชะตาด้านการเงินวัยสูงอายุเสถียร ทรัพย์สินที่ ${userData.name} สะสมในวัยกลางคนสนับสนุนวัยสูงอายุที่สงบ พลังงานในลักษณ์บ่งชี้ถึงการรักษาที่มั่นคง - เป็นช่วงเวลาในการจัดระเบียบมรดกของคุณ`,
        `โชคชะตาด้านการเงินวัยสูงอายุคือช่วงเวลาแห่งการหมุนเวียน สนใจการป้องกันทรัพย์สินปัจจุบันมากกว่าการสะสมใหม่ แบ่งปันตามความจำเป็น`,
        `พลังงานด้านการเงินวัยสูงอายุของ ${userData.name} เพียงพอ พลังงานที่มั่นคงในลักษณ์ช่วยให้คุณมีปีทองเบี้ยที่ปราศจากความกังวล`
      ],
      business: [
        `โชคชะตาด้านอาชีพวัยสูงอายุคือการสมบูรณ์และการจัดระเบียบ ${userData.name} สามารถปิดธุรกิจตลอดชีวิตของตนและลองส่งไปยังรุ่นถัดไป หากจำเป็น พลังงานในลักษณ์บ่งชี้ว่าการตัดสินใจของคุณจะกำหนดอนาคตของธุรกิจ`,
        `โชคชะตาด้านอาชีพวัยสูงอายุคือช่วงเวลาแห่งการเก็บเกี่ยว ธุรกิจตลอดชีวิตของคุณให้ผลกำไรสูงสุด - สุขสวรรค์มันและส่งมรดกไปยังหน้า`,
        `พลังงานด้านอาชีพวัยสูงอายุของ ${userData.name} คือความสมบูรณ์ ปัญญาที่บ่งบอกในลักษณ์จะช่วยให้คุณปิดธุรกิจตลอดชีวิตของตนอย่างมีความหมาย`
      ],
      love: [
        `โชคชะตาด้านความรักวัยสูงอายุนำผลของความสัมพันธ์ที่ลึกซึ้ง คุณและคู่ชีวิตสมบูรณ์ความหมายของความรักผ่านความหลายทศวรรษ พลังงานในลักษณ์บ่งชี้ว่าความสัมพันธ์ของช่วงเวลานี้จะสวยงามที่สุด`,
        `โชคชะตาด้านความรักวัยสูงอายุคือการขอบคุณและการแบ่งปัน คุณตระหนักถึงความมีค่าของเวลากับครอบครัว และใช้วัยเบี้ยในความรักที่สงบ`,
        `พลังงานความรักวัยสูงอายุของ ${userData.name} คือความสมบูรณ์ ความรักตลอดชีวิตลึกซึ้งยิ่งขึ้น และคุณรู้สึกถึงความสุขที่แท้จริงกับครอบครัว`
      ],
      health: [
        `โชคชะตาด้านสุขภาพวัยสูงอายุขึ้นอยู่กับการจัดการ คุณตระหนักว่าตัวเลือกสุขภาพวัยกลางคนกำหนดสุขภาพวัยสูงอายุ พลังงานในลักษณ์บ่งชี้ถึงความสำคัญของการจัดการอย่างต่อเนื่อง`,
        `โชคชะตาด้านสุขภาพวัยสูงอายุเสถียร การจัดการสุขภาพที่ชาญฉลาดวัยกลางคนขยายไปยังวัยสูงอายุ - การดูแลอย่างต่อเนื่องรับประกันปีทองเบี้ยที่มีสุขภาพ`,
        `สุขภาพวัยสูงอายุของ ${userData.name} เสถียร พลังงานในลักษณ์บ่งชี้ความเป็นไปได้ของวัยสูงอายุที่สงบ`
      ],
      relationships: [
        `โชคชะตาด้านความสัมพันธ์วัยสูงอายุนำมรดกและการมีส่วนร่วม ${userData.name} จัดเรียงความสัมพันธ์ตลอดชีวิตและเป็นผู้นำให้กับรุ่นถัดไป พลังงานในลักษณ์บ่งชี้ว่าการแบ่งปันของช่วงเวลานี้จะมีความหมายมากที่สุด`,
        `โชคชะตาด้านความสัมพันธ์วัยสูงอายุคือช่วงเวลาแห่งการขอบคุณ คุณสะท้อนถึงความสัมพันธ์ตลอดชีวิตและแสดงความขอบคุณซึ่งกันและกัน`,
        `พลังงานความสัมพันธ์วัยสูงอายุของ ${userData.name} คือความสมบูรณ์ ความสัมพันธ์ตลอดชีวิตจัดเรียงในการสมบูรณ์ที่สวยงาม`
      ]
    }
  };

  const templates = language === 'en' ? lifelongTemplatesEn : (language === 'ja' ? lifelongTemplatesJa : (language === 'zh' ? lifelongTemplatesZh : (language === 'pt' ? lifelongTemplatesPt : (language === 'es' ? lifelongTemplatesEs : (language === 'fr' ? lifelongTemplatesFr : (language === 'de' ? lifelongTemplatesDe : (language === 'hi' ? lifelongTemplatesHi : (language === 'vi' ? lifelongTemplatesVi : (language === 'th' ? lifelongTemplatesTh : lifelongTemplatesKo)))))))));
  const periodData = templates[period];
  const categoryData = periodData?.[category] || periodData?.overall || [];
  return categoryData[categoryHash % categoryData.length] || (language === 'en' ? 'Unable to load fortune information.' : (language === 'hi' ? 'भाग्य जानकारी लोड नहीं की जा सकी।' : (language === 'th' ? 'ไม่สามารถโหลดข้อมูลโชคชะตา' : '운세 정보를 불러올 수 없습니다.')));
}

// 한해운 - 올해 운세 중심
export function generateYearlyFortune(userData: UserData, category: string, year: number, language: string = 'ko'): string {
  const hash = generateUserHash(userData);
  const yearHash = hash ^ (year * 9973);
  const categoryHash = yearHash ^ (category.charCodeAt(0) * 2003);

  const yearlyTemplatesKo: Record<string, string[]> = {
    overall: [
      `올해 ${userData.name}님의 운세는 새로운 기회와 도전으로 가득합니다. 사주의 활동적 기운이 강하게 작용하며, 이 해에 내린 결정과 행동이 향후 몇 년을 좌우하게 될 것입니다. 적극적인 태도로 주어진 기회를 놓치지 않으면서도, 신중함을 잃지 않는 것이 성공의 열쇠입니다. 올해는 변화를 두려워하지 말고 용감하게 나아가되, 현명한 판단력을 발휘해야 할 중요한 해입니다.`,
      `${userData.name}님의 금년 운세는 성장과 발전의 기운을 나타냅니다. 지난해의 기초 위에 새로운 무언가를 시작할 수 있는 좋은 시기이며, 사주에 나타나는 긍정적 에너지가 모든 일을 뒷받침할 것입니다. 주변의 도움도 기대할 수 있으니, 겸손함을 잃지 않으면서 목표를 향해 나아가세요. 올해의 선택이 내년의 기반을 마련하게 됩니다.`,
      `올해는 ${userData.name}님에게 전환의 해가 될 것으로 보입니다. 사주팔자에 나타나는 변화의 기운이 새로운 시작과 기회를 안겨줄 것이며, 이를 어떻게 활용하느냐가 중요합니다. 계획적이면서도 유연한 태도로 상황에 대응하면, 예상 이상의 좋은 결과를 얻을 수 있을 것입니다. 올해는 신중한 준비와 과감한 실행이 함께 필요한 시기입니다.`
    ],
    wealth: [
      `올해의 재물운은 긍정적입니다. ${userData.name}님은 새로운 수익 기회를 맞이할 수 있으며, 사주의 기운상 투자 결정도 좋은 결과를 가져다줄 것입니다. 다만 성급한 결정은 피하고, 신중한 검토 후 행동하는 것이 중요합니다. 올해 상반기에 재정 계획을 세우면, 연중 효율적인 자산 관리가 가능할 것입니다. 새로운 수익원 개척도 고려해 볼 만한 시기입니다.`,
      `금년의 재물 운세는 증가와 안정을 나타냅니다. 근로 소득이 증가할 가능성이 높으며, 투자나 사업으로도 좋은 수익을 기대할 수 있습니다. 사주에 나타나는 풍요로운 기운을 현명하게 활용하되, 과도한 지출은 피하도록 주의하세요. 올해 형성한 재정 습관이 내년의 재물 운세에 영향을 미칠 것입니다.`,
      `올해는 재물 증가의 좋은 기회를 제공합니다. ${userData.name}님의 노력과 성과가 눈에 띄는 수익으로 돌아올 시기이며, 사주의 긍정적 에너지가 모든 경제 활동을 뒷받침할 것입니다. 예상하지 못한 횡재나 기회도 생길 수 있으니, 주변을 잘 살펴보세요. 올해의 재정 결정이 향후 몇 년의 경제 상황을 결정하게 됩니다.`
    ],
    business: [
      `올해의 사업운은 확대와 성공을 나타냅니다. ${userData.name}님은 새로운 프로젝트나 사업 기회를 맞이할 가능성이 높으며, 사주의 활동적 기운이 모든 사업을 뒷받침할 것입니다. 다만 과신하지 않고 현실적인 계획을 세우는 것이 중요합니다. 팀원들과의 협력도 중요한 시기로, 좋은 인맥과 파트너십이 사업 성공을 결정할 것입니다. 올해는 용기 있는 도전과 신중한 준비가 함께 필요합니다.`,
      `금년의 사업 운세는 성장의 해입니다. 새로운 거래나 계약이 체결될 가능성이 높으며, 사주에 나타나는 기운상 사업의 규모 확대도 기대할 수 있습니다. 기존 사업도 안정적으로 유지되면서 동시에 새로운 기회를 모색할 수 있는 최적의 시기입니다. 올해 상반기의 계획 수립이 매우 중요하므로, 신중하게 준비하세요.`,
      `올해는 사업의 분기점이 될 수 있는 시기입니다. ${userData.name}님의 사업이 새로운 단계로 도약할 가능성이 있으며, 사주팔자에 나타나는 강한 기운이 이를 뒷받침할 것입니다. 새로운 시장 진출이나 사업 다각화도 고려할 만한 시기이며, 올해의 결정이 향후 수년의 사업 방향을 결정하게 됩니다. 신중함과 용기의 균형이 필요한 시점입니다.`
    ],
    love: [
      `올해의 애정운은 좋습니다. ${userData.name}님은 새로운 만남의 기회를 맞이할 수 있으며, 사주의 긍정적 에너지가 좋은 인연을 불러올 것입니다. 기존의 관계가 있다면, 더욱 깊어지고 발전할 가능성이 높습니다. 올해는 감정을 솔직하게 표현하고, 상대방을 이해하는 시간을 갖는 것이 중요합니다. 사주에 나타나는 기운상 올해의 선택이 평생의 관계를 결정할 수도 있습니다.`,
      `금년의 애정 운세는 설렘과 발전의 시기입니다. 새로운 만남이 있을 수 있으며, 기존 관계도 한 단계 발전하기에 좋은 시기입니다. 사주에 나타나는 호의적인 기운이 모든 애정 관계에 긍정적인 영향을 미칠 것입니다. 상대방과의 진정한 대화와 이해가 중요한 시점이며, 올해 형성한 감정의 기초가 향후 관계를 좌우할 것입니다.`,
      `올해는 애정 운세가 좋은 해입니다. ${userData.name}님의 매력이 빛나는 시기이며, 새로운 만남도 기대할 수 있습니다. 사주팔자에 나타나는 긍정적 에너지가 좋은 관계를 만들어낼 것이며, 기존 관계도 더욱 안정적이 될 것입니다. 올해는 감정에 솔직하면서도 신중한 판단을 유지해야 하는 시기입니다.`
    ],
    health: [
      `올해의 건강운은 양호합니다. ${userData.name}님의 신체와 정신이 모두 건강한 상태를 유지할 것으로 보이며, 사주의 기운상 활동적인 생활이 오히려 건강을 증진시킬 것입니다. 다만 과로를 주의하고, 정기적인 운동과 충분한 휴식을 취하는 것이 중요합니다. 올해는 건강한 생활 습관을 확립하기에 좋은 시기입니다. 사소한 신호도 놓치지 말고 관심을 가져야 할 시점입니다.`,
      `금년의 건강 운세는 활력과 회복력을 나타냅니다. 신체 능력이 최고조에 달할 수 있는 시기이며, 사주에 나타나는 건강한 기운이 질병을 예방하는 데 도움이 될 것입니다. 규칙적인 운동과 영양 관리를 통해 건강을 유지하면, 연중 활기찬 생활을 할 수 있을 것입니다. 올해는 건강에 투자하기에 최적의 시기입니다.`,
      `올해는 건강하고 활기찬 한 해가 될 것으로 예상됩니다. ${userData.name}님의 사주팔자에 나타나는 활동적 에너지가 신체 건강을 지원할 것이며, 정신적 안정도 함께 유지될 것입니다. 예방과 관리를 통해 건강을 지켜내면, 올해는 가장 건강한 시기가 될 수 있습니다. 중요한 것은 지금부터의 작은 선택들이 큰 차이를 만든다는 것입니다.`
    ],
    relationships: [
      `올해의 대인운은 확대와 강화의 시기입니다. ${userData.name}님은 새로운 사람을 만날 기회가 많을 것이며, 기존의 관계도 더욱 깊어질 것입니다. 사주의 기운상 올해는 인맥 확대의 황금기이며, 이들이 향후 중요한 역할을 할 가능성이 높습니다. 성실하고 따뜻한 태도로 사람들을 대하면, 평생의 소중한 인연을 만날 수 있을 것입니다.`,
      `금년의 대인 운세는 긍정적 상호작용의 시기입니다. 주변 사람들과의 관계가 더욱 원활해질 것이며, 새로운 협력 기회도 생길 가능성이 높습니다. 사주에 나타나는 호의적인 기운이 모든 인간관계에 좋은 영향을 미칠 것입니다. 올해는 중요한 인맥을 형성하기에 좋은 시기이므로, 주변을 잘 살피고 좋은 관계를 유지해야 합니다.`,
      `올해는 대인 운세가 매우 좋은 해입니다. ${userData.name}님의 사회적 매력이 최고조에 달하며, 중요한 사람들과의 만남이 자연스럽게 일어날 것입니다. 사주팔자에 나타나는 긍정적 에너지가 모든 관계를 발전시킬 것이며, 올해 맺은 인연들이 향후 중요한 자산이 될 것입니다. 적극적이면서도 진정성 있는 태도가 좋은 결과를 만들 것입니다.`
    ]
  };

  const yearlyTemplatesEn: Record<string, string[]> = {
    overall: [
      `This year brings fresh opportunities and challenges for ${userData.name}. Your destiny's active energy works strongly, and your decisions now will influence the years ahead. Balance boldness in seizing opportunities with thoughtful consideration—this is the key to success. Embrace change courageously while exercising wise judgment during this important year.`,
      `${userData.name}'s fortune this year indicates growth and advancement. Building on last year's foundation, you can start something new—your destiny's positive energy supports all endeavors. Expect help from others; remain humble while pursuing your goals. Your choices now create next year's foundation.`,
      `This year appears to be transformative for ${userData.name}. Your destiny's changing energy brings new beginnings and opportunities. How you use them matters greatly. A flexible, planful approach yields better results than expected. This year requires both careful preparation and bold action.`
    ],
    wealth: [
      `This year's wealth fortune is positive. ${userData.name} may encounter new income opportunities, and investment decisions carry good prospects. Avoid hasty decisions; thorough review before action matters. Planning finances in early year enables efficient asset management throughout. Consider exploring new revenue sources.`,
      `This year's wealth indicates growth and stability. Income likely increases, and business or investment ventures promise good returns. Use your destiny's abundant energy wisely, yet avoid excessive spending. Financial habits formed now influence next year's wealth fortune.`,
      `This year offers excellent wealth growth opportunities. Your effort and achievement translate into visible profits—your destiny's positive energy supports all economic activity. Unexpected windfalls may occur; stay observant. Your financial decisions now determine your economic situation for years ahead.`
    ],
    business: [
      `This year's business fortune signals expansion and success. ${userData.name} likely faces new project or business opportunities, with destiny's active energy supporting all ventures. Avoid overconfidence; realistic planning matters. Team cooperation proves crucial; good relationships determine business success. This year needs both courageous challenge and careful preparation.`,
      `This year marks business growth. New deals and contracts likely materialize, with destiny promising business expansion. Existing business remains stable while exploring new opportunities—ideal timing. Early-year planning proves vital; prepare carefully.`,
      `This year may be a business turning point. Your business could advance to new heights, with destiny's strong energy supporting this. Market expansion or diversification merit consideration. Your decisions now determine business direction for years. Balance caution with courage.`
    ],
    love: [
      `This year's love fortune looks good. ${userData.name} may encounter new meetings, with destiny's positive energy attracting good relationships. Existing relationships deepen and develop. Express feelings honestly and understand your partner. Your choices now may determine lifetime relationships.`,
      `This year's love indicates excitement and development. New meetings are possible, and existing relationships advance naturally. Destiny's favorable energy positively influences all romantic relationships. Genuine dialogue and understanding matter now; your emotional foundation shapes future relationships.`,
      `This year brings good love fortune. Your charm shines brightly, with new meetings possible. Your destiny's positive energy creates good relationships; existing ones stabilize. Balance emotional honesty with thoughtful judgment during this period.`
    ],
    health: [
      `This year's health fortune is good. ${userData.name}'s body and mind maintain healthy states; destiny's energy makes active living beneficial for health. Mind overwork; regular exercise and sufficient rest matter. This year suits establishing healthy habits. Pay attention to subtle signals.`,
      `This year's health shows vitality and resilience. Peak physical capability becomes possible, with destiny's healthy energy preventing illness. Regular exercise and nutrition care enable vibrant living throughout the year. This year offers ideal timing for health investment.`,
      `This year promises healthy, vibrant living. Your destiny's active energy supports physical health, and mental stability follows. Maintain health through prevention and care—this becomes your healthiest period. Small choices now create significant differences.`
    ],
    relationships: [
      `This year's social fortune signals expansion and strengthening. ${userData.name} encounters many new people; existing relationships deepen. Your destiny marks this as golden time for networking; these people will likely play important roles. Sincere, warm treatment creates lasting relationships.`,
      `This year's social fortune shows positive interaction. Relationships become smoother; new cooperation opportunities arise. Destiny's favorable energy positively influences all relationships. This year suits forming important connections; observe and maintain good relationships.`,
      `This year brings excellent social fortune. Your social charm peaks; important meetings happen naturally. Destiny's positive energy develops all relationships; this year's connections become important assets. Bold, sincere attitudes create good outcomes.`
    ]
  };

  const yearlyTemplatesJa: Record<string, string[]> = {
    overall: [
      `今年${userData.name}さんの運勢は新しい機会と挑戦に満ちています。四柱の活動的気が強く作用し、この年の決定と行動が今後数年を左右するでしょう。機会をうまく活かしながらも慎重さを失わないことが成功の鍵です。今年は変化を恐れず勇敢に進み、知恵ある判断を発揮する重要な年です。`,
      `${userData.name}さんの今年の運勢は成長と発展を示しています。昨年の基礎の上に新しい何かを始められる良い時期で、四柱に現れた肯定的エネルギーがすべての事を支援するでしょう。周囲の助けも期待でき、謙虚さを失わずに目標に向かって進んでください。今年の選択が来年の基盤を作ります。`,
      `今年は${userData.name}さんにとって転換の年になるでしょう。四柱八字に現れた変化の気が新しい始まりと機会をもたらし、どう活かすかが重要です。計画的で柔軟な態度で状況に対応すると、予想以上の良い結果が得られるでしょう。今年は慎重な準備と大胆な実行が共に必要な時期です。`
    ],
    wealth: [
      `今年の財運は肯定的です。${userData.name}さんは新しい収入機会に直面でき、四柱の気からして投資判断も良い結果をもたらすでしょう。ただし性急な決定は避け、慎重な検討後に行動することが重要です。今年上半期に財政計画を立てると、年中効率的な資産管理が可能になるでしょう。新しい収入源開拓も検討する価値がある時期です。`,
      `今年の財運は増加と安定を示しています。労働所得が増える可能性が高く、投資や事業でも良い収益が期待できます。四柱に現れた豊かな気を賢く活かしつつ、過度な支出は避けてください。今年形成した財政習慣が来年の財運に影響を及ぼすでしょう。`,
      `今年は財運増加の良い機会を提供します。${userData.name}さんの努力と成果が目立つ収益として返ってくる時期で、四柱の肯定的エネルギーがすべての経済活動を支援するでしょう。予想しない臨時収入や機会も生じるかもしれないので、周囲をよく観察してください。今年の財務判断が今後数年の経済状況を決定します。`
    ],
    business: [
      `今年の事業運は拡大と成功を示しています。${userData.name}さんは新しいプロジェクトや事業機会に直面する可能性が高く、四柱の活動的気がすべての事業を支援するでしょう。ただし過信せず現実的な計画を立てることが重要です。チームメンバーとの協力も重要な時期で、良い人脈とパートナーシップが事業成功を決定するでしょう。今年は勇気ある挑戦と慎重な準備が共に必要です。`,
      `今年の事業運勢は成長の年です。新しい取引や契約が体結される可能性が高く、四柱に現れた気からして事業規模の拡大も期待できます。既存事業も安定的に維持しながら同時に新しい機会を模索できる最適の時期です。今年上半期の計画立案が非常に重要なので、慎重に準備してください。`,
      `今年は事業の分岐点になる可能性がある時期です。${userData.name}さんの事業が新しい段階に飛躍する可能性があり、四柱八字に現れた強い気がこれを支援するでしょう。新しい市場進出や事業多角化も検討する価値がある時期で、今年の決定が今後数年の事業方向を決定します。慎重さと勇気のバランスが必要な時点です。`
    ],
    love: [
      `今年の愛情運は良いです。${userData.name}さんは新しい出会いの機会に直面でき、四柱の肯定的エネルギーが良い縁を呼び寄せるでしょう。既存の関係があれば、より深まり発展する可能性が高いです。今年は感情を率直に表現し、相手を理解する時間を持つことが重要です。四柱に現れた気からして今年の選択が生涯の関係を決定することもあります。`,
      `今年の愛情運勢はときめきと発展の時期です。新しい出会いの可能性があり、既存関係も一段階発展するのに良い時期です。四柱に現れた好意的気がすべての愛情関係に肯定的な影響を及ぼすでしょう。相手との真摯な対話と理解が重要な時点で、今年形成した感情の基礎が今後の関係を左右するでしょう。`,
      `今年は愛情運が良い年です。${userData.name}さんの魅力が光る時期で、新しい出会いも期待できます。四柱八字に現れた肯定的エネルギーが良い関係を作るでしょうし、既存関係もより安定的になるでしょう。今年は感情に率直でありながらも慎重な判断を保つ時期です。`
    ],
    health: [
      `今年の健康運は良好です。${userData.name}さんの身体と精神が両方とも健康な状態を維持するとみられ、四柱の気からして活動的な生活がむしろ健康を増進させるでしょう。ただし過労に注意し、定期的な運動と十分な休息を取ることが重要です。今年は健康な生活習慣を確立するのに良い時期です。四柱に現れた気から小さな信号も見逃さず注意を払うべき時点です。`,
      `今年の健康運勢は活力と回復力を示しています。身体能力が最高潮に達する可能性のある時期で、四柱に現れた健康な気が病気予防に役立つでしょう。定期的な運動と栄養管理を通じて健康を維持すると、年中活気ある生活ができるでしょう。今年は健康に投資するのに最適の時期です。`,
      `今年は健康で活気ある一年になるとみられます。${userData.name}さんの四柱八字に現れた活動的エネルギーが身体健康を支援し、精神的安定も同時に保たれるでしょう。予防と管理を通じて健康を守ると、今年は最も健康的な時期になる可能性があります。重要なのは今からの小さな選択が大きな違いを作るということです。`
    ],
    relationships: [
      `今年の対人運は拡大と強化の時期です。${userData.name}さんは多くの人に会う機会が多く、既存の関係もより深まるでしょう。四柱の気からして今年は人脈拡大の黄金期で、彼らが今後重要な役割を果たす可能性が高いです。誠実で温かい態度で人々と向き合うと、生涯の大切な縁を作れるでしょう。`,
      `今年の対人運勢は肯定的相互作用の時期です。周囲の人との関係がより円滑になるでしょうし、新しい協力機会も生じる可能性が高いです。四柱に現れた好意的気がすべての人間関係に良い影響を及ぼすでしょう。今年は重要な人脈を形成するのに良い時期なので、周囲をよく見守り良い関係を保つべきです。`,
      `今年は対人運勢が非常に良い年です。${userData.name}さんの社会的魅力が最高潮に達し、重要な人との出会いが自然に起こるでしょう。四柱八字に現れた肯定的エネルギーがすべての関係を発展させ、今年結んだ縁が今後の重要な資産になるでしょう。積極的で誠実な態度が良い結果を作るでしょう。`
    ]
  };

  const yearlyTemplatesZh: Record<string, string[]> = {
    overall: [
      `今年${userData.name}的运势充满了新的机会和挑战。你的八字显示出活跃的气运，今年的决定和行动将影响未来几年。保持积极态度抓住机会，同时保持谨慎——这是成功的关键。今年是勇敢面对变化、发挥睿智判断力的重要时期。`,
      `${userData.name}今年的运势表现为成长和发展。在去年基础之上，这是启动新事业的好时机，你的八字显示出积极的能量将支持所有事务。可以期待周围的帮助，但要保持谦逊。今年的选择将为明年奠定基础。`,
      `今年看起来是${userData.name}的转变之年。你的八字中显示出变化之气，将带来新的开始和机会。关键是如何利用这些机会。灵活而计划周密的态度会产生比预期更好的结果。这一年需要既谨慎的准备，又要大胆的行动。`
    ],
    wealth: [
      `今年的财运是积极的。${userData.name}可能会遇到新的收入机会，根据你的八字，投资决定也会带来良好的结果。避免仓促的决定，充分审查后再采取行动很重要。在上半年制定财务计划，可以实现全年有效的资产管理。探索新的收入来源值得考虑。`,
      `今年的财运表现为增长和稳定。工作收入很可能会增加，商业投资也能带来良好回报。明智地运用你八字中显示的充裕气运，但要避免过度支出。今年形成的财务习惯将影响明年的财运。`,
      `今年提供了绝佳的财富增长机会。${userData.name}的努力和成就将转化为明显的利润，你的八字显示出积极的能量将支持所有经济活动。可能会出现意外收获，要保持观察。你今年的财务决定将决定未来几年的经济状况。`
    ],
    business: [
      `今年的事业运预示着扩展和成功。${userData.name}很可能面临新的项目或商业机会，你的八字显示出活跃的气运将支持所有事业。避免过度自信，现实的计划很重要。团队合作至关重要，良好的人脉和伙伴关系将决定事业成功。今年需要既勇敢的挑战，又要谨慎的准备。`,
      `今年的事业运是增长之年。新的交易和合同很可能成交，根据你的八字，事业规模扩展也可期待。既有事业保持稳定，同时探索新机遇——这是理想时机。上半年的计划制定至关重要，请仔细准备。`,
      `今年可能是${userData.name}事业的分界点。你的事业可能跃升至新的高度，你的八字中显示出的强大气运将支持这一点。市场开拓或事业多元化值得考虑。你今年的决定将决定未来几年的事业方向。需要慎重和勇气的平衡。`
    ],
    love: [
      `今年的爱情运不错。${userData.name}可能会遇到新的缘分，你的八字显示出的积极能量将吸引良好的关系。既有关系会加深和发展。坦诚地表达感情并理解对方很重要。根据你的八字，今年的选择可能决定终身的关系。`,
      `今年的爱情运是兴奋和发展的时期。新的相遇成为可能，既有关系也会自然地向前发展。你的八字显示出的有利气运将对所有爱情关系产生积极影响。真诚的对话和相互理解现在很重要。今年形成的感情基础将影响未来的关系。`,
      `今年的爱情运很好。你的魅力闪闪发光，新的相遇成为可能。你的八字显示出的积极能量将创造良好的关系，既有关系也会更加稳定。在这个时期，要保持感情的坦诚，同时进行思考。`
    ],
    health: [
      `今年的健康运良好。${userData.name}的身体和精神都应该保持健康状态，根据你的八字，积极的生活实际上有益于健康。注意不要过度工作，定期运动和充足休息很重要。今年是建立健康生活习惯的好时期。不要忽视任何细微的信号。`,
      `今年的健康运显示活力和恢复力。身体能力可能达到高峰，你的八字显示出的健康之气将有助于预防疾病。通过定期运动和营养管理保持健康，可以全年充满活力。今年是投资健康的理想时期。`,
      `今年预期将是健康、充满活力的一年。${userData.name}的八字中显示出的活动能量将支持身体健康，精神上也会保持稳定。通过预防和管理来保护健康，这可能成为你最健康的时期。现在的每个小选择都能产生巨大的差异。`
    ],
    relationships: [
      `今年的人际运是扩展和加强的时期。${userData.name}会有很多机会认识新的人，既有关系也会加深。根据你的八字，这是人脉扩展的黄金时期，这些人未来可能会扮演重要角色。以诚挚、温暖的态度对待他人，可以建立终身珍贵的缘分。`,
      `今年的人际运是积极互动的时期。与周围人的关系会变得更顺畅，新的合作机会也可能出现。你的八字显示出的有利气运将对所有人际关系产生良好影响。今年是形成重要人脉的好时期，要细心观察并维护良好关系。`,
      `今年的人际运非常好。${userData.name}的社交魅力达到高峰，与重要人物的相遇会自然而然地发生。你的八字显示出的积极能量将发展所有关系，今年建立的缘分将成为未来的宝贵资产。主动、真诚的态度会产生良好的结果。`
    ]
  };

  const yearlyTemplatesFr: Record<string, string[]> = {
    overall: [
      `Cette année apporte des opportunités et des défis frais pour ${userData.name}. L'énergie active de votre destinée agit fortement, et vos décisions maintenant influenceront les années à venir. Équilibrez l'audace à saisir les opportunités avec la réflexion prudente—c'est la clé du succès. Adoptez le changement courageusement tout en exerçant un jugement sage pendant cette année importante.`,
      `La destinée de ${userData.name} cette année indique croissance et avancement. En construisant sur la fondation de l'année dernière, c'est un bon moment pour commencer quelque chose de nouveau—l'énergie positive de votre destinée soutient tous les efforts. Attendez-vous à de l'aide d'autres; restez humble tout en poursuivant vos objectifs. Vos choix maintenant créent la fondation de l'année prochaine.`,
      `Cette année semble être transformatrice pour ${userData.name}. L'énergie changeante de votre destinée apporte de nouveaux commencements et opportunités. Comment vous les utilisez est important. Une approche flexible et bien planifiée produit de meilleurs résultats que prévu. Cette année nécessite à la fois une préparation prudente et une action audacieuse.`
    ],
    wealth: [
      `La fortune financière de cette année est positive. ${userData.name} peut rencontrer de nouvelles opportunités de revenus, et les décisions d'investissement promettent de bons résultats. Évitez les décisions hâtives; un examen approfondi avant l'action est important. La planification des finances en début d'année permet une gestion efficace des actifs toute l'année. Envisagez l'exploration de nouvelles sources de revenus.`,
      `La fortun financière indique croissance et stabilité. Les revenus sont susceptibles d'augmenter, et les entreprises ou investissements promettent de bons retours. Utilisez sagement l'énergie abondante de votre destinée, tout en évitant les dépenses excessives. Les habitudes financières formées maintenant influencent la fortune financière de l'année prochaine.`,
      `Cette année offre d'excellentes opportunités de croissance de la richesse. Vos efforts et réalisations se traduisent en profits visibles—l'énergie positive de votre destinée soutient toute activité économique. Des gains inattendus peuvent survenir; restez observateur. Vos décisions financières maintenant déterminent votre situation économique pour les années à venir.`
    ],
    business: [
      `La fortune professionnelle indique expansion et succès. ${userData.name} est susceptible de faire face à de nouvelles opportunités de projets ou d'affaires, l'énergie active de votre destinée soutenant tous les efforts. Évitez la surconfiance; la planification réaliste est importante. La coopération d'équipe s'avère cruciale; les bonnes relations déterminentla réussite. Cette année a besoin à la fois de défi courageux et de préparation prudente.`,
      `La fortune professionnelle marque la croissance. Les nouveaux contrats se concluent probablement, la destinée promettant l'expansion des affaires. Les affaires existantes restent stables tout en explorant les nouvelles opportunités—moment idéal. La planification en début d'année s'avère vitale; préparez-vous soigneusement.`,
      `Cette année peut être un point tournant professionnel. Vos affaires pourraient avancer à de nouveaux niveaux, l'énergie forte de votre destinée le soutenant. L'expansion de marché ou la diversification méritent considération. Vos décisions maintenant déterminent la direction professionnelle pour les années. Équilibrez la prudence avec le courage.`
    ],
    love: [
      `La fortune amoureuse cette année est bonne. ${userData.name} peut rencontrer de nouvelles rencontres, l'énergie positive de votre destinée attirant de bonnes relations. Les relations existantes s'approfondissent et se développent naturellement. Exprimez vos sentiments honnêtement et comprenez votre partenaire. Vos choix maintenant peuvent déterminer les relations à vie.`,
      `La fortune amoureuse indique excitation et développement. Les nouvelles rencontres sont possibles, et les relations existantes avancent naturellement. L'énergie favorable de votre destinée influence positivement toutes les relations amorouses. Le dialogue authentique et la compréhension importent maintenant; votre fondation émotionnelle façonne les relations futures.`,
      `Cette année apporte une bonne fortune amoureuse. Votre charme brille brillamment, avec de nouvelles rencontres possibles. L'énergie positive de votre destinée crée de bonnes relations; les relations existantes se stabilisent. Équilibrez l'honnêteté émotionnelle avec le jugement réfléchi.`
    ],
    health: [
      `La fortune sanitaire cette année est bonne. Le corps et l'esprit de ${userData.name} maintiennent des états sains; l'énergie de la destinée rend la vie active bénéfique pour la santé. Prêtez attention au surmenage; l'exercice régulier et le repos suffisant sont importants. Cette année convient à l'établissement d'habitudes saines. Prêtez attention aux signaux subtils.`,
      `La fortune sanitaire indique vitalité et résilience. La capacité physique atteint potentiellement un pic, l'énergie saine de votre destinée prévenant la maladie. L'exercice régulier et la gestion nutritionnelle permettent une vie vibrante toute l'année. Cette année s'avère idéale pour l'investissement en santé.`,
      `Cette année promet une vie saine et vibrante. L'énergie active de votre destinée soutient la santé physique et la stabilité mentale. La prévention et la gestion vous permettent de préserver la santé—cette année peut devenir votre période la plus saine. Les petits choix d'aujourd'hui créent des différences significatives.`
    ],
    relationships: [
      `La fortune sociale indique expansion et renforcement. ${userData.name} rencontre de nombreuses nouvelles personnes; les relations existantes s'approfondissent. Votre destinée marque ce moment comme temps d'or pour le réseautage; ces personnes joueront probablement des rôles importants. Un traitement sincère et chaleureux crée des relations durables.`,
      `La fortune sociale indique interaction positive. Les relations deviennent plus fluides; les nouvelles opportunités de coopération surgissent. L'énergie favorable de votre destinée influence positivement toutes les relations. Ce moment convient à la formation de connexions importantes; observez et maintenez de bonnes relations.`,
      `Cette année apporte une excellente fortune sociale. Votre charme social culmine; les rencontres importantes se produisent naturellement. L'énergie positive de votre destinée développe toutes les relations; les connexions de cette année deviennent des actifs importants. L'attitude audacieuse et sincère crée de bons résultats.`
    ]
  };

  const yearlyTemplatesEs: Record<string, string[]> = {
    overall: [
      `El destino de ${userData.name} este año está lleno de nuevas oportunidades y desafíos. La energía activa de tu carta astral actuará fuertemente, y tus decisiones y acciones este año influirán en los años venideros. La clave del éxito es mantener una actitud positiva mientras atraes oportunidades, sin perder la prudencia. Este año es un período importante para enfrentar valientemente el cambio y ejercer un juicio sabio.`,
      `El destino de ${userData.name} este año indica crecimiento y desarrollo. Basándote en la base del año anterior, este es un buen momento para empezar algo nuevo, y tu carta astral muestra que la energía positiva apoyará todos tus asuntos. Puedes esperar ayuda de tu entorno, pero mantén la humildad. Las decisiones que tomes este año establecerán los cimientos para el próximo.`,
      `Este año parece ser un año de transformación para ${userData.name}. La energía de cambio que aparece en tu carta astral traerá nuevos comienzos y oportunidades. Lo importante es cómo utilizarás estas oportunidades. Una actitud flexible y bien planificada producirá resultados mejores de lo esperado. Este año requiere tanto preparación cuidadosa como acción audaz.`
    ],
    wealth: [
      `La fortuna de riqueza de este año es positiva. ${userData.name} puede enfrentar nuevas oportunidades de ingresos, y según tu carta astral, las decisiones de inversión también traerán buenos resultados. Evita las decisiones apresuradas; es importante revisar cuidadosamente antes de actuar. Si planificas finanzas en la primera mitad del año, podrás lograr una gestión eficiente de activos durante todo el año. Vale la pena considerar explorar nuevas fuentes de ingresos.`,
      `La fortuna de riqueza de este año muestra crecimiento y estabilidad. Es probable que tus ingresos laborales aumenten, y también puedes esperar buenos retornos del comercio o inversiones. Utiliza sabiamente la energía abundante que muestra tu carta astral, pero evita el gasto excesivo. Los hábitos financieros que forma s este año afectarán la fortuna de riqueza del próximo año.`,
      `Este año ofrece excelentes oportunidades para el crecimiento de la riqueza. El esfuerzo y los logros de ${userData.name} se traducirán en ganancias visibles, y tu carta astral muestra que la energía positiva apoyará todas las actividades económicas. Pueden ocurrir ganancias inesperadas, así que mantente observante. Tus decisiones financieras este año determinarán tu situación económica en los años venideros.`
    ],
    business: [
      `La fortuna empresarial de este año señala expansión y éxito. ${userData.name} probablemente enfrentará nuevas oportunidades de proyectos o negocios, y tu carta astral muestra que la energía activa apoyará todos tus emprendimientos. Evita la excesiva confianza en ti mismo; es importante establecer un plan realista. La cooperación del equipo es crucial en este momento, y las buenas relaciones y asociaciones determinarán el éxito empresarial. Este año necesita tanto desafío valiente como preparación cuidadosa.`,
      `La fortuna empresarial de este año es un año de crecimiento. Es probable que se cierren nuevos tratos y contratos, y según tu carta astral, también puede esperarse la expansión de la escala empresarial. Tu negocio existente permanece estable mientras exploras nuevas oportunidades, este es el momento ideal. La planificación a principios de año es extremadamente importante, así que prepárate cuidadosamente.`,
      `Este año puede ser un punto de inflexión en los negocios de ${userData.name}. Tu negocio podría avanzar a un nuevo nivel, y la energía fuerte que se muestra en tu carta astral lo apoyará. Vale la pena considerar la expansión del mercado o la diversificación empresarial. Tus decisiones este año determinarán la dirección de tus negocios en los años venideros. Se necesita un equilibrio entre cautela y coraje.`
    ],
    love: [
      `La fortuna amorosa de este año es buena. ${userData.name} puede enfrentar nuevas oportunidades de encuentros, y tu carta astral muestra que la energía positiva atraerá buenas relaciones. Las relaciones existentes profundizarán y se desarrollarán. Es importante expresar tus sentimientos con sinceridad y entender a tu pareja. Según tu carta astral, las decisiones que tomes este año pueden determinar las relaciones de por vida.`,
      `La fortuna amorosa de este año es un período de entusiasmo y desarrollo. Los nuevos encuentros son posibles, y las relaciones existentes se desarrollarán naturalmente. Tu carta astral muestra que la energía favorable afectará positivamente todas las relaciones amorosas. El diálogo genuino y la comprensión mutua son importantes ahora. La base emocional que formes este año influirá en futuras relaciones.`,
      `La fortuna amorosa de este año es excelente. Tu encanto brilla brillantemente, y los nuevos encuentros son posibles. Tu carta astral muestra que la energía positiva creará buenas relaciones, y las relaciones existentes se volverán más estables. Durante este período, mantén sinceridad emocional mientras ejerces un juicio cuidadoso.`
    ],
    health: [
      `La fortuna de la salud de este año es favorable. El cuerpo y la mente de ${userData.name} mantendrán un buen estado de salud, y según tu carta astral, la vida activa será beneficiosa para la salud. Tenga cuidado de no trabajar en exceso, el ejercicio regular y el descanso suficiente son importantes. Este año es un buen momento para establecer hábitos de vida saludables. No descuides ninguna señal leve.`,
      `La fortuna de salud de este año muestra vitalidad y capacidad de recuperación. Tu capacidad física puede alcanzar su punto máximo, y tu carta astral muestra que la energía saludable ayudará a prevenir enfermedades. A través del ejercicio regular y la gestión de la nutrición, puedes mantenerte vibrante durante todo el año. Este año es el momento ideal para invertir en la salud.`,
      `Se espera que este año sea un año saludable y lleno de energía. Tu carta astral muestra que la energía activa apoyará la salud física, y la estabilidad mental también se mantendrá. A través de la prevención y la gestión para proteger la salud, este puede ser tu período más saludable. Lo importante es que cada pequeña elección ahora hace una gran diferencia.`
    ],
    relationships: [
      `La fortuna interpersonal de este año es un período de expansión y fortalecimiento. ${userData.name} tendrá muchas oportunidades de conocer a nuevas personas, y las relaciones existentes se profundizarán. Según tu carta astral, este es la época de oro para expandir la red de contactos, y es probable que estas personas desempeñen papeles importantes en el futuro. Tratando a otros con sinceridad y calidez, puedes construir vínculos preciosos de por vida.`,
      `La fortuna interpersonal de este año es un período de interacción positiva. Las relaciones con quienes te rodean se volverán más suaves, y nuevas oportunidades de cooperación también pueden surgir. Tu carta astral muestra que la energía favorable influirá positivamente en todas las relaciones interpersonales. Este año es un buen momento para formar conexiones importantes; observa cuidadosamente y mantén buenas relaciones.`,
      `La fortuna interpersonal de este año es excelente. Tu carisma social alcanza su punto máximo, y los encuentros con personas importantes ocurrirán naturalmente. Tu carta astral muestra que la energía positiva desarrollará todas las relaciones, y los vínculos que establezca s este año se convertirán en activos valiosos en el futuro. Una actitud proactiva y sincera producirá buenos resultados.`
    ]
  };

  const yearlyTemplatesDe: Record<string, string[]> = {
    overall: [
      `Dieses Jahr bringt frische Chancen und Herausforderungen für ${userData.name}. Die aktive Energie deines Schicksals wirkt stark, und deine Entscheidungen werden die kommenden Jahre beeinflussen. Ausgewogenheit zwischen Kühnheit beim Ergreifen von Chancen und weiser Überlegung ist der Schlüssel zum Erfolg. Umarme Veränderung mutig, während du weise Urteile fällst, in diesem wichtigen Jahr.`,
      `Das Schicksal von ${userData.name} dieses Jahr zeigt Wachstum und Vorankommen. Auf der Grundlage des letzten Jahres aufbauend, ist jetzt ein guter Zeitpunkt, etwas Neues zu beginnen. Die positive Energie deines Schicksals unterstützt all deine Bemühungen. Erwarte Hilfe von anderen; bleibe bescheiden während du deine Ziele verfolgst. Deine Entscheidungen jetzt schaffen die Grundlagen für nächstes Jahr.`,
      `Dieses Jahr scheint transformativ für ${userData.name} zu sein. Die verändernde Energie deines Schicksals bringt Neuanfänge und Chancen. Wie du sie nutzt, ist entscheidend. Ein flexibler und gut geplanter Ansatz erbringt bessere Ergebnisse als erwartet. Dieses Jahr erfordert sorgfältige Vorbereitung und kühn Aktion zugleich.`
    ],
    wealth: [
      `Die Vermögensglück dieses Jahres ist positiv. ${userData.name} kann neue Einnahmemöglichkeiten haben, und Investitionsentscheidungen zeigen gute Aussichten. Vermeide vorschnelle Entscheidungen; gründliche Überprüfung vor Maßnahmen ist wichtig. Finanzplanung in der ersten Jahreshälfte ermöglicht effiziente Vermögensverwaltung das ganze Jahr über. Erwäge neue Einnahmequellen zu erkunden.`,
      `Das Vermögensglück dieses Jahres zeigt Wachstum und Stabilität. Einnahmen werden wahrscheinlich steigen, und Geschäfts- oder Investitionsvorhaben versprechen gute Renditen. Nutze weise die reichliche Energie deines Schicksals, vermeide aber übermäßige Ausgaben. Finanzielle Gewohnheiten, die jetzt geformt werden, beeinflussen das Vermögensglück nächsten Jahres.`,
      `Dieses Jahr bietet hervorragende Chancen zum Vermögenswachstum. Deine Anstrengung und dein Erfolg wandeln sich in sichtbare Gewinne um – die positive Energie deines Schicksals unterstützt alle wirtschaftlichen Aktivitäten. Unerwartete Glücksstreiche könnten eintreten; bleibe wachsam. Deine finanziellen Entscheidungen jetzt bestimmen deine wirtschaftliche Situation für Jahre.`
    ],
    business: [
      `Das Unternehmensglück dieses Jahres signalisiert Expansion und Erfolg. ${userData.name} wird wahrscheinlich neue Projekt- oder Geschäftschancen haben, mit der aktiven Energie deines Schicksals, die alle Unternehmungen unterstützt. Vermeide Übervertrauen; realistische Planung ist wichtig. Teamkooperation erweist sich als entscheidend; gute Beziehungen bestimmen Geschäftserfolg. Dieses Jahr braucht sowohl mutige Herausforderung als auch sorgfältige Vorbereitung.`,
      `Das Unternehmensglück dieses Jahres bedeutet Wachstum. Neue Geschäfte und Verträge werden wahrscheinlich abgeschlossen, mit dem Schicksal vielversprechende Geschäftsausweitung. Bestehendes Geschäft bleibt stabil während neue Chancen erforscht werden – ideales Timing. Frühjahrs-Planung erweist sich als vital; bereite dich sorgfältig vor.`,
      `Dieses Jahr könnte ein Geschäftswende-Punkt sein. Dein Geschäft könnte zu neuen Höhen aufsteigen, die starke Schicksal-Energie unterstützt dies. Marktexpansion oder Diversifizierung verdienen Überlegung. Deine Entscheidungen jetzt bestimmen Geschäftsrichtung für Jahre. Balanciere Vorsicht mit Mut.`
    ],
    love: [
      `Das Liebesglück dieses Jahres ist gut. ${userData.name} könnte neue Treffen haben, mit der positiven Schicksal-Energie, die gute Beziehungen anzieht. Existierende Beziehungen vertiefen und entwickeln sich. Drücke Gefühle ehrlich aus und verstehe deinen Partner. Deine Entscheidungen jetzt könnten Lebensbeziehungen bestimmen.`,
      `Das Liebesglück dieses Jahres zeigt Aufregung und Entwicklung. Neue Treffen sind möglich, und existierende Beziehungen entwickeln sich natürlich. Die günstige Schicksal-Energie beeinflusst positiv alle romantischen Beziehungen. Echte Gespräche und gegenseitiges Verständnis sind wichtig jetzt; dein emotionales Fundament prägt zukünftige Beziehungen.`,
      `Dieses Jahr bringt gutes Liebesglück. Dein Charme glänzt hell, neue Treffen sind möglich. Die positive Schicksal-Energie schafft gute Beziehungen; existierende stabilisieren. Balanciere emotionale Ehrlichkeit mit bedachtem Urteil.`
    ],
    health: [
      `Das Gesundheitsglück dieses Jahres ist gut. Körper und Geist von ${userData.name} behalten gesunde Zustände; die Schicksal-Energie macht aktives Leben gesundheitsfördernd. Achte auf Überanstrengung; regelmäßige Bewegung und ausreichend Ruhe sind wichtig. Dieses Jahr eignet sich zum Etablieren gesunder Gewohnheiten. Achte auf subtile Signale.`,
      `Das Gesundheitsglück dieses Jahres zeigt Vitalität und Widerstandskraft. Höchste körperliche Fähigkeit wird möglich, mit der Schicksal-Energie, die Krankheit verhindert. Regelmäßige Bewegung und Ernährungspflege ermöglichen das ganze Jahr über vibrierende Leben. Dieses Jahr eignet sich ideal für Gesundheitsinvestitionen.`,
      `Dieses Jahr verspricht gesundes, lebendiges Leben. Die aktive Schicksal-Energie deines Lebens unterstützt körperliche Gesundheit, und geistige Stabilität folgt. Prävention und Pflege halten Gesundheit – dies könnte deine gesündeste Zeit werden. Kleine Entscheidungen jetzt machen signifikante Unterschiede.`
    ],
    relationships: [
      `Das soziale Glück dieses Jahres signalisiert Expansion und Stärkung. ${userData.name} trifft viele neue Menschen; existierende Beziehungen vertiefen. Dein Schicksal markiert dies als goldene Netzwerk-Zeit; diese Menschen spielen wahrscheinlich wichtige Rollen. Aufrichtige, warme Behandlung schafft lebenslange Beziehungen.`,
      `Das soziale Glück dieses Jahres zeigt positive Interaktion. Beziehungen werden geschmeidiger; neue Kooperationschancen entstehen. Die günstige Schicksal-Energie beeinflusst positiv alle Beziehungen. Dieses Jahr eignet sich zum Bilden wichtiger Verbindungen; beobachte und halte gute Beziehungen.`,
      `Dieses Jahr bringt ausgezeichnetes soziales Glück. Dein sozialer Charme gipfelt; wichtige Treffen passieren natürlich. Die positive Schicksal-Energie entwickelt alle Beziehungen; diese Jahres-Verbindungen werden wichtige Vermögenswerte. Kühne, aufrichtige Haltung schafft gute Ergebnisse.`
    ]
  };

  const yearlyTemplatesPt: Record<string, string[]> = {
    overall: [
      `Este ano traz oportunidades e desafios frescos para ${userData.name}. A energia ativa do seu destino atua fortemente, e suas decisões agora influenciarão os anos vindouros. O equilíbrio entre ousadia em aproveitar oportunidades e consideração cuidadosa é a chave do sucesso. Abraçar a mudança corajosamente enquanto exerce julgamento sábio durante este ano importante.`,
      `O destino de ${userData.name} este ano indica crescimento e avanço. Construindo sobre a base do ano anterior, este é um bom momento para começar algo novo - a energia positiva do seu destino apoia todos os seus esforços. Espere ajuda de outros; mantenha a humildade enquanto persegue seus objetivos. Suas decisões agora criam a fundação para o próximo ano.`,
      `Este ano parece ser transformador para ${userData.name}. A energia de mudança do seu destino traz novos começos e oportunidades. Como você as usa importa bastante. Uma abordagem flexível e bem planejada produz melhores resultados que o esperado. Este ano requer preparação cuidadosa e ação ousada simultaneamente.`
    ],
    wealth: [
      `A fortuna financeira deste ano é positiva. ${userData.name} pode encontrar novas oportunidades de renda, e as decisões de investimento prometem bons resultados. Evite decisões apressadas; revisão completa antes de agir é importante. Planejar finanças no início do ano permite gestão eficiente de ativos ao longo do ano. Considere explorar novas fontes de renda.`,
      `A fortuna financeira deste ano indica crescimento e estabilidade. A renda provavelmente aumentará, e negócios ou investimentos prometem bons retornos. Use a energia abundante do seu destino com sabedoria, mas evite gastos excessivos. Os hábitos financeiros formados agora influenciam a fortuna financeira do próximo ano.`,
      `Este ano oferece excelentes oportunidades de crescimento financeiro. Seu esforço e realizações se traduzem em lucros visíveis - a energia positiva do seu destino apoia toda atividade econômica. Ganhos inesperados podem ocorrer; permaneça observador. Suas decisões financeiras agora determinam sua situação econômica para anos futuros.`
    ],
    business: [
      `A fortuna comercial deste ano sinaliza expansão e sucesso. ${userData.name} provavelmente enfrentará novas oportunidades de projetos ou negócios, com a energia ativa do seu destino apoiando todos os empreendimentos. Evite excesso de confiança; planejamento realista importa. A cooperação em equipe prova ser crucial; bons relacionamentos determinam sucesso nos negócios. Este ano precisa tanto de desafio corajoso quanto preparação cuidadosa.`,
      `A fortuna comercial deste ano marca crescimento. Novos negócios e contratos provavelmente se concretizarão, com seu destino prometendo expansão empresarial. O negócio existente permanece estável enquanto explora novas oportunidades - timing ideal. Planejamento no início do ano prova ser vital; prepare-se cuidadosamente.`,
      `Este ano pode ser um ponto de inflexão para os negócios de ${userData.name}. Seu negócio pode avançar para novos patamares, com a energia forte do seu destino apoiando isto. Expansão de mercado ou diversificação merecem consideração. Suas decisões agora determinam a direção dos negócios para anos futuros. Equilibre cautela com coragem.`
    ],
    love: [
      `A fortuna amorosa deste ano é positiva. ${userData.name} pode encontrar novas oportunidades de encontros, com a energia positiva do seu destino atraindo bons relacionamentos. Relacionamentos existentes se aprofundarão e desenvolverão. É importante expressar sentimentos com sinceridade e entender seu parceiro. Suas decisões agora podem determinar relacionamentos vitalícios.`,
      `A fortuna amorosa deste ano é um período de entusiasmo e desenvolvimento. Novos encontros são possíveis, e relacionamentos existentes se desenvolverão naturalmente. Seu destino mostra que energia favorável impactará positivamente todos os relacionamentos amorosos. Diálogo genuíno e entendimento mútuo importam agora. A base emocional que forma agora influencia relacionamentos futuros.`,
      `A fortuna amorosa deste ano é excelente. Seu encanto brilha intensamente, e novos encontros são possíveis. Seu destino mostra que energia positiva criará bons relacionamentos, e os existentes se tornarão mais estáveis. Durante este período, mantenha sinceridade emocional enquanto exerce julgamento cuidadoso.`
    ],
    health: [
      `A fortuna da saúde deste ano é favorável. O corpo e mente de ${userData.name} manterão bom estado de saúde, e segundo seu destino, vida ativa beneficiará a saúde. Cuidado com excesso de trabalho; exercício regular e descanso suficiente importam. Este ano é bom para estabelecer hábitos de vida saudáveis. Não descuide de sinais leves.`,
      `A fortuna da saúde deste ano mostra vitalidade e capacidade de recuperação. Sua capacidade física pode atingir pico máximo, com seu destino mostrando que energia saudável ajudará a prevenir doenças. Através de exercício regular e gestão nutricional, pode manter-se vibrante ao longo do ano. Este ano é tempo ideal para investir em saúde.`,
      `Este ano promete ser saudável e cheio de energia. Seu destino mostra que energia ativa apoiará saúde física, e estabilidade mental também será mantida. Através de prevenção e gestão para proteger saúde, este pode ser seu período mais saudável. O importante é que cada pequena escolha agora faz grande diferença.`
    ],
    relationships: [
      `A fortuna interpessoal deste ano é um período de expansão e fortalecimento. ${userData.name} terá muitas oportunidades de conhecer novas pessoas, e relacionamentos existentes se aprofundarão. Seu destino marca isto como tempo dourado para expandir rede de contatos, e é provável que estas pessoas desempenhem papéis importantes no futuro. Tratando outros com sinceridade e calidez, pode construir vínculos preciosos vitalícios.`,
      `A fortuna interpessoal deste ano é um período de interação positiva. Relacionamentos com quem o rodeia se tornarão mais suaves, e novas oportunidades de cooperação também podem surgir. Seu destino mostra que energia favorável impactará positivamente todos os relacionamentos interpessoais. Este ano é bom para formar conexões importantes; observe cuidadosamente e mantenha bons relacionamentos.`,
      `A fortuna interpessoal deste ano é excelente. Seu carisma social atinge seu pico máximo, e encontros com pessoas importantes ocorrerão naturalmente. Seu destino mostra que energia positiva desenvolverá todos os relacionamentos, e vínculos que estabelecer este ano se tornarão ativos valiosos no futuro. Atitude proativa e sincera produzirá bons resultados.`
    ]
  };

  const yearlyTemplatesHi: Record<string, string[]> = {
    overall: [
      `इस वर्ष ${userData.name} के लिए नए अवसर और चुनौतियों से भरा है। आपके भाग्य की सक्रिय ऊर्जा शक्तिशाली रूप से काम कर रही है, और अब आपके निर्णय और कार्य आने वाले वर्षों को प्रभावित करेंगे। अवसरों को पकड़ने में साहस दिखाएं लेकिन विचारशीलता न खोएं - यही सफलता की कुंजी है। इस महत्वपूर्ण वर्ष में परिवर्तन को निडर होकर स्वीकार करें और बुद्धिमान निर्णय लें।`,
      `${userData.name} का इस वर्ष का भाग्य वृद्धि और प्रगति को दर्शाता है। पिछले वर्ष की नींव पर कुछ नया शुरू करने का यह सही समय है - आपके भाग्य की सकारात्मक ऊर्जा सभी कार्यों को समर्थन करेगी। दूसरों से सहायता की अपेक्षा रखें, लेकिन विनम्र रहते हुए अपने लक्ष्य की ओर बढ़ें। आपके इस वर्ष के निर्णय अगले वर्ष की नींव बनाएंगे।`,
      `यह वर्ष ${userData.name} के लिए रूपांतरकारी हो सकता है। आपके भाग्य की परिवर्तनशील ऊर्जा नई शुरुआत और अवसर लाएगी। इन्हें कैसे उपयोग करते हैं यह महत्वपूर्ण है। लचीले और योजनाबद्ध दृष्टिकोण से अपेक्षा से बेहतर परिणाम मिलेंगे। इस वर्ष को सावधान तैयारी और साहसी कार्य दोनों की आवश्यकता है।`
    ],
    wealth: [
      `इस वर्ष का धन भाग्य सकारात्मक है। ${userData.name} को नई आय के अवसर मिल सकते हैं, और निवेश के निर्णय अच्छे परिणाम लाएंगे। जल्दबाजी वाले निर्णय से बचें और कार्य करने से पहले सावधानीपूर्वक विचार करें। वर्ष की शुरुआत में वित्तीय योजना बनाएं ताकि पूरे वर्ष कुशल संपत्ति प्रबंधन संभव हो। नई आय के स्रोत खोजने का विचार करें।`,
      `इस वर्ष का धन भाग्य वृद्धि और स्थिरता को दर्शाता है। आपकी आय बढ़ने की संभावना अधिक है, और व्यवसाय या निवेश से अच्छे लाभ की उम्मीद कर सकते हैं। अपने भाग्य की प्रचुर ऊर्जा को बुद्धिमानी से उपयोग करें लेकिन अत्यधिक खर्च से बचें। इस वर्ष बनी वित्तीय आदतें अगले वर्ष के धन भाग्य को प्रभावित करेंगी।`,
      `इस वर्ष धन वृद्धि के उत्कृष्ट अवसर हैं। ${userData.name} का प्रयास और उपलब्धि दृश्यमान लाभ में बदलेगी - आपके भाग्य की सकारात्मक ऊर्जा सभी आर्थिक गतिविधियों को समर्थन करेगी। अप्रत्याशित लाभ भी हो सकते हैं - सतर्क रहें। आपके इस वर्ष के वित्तीय निर्णय आने वाले वर्षों की आर्थिक स्थिति को निर्धारित करेंगे।`
    ],
    business: [
      `इस वर्ष का व्यावसायिक भाग्य विस्तार और सफलता को दर्शाता है। ${userData.name} को नई परियोजना या व्यावसायिक अवसर मिल सकते हैं, और आपके भाग्य की सक्रिय ऊर्जा सभी उद्यमों को समर्थन करेगी। आत्मविश्वास में अत्यधिक न रहें और व्यावहारिक योजना बनाएं। टीम के सदस्यों के साथ सहयोग महत्वपूर्ण है - अच्छे संबंध व्यावसायिक सफलता को तय करेंगे। इस वर्ष को साहसी चुनौती और सावधान तैयारी दोनों की आवश्यकता है।`,
      `इस वर्ष व्यावसायिक वृद्धि का समय है। नए व्यवसाय और अनुबंध होने की संभावना अधिक है, और आपके भाग्य के अनुसार व्यावसायिक विस्तार की भी अपेक्षा की जा सकती है। मौजूदा व्यवसाय स्थिर रहते हुए नए अवसर खोजने का यह आदर्श समय है। वर्ष की शुरुआत में योजना बनाना बहुत महत्वपूर्ण है - सावधानीपूर्वक तैयारी करें।`,
      `यह वर्ष व्यावसायिक विभाजन बिंदु हो सकता है। ${userData.name} का व्यवसाय नई ऊंचाई पर पहुंच सकता है, और आपके भाग्य की शक्तिशाली ऊर्जा इसे समर्थन करेगी। नई बाजार प्रविष्टि या व्यावसायिक विविधीकरण पर विचार करें। आपके इस वर्ष के निर्णय आने वाले वर्षों की व्यावसायिक दिशा को तय करेंगे। सावधानी और साहस के बीच संतुलन बनाए रखें।`
    ],
    love: [
      `इस वर्ष का प्रेम भाग्य अच्छा है। ${userData.name} को नई मुलाकात के अवसर मिल सकते हैं, और आपके भाग्य की सकारात्मक ऊर्जा अच्छे रिश्ते लाएगी। यदि पहले से संबंध हैं, तो वे और गहरे हो सकते हैं। यह समय भावनाओं को ईमानदारी से व्यक्त करने और दूसरे को समझने का है। आपके भाग्य के अनुसार इस वर्ष का चुनाव जीवन भर के संबंध को निर्धारित कर सकता है।`,
      `इस वर्ष का प्रेम भाग्य रोमांच और विकास का समय है। नई मुलाकातें संभव हैं, और पहले के संबंध विकसित हो सकते हैं। आपके भाग्य की अनुकूल ऊर्जा सभी प्रेम संबंधों को सकारात्मक रूप से प्रभावित करेगी। अपने साथी के साथ सच्ची बातचीत महत्वपूर्ण है - इस वर्ष बनी भावनात्मक नींव भविष्य के संबंधों को तय करेगी।`,
      `यह वर्ष ${userData.name} के लिए प्रेम भाग्य अच्छा है। आपका आकर्षण इस समय चमकता है, और नई मुलाकातें भी संभव हैं। आपके भाग्य की सकारात्मक ऊर्जा अच्छे संबंध बनाएगी, और मौजूदा संबंध अधिक स्थिर होंगे। इस वर्ष भावनाओं में ईमानदार रहें लेकिन सावधान निर्णय भी लें।`
    ],
    health: [
      `इस वर्ष का स्वास्थ्य भाग्य संतोषजनक है। ${userData.name} का शरीर और मन दोनों अच्छी स्थिति में रहेंगे, और सक्रिय जीवन स्वास्थ्य को बढ़ाएगा। अत्यधिक काम से बचें और नियमित व्यायाम तथा पर्याप्त विश्राम लें। यह स्वस्थ जीवन की आदतें बनाने का सही समय है। छोटे संकेतों को भी नज़रंदाज़ न करें।`,
      `इस वर्ष का स्वास्थ्य भाग्य जीवन शक्ति और रोग प्रतिरोधक क्षमता को दर्शाता है। शारीरिक क्षमता अपने शिखर पर पहुंच सकती है, और आपके भाग्य की स्वस्थ ऊर्जा बीमारी से बचाव में मदद करेगी। नियमित व्यायाम और पोषण प्रबंधन से आप पूरे वर्ष सक्रिय जीवन जी सकते हैं। इस वर्ष स्वास्थ्य में निवेश करने का आदर्श समय है।`,
      `यह वर्ष ${userData.name} के लिए स्वस्थ और जीवंत होगा। आपके भाग्य की सक्रिय ऊर्जा शारीरिक स्वास्थ्य को समर्थन करेगी, और मानसिक स्थिरता भी बनी रहेगी। रोकथाम और प्रबंधन से स्वास्थ्य को बचाए रखें - यह आपका सबसे स्वस्थ वर्ष हो सकता है। महत्वपूर्ण यह है कि अभी के छोटे विकल्प बड़ा अंतर बनाते हैं।`
    ],
    relationships: [
      `इस वर्ष का सामाजिक भाग्य विस्तार और सुदृढ़ीकरण का समय है। ${userData.name} को बहुत से नए लोग मिलेंगे, और पहले के संबंध और गहरे होंगे। आपके भाग्य के अनुसार यह संबंध विस्तार का सुनहरा समय है, और ये लोग भविष्य में महत्वपूर्ण भूमिका निभाएंगे। यदि आप लोगों के साथ ईमानदारी और गर्माहट से व्यवहार करें, तो जीवन भर के कीमती संबंध बना सकते हैं।`,
      `इस वर्ष का सामाजिक भाग्य सकारात्मक मिथस्क्रिया का समय है। आपके आस-पास के लोगों के साथ संबंध अधिक सुचारू होंगे, और नई सहयोगिता के अवसर भी मिल सकते हैं। आपके भाग्य की अनुकूल ऊर्जा सभी मानवीय संबंधों को सकारात्मक रूप से प्रभावित करेगी। यह महत्वपूर्ण संबंध बनाने का अच्छा समय है - सतर्क रहें और अच्छे संबंध बनाए रखें।`,
      `यह वर्ष ${userData.name} के लिए सामाजिक भाग्य बहुत अच्छा है। आपका सामाजिक आकर्षण शिखर पर है, और महत्वपूर्ण लोगों से मुलाकातें स्वाभाविक रूप से होंगी। आपके भाग्य की सकारात्मक ऊर्जा सभी संबंधों को विकसित करेगी, और इस वर्ष बने संबंध भविष्य की महत्वपूर्ण संपत्ति बनेंगे। सक्रिय और ईमानदार दृष्टिकोण अच्छे परिणाम देगा।`
    ]
  };

  const yearlyTemplatesVi: Record<string, string[]> = {
    overall: [
      `Năm nay mang đến những cơ hội và thử thách mới cho ${userData.name}. Khí vận chủ động của bạn hoạt động mạnh mẽ, và những quyết định của bạn bây giờ sẽ ảnh hưởng đến những năm tới. Cân bằng giữa dũng cảm trong việc nắm bắt cơ hội và sự thWidely tư là chìa khóa thành công. Đón nhận sự thay đổi một cách can đảm trong khi sử dụng phán đoán khôn ngoan.`,
      `Vận mệnh của ${userData.name} năm nay biểu thị sự tăng trưởng và tiến bộ. Xây dựng trên nền tảng của năm trước, đây là thời điểm tốt để bắt đầu điều gì đó mới - khí vận tích cực hỗ trợ tất cả các nỗ lực của bạn. Mong đợi sự giúp đỡ từ người khác, nhưng hãy khiêm tốn khi theo đuổi mục tiêu. Những quyết định của bạn năm nay tạo nền tảng cho năm tới.`,
      `Năm nay có vẻ sẽ mang tính chất biến đổi cho ${userData.name}. Khí vận thay đổi mang lại những bắt đầu mới và cơ hội. Cách bạn sử dụng chúng rất quan trọng. Một cách tiếp cận linh hoạt và có kế hoạch sẽ mang lại kết quả tốt hơn dự kiến. Năm nay cần chuẩn bị cẩn thận và hành động dũng cảm đồng thời.`
    ],
    wealth: [
      `Vận may tài lộc năm nay tích cực. ${userData.name} có thể có những cơ hội thu nhập mới, và các quyết định đầu tư hứa hẹn kết quả tốt. Tránh các quyết định vội vàng, kiểm tra kỹ lưỡng trước khi hành động là quan trọng. Lập kế hoạch tài chính vào đầu năm cho phép quản lý tài sản hiệu quả trong suốt cả năm. Cân nhắc khám phá những nguồn doanh thu mới.`,
      `Vận may tài lộc năm nay cho thấy sự tăng trưởng và ổn định. Thu nhập có khả năng tăng, và các nỗ lực kinh doanh hoặc đầu tư hứa hẹn lợi tức tốt. Sử dụng khí vận dồi dào của bạn một cách khôn ngoan, nhưng tránh chi tiêu quá mức. Những thói quen tài chính được hình thành bây giờ sẽ ảnh hưởng đến vận may tài lộc của năm tới.`,
      `Năm nay cung cấp những cơ hội tuyệt vời để tăng trưởng tài chính. Những nỗ lực và thành tích của ${userData.name} chuyển đổi thành lợi nhuận rõ ràng - khí vận tích cực hỗ trợ tất cả hoạt động kinh tế. Những lợi lộc không ngờ có thể xảy ra, hãy tỉnh táo. Những quyết định tài chính của bạn bây giờ sẽ xác định tình hình kinh tế trong những năm tới.`
    ],
    business: [
      `Vận may sự nghiệp năm nay báo hiệu sự mở rộng và thành công. ${userData.name} có thể sẽ gặp những cơ hội dự án hoặc kinh doanh mới, với khí vận chủ động hỗ trợ tất cả các nỗ lực kinh doanh. Tránh quá tự tin, kế hoạch thực tế là quan trọng. Sự hợp tác của nhóm chứng tỏ là rất quan trọng, các mối quan hệ tốt quyết định thành công kinh doanh. Năm nay cần cả thách thức can đảm và chuẩn bị cẩn thận.`,
      `Vận may kinh doanh năm nay đánh dấu sự tăng trưởng. Các dự án kinh doanh mới và hợp đồng có khả năng được ký kết, với vận mệnh của bạn hứa hẹn sự mở rộng kinh doanh. Các doanh nghiệp hiện tại vẫn ổn định trong khi khám phá các cơ hội mới - thời gian lý tưởng. Lập kế hoạch vào đầu năm chứng tỏ là quan trọng, chuẩn bị cẩn thận.`,
      `Năm nay có thể là điểm chuyển tiếp cho kinh doanh của ${userData.name}. Kinh doanh của bạn có thể đạt đến những tầm cao mới, với khí vận mạnh mẽ hỗ trợ điều này. Mở rộng thị trường hoặc đa dạng hóa đáng được xem xét. Những quyết định của bạn bây giờ sẽ xác định hướng kinh doanh cho những năm tới. Cân bằng sắc sảo với can đảm.`
    ],
    love: [
      `Vận may tình yêu năm nay tốt. ${userData.name} có thể có những cuộc gặp gỡ mới, với khí vận tích cực mang lại những mối quan hệ tốt. Các mối quan hệ hiện tại sâu sắc và phát triển. Thể hiện cảm xúc một cách trung thực và hiểu bạn tình của mình. Những quyết định của bạn bây giờ có thể xác định các mối quan hệ sống đến cuối đời.`,
      `Vận may tình yêu năm nay cho thấy sự phấn khích và phát triển. Những cuộc gặp gỡ mới là khả năng, và các mối quan hệ hiện tại phát triển tự nhiên. Khí vận thuận lợi ảnh hưởng tích cực đến tất cả các mối quan hệ lãng mạn. Cuộc trò chuyện chân thành và sự hiểu biết lẫn nhau rất quan trọng bây giờ, nền tảng cảm xúc của bạn định hình các mối quan hệ tương lai.`,
      `Năm nay mang lại vận may tình yêu tốt cho ${userData.name}. Sự quyến rũ của bạn tỏa sáng rõ, những cuộc gặp gỡ mới là khả năng. Khí vận tích cực tạo ra các mối quan hệ tốt, các mối quan hệ hiện tại ổn định hơn. Cân bằng trung thực cảm xúc với phán đoán sáng suốt.`
    ],
    health: [
      `Vận may sức khỏe năm nay thoả đáng. Cơ thể và tâm trí của ${userData.name} duy trì tình trạng lành mạnh, cuộc sống năng động thúc đẩy sức khỏe. Tránh làm việc quá sức, tập luyện thường xuyên và nghỉ ngơi đầy đủ là quan trọng. Đây là thời điểm phù hợp để thiết lập những thói quen sống lành mạnh. Đừng bỏ qua những tín hiệu nhỏ.`,
      `Vận may sức khỏe năm nay cho thấy sinh lực và sức đề kháng. Khả năng thể chất có thể đạt đỉnh cao, với khí vận phòng chống bệnh tật. Tập luyện thường xuyên và chăm sóc dinh dưỡng cho phép bạn sống cuộc sống năng động trong suốt cả năm. Năm nay là thời gian lý tưởng để đầu tư vào sức khỏe.`,
      `Năm nay hứa hẹn cuộc sống khỏe mạnh và sôi động cho ${userData.name}. Khí vận chủ động hỗ trợ sức khỏe thể chất, sự ổn định tinh thần cũng đi kèm. Phòng ngừa và chăm sóc giữ sức khỏe - năm này có thể là năm khỏe nhất của bạn. Điều quan trọng là những quyết định nhỏ bây giờ tạo ra sự khác biệt lớn.`
    ],
    relationships: [
      `Vận may giao tiếp năm nay báo hiệu sự mở rộng và tăng cường. ${userData.name} sẽ gặp nhiều người mới, các mối quan hệ hiện tại sâu sắc hơn. Vận mệnh của bạn đánh dấu đây là thời gian vàng để xây dựng mạng lưới, những người này có khả năng đóng vai trò quan trọng. Đối xử với mọi người một cách chân thành và ấm áp - điều này tạo ra các mối quan hệ suốt đời.`,
      `Vận may giao tiếp năm nay cho thấy sự tương tác tích cực. Các mối quan hệ trở nên mượt mà hơn, những cơ hội hợp tác mới phát sinh. Khí vận thuận lợi ảnh hưởng tích cực đến tất cả các mối quan hệ. Năm này rất phù hợp để hình thành các mối liên hệ quan trọng, quan sát và duy trì các mối quan hệ tốt.`,
      `Năm nay mang lại vận may giao tiếp xuất sắc cho ${userData.name}. Sức hút xã hội của bạn ở đỉnh cao, những cuộc gặp gỡ quan trọng diễn ra tự nhiên. Khí vận tích cực phát triển tất cả các mối quan hệ, những mối liên hệ năm nay sẽ trở thành tài sản quan trọng. Thái độ can đảm và chân thành tạo ra kết quả tốt.`
    ]
  };

  const yearlyTemplatesTh: Record<string, string[]> = {
    overall: [
      `ปีนี้ ${userData.name} ประสบกับโอกาสและความท้าทายมากมาย พลังงานที่แข็งแกร่งในสาเหตุของคุณกระทำอย่างเข้มข้น และการตัดสินใจของคุณในตอนนี้จะส่งผลต่อปีข้างหน้า ความสมดุลระหว่างความกล้าหาญในการจับโอกาสและการพิจารณาอย่างรอบคอบคือกุญแจสำคัญของความสำเร็จ ยอมรับการเปลี่ยนแปลงด้วยความกล้าหาญในขณะที่ใช้การวิจารณญาณที่ชาญฉลาด`,
      `โชคชะตาของ ${userData.name} ปีนี้บ่งชี้การเติบโตและความก้าวหน้า สร้างจากรากฐานของปีที่แล้ว นี่คือช่วงเวลาที่ดีในการเริ่มสิ่งใหม่ - พลังงานของสาเหตุสนับสนุนความพยายามทั้งหมด คาดหวังความช่วยเหลือจากผู้อื่น แต่จงอยู่ในความถ่อมตัวขณะติดตามเป้าหมาย ตัวเลือกของคุณตอนนี้สร้างรากฐานสำหรับปีถัดไป`,
      `ปีนี้ดูเหมือนจะเป็นปีแห่งการเปลี่ยนแปลงสำหรับ ${userData.name} พลังงานแห่งการเปลี่ยนแปลงในสาเหตุของคุณนำมาซึ่งจุดเริ่มต้นและโอกาสใหม่ วิธีที่คุณใช้จึงมีความสำคัญมาก การเข้าถึงที่ยืดหยุ่นและมีแผนการจะให้ผลลัพธ์ที่ดีกว่าที่คาดไว้ ปีนี้ต้องการการเตรียมการอย่างรอบคอบและการกระทำที่กล้าหาญทั้งคู่`
    ],
    wealth: [
      `โชคชะตาด้านการเงินปีนี้เป็นบวก ${userData.name} อาจพบกับโอกาสรายได้ใหม่ และการตัดสินใจเกี่ยวกับการลงทุนนั้นมีแนวโน้มที่ดี หลีกเลี่ยงการตัดสินใจเร่งรีบ การตรวจสอบอย่างทั่วถึงก่อนการกระทำเป็นสิ่งสำคัญ การวางแผนด้านการเงินในต้นปีช่วยให้การจัดการสินทรัพย์ที่มีประสิทธิภาพตลอดปี พิจารณาการสำรวจแหล่งรายได้ใหม่`,
      `โชคชะตาด้านการเงินปีนี้บ่งชี้การเติบโตและเสถียรภาพ รายได้มีแนวโน้มที่จะเพิ่มขึ้น และการดำเนินงานทางธุรกิจหรือการลงทุนอื่นๆ มีแนวโน้มให้ผลตอบแทนที่ดี ใช้พลังงานที่อุดมสมบูรณ์ของสาเหตุของคุณอย่างชาญฉลาด แต่หลีกเลี่ยงการใช้จ่ายที่เกินเหตุผล นิสัยทางการเงินที่เกิดขึ้นตอนนี้จะส่งผลต่อโชคชะตาด้านการเงินของปีถัดไป`,
      `ปีนี้มีโอกาสที่ยอดเยี่ยมสำหรับการเติบโตด้านการเงิน ความพยายามและความสำเร็จของคุณแปลเป็นกำไรที่มองเห็นได้ - พลังงานเชิงบวกของสาเหตุสนับสนุนกิจกรรมทางเศรษฐกิจทั้งหมด เงินลวงของคุณอาจเกิดขึ้น จงระมัดระวัง การตัดสินใจทางการเงินของคุณตอนนี้กำหนดสถานการณ์ทางเศรษฐกิจของคุณในปีต่อๆ ไป`
    ],
    business: [
      `โชคชะตาด้านธุรกิจปีนี้บ่งชี้การขยายตัวและความสำเร็จ ${userData.name} มีแนวโน้มที่จะเผชิญกับโอกาสโครงการหรือธุรกิจใหม่ พลังงานที่แข็งแกร่งของสาเหตุสนับสนุนการประกอบการทั้งหมด หลีกเลี่ยงความเชื่อใจตนเองมากเกินไป การวางแผนอย่างสมจริงเป็นสิ่งสำคัญ ความร่วมมือของทีมกลายเป็นสิ่งสำคัญ ความสัมพันธ์ที่ดีกำหนดความสำเร็จของธุรกิจ ปีนี้ต้องการทั้งความท้าทายที่กล้าหาญและการเตรียมการอย่างรอบคอบ`,
      `ปีนี้ปรากฏการณ์การเติบโตของธุรกิจ สัญญาและสัญญาที่ใหม่มีแนวโน้มที่จะเกิดขึ้น โชคชะตาของคุณสัญญาการขยายตัวของธุรกิจ ธุรกิจที่มีอยู่ยังคงเสถียรขณะสำรวจโอกาสใหม่ - เวลาที่เหมาะสมอย่างยิ่ง การวางแผนในช่วงต้นปีกลายเป็นสิ่งสำคัญ ลงลึก`,
      `ปีนี้อาจเป็นจุดเปลี่ยนของธุรกิจ ธุรกิจของ ${userData.name} อาจก้าวไปสู่ระดับใหม่ พลังงานที่แข็งแกร่งของสาเหตุสนับสนุนเรื่องนี้ การขยายตัวของตลาดหรือความหลากหลายของธุรกิจควรได้รับการพิจารณา การตัดสินใจของคุณตอนนี้กำหนดทิศทางของธุรกิจสำหรับปีต่อๆ ไป ความสมดุลระหว่างความระมัดระวังและความกล้าหาญ`
    ],
    love: [
      `โชคชะตาด้านความรักปีนี้ดูดี ${userData.name} อาจพบกับการพบปะกันใหม่ พลังงานเชิงบวกของสาเหตุดึงดูดความสัมพันธ์ที่ดี ความสัมพันธ์ที่มีอยู่ลึกซึ้งและพัฒนา แสดงความรู้สึกอย่างจริงใจและเข้าใจคู่ของคุณ ตัวเลือกของคุณตอนนี้อาจกำหนดความสัมพันธ์ตลอดชีวิต`,
      `โชคชะตาด้านความรักปีนี้ชี้ว่าความตื่นเต้นและการพัฒนา การพบปะกันใหม่เป็นไปได้ และความสัมพันธ์ที่มีอยู่พัฒนาอย่างธรรมชาติ พลังงานของสาเหตุส่งผลกระทบในเชิงบวกต่อความสัมพันธ์ทั้งหมด การสนทนาที่จริงใจและความเข้าใจเป็นสิ่งสำคัญตอนนี้ รากฐานอารมณ์ของคุณกำหนดรูปแบบความสัมพันธ์ในอนาคต`,
      `ปีนี้นำโชคชะตาด้านความรักที่ดี魅力ของคุณส่องแสง การพบปะกันใหม่เป็นไปได้ พลังงานเชิงบวกของสาเหตุสร้างความสัมพันธ์ที่ดี ความสัมพันธ์ที่มีอยู่มีเสถียรภาพมากขึ้น ความสมดุลระหว่างความจริงใจของอารมณ์และการพิจารณาอย่างรอบคอบ`
    ],
    health: [
      `โชคชะตาด้านสุขภาพปีนี้ดี ร่างกายและจิตใจของ ${userData.name} มีเสถียรภาพในสภาพที่มีสุขภาพ พลังงานของสาเหตุทำให้การใช้ชีวิตอย่างแข็งแกร่งเป็นประโยชน์ต่อสุขภาพ จำไว้ว่าการทำงานมากเกินไป การออกกำลังกายเป็นประจำและพักผ่อนเพียงพอเป็นสิ่งสำคัญ ปีนี้เหมาะสำหรับการสร้างนิสัยสุขภาพที่ดี ให้ความสนใจต่อสัญญาณปลีกย่อย`,
      `โชคชะตาด้านสุขภาพปีนี้แสดงชีวิตชีวาและความทนต่อการเจ็บป่วย ความสามารถทางกายของคุณอาจถึงจุดสูงสุด พลังงานสุขภาพของสาเหตุช่วยป้องกันโรคภัย การออกกำลังกายเป็นประจำและการดูแลโภคนาการช่วยให้ชีวิตที่มีชีวิตชีวาตลอดปี ปีนี้มีเวลาที่เหมาะสมในการลงทุนด้านสุขภาพ`,
      `ปีนี้สัญญาว่าจะมีชีวิตที่มีสุขภาพและมีชีวิตชีวาสำหรับ ${userData.name} พลังงานแข็งแกร่งของสาเหตุสนับสนุนสุขภาพร่างกาย และความมั่นคงทางจิตใจก็ตามมา รักษาสุขภาพผ่านการป้องกันและการดูแล - ปีนี้อาจเป็นปีที่มีสุขภาพดีที่สุด สิ่งสำคัญคือการเลือกเล็กน้อยตอนนี้สร้างความแตกต่างอย่างมาก`
    ],
    relationships: [
      `โชคชะตาด้านความสัมพันธ์ทางสังคมปีนี้บ่งชี้การขยายตัวและการเสริมความแข็งแกร่ง ${userData.name} พบปะผู้คนมากมาย ความสัมพันธ์ที่มีอยู่ลึกซึ้งกว่า สาเหตุของคุณทำให้นี่เป็นเวลาทองคำสำหรับการสร้างเครือข่าย คนเหล่านี้อาจมีบทบาทสำคัญในอนาคต ความจริงใจและอุณหภูมิในการปฏิบัติต่อผู้คนสร้างความสัมพันธ์ตลอดชีวิต`,
      `โชคชะตาด้านความสัมพันธ์ทางสังคมปีนี้แสดงปฏิสัมพันธ์ในเชิงบวก ความสัมพันธ์ราบรื่นขึ้น โอกาสในการทำงานร่วมกันใหม่เกิดขึ้น พลังงานของสาเหตุส่งผลกระทบในเชิงบวกต่อความสัมพันธ์ทั้งหมด ปีนี้เหมาะสำหรับการสร้างความเชื่อมโยงที่สำคัญ โปรดสังเกตและรักษาความสัมพันธ์ที่ดี`,
      `ปีนี้นำโชคชะตาด้านความสัมพันธ์ทางสังคมที่ยอดเยี่ยม สีหน้าทางสังคมของคุณขึ้นถึงจุดสูงสุด การพบปะกับผู้คนสำคัญเกิดขึ้นอย่างธรรมชาติ พลังงานเชิงบวกของสาเหตุพัฒนาความสัมพันธ์ทั้งหมด ความเชื่อมโยงปีนี้กลายเป็นทรัพย์สินที่สำคัญ ทัศนคติที่กล้าหาญและจริงใจสร้างผลลัพธ์ที่ดี`
    ]
  };

  const templates = language === 'en' ? yearlyTemplatesEn : (language === 'ja' ? yearlyTemplatesJa : (language === 'zh' ? yearlyTemplatesZh : (language === 'pt' ? yearlyTemplatesPt : (language === 'es' ? yearlyTemplatesEs : (language === 'fr' ? yearlyTemplatesFr : (language === 'de' ? yearlyTemplatesDe : (language === 'hi' ? yearlyTemplatesHi : (language === 'vi' ? yearlyTemplatesVi : (language === 'th' ? yearlyTemplatesTh : yearlyTemplatesKo)))))))));
  const categoryTemplates = templates[category] || templates.overall;
  return categoryTemplates[categoryHash % categoryTemplates.length] || (language === 'en' ? 'Unable to load fortune information.' : (language === 'hi' ? 'भाग्य जानकारी लोड नहीं की जा सकी।' : (language === 'zh' ? '无法加载运势信息。' : (language === 'th' ? 'ไม่สามารถโหลดข้อมูลโชคชะตา' : '운세 정보를 불러올 수 없습니다.'))));
}

// 월별운세 - 1월~12월 월별 변화 중심
export function generateMonthlyFortune(userData: UserData, category: string, month: number, language: string = 'ko'): string {
  const hash = generateUserHash(userData);
  const monthHash = hash ^ (month * 12347);
  const categoryHash = monthHash ^ (category.charCodeAt(0) * 4007);

  const monthlyTemplates: Record<number, Record<string, string[]>> = {
    1: {
      overall: [
        `1월 ${userData.name}님의 운세는 새로운 시작의 활력으로 가득합니다. 한 해의 첫 달로서 신년의 기운이 모든 영역에 긍정적 영향을 미치며, 사주에 나타나는 신선한 에너지가 새로운 계획을 실행할 수 있는 힘을 제공합니다. 1월의 선택과 행동이 한 해 흐름을 결정하는 중요한 시점입니다.`,
        `신년의 첫 달인 1월은 ${userData.name}님에게 기회와 가능성의 문을 열어줍니다. 사주의 활동적 기운이 강하게 작용하며, 모든 일에서 빠른 진행과 좋은 결과를 기대할 수 있습니다. 새로운 시작을 두려워하지 말고 앞으로 나아가세요.`
      ],
      wealth: [
        `1월의 재물운은 새로운 수입 기회를 시사합니다. ${userData.name}님은 올해의 재정 계획을 세우기에 좋은 시기이며, 사주의 기운상 새로운 수익원도 나타날 수 있습니다. 신중한 검토 후 투자 결정을 하면 좋은 결과를 얻을 것입니다.`,
        `신년 첫 달의 재물 운세는 기초 조성의 시기입니다. 올해의 자산 관리 계획을 수립하고, 신년 특수를 활용한 수익 기회를 모색하세요.`
      ],
      business: [
        `1월의 사업운은 계획과 준비의 달입니다. ${userData.name}님은 올해의 사업 목표를 명확히 하고 구체적인 실행 계획을 세워야 합니다. 사주의 활동적 기운이 신년 사업을 시작하기에 최적의 환경을 제공합니다.`,
        `신년의 첫 달 사업운은 시작의 에너지로 가득합니다. 올해 사업의 방향과 전략을 정하는 중요한 시기이며, 신중한 준비가 연중 성공을 결정할 것입니다.`
      ],
      love: [
        `1월의 애정운은 새로운 만남의 가능성을 보여줍니다. ${userData.name}님의 매력이 빛나는 시기이며, 사주의 긍정적 에너지가 좋은 인연을 불러올 것입니다. 기존 관계도 새해의 다짐으로 더욱 돈독해질 것입니다.`,
        `신년의 애정 운세는 설렘과 새로움의 기운을 나타냅니다. 새로운 만남이 있을 수 있으며, 기존 관계도 한 단계 발전할 가능성이 높습니다.`
      ],
      health: [
        `1월의 건강운은 신체 활력으로 가득합니다. ${userData.name}님은 신년의 에너지로 최고의 건강 상태를 유지할 수 있으며, 규칙적인 생활과 운동으로 이를 지켜내세요.`,
        `신년 첫 달의 건강 운세는 좋습니다. 신체와 정신이 모두 최적의 상태이므로, 새로운 건강 습관을 시작하기에 최적의 시기입니다.`
      ],
      relationships: [
        `1월의 대인운은 새로운 인맥 형성의 달입니다. ${userData.name}님은 신년 인사를 통해 많은 사람을 만나게 될 것이며, 이들 중 중요한 인연이 있을 수 있습니다.`,
        `신년의 대인 운세는 개방성과 만남의 기운을 나타냅니다. 주변을 잘 살피고 좋은 관계를 형성하면, 평생의 소중한 인맥을 만날 수 있습니다.`
      ]
    },
    2: {
      overall: [
        `2월 ${userData.name}님의 운세는 신중한 준비와 기초 다지기의 시기입니다. 1월의 활력이 계속되지만, 사주에 나타나는 기운이 차츰 안정적으로 변하면서 세부 계획이 중요해집니다. 서두르지 않고 충분한 검토를 통해 기초를 탄탄히 하세요.`,
        `2월은 ${userData.name}님에게 성찰과 계획 정교화의 시간을 제공합니다. 1월의 계획을 검증하고 필요한 부분을 개선하는 시기로, 신중한 준비가 후반기 성공을 결정할 것입니다.`
      ],
      wealth: [
        `2월의 재물운은 신중한 관리를 요구합니다. ${userData.name}님은 올해의 재정 계획을 재검토하고, 불필요한 지출을 줄이는 것이 중요합니다.`,
        `2월의 재물 운세는 안정적입니다. 새로운 투자보다는 현재 자산의 안정적 관리에 집중하세요.`
      ],
      business: [
        `2월의 사업운은 계획 정교화의 달입니다. ${userData.name}님은 1월의 계획을 더욱 구체적으로 다듬고 필요한 자원을 준비해야 합니다.`,
        `2월의 사업 운세는 기초 점검의 시기입니다. 본격적인 추진 전에 철저한 검토와 준비를 완료하세요.`
      ],
      love: [
        `2월의 애정운은 깊이와 이해를 강조합니다. ${userData.name}님은 상대방을 더욱 깊이 있게 이해하고, 진정한 소통을 나누는 것이 중요한 시기입니다.`,
        `2월의 애정 운세는 관계의 성숙을 나타냅니다. 표면적인 만남에서 벗어나 의미 있는 대화를 나누세요.`
      ],
      health: [
        `2월의 건강운은 조심이 필요합니다. ${userData.name}님은 겨울 마지막 달로 누적된 피로를 느낄 수 있으므로, 충분한 휴식을 취하세요.`,
        `2월의 건강 운세는 회복의 시기입니다. 겨울 피로를 풀고 봄을 맞이할 준비를 하세요.`
      ],
      relationships: [
        `2월의 대인운은 관계의 깊이가 강조되는 시기입니다. ${userData.name}님은 표면적인 만남보다는 의미 있는 인간관계에 집중해야 합니다.`,
        `2월의 대인 운세는 신뢰 구축의 시기입니다. 진심 어린 태도로 주변을 대하세요.`
      ]
    },
    3: {
      overall: [
        `3월 ${userData.name}님의 운세는 봄의 활력과 함께 변화와 성장의 기운을 맞이합니다. 그동안의 준비가 이제 행동으로 옮겨질 시기이며, 새로운 기회들이 자연스럽게 나타날 것입니다. 사주에 보이는 성장의 기운을 적극적으로 활용하세요.`,
        `3월은 ${userData.name}님에게 도약과 성장의 달이 됩니다. 사주의 발전 기운이 강하게 작용하며, 새로운 프로젝트나 계획의 시작에 최적의 시기입니다.`
      ],
      wealth: [
        `3월의 재물운은 새로운 기회를 보여줍니다. ${userData.name}님은 새로운 수입원이 나타날 수 있으며, 투자 결정도 좋은 시기입니다. 사주의 활동적 기운을 활용하여 적극적으로 움직여보세요.`,
        `3월의 재물 운세는 성장의 시기입니다. 새로운 수익 기회를 포착하고 신중하게 검토 후 실행하세요.`
      ],
      business: [
        `3월의 사업운은 본격적인 추진의 달입니다. ${userData.name}님은 2월까지의 준비를 바탕으로 새로운 프로젝트를 시작할 수 있으며, 사주의 성장 기운이 모든 사업을 뒷받침할 것입니다.`,
        `3월의 사업 운세는 시작과 확장의 시기입니다. 준비된 계획을 이제 실행에 옮기기에 최적의 때입니다.`
      ],
      love: [
        `3월의 애정운은 새로운 시작과 발전을 나타냅니다. ${userData.name}님의 관계가 한 단계 발전할 수 있으며, 새로운 만남도 기대할 수 있습니다.`,
        `3월의 애정 운세는 설렘의 시기입니다. 새로운 감정의 변화와 관계의 발전을 경험하게 될 것입니다.`
      ],
      health: [
        `3월의 건강운은 양호합니다. ${userData.name}님은 봄의 활동적 분위기 속에서 규칙적인 운동을 시작하기 좋은 시기입니다. 겨울 피로도 완전히 회복될 것입니다.`,
        `3월의 건강 운세는 회복과 활력입니다. 신체와 정신이 봄의 활동을 위해 최적의 상태로 회복될 것입니다.`
      ],
      relationships: [
        `3월의 대인운은 확대와 심화의 시기입니다. ${userData.name}님은 새로운 사람을 만날 기회가 많으며, 기존 관계도 더욱 가까워질 것입니다.`,
        `3월의 대인 운세는 만남과 연결의 시기입니다. 봄의 활력 속에서 자연스러운 인간관계 확대가 일어날 것입니다.`
      ]
    },
    4: {
      overall: [
        `4월 ${userData.name}님의 운세는 안정과 성장이 동시에 나타나는 시기입니다. 3월의 추진력이 눈에 띄는 성과로 나타나기 시작하며, 사주의 발전 기운이 계속될 것입니다. 이 성과에 안주하지 말고 더욱 높은 목표를 향해 나아가세요.`,
        `4월은 ${userData.name}님의 노력이 결실을 맺기 시작하는 달입니다. 사주에 나타나는 성숙한 기운이 안정적인 성장을 지원할 것이며, 중반기의 좋은 평가를 받을 가능성이 높습니다.`
      ],
      wealth: [
        `4월의 재물운은 성장을 나타냅니다. ${userData.name}님의 노력이 본격적으로 수익으로 변환되기 시작하며, 자산이 눈에 띄게 증가할 것입니다.`,
        `4월의 재물 운세는 안정적 성장입니다. 지난 노력이 재정적 보상으로 돌아오는 시기입니다.`
      ],
      business: [
        `4월의 사업운은 성과 실현의 달입니다. ${userData.name}님의 사업이 좋은 결과를 보이기 시작할 것이며, 신규 거래도 증가할 가능성이 높습니다.`,
        `4월의 사업 운세는 가시적 성과의 시기입니다. 3월부터 추진한 프로젝트의 성과가 본격화될 것입니다.`
      ],
      love: [
        `4월의 애정운은 안정과 깊이를 더합니다. ${userData.name}님의 관계가 더욱 견고해지며, 새로운 단계로 발전할 수 있습니다.`,
        `4월의 애정 운세는 관계의 안정화입니다. 감정이 더욱 깊어지고 신뢰가 강해질 것입니다.`
      ],
      health: [
        `4월의 건강운은 최적입니다. ${userData.name}님의 신체가 가장 건강한 상태를 유지할 것이며, 봄의 좋은 날씨 속에서 활동적인 생활이 가능합니다.`,
        `4월의 건강 운세는 최고조입니다. 신체 능력이 최고 수준에 달할 것입니다.`
      ],
      relationships: [
        `4월의 대인운은 신뢰와 평판의 시기입니다. ${userData.name}님에 대한 주변의 평가가 높아지며, 중요한 인맥도 형성될 것입니다.`,
        `4월의 대인 운세는 신뢰 강화의 시기입니다. 지난 노력이 인정받게 될 것입니다.`
      ]
    },
    5: {
      overall: [
        `5월 ${userData.name}님의 운세는 활동과 성취의 최고 기운을 경험합니다. 사주의 강한 기운이 모든 일에서 좋은 결과를 가져다주는 시기이며, 이 달의 성과가 연중 최고조를 이룰 것입니다. 적극적이고 대담하게 행동하되, 자만심은 경계하세요.`,
        `5월은 ${userData.name}님이 최고의 역량을 발휘할 수 있는 달입니다. 사주에 나타나는 강력한 에너지가 모든 도전을 성공으로 이끌 것이며, 중요한 결정을 내리기에 최적의 시기입니다.`
      ],
      wealth: [
        `5월의 재물운은 최고조입니다. ${userData.name}님은 모든 사업과 투자에서 좋은 수익을 기대할 수 있으며, 예상 이상의 소득을 얻을 수 있습니다.`,
        `5월의 재물 운세는 풍요의 시기입니다. 재정이 최고 수준에 달할 것이며, 신중한 관리로 이를 유지해야 합니다.`
      ],
      business: [
        `5월의 사업운은 정점에 달합니다. ${userData.name}님의 모든 프로젝트가 성공적으로 진행되며, 새로운 거래도 많이 체결될 것입니다.`,
        `5월의 사업 운세는 최고 성과의 시기입니다. 사주의 최강 기운이 모든 사업을 뒷받침할 것입니다.`
      ],
      love: [
        `5월의 애정운은 열정과 강렬함을 나타냅니다. ${userData.name}님의 감정이 가장 순수하고 강렬한 시기이며, 중요한 감정 표현이 좋은 결과를 낳을 것입니다.`,
        `5월의 애정 운세는 감정의 절정입니다. 상대방과의 관계가 가장 깊고 의미 있는 형태로 발전할 것입니다.`
      ],
      health: [
        `5월의 건강운은 최고입니다. ${userData.name}님의 신체 에너지가 최고조이며, 모든 활동에서 최고의 성과를 발휘할 수 있습니다.`,
        `5월의 건강 운세는 체력의 절정입니다. 신체 능력이 최고 수준을 유지할 것입니다.`
      ],
      relationships: [
        `5월의 대인운은 영향력의 정점입니다. ${userData.name}님의 매력이 최고에 달하며, 모든 만남에서 좋은 인상을 남길 것입니다.`,
        `5월의 대인 운세는 카리스마의 시기입니다. 당신의 영향력이 최고 수준에 달할 것입니다.`
      ]
    },
    6: {
      overall: [
        `6월 ${userData.name}님의 운세는 정산과 조정의 시기를 맞이합니다. 상반기의 성과를 점검하고, 하반기를 위해 계획을 조정하는 시간이 필요합니다. 사주의 안정적 기운이 이 조정 과정을 지원할 것입니다.`,
        `6월은 ${userData.name}님이 반년을 평가하고 새로운 준비를 하는 중요한 달입니다. 현재까지의 성과에 만족하되, 개선할 점도 명확히 하세요.`
      ],
      wealth: [
        `6월의 재물운은 점검과 정리의 시기입니다. ${userData.name}님은 상반기의 재정을 정리하고, 하반기를 위한 재정 계획을 다시 수립해야 합니다.`,
        `6월의 재물 운세는 안정 유지의 시기입니다. 지나친 지출을 줄이고 신중한 관리에 집중하세요.`
      ],
      business: [
        `6월의 사업운은 평가와 조정의 달입니다. ${userData.name}님은 상반기 사업을 검토하고 하반기 전략을 수정해야 합니다.`,
        `6월의 사업 운세는 정리의 시기입니다. 현재의 문제점을 파악하고 개선 방안을 마련하세요.`
      ],
      love: [
        `6월의 애정운은 성찰의 시기입니다. ${userData.name}님은 지난 관계를 되돌아보고 앞으로의 방향을 생각해봐야 합니다.`,
        `6월의 애정 운세는 관계 점검의 시기입니다. 기존 관계를 재평가하고 개선할 필요가 있을 수 있습니다.`
      ],
      health: [
        `6월의 건강운은 조심이 필요합니다. ${userData.name}님은 여름으로 접어들면서 무더위로 인한 피로가 누적될 수 있으니, 충분한 휴식을 취하세요.`,
        `6월의 건강 운세는 주의의 시기입니다. 정기적인 건강 검진과 충분한 휴식이 필요합니다.`
      ],
      relationships: [
        `6월의 대인운은 정리와 심화의 시기입니다. ${userData.name}님은 인간관계를 점검하고 중요한 관계를 강화해야 합니다.`,
        `6월의 대인 운세는 관계 정제의 시기입니다. 진정한 친구와 표면적 관계를 구분하세요.`
      ]
    },
    7: {
      overall: [
        `7월 ${userData.name}님의 운세는 안정과 휴식의 시기입니다. 상반기의 열정적인 활동으로 지친 신체와 정신을 회복하는 시간이 필요합니다. 사주의 안정적 기운이 현재 상황을 유지시켜 줄 것입니다.`,
        `7월은 ${userData.name}님에게 회복과 재충전의 달입니다. 너무 많은 것을 바라기보다는 현재에 만족하고, 에너지를 충전하세요.`
      ],
      wealth: [
        `7월의 재물운은 안정적입니다. ${userData.name}님은 큰 변화 없이 현재 상태가 유지될 것이며, 새로운 투자보다는 현재 자산 관리에 집중해야 합니다.`,
        `7월의 재물 운세는 유지의 시기입니다. 안정적 관리로 자산을 지키세요.`
      ],
      business: [
        `7월의 사업운은 안정적 운영이 중요합니다. ${userData.name}님은 새로운 프로젝트보다는 현재 사업의 내실을 다지는 데 집중해야 합니다.`,
        `7월의 사업 운세는 유지의 시기입니다. 기존 사업을 안정적으로 운영하세요.`
      ],
      love: [
        `7월의 애정운은 평온함을 나타냅니다. ${userData.name}님의 관계가 안정적으로 유지될 것이며, 새로운 자극보다는 현재 관계를 소중히 여기는 것이 중요합니다.`,
        `7월의 애정 운세는 안정과 편안의 시기입니다. 관계의 진정한 편안함을 느낄 것입니다.`
      ],
      health: [
        `7월의 건강운은 주의가 필요합니다. ${userData.name}님은 여름 무더위로 인한 피로가 최고조일 수 있으니, 충분한 수분 섭취와 휴식을 취하세요.`,
        `7월의 건강 운세는 보양의 시기입니다. 여름 보양식과 충분한 휴식이 필요합니다.`
      ],
      relationships: [
        `7월의 대인운은 관계 유지의 시기입니다. ${userData.name}님은 새로운 만남보다는 기존의 좋은 관계를 더욱 깊게 하고, 여유롭게 사람들을 만나야 합니다.`,
        `7월의 대인 운세는 유지와 심화의 시기입니다. 소중한 사람들과의 시간을 가지세요.`
      ]
    },
    8: {
      overall: [
        `8월 ${userData.name}님의 운세는 새로운 시작의 기운을 맞이합니다. 7월의 휴식이 끝나고, 하반기를 위한 새로운 에너지가 솟아오릅니다. 사주의 활동적 기운이 다시 살아날 것이며, 8월부터는 새로운 도전과 기회를 준비할 수 있습니다.`,
        `8월은 ${userData.name}님의 후반기가 시작되는 달입니다. 상반기의 성과를 토대로 더욱 큰 목표를 향해 나아갈 준비를 하세요.`
      ],
      wealth: [
        `8월의 재물운은 새로운 기회를 보여줍니다. ${userData.name}님은 하반기를 위한 새로운 수입원이 나타날 수 있으며, 투자 결정도 좋은 시기입니다.`,
        `8월의 재물 운세는 기회의 시기입니다. 새로운 수익 창출 방안을 모색하세요.`
      ],
      business: [
        `8월의 사업운은 하반기 사업 추진의 시작입니다. ${userData.name}님은 새로운 프로젝트나 시장 확장을 계획할 수 있으며, 상반기와는 다른 전략을 시도해도 좋습니다.`,
        `8월의 사업 운세는 도약의 시기입니다. 새로운 도전을 시작하기에 최적의 때입니다.`
      ],
      love: [
        `8월의 애정운은 새로운 전개를 암시합니다. ${userData.name}님의 관계에 새로운 활력이 생길 수 있으며, 새로운 만남도 기대할 수 있습니다.`,
        `8월의 애정 운세는 변화와 발전의 시기입니다. 새로운 감정의 경험이 있을 수 있습니다.`
      ],
      health: [
        `8월의 건강운은 회복의 시기입니다. ${userData.name}님의 여름 피로가 회복되기 시작하며, 신체와 정신이 모두 활력을 되찾을 것입니다.`,
        `8월의 건강 운세는 회복입니다. 피로 회복과 체력 재충전의 시기입니다.`
      ],
      relationships: [
        `8월의 대인운은 새로운 인맥 형성의 달입니다. ${userData.name}님은 여름휴가를 이용하여 새로운 사람을 만날 기회가 많을 것이며, 이들이 의미 있는 인연이 될 수 있습니다.`,
        `8월의 대인 운세는 만남과 연결의 시기입니다. 새로운 인맥을 형성할 좋은 기회입니다.`
      ]
    },
    9: {
      overall: [
        `9월 ${userData.name}님의 운세는 성숙과 깊이의 시기를 경험합니다. 사주의 침착하고 관찰적인 기운이 활성화되어, 지금까지의 경험을 바탕으로 현명한 판단을 내릴 수 있는 시기입니다. 가을의 변화에 맞춰 마음과 계획을 정리하세요.`,
        `9월은 ${userData.name}님이 깊은 사고와 현명한 판단을 하는 달입니다. 사주에 나타나는 성숙한 기운이 모든 결정을 좋은 방향으로 이끌 것입니다.`
      ],
      wealth: [
        `9월의 재물운은 신중함을 요구합니다. ${userData.name}님은 새로운 투자 결정을 신중하게 검토해야 하며, 장기적 자산 형성에 집중해야 합니다.`,
        `9월의 재물 운세는 신중함의 시기입니다. 성급한 결정보다는 현명한 검토를 하세요.`
      ],
      business: [
        `9월의 사업운은 방향 재정의의 시기입니다. ${userData.name}님은 하반기를 맞이하여 연말까지의 목표를 명확히 하고, 필요한 조정을 해야 합니다.`,
        `9월의 사업 운세는 계획 재설정의 시기입니다. 현명한 경영 판단이 중요합니다.`
      ],
      love: [
        `9월의 애정운은 깊이와 이해를 나타냅니다. ${userData.name}님은 상대방을 더욱 깊이 있게 이해하게 되는 시간이 되며, 관계가 성숙해질 것입니다.`,
        `9월의 애정 운세는 성숙과 이해의 시기입니다. 관계의 진정한 의미를 깨닫게 될 것입니다.`
      ],
      health: [
        `9월의 건강운은 좋습니다. ${userData.name}님은 가을로 접어들면서 신체가 활력을 되찾으며, 규칙적인 운동을 시작하기 좋은 시기입니다.`,
        `9월의 건강 운세는 안정입니다. 신체와 정신이 모두 건강한 상태를 유지할 것입니다.`
      ],
      relationships: [
        `9월의 대인운은 관계의 깊이가 강조되는 시기입니다. ${userData.name}님은 표면적인 만남보다는 의미 있는 관계 형성에 집중해야 합니다.`,
        `9월의 대인 운세는 깊이의 시기입니다. 진정한 친구들과의 관계가 더욱 깊어질 것입니다.`
      ]
    },
    10: {
      overall: [
        `10월 ${userData.name}님의 운세는 수확과 결실의 시기를 맞이합니다. 한 해 동안의 노력이 눈에 띄는 성과로 나타나기 시작하며, 사주의 풍요로운 기운이 모든 일에서 좋은 결과를 가져다줄 것입니다. 이 성과에 감사하고, 연말을 향해 마무리 작업을 시작하세요.`,
        `10월은 ${userData.name}님의 노력이 결실을 맺는 달입니다. 사주에 나타나는 풍요로운 기운이 모든 영역에서 성공을 만들어낼 것입니다.`
      ],
      wealth: [
        `10월의 재물운은 수확의 시기입니다. ${userData.name}님의 한 해 동안의 노력이 좋은 수익으로 돌아올 것이며, 자산이 증가하는 기간이 될 것입니다.`,
        `10월의 재물 운세는 풍요입니다. 기대했던 이상의 재정 성과를 얻을 수 있습니다.`
      ],
      business: [
        `10월의 사업운은 성과 실현의 달입니다. ${userData.name}님의 한 해의 목표 달성이 가능해 보이며, 연말 수익도 기대할 수 있습니다.`,
        `10월의 사업 운세는 수확입니다. 한 해 사업의 성과가 가시화될 것입니다.`
      ],
      love: [
        `10월의 애정운은 성공을 나타냅니다. ${userData.name}님의 관계가 구체적인 형태로 발전할 수 있으며, 중요한 결정을 내리기에 좋은 시기입니다.`,
        `10월의 애정 운세는 관계의 진전입니다. 새로운 단계로의 진입이 가능한 시기입니다.`
      ],
      health: [
        `10월의 건강운은 최적입니다. ${userData.name}님의 신체가 가장 건강한 상태를 유지할 것이며, 이 시기의 건강 관리가 겨울 건강을 결정합니다.`,
        `10월의 건강 운세는 최고조입니다. 신체가 최고의 상태를 유지할 것입니다.`
      ],
      relationships: [
        `10월의 대인운은 신뢰의 결실입니다. ${userData.name}님의 한 해 동안 형성한 인맥이 의미 있는 형태로 발전할 것입니다.`,
        `10월의 대인 운세는 결실입니다. 지난 노력이 좋은 인맥으로 나타날 것입니다.`
      ]
    },
    11: {
      overall: [
        `11월 ${userData.name}님의 운세는 정리와 감사의 시기입니다. 한 해의 경험을 정리하고, 얻은 것과 배운 것에 감사하는 시간이 필요합니다. 사주의 성숙한 기운이 인생의 의미를 다시 생각하게 해줄 것입니다.`,
        `11월은 ${userData.name}님이 한 해를 마무리하는 중요한 달입니다. 성과에 감사하고 새로운 해의 계획을 시작하세요.`
      ],
      wealth: [
        `11월의 재물운은 정산의 시기입니다. ${userData.name}님은 한 해의 재정을 정리하고, 내년의 자산 관리 계획을 세워야 합니다.`,
        `11월의 재물 운세는 정리입니다. 한 해의 재정을 체계적으로 정산하세요.`
      ],
      business: [
        `11월의 사업운은 연말 정산의 달입니다. ${userData.name}님은 한 해의 사업을 평가하고, 내년 사업 계획을 수립해야 합니다.`,
        `11월의 사업 운세는 평가와 계획입니다. 성과 분석과 개선 계획을 세우세요.`
      ],
      love: [
        `11월의 애정운은 감사와 정리의 시간입니다. ${userData.name}님은 지난 감정을 되돌아보고, 앞으로의 관계를 생각해봐야 합니다.`,
        `11월의 애정 운세는 감사입니다. 상대방에게 깊은 감사를 표현하세요.`
      ],
      health: [
        `11월의 건강운은 조심이 필요합니다. ${userData.name}님은 겨울로 접어들면서 감기 등 계절질환이 늘어날 수 있으니, 예방에 신경을 써야 합니다.`,
        `11월의 건강 운세는 예방입니다. 겨울 질환 예방에 집중하세요.`
      ],
      relationships: [
        `11월의 대인운은 감사의 시기입니다. ${userData.name}님은 소중한 사람들에게 감사를 표현하고, 의미 있는 만남을 갖도록 노력해야 합니다.`,
        `11월의 대인 운세는 나눔입니다. 주변 사람들과의 감사를 나누세요.`
      ]
    },
    12: {
      overall: [
        `12월 ${userData.name}님의 운세는 완성과 준비의 시기입니다. 한 해를 마무리하면서 동시에 새해를 준비하는 중요한 달입니다. 사주의 마무리 기운이 한 해를 깔끔하게 정리해줄 것입니다.`,
        `12월은 ${userData.name}님이 한 해를 완성하고 새로운 희망으로 시작하는 달입니다. 감사와 반성의 시간을 충분히 가지세요.`
      ],
      wealth: [
        `12월의 재물운은 마무리와 준비의 시기입니다. ${userData.name}님은 한 해의 재정을 최종 정리하고, 내년 재정 계획을 확정해야 합니다.`,
        `12월의 재물 운세는 정산과 준비입니다. 연말 정산을 체계적으로 하세요.`
      ],
      business: [
        `12월의 사업운은 결산과 새해 준비의 달입니다. ${userData.name}님은 한 해 사업의 최종 정리를 하고, 내년의 사업 계획을 수립해야 합니다.`,
        `12월의 사업 운세는 완성과 계획입니다. 한 해를 의미 있게 마무리하세요.`
      ],
      love: [
        `12월의 애정운은 완성의 시간입니다. ${userData.name}님은 한 해 동안의 관계를 돌아보고, 앞으로의 방향을 함께 정하는 시기입니다.`,
        `12월의 애정 운세는 연말의 특별함입니다. 사랑하는 사람과의 의미 있는 시간을 가지세요.`
      ],
      health: [
        `12월의 건강운은 휴식의 시기입니다. ${userData.name}님은 한 해의 피로를 풀기 위해 충분한 쉼을 가져야 하되, 겨울 질환 예방도 잊지 마세요.`,
        `12월의 건강 운세는 휴식입니다. 한 해의 피로를 풀어내세요.`
      ],
      relationships: [
        `12월의 대인운은 감사와 나눔의 시기입니다. ${userData.name}님은 한 해를 함께한 소중한 사람들에게 감사하고, 의미 있는 만남을 갖도록 노력해야 합니다.`,
        `12월의 대인 운세는 완성입니다. 한 해의 인간관계를 의미 있게 정리하세요.`
      ]
    }
  };

  const monthlyTemplatesEn: Record<number, Record<string, string[]>> = {
    1: {
      overall: [
        `January brings ${userData.name} vibrant new beginnings. As the year's first month, fresh energy positively influences all areas. Your destiny's active force provides power for executing new plans. Your January choices determine this year's course.`,
        `January opens doors of opportunity and possibility for you. Your destiny's dynamic energy supports rapid progress and positive outcomes. Embrace new beginnings without fear.`
      ],
      wealth: [
        `January's wealth fortune suggests new income opportunities. Now suits financial planning for the year. New revenue sources may appear. Thoughtful investment decisions yield good results.`,
        `This month offers foundation-setting for annual finances. Establish your asset management plan and explore year-beginning profits.`
      ],
      business: [
        `January's business fortune emphasizes planning and preparation. Clarify annual business goals and create concrete execution plans. Your destiny's active energy provides optimal conditions.`,
        `This month's business energy overflows with starting momentum. The year's direction and strategy matter most. Careful preparation determines year-round success.`
      ],
      love: [
        `January's love shows new meeting possibilities. Your charm shines now, and destiny's positive energy attracts good relationships. Existing relationships deepen with new year promises.`,
        `January's love brings excitement and novelty. New meetings are possible, and existing bonds progress. Positive destiny energy influences all romantic encounters.`
      ],
      health: [
        `January's health is optimal. Your body and mind flourish with new year energy. Maintain regular exercise and healthy habits.`,
        `This month's health brings vitality and immunity. These health assets determine year-round wellness. Prioritize prevention and care.`
      ],
      relationships: [
        `January's social fortune marks important networking time. You'll meet many people through year-beginning interactions. Important connections may emerge.`,
        `This month shows openness and curiosity in relationships. Meet many people and experience diverse connections while finding your social place.`
      ]
    },
    2: {
      overall: [
        `February brings ${userData.name} a period of careful preparation and foundation-building. January's momentum continues, but your destiny's energy gradually stabilizes, making detailed planning crucial. Thorough preparation ensures solid foundations.`,
        `February offers reflection and plan refinement. Verify January's plans and improve necessary aspects. Careful groundwork determines later success.`
      ],
      wealth: [
        `February's wealth requires careful management. Reexamine annual financial plans and reduce unnecessary expenses.`,
        `This month shows stable fortunes. Focus on protecting current assets rather than new investments.`
      ],
      business: [
        `February's business refines planning details. Make January's concepts more concrete and prepare necessary resources.`,
        `This month's business requires foundation review. Complete thorough preparation before major initiatives.`
      ],
      love: [
        `February's love emphasizes depth and understanding. Understand your partner more deeply and share genuine dialogue.`,
        `This month shows relationship maturation. Move from surface meetings to meaningful conversation.`
      ],
      health: [
        `February's health requires caution. Winter's accumulated fatigue may show. Take adequate rest.`,
        `This month brings recovery period. Release winter fatigue and prepare for spring.`
      ],
      relationships: [
        `February's social fortune emphasizes relationship depth. Focus on meaningful human connections rather than surface meetings.`,
        `This month shows trust-building period. Treat others with sincere attitudes.`
      ]
    },
    3: {
      overall: [
        `March brings spring's vitality and growth energy to ${userData.name}. Prior preparation now transitions to action. New opportunities naturally appear. Your destiny's growth energy strongly supports positive momentum.`,
        `March becomes your leap and growth month. Your destiny's advancement energy works powerfully. New projects and plan starts suit this time perfectly.`
      ],
      wealth: [
        `March's wealth shows new opportunities. New revenue sources may appear and investment timing looks favorable. Use destiny's active energy to move boldly.`,
        `This month marks growth period. Seize new profit opportunities and thoughtfully implement them.`
      ],
      business: [
        `March's business begins serious execution. Launch new projects based on February's foundation. Your destiny's growth energy supports all ventures.`,
        `This month shows launch and expansion timing. Execute prepared plans now—conditions are ideal.`
      ],
      love: [
        `March's love brings new beginnings and development. Your relationship progresses a level higher. New meetings are possible.`,
        `This month brings thrilling period. Experience new emotional changes and relationship development.`
      ],
      health: [
        `March's health is good. Spring's active atmosphere suits starting regular exercise. Winter fatigue fully recovers.`,
        `This month brings recovery and vitality. Body and mind reach peak condition for spring.`
      ],
      relationships: [
        `March's social fortune expands and deepens. Many new meetings occur. Existing relationships grow closer.`,
        `This month shows meeting and connection period. Spring's vitality naturally expands relationships.`
      ]
    },
    4: {
      overall: [
        `April brings ${userData.name} simultaneous stability and growth. March's momentum produces visible results, and your destiny's advancement continues. Achievements appear. Don't settle—pursue higher goals.`,
        `April sees your efforts bear fruit. Your destiny's mature energy supports stable growth. Mid-year positive evaluation becomes likely.`
      ],
      wealth: [
        `April's wealth shows growth. Your effort converts to profit and assets increase noticeably.`,
        `This month brings stable growth. Past effort returns as financial reward.`
      ],
      business: [
        `April's business realizes achievements. Your business shows good results beginning. New transactions increase likely.`,
        `This month shows visible achievement period. Projects from March begin producing results.`
      ],
      love: [
        `April's love adds stability and depth. Your relationship solidifies more. Advancement to new stage becomes possible.`,
        `This month shows relationship stabilization. Emotions deepen and trust strengthens.`
      ],
      health: [
        `April's health is optimal. Your body maintains healthiest state. Spring weather enables active living.`,
        `This month peaks at maximum health. Physical capability reaches highest levels.`
      ],
      relationships: [
        `April's social fortune brings trust and reputation. Others' evaluations of you improve. Important connections form.`,
        `This month shows trust-strengthening period. Past effort gains recognition.`
      ]
    },
    5: {
      overall: [
        `May brings ${userData.name} peak action and achievement energy. Your destiny's powerful force produces excellent results across all areas. This month's achievement reaches yearly peak. Act boldly yet stay humble.`,
        `May unleashes your maximum capability. Your destiny's strong energy succeeds at all challenges. Important decisions suit this timing perfectly.`
      ],
      wealth: [
        `May's wealth reaches peak. All business and investment ventures yield excellent profits. Expect exceptional income.`,
        `This month brings abundant period. Finance reaches maximum levels requiring careful management.`
      ],
      business: [
        `May's business reaches zenith. All projects proceed successfully. Many new transactions occur.`,
        `This month shows peak achievement period. Your destiny's strongest force supports everything.`
      ],
      love: [
        `May's love shows passionate intensity. Your feelings peak in purity and strength. Important emotional expression yields good results.`,
        `This month brings emotional peak. Your relationship develops in deepest, most meaningful ways.`
      ],
      health: [
        `May's health peaks. Your physical energy maximizes. All activities achieve highest performance.`,
        `This month shows stamina peak. Physical capacity maintains maximum levels.`
      ],
      relationships: [
        `May's social fortune reaches influence peak. Your charm maximizes. All meetings create good impressions.`,
        `This month shows charisma period. Your influence reaches maximum levels.`
      ]
    },
    6: {
      overall: [
        `June brings ${userData.name} assessment and adjustment period. Evaluate first-half achievements and adjust plans for the second half. Your destiny's stable energy supports this adjustment process.`,
        `June offers important mid-year evaluation and new preparation. Assess achievements while clarifying improvements needed.`
      ],
      wealth: [
        `June's wealth requires review and organization. Organize first-half finances and reestablish second-half plans.`,
        `This month shows maintenance period. Reduce excess spending and concentrate on careful management.`
      ],
      business: [
        `June's business requires evaluation and adjustment. Review first-half work and modify second-half strategy.`,
        `This month shows organization period. Identify current problems and develop improvement strategies.`
      ],
      love: [
        `June's love brings reflection period. Reconsider past relationships and think about future direction.`,
        `This month shows relationship review period. Reassess existing bonds and identify needed improvements.`
      ],
      health: [
        `June's health requires caution. Summer approaching may accumulate fatigue. Take adequate rest.`,
        `This month shows attentive period. Regular checkups and adequate rest are necessary.`
      ],
      relationships: [
        `June's social fortune emphasizes organization and deepening. Review relationships and strengthen important ones.`,
        `This month shows relationship refinement period. Distinguish true friends from surface relationships.`
      ]
    },
    7: {
      overall: [
        `July brings ${userData.name} stability and rest. First-half passionate activity fatigues body and mind, requiring recovery time. Your destiny's stable energy maintains current situations.`,
        `July offers recovery and recharging. Wish for fewer things—be satisfied now and recharge energy.`
      ],
      wealth: [
        `July's wealth is stable. Expect no major changes. New investment should wait—focus on managing current assets.`,
        `This month shows maintenance period. Guard assets through careful management.`
      ],
      business: [
        `July's business requires stable operation. Prioritize current business rather than new projects.`,
        `This month shows maintenance period. Operate existing business steadily.`
      ],
      love: [
        `July's love brings peace. Your relationship maintains stability. Cherish existing bonds more than new excitement.`,
        `This month shows stability and comfort period. Feel relationship's genuine peace.`
      ],
      health: [
        `July's health requires caution. Summer heat fatigue peaks. Adequate hydration and rest matter most.`,
        `This month shows nourishment period. Summer health food and adequate rest are needed.`
      ],
      relationships: [
        `July's social fortune emphasizes maintenance. Focus on deepening existing good relationships, not new meetings. Enjoy leisurely people time.`,
        `This month shows maintenance and deepening period. Spend time with loved ones.`
      ]
    },
    8: {
      overall: [
        `August brings ${userData.name} new beginning energy. July's rest ends, and second-half fresh energy rises. Your destiny's active force reawakens. Prepare new challenges and opportunities from August.`,
        `August launches your second-half beginning. Build second-half plans on first-half achievements. Prepare for bigger goals.`
      ],
      wealth: [
        `August's wealth shows new opportunities. New revenue sources may appear. Investment timing looks favorable.`,
        `This month shows opportunity period. Explore new profit creation methods.`
      ],
      business: [
        `August's business begins second-half initiatives. Plan new projects or market expansion. Try different strategies than first half.`,
        `This month shows leap period. Now suits starting new challenges optimally.`
      ],
      love: [
        `August's love brings new developments. Your relationship gains new vitality. New meetings become possible.`,
        `This month shows change and development period. Experience new emotional encounters.`
      ],
      health: [
        `August's health brings recovery. Summer fatigue begins improving. Body and mind regain vitality.`,
        `This month shows recovery and recharging period. Physical recharging and energy restoration occur.`
      ],
      relationships: [
        `August's social fortune marks new networking. Use summer vacation meeting many people. Meaningful connections may develop.`,
        `This month shows meeting and connection period. Perfect opportunity for new networking.`
      ]
    },
    9: {
      overall: [
        `September brings ${userData.name} maturity and depth. Your destiny's observant and thoughtful energy activates. Build wise judgment on accumulated experience. Adjust mind and plans toward autumn change.`,
        `September brings deep thinking and wise judgment timing. Your destiny's mature energy guides all decisions well.`
      ],
      wealth: [
        `September's wealth requires careful thought. Thoroughly consider new investment decisions. Focus on long-term asset building.`,
        `This month shows thoughtfulness period. Avoid hasty choices—make wise considerations.`
      ],
      business: [
        `September's business redefines direction. Face year-end with clear goals and necessary adjustments.`,
        `This month shows plan-resetting period. Wise business judgment matters most.`
      ],
      love: [
        `September's love shows depth and understanding. Understand your partner more deeply. Relationships mature.`,
        `This month shows maturity and understanding period. Grasp relationship's true meaning.`
      ],
      health: [
        `September's health is good. Autumn arrival brings body vitality. Regular exercise suits this period well.`,
        `This month shows stability period. Body and mind maintain healthy balance.`
      ],
      relationships: [
        `September's social fortune emphasizes relationship depth. Focus on meaningful connections rather than surface meetings.`,
        `This month shows deepening period. True friendships strengthen further.`
      ]
    },
    10: {
      overall: [
        `October brings ${userData.name} harvest and fruition. Year-long effort produces visible achievement. Your destiny's abundant energy yields excellent results everywhere. Appreciate this success and begin year-end finalization.`,
        `October sees your effort bear fruit. Your destiny's abundant energy creates success everywhere.`
      ],
      wealth: [
        `October's wealth brings harvest. Year-long effort returns as excellent profits. Assets increase markedly.`,
        `This month brings abundance. Financial results exceed expectations.`
      ],
      business: [
        `October's business realizes achievements. Year's effort becomes visible success. Profit peaks. Enjoy this success and begin year-end organization.`,
        `This month shows achievement and organization period. Prepare for year-end operations.`
      ],
      love: [
        `October's love brings good fortune. Relationship development proceeds smoothly. Your bond strengthens.`,
        `This month shows harmonious and satisfactory period. Relationship connection strengthens.`
      ],
      health: [
        `October's health is excellent. Physical capability reaches strong levels. Maintain consistent care and exercise.`,
        `This month shows health strength period. Physical condition reaches strong levels.`
      ],
      relationships: [
        `October's social fortune brings achievement and appreciation. Others recognize your worth. Valuable relationships continue developing.`,
        `This month shows recognition and relationship continuation period. Important bonds strengthen.`
      ]
    },
    11: {
      overall: [
        `November brings ${userData.name} completion and reflection. Year-end approaches and evaluation period begins. Organize this year and prepare wisely for next year. Your destiny's stable energy supports these final planning steps.`,
        `November suits year-end organizing and reflection. Prepare thoughtfully for year-end. Wisely organize this year.`
      ],
      wealth: [
        `November's wealth shows organization period. Complete year-end financial accounting. Begin next year's financial plans.`,
        `This month shows organization and planning period. Prepare carefully for year transition.`
      ],
      business: [
        `November's business shows completion period. Finish year's projects and begin year-end accounting. Prepare thoroughly for next year.`,
        `This month shows completion and reorganization period. Properly conclude this year's business.`
      ],
      love: [
        `November's love brings appreciation and gratitude. Appreciate people important to you. Reflect on this year's relationships.`,
        `This month shows gratitude and reflection period. Thank important people in your life.`
      ],
      health: [
        `November's health shows stable maintenance. Winter approaches—prepare for seasonal change. Adequate nutrition and rest matter.`,
        `This month shows preparation period. Prepare healthy habits for winter season.`
      ],
      relationships: [
        `November's social fortune shows year-end organization. Reflect on year-long relationships. Thank important people.`,
        `This month shows appreciation and reflection period. Meaningfully organize year's connections.`
      ]
    },
    12: {
      overall: [
        `December brings ${userData.name} rest and year's completion. A year-long cycle closes and fulfillment completes. Your destiny's calm energy brings peaceful conclusion. Cherish gratitude and prepare for next year's new beginning.`,
        `December brings peaceful year-end and new beginnings. Appreciate year-long achievements. Prepare for next year.`
      ],
      wealth: [
        `December's wealth shows completion period. Conclude year-end accounting and year-beginning profits. Prepare for next year's finances.`,
        `This month shows completion and preparation period. Organize year-end finances and plan next year.`
      ],
      business: [
        `December's business shows year-conclusion period. Properly complete projects and begin year-end accounting. Prepare thoroughly for next year.`,
        `This month shows conclusion and preparation period. End this year's business meaningfully.`
      ],
      love: [
        `December's love brings gratitude and sharing. Appreciate people you spent year with. Plan meaningful meetings.`,
        `This month shows gratitude and completion period. Meaningfully conclude this year's relationships.`
      ],
      health: [
        `December's health brings rest period. Release year's fatigue and rest adequately. Don't forget winter illness prevention.`,
        `This month shows rest period. Release accumulated fatigue.`
      ],
      relationships: [
        `December's social fortune shows year-end gratitude. Organize relationships from year-long encounters. Thank important people.`,
        `This month shows organization and gratitude period. Meaningfully conclude this year's relationships.`
      ]
    }
  };

  const monthlyTemplatesJa: Record<number, Record<string, string[]>> = {
    1: {
      overall: [
        `1月の${userData.name}様の運勢は、新年の活力に満ちています。新しい始まりのエネルギーが全領域に良い影響を与え、四柱推命に現れる新鮮なエネルギーが新計画を実行する力を与えます。1月の選択と行動が一年の流れを決める重要な時点です。`,
        `新年最初の1月は${userData.name}様に機会と可能性の扉を開きます。四柱推命の活動的な気が強く作用し、全てのことで速い進行と良い結果が期待できます。新たな始まりを恐れず前に進んでください。`
      ],
      wealth: [
        `1月の財運は新しい収入の機会を示唆しています。${userData.name}様は今年の財務計画を立てるのに適した時期であり、四柱推命の気運から新しい収入源も現れる可能性があります。慎重な検討後に投資決定を行えば良い結果が得られるでしょう。`,
        `新年最初の月の財運は基礎構築の時期です。今年の資産管理計画を策定し、新年特需を活かした収益機会を探してください。`
      ],
      business: [
        `1月の事業運は計画と準備の月です。${userData.name}様は今年の事業目標を明確にし、具体的な実行計画を立てる必要があります。四柱推命の活動的な気が新年事業を開始するのに最適な環境を提供します。`,
        `新年最初の月の事業運は始まりのエネルギーに満ちています。今年の事業方向と戦略を決定する重要な時期であり、慎重な準備が通年の成功を決定するでしょう。`
      ],
      love: [
        `1月の愛情運は新しい出会いの可能性を示しています。${userData.name}様の魅力が輝く時期であり、四柱推命の肯定的エネルギーが良い縁を呼び寄せるでしょう。既存の関係も新年の決心で更に絆が深まるでしょう。`,
        `新年の愛情運勢は時めきと新しさの気を表しています。新しい出会いがある可能性があり、既存の関係も一段階発展する可能性が高いです。`
      ],
      health: [
        `1月の健康運は身体の活力に満ちています。${userData.name}様は新年のエネルギーで最高の健康状態を保つことができ、規則正しい生活と運動でこれを保ってください。`,
        `新年最初の月の健康運勢は良好です。心身ともに最適な状態であり、新しい健康習慣を始めるのに最適な時期です。`
      ],
      relationships: [
        `1月の対人運は新しい人間関係形成の月です。${userData.name}様は新年の挨拶を通じて多くの人に会うことになり、その中に重要な縁があるかもしれません。`,
        `新年の対人運勢は開放性と出会いの気を表しています。周辺をよく観察して良好な関係を形成すれば、生涯の貴重な人脈を得ることができます。`
      ]
    },
    2: {
      overall: [
        `2月の${userData.name}様の運勢は、慎重な準備と基礎作りの時期です。1月の活力が続きますが、四柱推命に現れる気運が徐々に安定的に変わり、詳細な計画が重要になります。急がず十分な検討を通じて基礎を堅くしてください。`,
        `2月は${userData.name}様に省察と計画精密化の時間をもたらします。1月の計画を検証し、必要な部分を改善する時期で、慎重な準備が後半期の成功を決定するでしょう。`
      ],
      wealth: [
        `2月の財運は慎重な管理を要求しています。${userData.name}様は今年の財務計画を再検討し、不必要な支出を減らすことが重要です。`,
        `2月の財運は安定的です。新しい投資よりも現在の資産の安定的な管理に集中してください。`
      ],
      business: [
        `2月の事業運は計画精密化の月です。${userData.name}様は1月の計画をより具体的に磨き上げ、必要なリソースを準備する必要があります。`,
        `2月の事業運勢は基礎点検の時期です。本格的な推進前に徹底的な検討と準備を完了してください。`
      ],
      love: [
        `2月の愛情運は深さと理解を強調しています。${userData.name}様は相手をより深く理解し、真摯なコミュニケーションを交わすことが重要な時期です。`,
        `2月の愛情運勢は関係の成熟を表しています。表面的な出会いから抜け出し、意味のある対話を交わしてください。`
      ],
      health: [
        `2月の健康運は注意が必要です。${userData.name}様は冬最後の月として蓄積された疲労を感じられる可能性があり、十分な休息を取ってください。`,
        `2月の健康運勢は回復の時期です。冬の疲労を解き、春を迎える準備をしてください。`
      ],
      relationships: [
        `2月の対人運は関係の深さが強調される時期です。${userData.name}様は表面的な出会いより意味のある人間関係に集中すべきです。`,
        `2月の対人運勢は信頼構築の時期です。心からの態度で周辺を対してください。`
      ]
    },
    3: {
      overall: [
        `3月の${userData.name}様の運勢は、春の活力とともに変化と成長の気を迎えます。これまでの準備が今や行動に移される時期であり、新しい機会が自然に現れるでしょう。四柱推命に見える成長の気を積極的に活用してください。`,
        `3月は${userData.name}様に飛躍と成長の月となります。四柱推命の発展の気が強く作用し、新しいプロジェクトや計画の開始に最適の時期です。`
      ],
      wealth: [
        `3月の財運は新しい機会を示しています。${userData.name}様に新しい収入源が現れる可能性があり、投資決定も良好な時期です。四柱推命の活動的な気を活かし、積極的に動いてみてください。`,
        `3月の財運は成長の時期です。新しい収益機会をつかみ、慎重に検討後に実行してください。`
      ],
      business: [
        `3月の事業運は本格的な推進の月です。${userData.name}様は2月までの準備に基づき、新しいプロジェクトを始めることができ、四柱推命の成長の気が全ての事業を後押しするでしょう。`,
        `3月の事業運勢は開始と拡張の時期です。準備された計画を今や実行に移すのに最適の時機です。`
      ],
      love: [
        `3月の愛情運は新しい始まりと発展を表しています。${userData.name}様の関係が一段階発展する可能性があり、新しい出会いも期待できます。`,
        `3月の愛情運勢は時めきの時期です。新しい感情の変化と関係の発展を経験するでしょう。`
      ],
      health: [
        `3月の健康運は良好です。${userData.name}様は春の活動的な雰囲気の中で規則的な運動を始めるのに良好な時期です。冬の疲労も完全に回復するでしょう。`,
        `3月の健康運勢は回復と活力です。心身ともに春の活動のために最適な状態に回復するでしょう。`
      ],
      relationships: [
        `3月の対人運は拡大と深化の時期です。${userData.name}様は新しい人に会う機会が多く、既存の関係も更に親密になるでしょう。`,
        `3月の対人運勢は出会いと連結の時期です。春の活力の中で自然な人間関係の拡大が起こるでしょう。`
      ]
    },
    4: {
      overall: [
        `4月の${userData.name}様の運勢は、安定と成長が同時に現れる時期です。3月の推進力が目に見える成果として現れ始め、四柱推命の発展の気が続くでしょう。この成果に甘えず、より高い目標に向かって進んでください。`,
        `4月は${userData.name}様の努力が実を結び始める月です。四柱推命に現れる成熟した気が安定的な成長を支援し、中盤の高い評価を受ける可能性が高いです。`
      ],
      wealth: [
        `4月の財運は成長を表しています。${userData.name}様の努力が本格的に収益に変わり始め、資産が目に見えて増加するでしょう。`,
        `4月の財運は安定的な成長です。これまでの努力が財務的な報酬として返ってくる時期です。`
      ],
      business: [
        `4月の事業運は成果実現の月です。${userData.name}様の事業が良好な結果を示し始め、新規取引も増加する可能性が高いです。`,
        `4月の事業運勢は具体的な成果の時期です。3月から推進したプロジェクトの成果が本格化するでしょう。`
      ],
      love: [
        `4月の愛情運は安定と深さを加えています。${userData.name}様の関係がより堅固になり、新しい段階への発展が可能です。`,
        `4月の愛情運勢は関係の安定化です。感情がより深まり、信頼が強くなるでしょう。`
      ],
      health: [
        `4月の健康運は最適です。${userData.name}様の身体は最も健康な状態を保つことができ、春の良い天気の中で活動的な生活が可能です。`,
        `4月の健康運勢は最高調です。身体能力が最高レベルに達するでしょう。`
      ],
      relationships: [
        `4月の対人運は信頼と評判の時期です。${userData.name}様に対する周辺の評価が高まり、重要な人脈も形成されるでしょう。`,
        `4月の対人運勢は信頼強化の時期です。これまでの努力が認められるでしょう。`
      ]
    },
    5: {
      overall: [
        `5月の${userData.name}様の運勢は、活動と達成の最高の気を経験しています。四柱推命の強い気が全てのことで良好な結果をもたらす時期であり、この月の成果が通年最高潮に達するでしょう。積極的で大胆に行動しますが、自信過剰は警戒してください。`,
        `5月は${userData.name}様が最高の役量を発揮できる月です。四柱推命に現れる強力なエネルギーが全ての挑戦を成功に導き、重要な決定を下すのに最適の時期です。`
      ],
      wealth: [
        `5月の財運は最高潮です。${userData.name}様は全ての事業と投資で良好な収益が期待でき、予想以上の所得を得ることができます。`,
        `5月の財運は豊かさの時期です。財政が最高レベルに達し、慎重な管理でこれを維持すべきです。`
      ],
      business: [
        `5月の事業運は頂点に達しています。${userData.name}様の全てのプロジェクトが成功裏に進行し、新しい契約も多く締結されるでしょう。`,
        `5月の事業運勢は最高成果の時期です。四柱推命の最強の気が全ての事業を後押しするでしょう。`
      ],
      love: [
        `5月の愛情運は情熱と熱烈さを表しています。${userData.name}様の感情が最も純粋で熱烈な時期であり、重要な感情表現が良好な結果をもたらすでしょう。`,
        `5月の愛情運勢は感情の絶頂です。相手との関係が最も深く意味のある形に発展するでしょう。`
      ],
      health: [
        `5月の健康運は最高です。${userData.name}様の身体エネルギーが最高潮であり、全ての活動で最高の成果を発揮できます。`,
        `5月の健康運勢は体力の絶頂です。身体能力が最高レベルを維持するでしょう。`
      ],
      relationships: [
        `5月の対人運は影響力の頂点です。${userData.name}様の魅力が最高に達し、全ての出会いで良い印象を残すでしょう。`,
        `5月の対人運勢はカリスマの時期です。あなたの影響力が最高レベルに達するでしょう。`
      ]
    },
    6: {
      overall: [
        `6月の${userData.name}様の運勢は、決算と調整の時期を迎えています。上半期の成果を点検し、下半期のために計画を調整する時間が必要です。四柱推命の安定的な気がこの調整過程を支援するでしょう。`,
        `6月は${userData.name}様が半年を評価し、新しい準備をする重要な月です。これまでの成果に満足しますが、改善点も明確にしてください。`
      ],
      wealth: [
        `6月の財運は点検と整理の時期です。${userData.name}様は上半期の財政を整理し、下半期のための財務計画を立て直す必要があります。`,
        `6月の財運は安定維持の時期です。過度な支出を減らし、慎重な管理に集中してください。`
      ],
      business: [
        `6月の事業運は評価と調整の月です。${userData.name}様は上半期の事業を検討し、下半期の戦略を修正する必要があります。`,
        `6月の事業運勢は整理の時期です。現在の問題点を認識し、改善方案を準備してください。`
      ],
      love: [
        `6月の愛情運は省察の時期です。${userData.name}様はこれまでの関係を振り返り、今後の方向を考える必要があります。`,
        `6月の愛情運勢は関係点検の時期です。既存の関係を再評価し、改善の必要があるかもしれません。`
      ],
      health: [
        `6月の健康運は注意が必要です。${userData.name}様は夏へ向けて無理の疲労が蓄積される可能性があり、十分な休息を取ってください。`,
        `6月の健康運勢は注意の時期です。定期的な健康診断と十分な休息が必要です。`
      ],
      relationships: [
        `6月の対人運は整理と深化の時期です。${userData.name}様は人間関係を点検し、重要な関係を強化する必要があります。`,
        `6月の対人運勢は関係精製の時期です。真の友人と表面的な関係を区別してください。`
      ]
    },
    7: {
      overall: [
        `7月の${userData.name}様の運勢は、安定と休息の時期です。上半期の熱心な活動で疲れた身体と精神を回復させる時間が必要です。四柱推命の安定的な気が現在の状況を維持させるでしょう。`,
        `7月は${userData.name}様に回復と再充電の月です。多くのことを望むより現在に満足し、エネルギーを充電してください。`
      ],
      wealth: [
        `7月の財運は安定的です。${userData.name}様は大きな変化なく現在の状態が維持され、新しい投資より現在の資産管理に集中すべきです。`,
        `7月の財運は維持の時期です。安定的な管理で資産を守ってください。`
      ],
      business: [
        `7月の事業運は安定的な運営が重要です。${userData.name}様は新しいプロジェクトより現在の事業の内実を磨くことに集中すべきです。`,
        `7月の事業運勢は維持の時期です。既存の事業を安定的に運営してください。`
      ],
      love: [
        `7月の愛情運は平穏さを表しています。${userData.name}様の関係が安定的に維持され、新しい刺激より現在の関係を大切にすることが重要です。`,
        `7月の愛情運勢は安定と快適の時期です。関係の真の快適さを感じるでしょう。`
      ],
      health: [
        `7月の健康運は注意が必要です。${userData.name}様は夏の暑さによる疲労が最高潮に達する可能性があり、十分な水分補給と休息を取ってください。`,
        `7月の健康運勢は保養の時期です。夏の保養食と十分な休息が必要です。`
      ],
      relationships: [
        `7月の対人運は関係維持の時期です。${userData.name}様は新しい出会いより既存の良好な関係をより深く、ゆったりと人に会うべきです。`,
        `7月の対人運勢は維持と深化の時期です。大切な人たちとの時間を過ごしてください。`
      ]
    },
    8: {
      overall: [
        `8月の${userData.name}様の運勢は、新しい始まりのエネルギーをもたらしています。7月の休息が終わり、下半期の新しいエネルギーが上昇しています。四柱推命の活動的な力が再び目覚めます。8月から新しい挑戦と機会に備えてください。`,
        `8月は${userData.name}様の下半期の新たな始まりです。上半期の成果に基づき下半期の計画を立ててください。より大きな目標に向けて準備しましょう。`
      ],
      wealth: [
        `8月の財運は新しい機会を示しています。新しい収入源が現れる可能性があります。投資のタイミングも良好です。`,
        `8月の財運は機会の時期です。新しい利益創造方法を探ってください。`
      ],
      business: [
        `8月の事業運は下半期の新規事業開始です。新しいプロジェクトや市場拡張を計画してください。上半期と異なる戦略を試してください。`,
        `8月の事業運勢は飛躍の時期です。新しい挑戦の開始に最適な時機です。`
      ],
      love: [
        `8月の愛情運は新しい展開をもたらしています。${userData.name}様の関係に新しい活力が生まれます。新しい出会いも可能です。`,
        `8月の愛情運勢は変化と発展の時期です。新しい感情の出会いを経験するでしょう。`
      ],
      health: [
        `8月の健康運は回復をもたらしています。夏の疲労が改善し始めます。心身ともに活力が戻ります。`,
        `8月の健康運勢は回復と再充電の時期です。身体の回復とエネルギー復元が起こります。`
      ],
      relationships: [
        `8月の対人運は新しいネットワークの形成を示しています。夏休暇を使い多くの人に会ってください。意味のある連絡が発展する可能性があります。`,
        `8月の対人運勢は出会いと連結の時期です。新しいネットワークに最適な機会です。`
      ]
    },
    9: {
      overall: [
        `9月の${userData.name}様の運勢は、成熟と深さをもたらしています。四柱推命の観察的で思慮深いエネルギーが活性化します。蓄積された経験に基づき賢い判断を構築してください。秋への変化に向かい心と計画を調整してください。`,
        `9月は${userData.name}様に深い思考と賢い判断の時期です。四柱推命の成熟したエネルギーが全ての決定を良く導きます。`
      ],
      wealth: [
        `9月の財運は慎重な思考を要求しています。新しい投資決定を十分に検討してください。長期的な資産構築に焦点を当ててください。`,
        `9月の財運は思慮の時期です。性急な選択を避け、賢く検討してください。`
      ],
      business: [
        `9月の事業運は方向再定義です。年末に向け明確な目標と必要な調整に直面してください。`,
        `9月の事業運勢は計画リセットの時期です。事業判断が最も重要です。`
      ],
      love: [
        `9月の愛情運は深さと理解を示しています。相手をより深く理解してください。関係は成熟します。`,
        `9月の愛情運勢は成熟と理解の時期です。関係の真の意味を把握してください。`
      ],
      health: [
        `9月の健康運は良好です。秋の到来が身体の活力をもたらします。定期的な運動がこの時期に適しています。`,
        `9月の健康運勢は安定の時期です。心身ともに健康的なバランスを保つでしょう。`
      ],
      relationships: [
        `9月の対人運は関係の深さを強調しています。表面的な出会いより意味のある連絡に焦点を当ててください。`,
        `9月の対人運勢は深化の時期です。真の友情がさらに強まるでしょう。`
      ]
    },
    10: {
      overall: [
        `10月の${userData.name}様の運勢は、収穫と成就をもたらしています。年間にわたる努力が目に見える成果を生み出しています。四柱推命の豊かなエネルギーが全てのことで優れた成果をもたらします。この成功に感謝し年末の最終化を始めてください。`,
        `10月は${userData.name}様の努力が実を結び始める月です。四柱推命の豊かなエネルギーが全てで成功を作ります。`
      ],
      wealth: [
        `10月の財運は収穫をもたらしています。年間にわたる努力が優れた利益として返ってきます。資産が著しく増加します。`,
        `10月の財運は豊かさの時期です。財務成果が期待を超えます。`
      ],
      business: [
        `10月の事業運は成就を実現しています。1年の努力が目に見える成功になります。利益が最高潮です。この成功に感謝し年末の整理を始めてください。`,
        `10月の事業運勢は成就と整理の時期です。年末業務に向けて準備してください。`
      ],
      love: [
        `10月の愛情運は幸運をもたらしています。関係の発展は順調に進みます。絆が強まります。`,
        `10月の愛情運勢は調和と満足の時期です。関係の連結が強まります。`
      ],
      health: [
        `10月の健康運は優れています。身体能力が強いレベルに達しています。継続的なケアと運動を維持してください。`,
        `10月の健康運勢は健康力の時期です。身体状態が強いレベルに達するでしょう。`
      ],
      relationships: [
        `10月の対人運は成就と感謝をもたらしています。他者があなたの価値を認めます。貴重な人脈が継続して発展します。`,
        `10月の対人運勢は認識と関係継続の時期です。重要な絆が強まります。`
      ]
    },
    11: {
      overall: [
        `11月の${userData.name}様の運勢は、完成と省察をもたらしています。年末が近づき評価期間が始まります。この1年を整理し来年に向けて賢く準備してください。四柱推命の安定的なエネルギーがこれらの最終計画ステップを支援します。`,
        `11月は${userData.name}様が年末整理と省察に適しています。年末に向け思慮深く準備してください。この1年を賢く整理してください。`
      ],
      wealth: [
        `11月の財運は整理期です。年末の財務会計を完了してください。来年の財務計画を始めてください。`,
        `11月の財運は整理と計画の時期です。年末遷移に向けて慎重に準備してください。`
      ],
      business: [
        `11月の事業運は完成期です。1年のプロジェクトを完了し年末会計を始めてください。来年に向けて十分に準備してください。`,
        `11月の事業運勢は完成と再編成の時期です。この1年の事業を意味のある形で終了してください。`
      ],
      love: [
        `11月の愛情運は感謝と感謝をもたらしています。あなたと共に過ごした重要な人に感謝してください。この1年の関係を省察してください。`,
        `11月の愛情運勢は感謝と省察の時期です。生活の重要な人に感謝してください。`
      ],
      health: [
        `11月の健康運は安定的な維持を示しています。冬が近づいており季節の変化に向け準備が必要です。適切な栄養と休息が重要です。`,
        `11月の健康運勢は準備の時期です。冬季の健康習慣に向けて準備してください。`
      ],
      relationships: [
        `11月の対人運は年末整理を示しています。1年間の関係を省察してください。重要な人に感謝してください。`,
        `11月の対人運勢は感謝と省察の時期です。この1年の連結を意味のある形で整理してください。`
      ]
    },
    12: {
      overall: [
        `12月の${userData.name}様の運勢は、休息と1年の完成をもたらしています。1年の長い周期が終わり充足が完成しています。四柱推命の静かなエネルギーが平穏な終わりをもたらします。感謝に満ち来年の新しい始まりに向け準備してください。`,
        `12月は${userData.name}様に平穏な年末と新しい始まりをもたらします。1年間の達成に感謝してください。来年に向けて準備してください。`
      ],
      wealth: [
        `12月の財運は完成期です。年末会計を終了し来年の収益を準備してください。`,
        `12月の財運は完成と準備の時期です。年末の財政を整理し来年を計画してください。`
      ],
      business: [
        `12月の事業運は年の終わり期です。プロジェクトを適切に完了し年末会計を始めてください。来年に向けて十分に準備してください。`,
        `12月の事業運勢は終了と準備の時期です。この1年の事業を意味のある形で終了してください。`
      ],
      love: [
        `12月の愛情運は感謝と共有をもたらしています。1年間を共に過ごした人に感謝してください。意味のある出会いを計画してください。`,
        `12月の愛情運勢は感謝と完成の時期です。この1年の関係を意味のある形で終了してください。`
      ],
      health: [
        `12月の健康運は休息期をもたらしています。この1年の疲労を解き十分に休んでください。冬の病気予防も忘れないでください。`,
        `12月の健康運勢は休息の時期です。蓄積された疲労を解いてください。`
      ],
      relationships: [
        `12月の対人運は年末感謝を示しています。1年間の出会いから関係を整理してください。重要な人に感謝してください。`,
        `12月の対人運勢は整理と感謝の時期です。この1年の連結を意味のある形で整理してください。`
      ]
    }
  };

  const monthlyTemplatesZh: Record<number, Record<string, string[]>> = {
    1: {
      overall: [
        `1月${userData.name}的运势充满了新开始的活力。作为新年的第一个月，新年的气息对所有领域都产生积极影响，八字中出现的新鲜能量为执行新计划提供力量。1月的选择和行动决定了全年的流向。`,
        `作为新年的第一个月，1月为${userData.name}打开了机遇和可能性的大门。八字的活跃气息强烈作用，所有事务都能期待快速进行和良好结果。不要害怕新的开始，勇敢地向前走。`
      ],
      wealth: [
        `1月的财运预示着新的收入机会。${userData.name}现在是制定今年财务计划的好时期，根据八字的气息，新的收入来源也可能出现。在谨慎审查后做出投资决定会获得良好结果。`,
        `新年第一个月的财运是奠定基础的时期。制定今年的资产管理计划，探索利用新年特殊期的收益机会。`
      ],
      business: [
        `1月的事业运是计划和准备的月份。${userData.name}应该明确今年的事业目标并制定具体的执行计划。八字的活跃气息为新年事业的开始提供最优的环境。`,
        `新年第一个月的事业运充满了开始的能量。这是决定今年事业方向和战略的重要时期，谨慎的准备将决定全年的成功。`
      ],
      love: [
        `1月的爱情运显示了新相遇的可能性。${userData.name}的魅力闪闪发光，八字的积极能量将吸引良好的缘分。既有关系也将通过新年的承诺变得更加牢固。`,
        `新年的爱情运势表现为期待和新颖的气息。可能会有新的相遇，既有关系也很有可能向前发展一步。`
      ],
      health: [
        `1月的健康运充满了身体活力。${userData.name}可以通过新年的能量保持最佳健康状态，通过规律生活和运动来维持这一点。`,
        `新年第一个月的健康运势很好。身体和精神都处于最优状态，现在是开始新健康习惯的最佳时期。`
      ],
      relationships: [
        `1月的人际运是形成新人脉的月份。${userData.name}将通过新年问候结识很多人，其中可能有重要的缘分。`,
        `新年的人际运势表现为开放性和相遇的气息。若仔细观察周围并建立良好关系，可以结识终身珍贵的人脉。`
      ]
    },
    2: {
      overall: [
        `2月${userData.name}的运势是谨慎准备和奠定基础的时期。1月的活力继续存在，但八字中出现的气息逐渐变得稳定，细节计划变得更加重要。不要匆忙，通过充分审查来加强基础。`,
        `2月为${userData.name}提供了反思和精细计划的时间。这是验证1月计划并改进必要部分的时期，谨慎的准备将决定后期的成功。`
      ],
      wealth: [
        `2月的财运要求谨慎管理。${userData.name}应该重新检查今年的财务计划，减少不必要的开支是很重要的。`,
        `2月的财运是稳定的。专注于现有资产的稳定管理，而不是新投资。`
      ],
      business: [
        `2月的事业运是精细化计划的月份。${userData.name}应该更具体地完善1月的计划并准备必要的资源。`,
        `2月的事业运势是基础检查的时期。在全面推进之前，完成彻底的审查和准备。`
      ],
      love: [
        `2月的爱情运势相对平静但稳定。${userData.name}的感情生活将变得更加稳定，既有关系深化的机会也会增加。`,
        `2月的爱情运势显示了关系稳定和深化的可能性。珍惜现有的感情关系，温暖的沟通会带来良好结果。`
      ],
      health: [
        `2月的健康运保持稳定。${userData.name}应该继续维持良好的生活习惯，预防胜于治疗。`,
        `2月的健康运势是维持稳定的时期。保持现有的健康习惯并定期检查。`
      ],
      relationships: [
        `2月的人际运是加深关系的时期。1月建立的人脉关系将在这个月变得更加牢固。`,
        `2月的人际运势显示了关系深化的可能性。与周围的人进行真诚的沟通，可以建立更深层的联系。`
      ]
    },
    3: {
      overall: [
        `3月${userData.name}的运势开始展现新的活力和机会。春季的生气勃勃通过八字表现为积极的能量，新的项目或计划开始萌芽。这是将冬季的准备转化为实际行动的好时期。`,
        `春天的气息为${userData.name}带来了复苏和发展的能量。从前两个月的准备中，现在是采取行动并取得可见成果的时候。抓住春天的机会。`
      ],
      wealth: [
        `3月的财运开始改善。${userData.name}可能会看到前几个月计划的初步成果，新的收入机会也会出现。持续关注市场机会。`,
        `3月的财运显示出增长的可能性。通过前期的准备，现在可以期待收益的实现。`
      ],
      business: [
        `3月的事业运是行动和实施的月份。${userData.name}应该将之前的计划付诸行动，春季是启动新项目的好时期。`,
        `3月的事业运势显示了扩展和实施的可能性。现在是将计划变成现实的好时机。`
      ],
      love: [
        `3月的爱情运开始升温。${userData.name}的魅力随着春天的到来而增加，新的相遇或既有关系的发展都是可能的。`,
        `春天为爱情关系带来了新的希望。现在是加强与伴侣联系或寻找新缘分的好时期。`
      ],
      health: [
        `3月的健康运良好。春季的活力对${userData.name}的身心健康都有积极影响。继续保持良好的生活习惯。`,
        `3月的健康运势显示了活力和能量的增加。利用春天的活力进行户外活动和运动。`
      ],
      relationships: [
        `3月的人际运是扩展人脉的好时期。春天的社交活动增加，${userData.name}会有更多机会认识新的人。`,
        `3月的人际运势显示了相遇和交流的增加。积极参加社交活动，可以扩大有价值的人脉。`
      ]
    },
    4: {
      overall: [
        `4月${userData.name}的运势达到一个重要的转折点。春季的生长能量在八字中表现为扩展和机会，这是抓住机遇、取得进步的关键月份。前面几个月的努力现在将转化为具体的成果。`,
        `4月是${userData.name}事业和生活中收获季节的开始。各项计划已经步入正轨，现在是期待成果的时候。把握机遇，不要错过这个重要时期。`
      ],
      wealth: [
        `4月的财运显著改善。${userData.name}的收入和投资回报都会有所增加，现在是进行更大投资的好时期。但仍需谨慎决策。`,
        `4月的财运显示了收入增加和利润回报的可能性。通过前期投资，现在可以期待良好的回报。`
      ],
      business: [
        `4月的事业运势强劲。${userData.name}的项目将取得进展，新的合作机会也会出现。这是事业发展的关键时期。`,
        `4月的事业运显示了扩展和成功的可能性。现有项目将步入新的发展阶段。`
      ],
      love: [
        `4月的爱情运势欣欣向荣。${userData.name}会经历感情关系的深化或新的开始，这是爱情运最好的时期之一。`,
        `4月的爱情运显示了关系发展和幸福的可能性。无论是新的相遇还是既有关系，都会有积极的进展。`
      ],
      health: [
        `4月的健康运保持优良。${userData.name}的身体状况达到理想状态，继续保持运动和健康的生活方式。`,
        `4月的健康运势显示了活力和健康的延续。利用这个月的好状况进行身体检查和预防保健。`
      ],
      relationships: [
        `4月的人际运是建立重要人脉的时期。${userData.name}会在各种场合认识有价值的人，这些人脉可能对未来产生重要影响。`,
        `4月的人际运显示了有意义联系的形成。通过真诚的互动，可以建立长期有价值的人脉关系。`
      ]
    },
    5: {
      overall: [
        `5月${userData.name}的运势进入成熟和收获的阶段。各项计划已经取得初步成果，现在需要的是细致的管理和坚持。八字显示这个月的能量相对平稳，适合固化之前的成果。`,
        `5月是${userData.name}事业稳步推进的时期。春季的冲劲现在转化为稳定的进展，继续按计划行动会取得更好的结果。`
      ],
      wealth: [
        `5月的财运保持稳定增长。${userData.name}的收入持续增加，理财投资也会继续带来回报。但需要继续谨慎管理。`,
        `5月的财运显示了稳定的增长。现有的投资继续产生收益，这是积累财富的好时期。`
      ],
      business: [
        `5月的事业运势稳定但进度继续。${userData.name}的事业在这个月会达到一个新的水平，各种合作和交易都会顺利进行。`,
        `5月的事业运显示了稳定和扩展的可能性。现有业务将继续增长。`
      ],
      love: [
        `5月的爱情运势依然良好。${userData.name}的感情关系会继续加深和发展，这是加强伴侣关系或巩固新感情的好时期。`,
        `5月的爱情运显示了关系的稳定和发展。无论是新的关系还是既有的感情，都会在这个月得到加强。`
      ],
      health: [
        `5月的健康运保持良好。${userData.name}需要继续维持良好的生活习惯，同时注意避免过度劳累。`,
        `5月的健康运势显示了稳定的状态。保持当前的健康习惯，注意不要因为工作而忽视身体健康。`
      ],
      relationships: [
        `5月的人际运是维持和深化关系的时期。之前建立的人脉关系现在需要更多的维护和交流。`,
        `5月的人际运显示了关系维持和深化的时期。通过定期的沟通和聚会，可以加强人脉关系。`
      ]
    },
    6: {
      overall: [
        `6月${userData.name}的运势迎来中期的调整和反思。上半年已经过去，现在是评估成果、调整计划的好时机。八字显示这个月需要一些内省，为下半年的冲刺做准备。`,
        `6月是${userData.name}进行中期评估和调整的时期。回顾上半年的成果，为下半年的计划做出必要的修正。`
      ],
      wealth: [
        `6月的财运需要审视和调整。${userData.name}应该检查上半年的财务管理是否妥当，并为下半年的财务规划做出调整。`,
        `6月的财运显示了审视和优化的需要。评估当前的投资策略，为下半年做出更好的计划。`
      ],
      business: [
        `6月的事业运是中期评估的时期。${userData.name}应该检查上半年的业绩，并为下半年的事业计划做出必要的调整。`,
        `6月的事业运显示了评估和调整的必要性。这是制定下半年计划的好时期。`
      ],
      love: [
        `6月的爱情运相对平静。${userData.name}可以利用这个月来思考感情关系的方向，无论是加强既有关系还是调整计划。`,
        `6月的爱情运显示了反思和评估的时期。这是理解和加深感情关系的好机会。`
      ],
      health: [
        `6月的健康运需要注意调理。${userData.name}在这个季节转折点应该给予身体充分的休息和调整。`,
        `6月的健康运势显示了调理和恢复的需要。利用这个月进行身体调理和保养。`
      ],
      relationships: [
        `6月的人际运是维持稳定的时期。${userData.name}应该花时间与重要的人进行深入交流。`,
        `6月的人际运显示了巩固关系的时期。通过坦诚的沟通，可以使人脉关系更加稳定。`
      ]
    },
    7: {
      overall: [
        `7月${userData.name}的运势进入新的高峰期。下半年的开始为新的计划和行动带来机会，八字显示这个月的能量再次上升。这是执行下半年计划、追求目标的好时期。`,
        `7月为${userData.name}带来了下半年的新起点。经过上半年的准备和调整，现在是全力推进目标的时候。`
      ],
      wealth: [
        `7月的财运开始复苏。${userData.name}会发现新的收入机会，投资也会产生良好的回报。这是下半年财务增长的开始。`,
        `7月的财运显示了新的机会和增长。下半年的财富积累从这个月开始。`
      ],
      business: [
        `7月的事业运势强劲。${userData.name}的事业会迎来新的机会和合作，这是下半年事业飞跃的开始。`,
        `7月的事业运显示了扩展和新机遇的可能性。新的项目和合作会在这个月出现。`
      ],
      love: [
        `7月的爱情运势升温。${userData.name}会经历感情关系的积极发展，新的相遇或既有关系的深化都是可能的。`,
        `7月的爱情运显示了感情升温和幸福增加的可能性。这是爱情关系取得进展的好时期。`
      ],
      health: [
        `7月的健康运保持良好。${userData.name}的身体恢复活力，但需要注意夏季高温的影响，保持适当的休息。`,
        `7月的健康运势显示了活力的恢复。继续保持良好的生活习惯，特别要注意夏季的身体调理。`
      ],
      relationships: [
        `7月的人际运是扩展和活跃的时期。${userData.name}会有更多的社交活动，新的人脉也会增加。`,
        `7月的人际运显示了活跃的交流和新的联系。积极参加社交活动，可以扩大人脉圈子。`
      ]
    },
    8: {
      overall: [
        `8月${userData.name}的运势继续保持高热度。各项计划和事业都在取得进展，八字显示这个月的能量依然强劲。这是继续推进目标、扩大成果的关键月份。`,
        `8月是${userData.name}事业和事务进展顺利的时期。各种机会和合作都会陆续出现，这是把握机会的好时候。`
      ],
      wealth: [
        `8月的财运继续增长。${userData.name}的各种投资和商业活动都会产生良好的回报，这是积累财富的重要月份。`,
        `8月的财运显示了利润和收入的明显增加。继续执行下半年的财务计划。`
      ],
      business: [
        `8月的事业运势达到新的高度。${userData.name}的事业会取得显著的进展，各种合作和交易都会顺利成交。`,
        `8月的事业运显示了成功和扩展的明显迹象。这是事业发展的重要时期。`
      ],
      love: [
        `8月的爱情运势持续良好。${userData.name}的感情关系会达到新的高度，这是考虑重要决定的好时期。`,
        `8月的爱情运显示了关系深化和幸福加深的可能性。无论是新感情还是既有关系，都会达到新的层次。`
      ],
      health: [
        `8月的健康运保持稳定。${userData.name}需要继续保持运动和健康的生活方式，避免过度疲劳。`,
        `8月的健康运势显示了稳定的状态。注意夏季末期的身体调理，为秋季做准备。`
      ],
      relationships: [
        `8月的人际运是巩固和加深的时期。${userData.name}的各种关系都会变得更加稳定和有意义。`,
        `8月的人际运显示了关系稳定和加深的可能性。通过更多的交流和互动，可以建立更深的友谊。`
      ]
    },
    9: {
      overall: [
        `9月${userData.name}的运势开始进入秋季的沉静期。夏季的高热逐渐褪去，八字显示这个月需要反思和总结。为年底的冲刺做准备，整理夏季的成果。`,
        `9月是${userData.name}进行秋季反思和总结的时期。回顾前面的成果，为年底做出最后的努力准备。`
      ],
      wealth: [
        `9月的财运相对平稳。${userData.name}应该继续巩固之前的成果，同时为年底的收官做准备。`,
        `9月的财运显示了稳定和保持的状态。这是检查和优化投资组合的好时期。`
      ],
      business: [
        `9月的事业运是总结和调整的时期。${userData.name}应该评估下半年的成果，并为年底的目标冲刺做最后的准备。`,
        `9月的事业运显示了反思和调整的需要。这是为年底计划做出最后调整的好时期。`
      ],
      love: [
        `9月的爱情运势相对平静。${userData.name}可以利用这个月来深化对感情关系的理解，为年底做出重要决定。`,
        `9月的爱情运显示了内省和深化的时期。这是巩固感情基础的好机会。`
      ],
      health: [
        `9月的健康运需要进行调理。${userData.name}应该给予身体充分的休息和恢复，为秋冬季做准备。`,
        `9月的健康运势显示了调理和恢复的需要。利用这个季节转折点进行身体调理。`
      ],
      relationships: [
        `9月的人际运是巩固和评估的时期。${userData.name}应该审视自己的人脉关系，保持与重要人物的联系。`,
        `9月的人际运显示了关系评估和巩固的时期。通过主动联系，可以维持重要的人脉关系。`
      ]
    },
    10: {
      overall: [
        `10月${userData.name}的运势迎来秋天的沉稳期。各项事务都在稳定推进，八字显示这个月是为年底冲刺储备能量的时期。保持耐心和专注，年底的成果会更加显著。`,
        `10月是${userData.name}稳步推进的时期。虽然热度不如夏季，但这是积累能量为年底冲刺做准备的重要时期。`
      ],
      wealth: [
        `10月的财运保持稳定。${userData.name}的收入和投资都会继续产生回报，但需要更加谨慎地管理。`,
        `10月的财运显示了稳定和延续的状态。继续执行投资计划，为年底的收官做准备。`
      ],
      business: [
        `10月的事业运势稳定。${userData.name}的事业虽然没有急速发展，但在稳定中持续进步，这是为年底冲刺做准备的重要时期。`,
        `10月的事业运显示了稳定推进和准备的状态。为年底的最后冲刺做充分准备。`
      ],
      love: [
        `10月的爱情运势平静但稳定。${userData.name}的感情关系会在这个月获得稳定和深化，这是加强伴侣关系的好时期。`,
        `10月的爱情运显示了关系稳定和加强的可能性。通过温暖的陪伴，可以使感情更加牢固。`
      ],
      health: [
        `10月的健康运保持良好。${userData.name}的身体恢复到理想状态，继续保持健康的生活方式。`,
        `10月的健康运势显示了稳定和良好的状态。利用这个月继续加强健康的生活习惯。`
      ],
      relationships: [
        `10月的人际运是维持和加强的时期。${userData.name}应该继续与重要的人保持接触，加强人脉关系。`,
        `10月的人际运显示了关系维持和加强的可能性。通过定期的沟通和聚会，可以强化人脉关系。`
      ]
    },
    11: {
      overall: [
        `11月${userData.name}的运势进入年底的冲刺阶段。一年的努力即将迎来收官，八字显示这个月的能量需要集中用于最后的推进。抓住最后的机会，完成年度的目标。`,
        `11月是${userData.name}年底冲刺的时期。各项工作和计划都需要在这个月进行最后的推进，为一年画上圆满的句号。`
      ],
      wealth: [
        `11月的财运需要集中精力。${userData.name}应该完成本年度的财务结算，并为下一年的财务计划做准备。`,
        `11月的财运显示了结算和总结的时期。完成年度财务规划，为新年做准备。`
      ],
      business: [
        `11月的事业运是最后冲刺的时期。${userData.name}应该集中力量完成年度目标，同时为下一年的事业计划做准备。`,
        `11月的事业运显示了冲刺和完成的时期。这是实现年度目标的关键月份。`
      ],
      love: [
        `11月的爱情运势需要更多的沟通。${userData.name}应该与伴侣进行深入的交流，为新年的感情生活做出计划。`,
        `11月的爱情运显示了沟通和计划的时期。利用这个月加深与伴侣的联系，为新年做准备。`
      ],
      health: [
        `11月的健康运需要注意。${userData.name}应该给予身体充分的休息，为年底的紧张工作做准备。`,
        `11月的健康运势显示了调理和恢复的需要。利用这个月进行身体检查和调理。`
      ],
      relationships: [
        `11月的人际运是巩固和感谢的时期。${userData.name}应该对一年来的重要人物表示感谢，加强人脉关系。`,
        `11月的人际运显示了感谢和巩固的时期。通过表示感谢和关心，可以强化重要的人脉关系。`
      ]
    },
    12: {
      overall: [
        `12月${userData.name}的运势迎来一年的收官。一年的努力和成果在这个月进行最后的整理和总结，八字显示这个月是反思和感谢的时期。为新的一年做好准备。`,
        `12月是${userData.name}总结和展望的时期。回顾一年的成长，感谢所有的帮助，为新年的到来做准备。`
      ],
      wealth: [
        `12月的财运显示了收官和总结的状态。${userData.name}应该进行年度财务总结，评估一年的投资成果。`,
        `12月的财运是总结过去和规划未来的时期。准备新年的财务计划。`
      ],
      business: [
        `12月的事业运是总结和反思的月份。${userData.name}应该评估一年的事业成就，为下一年做出新的计划。`,
        `12月的事业运显示了总结和展望的时期。这是为新年事业做出计划的好时候。`
      ],
      love: [
        `12月的爱情运势显示了感谢和展望的时期。${userData.name}应该感谢伴侣一年的陪伴，为新年的感情生活制定新的计划。`,
        `12月的爱情运显示了感谢和承诺的时期。利用这个月加深与伴侣的感情，为新年制定共同的目标。`
      ],
      health: [
        `12月的健康运势需要调理和休息。${userData.name}应该给予身体充分的放松和恢复，为新年做好准备。`,
        `12月的健康运是调理和恢复的时期。利用年底进行身体放松和调养。`
      ],
      relationships: [
        `12月的人际运是感谢和整理的时期。${userData.name}应该对一年来的重要人物表示感谢，梳理人脉关系。`,
        `12月的人际运显示了感谢和巩固的时期。这个月底给予重要人物感谢，可以为新年的人脉奠定坚实基础。`
      ]
    }
  };

  const monthlyTemplatesFr: Record<number, Record<string, string[]>> = {
    1: { overall: [`La fortune de ${userData.name} en janvier commence la nouvelle année avec énergie renouvelée. C'est la période où la direction de toute l'année est établie. L'énergie active de votre destinée soutient les nouveaux commencements. Soyez courageux face aux nouveaux défis.`], wealth: [`La fortune financière en janvier est positive. C'est un bon moment pour planifier les finances de l'année.`], business: [`La fortune professionnelle en janvier est favorable aux nouveaux projets. C'est un bon moment pour établir les plans professionnels de l'année.`], love: [`La fortune amoureuse en janvier est pleine d'espoir. Les nouvelles rencontres sont possibles.`], health: [`La fortune sanitaire en janvier est bonne. C'est un bon moment pour établir des habitudes de santé saines.`], relationships: [`La fortune interpersonnelle en janvier est expansive. C'est un bon moment pour faire de nouvelles connexions.`] },
    2: { overall: [`Février est le mois de la consolidation pour ${userData.name}. Votre destinée montre une énergie stable qui favorise la continuité.`], wealth: [`La fortune financière en février est modérée mais stable. La prudence dans les dépenses est importante.`], business: [`La fortune professionnelle en février requiert la consolidation des projets existants.`], love: [`La fortune amoureuse en février est profonde et significative.`], health: [`La fortune sanitaire en février est stable. Continuez les bonnes habitudes établies.`], relationships: [`La fortune interpersonnelle en février est coopérative.`] },
    3: { overall: [`Mars est le mois de l'expansion pour ${userData.name}. Le printemps apporte une énergie renouvelée et de nouvelles opportunités.`], wealth: [`La fortune financière en mars est très favorable. C'est un bon moment pour les investissements.`], business: [`La fortune professionnelle en mars est excellente. L'expansion commerciale est favorisée.`], love: [`La fortune amoureuse en mars est excitante. Les rencontres passionnantes sont possibles.`], health: [`La fortune sanitaire en mars est excellente. L'énergie revitalisante du printemps est favorisée.`], relationships: [`La fortune interpersonnelle en mars est très positive.`] },
    4: { overall: [`Avril est le mois de la stabilité pour ${userData.name}. Après l'expansion de mars, avril requiert la consolidation.`], wealth: [`La fortune financière en avril est solide. C'est un bon moment pour consolider les gains.`], business: [`La fortune professionnelle en avril favorise la consolidation.`], love: [`La fortune amoureuse en avril est stable et tranquille.`], health: [`La fortune sanitaire en avril est très bonne. Maintenir les routines établies.`], relationships: [`La fortune interpersonnelle en avril est harmonieuse.`] },
    5: { overall: [`Mai est le mois de la transition pour ${userData.name}. Votre destinée montre une période de changement d'énergie.`], wealth: [`La fortune financière en mai est modérée avec quelques opportunités.`], business: [`La fortune professionnelle en mai requiert une attention particulière. Les changements sont possibles.`], love: [`La fortune amoureuse en mai apporte de la passion.`], health: [`La fortune sanitaire en mai est bonne mais requiert de l'attention.`], relationships: [`La fortune interpersonnelle en mai est favorable aux collaborations.`] },
    6: { overall: [`Juin est le mois du pic d'énergie pour ${userData.name}. Votre destinée montre une énergie forte et active.`], wealth: [`La fortune financière en juin est très favorable. Les opportunités de revenus sont présentes.`], business: [`La fortune professionnelle en juin est excellente. C'est un mois favorable pour les décisions importantes.`], love: [`La fortune amoureuse en juin est très bonne. Les rencontres significatives sont possibles.`], health: [`La fortune sanitaire en juin est excellente. L'énergie est au maximum.`], relationships: [`La fortune interpersonnelle en juin est très positive.`] },
    7: { overall: [`Juillet est le mois du cœur de l'été pour ${userData.name}. Votre destinée montre une énergie maximale et de la passion.`], wealth: [`La fortune financière en juillet est très favorable aux gains.`], business: [`La fortune professionnelle en juillet est excellente pour l'expansion.`], love: [`La fortune amoureuse en juillet est passionnée et intense.`], health: [`La fortune sanitaire en juillet est excellente mais requiert de la modération.`], relationships: [`La fortune interpersonnelle en juillet est très favorable.`] },
    8: { overall: [`Août est le mois de la transition vers l'automne pour ${userData.name}. Votre destinée montre un changement progressif d'énergie.`], wealth: [`La fortune financière en août est modérée. La prudence est recommandée.`], business: [`La fortune professionnelle en août requiert de la réflexion et de la planification.`], love: [`La fortune amoureuse en août apporte de la réflexion et de la profondeur.`], health: [`La fortune sanitaire en août est bonne mais requiert de la vigilance.`], relationships: [`La fortune interpersonnelle en août favorise les liens profonds.`] },
    9: { overall: [`Septembre marque le début de l'automne pour ${userData.name}. Votre destinée montre un retour à l'équilibre et à la récolte.`], wealth: [`La fortune financière en septembre est stable et favorable à la récolte des résultats.`], business: [`La fortune professionnelle en septembre favorise la conclusion des projets.`], love: [`La fortune amoureuse en septembre apporte de la stabilité.`], health: [`La fortune sanitaire en septembre est bonne. L'équilibre est retrouvé.`], relationships: [`La fortune interpersonnelle en septembre est favorable aux liens stables.`] },
    10: { overall: [`Octobre est le mois d'évaluation pour ${userData.name}. Votre destinée montre un moment important pour l'évaluation des résultats.`], wealth: [`La fortune financière en octobre est stable. C'est un bon moment pour l'évaluation financière.`], business: [`La fortune professionnelle en octobre requiert des décisions importantes.`], love: [`La fortune amoureuse en octobre est profonde et stable.`], health: [`La fortune sanitaire en octobre est très bonne.`], relationships: [`La fortune interpersonnelle en octobre est profonde et significative.`] },
    11: { overall: [`Novembre marque la culmination pour ${userData.name}. Votre destinée montre une période importante de préparation.`], wealth: [`La fortune financière en novembre requiert la consolidation. C'est un bon moment pour le bilan annuel.`], business: [`La fortune professionnelle en novembre requiert l'accomplissement des projets de l'année.`], love: [`La fortune amoureuse en novembre apporte de la gratitude et du partage.`], health: [`La fortune sanitaire en novembre est stable. Préparez-vous pour l'hiver.`], relationships: [`La fortune interpersonnelle en novembre favorise l'évaluation des relations.`] },
    12: { overall: [`Décembre ferme l'année pour ${userData.name}. Votre destinée montre une période calme de réflexion et de préparation pour la nouvelle année.`], wealth: [`La fortune financière en décembre requiert le bilan annuel. Préparez les stratégies pour la nouvelle année.`], business: [`La fortune professionnelle en décembre favorise la conclusion de l'année. Préparez les nouveaux plans.`], love: [`La fortune amoureuse en décembre apporte de la gratitude et du partage en famille.`], health: [`La fortune sanitaire en décembre est calme. C'est un bon moment pour le repos.`], relationships: [`La fortune interpersonnelle en décembre apporte la gratitude. Exprimez l'appréciation aux personnes importantes.`] }
  };

  const monthlyTemplatesEs: Record<number, Record<string, string[]>> = {
    1: {
      overall: [
        `El destino de ${userData.name} en enero comienza el año nuevo con energía renovada. Este es el período en que se establece la dirección del año entero, y es crucial hacer planes cuidadosos. La energía activa de tu carta astral respalda nuevos comienzos y oportunidades. No te apresures en las decisiones, pero sé valiente en enfrentar nuevos retos.`,
        `Enero es el comienzo del nuevo ciclo para ${userData.name}. La energía renovadora del año nuevo crea un ambiente favorable para nuevos inicios. Tu carta astral muestra que este es un momento ideal para establecer metas claras para el año.`
      ],
      wealth: [
        `La fortuna de riqueza en enero es positiva. ${userData.name} puede esperar oportunidades de ingresos, pero la prudencia es importante. Este es un buen momento para hacer un presupuesto anual y planificar finanzas para el año.`,
        `Enero muestra crecimiento potencial de riqueza. El mes favorece la planificación financiera y el establecimiento de objetivos de ahorro para el año.`
      ],
      business: [
        `La fortuna empresarial en enero es propicia para nuevos proyectos. ${userData.name} puede estar considerando nuevas oportunidades comerciales, y la energía del momento las respalda. Este es un buen tiempo para hacer planes empresariales para el año.`,
        `Enero es ideal para el establecimiento de nuevos proyectos o estrategias comerciales. Tu carta astral muestra un ambiente favorable para iniciativas empresariales.`
      ],
      love: [
        `La fortuna amorosa en enero es esperanzadora. ${userData.name} puede esperar encuentros emocionantes o el fortalecimiento de relaciones existentes. El ambiente del nuevo año favorece nuevas conexiones emocionales.`,
        `Enero presenta oportunidades para relaciones significativas. La energía del nuevo año favorece encuentros y conexiones del corazón.`
      ],
      health: [
        `La fortuna de la salud en enero es buena. ${userData.name} siente renovación energética con el nuevo año. Este es un buen momento para establecer hábitos saludables que durarán todo el año.`,
        `Enero muestra energía revitalizadora para la salud. El nuevo año favorece cambios positivos en los hábitos de salud.`
      ],
      relationships: [
        `La fortuna interpersonal en enero es expansiva. ${userData.name} puede esperar hacer nuevas conexiones y fortalecer relaciones existentes. La energía nueva del año favorece ampliar el círculo social.`,
        `Enero es un buen momento para conectar con otros. Tu carta astral muestra que este período favorece el fortalecimiento de relaciones.`
      ]
    },
    2: {
      overall: [
        `Febrero es el mes de consolidación para ${userData.name}. Mientras los planes de enero aún se desarrollan, febrero requiere paciencia y perseverancia. Tu carta astral muestra energía estable que favorece la continuidad y el desarrollo gradual.`,
        `En febrero, ${userData.name} experimenta un período de construcción. Los planes establecidos en enero comienzan a tomar forma, aunque requieren atención y cuidado.`
      ],
      wealth: [
        `La fortuna de riqueza en febrero es moderada pero estable. ${userData.name} puede esperar ingresos consistentes aunque no explosivos. La prudencia en los gastos es importante ahora.`,
        `Febrero muestra estabilidad financiera con oportunidades modestas. Es un buen mes para consolidar finanzas y mantener el curso.`
      ],
      business: [
        `La fortuna empresarial en febrero requiere enfoque y paciencia. ${userData.name} debe consolidar los proyectos iniciados, aunque el crecimiento puede ser gradual. Evita prisa innecesaria.`,
        `Febrero favorece la consolidación empresarial. Mantén el enfoque en proyectos existentes mientras construyes una base sólida.`
      ],
      love: [
        `La fortuna amorosa en febrero es profunda y significativa. ${userData.name} puede experimentar conexiones emocionales más profundas durante este mes. Las relaciones existentes se fortalecen a través del entendimiento mutuo.`,
        `Febrero muestra profundidad emocional. Es un buen momento para conexiones significativas y comprensión mutua.`
      ],
      health: [
        `La fortuna de la salud en febrero es estable. ${userData.name} mantiene buena salud con atención moderada. Este es un buen mes para establecer rutinas de ejercicio y nutrición.`,
        `Febrero muestra equilibrio en la salud. Continúa los buenos hábitos establecidos y mantén la moderación.`
      ],
      relationships: [
        `La fortuna interpersonal en febrero es cooperativa. ${userData.name} puede esperar colaboraciones significativas y trabajo en equipo productivo durante este mes.`,
        `Febrero favorece la cooperación y el trabajo en equipo. Es un buen periodo para fortalecer alianzas y colaboraciones.`
      ]
    },
    3: {
      overall: [
        `Marzo es el mes de expansión para ${userData.name}. La primavera trae consigo energía renovada y nuevas oportunidades. Tu carta astral muestra que es un momento excelente para iniciar nuevos proyectos o hacer cambios significativos.`,
        `En marzo, ${userData.name} experimenta crecimiento y expansión. La energía del mes favorece la acción y el avance en todos los aspectos de la vida.`
      ],
      wealth: [
        `La fortuna de riqueza en marzo es muy favorable. ${userData.name} puede esperar oportunidades de ingresos significativos y el crecimiento de activos. Este es un buen momento para inversiones o nuevas empresas.`,
        `Marzo muestra prosperidad financiera. Las oportunidades de ganancias son favorables, y es un buen tiempo para inversiones estratégicas.`
      ],
      business: [
        `La fortuna empresarial en marzo es excelente. ${userData.name} puede experimentar expandir negocios existentes o lanzar nuevos proyectos. La energía activa respalda ambiciones empresariales.`,
        `Marzo es ideal para expansión empresarial. Tu carta astral favorece nuevas iniciativas y el crecimiento de operaciones.`
      ],
      love: [
        `La fortuna amorosa en marzo es emocionante. ${userData.name} puede experimentar encuentros apasionantes y el renovamiento de relaciones existentes. La primavera trae energía revitalizadora al corazón.`,
        `Marzo muestra pasión y emoción en los asuntos amorosos. Es un mes favorable para nuevos encuentros y renovación romántica.`
      ],
      health: [
        `La fortuna de la salud en marzo es excelente. ${userData.name} siente energía revitalizadora con la primavera. Es un buen momento para ejercicio activo y actividades al aire libre.`,
        `Marzo muestra vitalidad y energía física. La primavera favorece actividad y salud óptima.`
      ],
      relationships: [
        `La fortuna interpersonal en marzo es muy positiva. ${userData.name} puede hacer muchas nuevas conexiones y fortalecer significativamente el círculo social. Es un mes favorable para networking.`,
        `Marzo es excelente para expandir relaciones sociales. Tu carta astral favorece nuevas amistades y colaboraciones significativas.`
      ]
    },
    4: {
      overall: [
        `Abril es el mes de estabilidad para ${userData.name}. Después de la expansión de marzo, abril requiere consolidación y enfoque. Tu carta astral muestra energía que favorece la organización y la planificación estratégica.`,
        `En abril, ${userData.name} experimenta estabilidad y equilibrio. Es un buen momento para organizar logros y planificar el futuro próximo.`
      ],
      wealth: [
        `La fortuna de riqueza en abril es sólida. ${userData.name} puede consolidar ganancias de meses anteriores. La prudencia continúa siendo importante para proteger la riqueza.`,
        `Abril muestra solidez financiera. Es un buen mes para consolidar finanzas y revisar estrategias de inversión.`
      ],
      business: [
        `La fortuna empresarial en abril favorece la consolidación. ${userData.name} debe organizar y estabilizar operaciones existentes. El crecimiento sigue siendo posible pero requiere enfoque.`,
        `Abril es para consolidar y organizar negocios. Revisa estrategias y fortalece la base empresarial.`
      ],
      love: [
        `La fortuna amorosa en abril es tranquila y profunda. ${userData.name} experimenta estabilidad emocional y profundización de relaciones. Es un mes favorable para compromisos serios.`,
        `Abril muestra calma y profundidad emocional. Las relaciones se estabilizan y profundizan durante este período.`
      ],
      health: [
        `La fortuna de la salud en abril es muy buena. ${userData.name} mantiene excelente salud con energía estable. Continúa con rutinas saludables establecidas.`,
        `Abril muestra salud excelente. Es un mes favorable para mantener bienestar a través de rutinas consistentes.`
      ],
      relationships: [
        `La fortuna interpersonal en abril es armoniosa. ${userData.name} experimenta paz en relaciones y colaboraciones equilibradas. Es un mes favorable para trabajo en equipo.`,
        `Abril favorece la armonía en relaciones. Las colaboraciones y amistades prosperan bajo equilibrio y respeto mutuo.`
      ]
    },
    5: {
      overall: [
        `Mayo es el mes de transición para ${userData.name}. Mientras el clima comienza a cambiar, tu energía también se transforma. Tu carta astral muestra un período de reflexión y evaluación. Es un buen momento para pausa y consideración.`,
        `En mayo, ${userData.name} experimenta una transición de energía. Es un mes para evaluación y reflexión sobre el progreso hecho hasta ahora.`
      ],
      wealth: [
        `La fortuna de riqueza en mayo es neutral. ${userData.name} debe evitar decisiones impulsivas con dinero. Este es un buen momento para revisar finanzas y hacer ajustes si es necesario.`,
        `Mayo muestra cautela financiera. Es un buen mes para revisar finanzas y evaluar si ajustes son necesarios.`
      ],
      business: [
        `La fortuna empresarial en mayo requiere cuidado. ${userData.name} debe evaluar el desempeño empresarial y hacer ajustes si es necesario. Evita expansión impulsiva durante este período.`,
        `Mayo favorece la evaluación empresarial. Revisa operaciones y realiza ajustes estratégicos necesarios.`
      ],
      love: [
        `La fortuna amorosa en mayo es reflexiva. ${userData.name} experimenta un tiempo para reflexión sobre relaciones. Es un mes favorable para comunicación honesta y comprensión profunda.`,
        `Mayo muestra reflexión emocional. Es un buen tiempo para conversaciones significativas y entendimiento mutuo.`
      ],
      health: [
        `La fortuna de la salud en mayo requiere atención. ${userData.name} puede experimentar cierta fatiga. Es importante descansar adecuadamente durante este período.`,
        `Mayo muestra la necesidad de equilibrio en salud. Asegura descanso adecuado y manejo del estrés.`
      ],
      relationships: [
        `La fortuna interpersonal en mayo es pacífica. ${userData.name} experimenta armonía en relaciones existentes. Es un buen mes para reflexión sobre calidad de relaciones.`,
        `Mayo favorece la armonía pacífica en relaciones. Es un buen tiempo para apreciar conexiones existentes.`
      ]
    },
    6: {
      overall: [
        `Junio es el mes de renovación para ${userData.name}. El verano trae consigo nueva energía y oportunidades frescas. Tu carta astral muestra un período favorable para nuevas iniciativas y creatividad.`,
        `En junio, ${userData.name} experimenta renovación y energía fresca. Es un buen momento para perseguir ideas creativas y nuevos proyectos.`
      ],
      wealth: [
        `La fortuna de riqueza en junio es positiva. ${userData.name} puede esperar oportunidades de ingresos. La creatividad puede llevar a nuevas fuentes de ingresos.`,
        `Junio muestra oportunidades financieras favorables. Es un buen mes para explorar nuevas formas de generar ingresos.`
      ],
      business: [
        `La fortuna empresarial en junio es creativa. ${userData.name} puede encontrar soluciones innovadoras a desafíos empresariales. La creatividad es tu activo durante este período.`,
        `Junio favorece la creatividad empresarial. Es un buen momento para innovar y buscar nuevas soluciones.`
      ],
      love: [
        `La fortuna amorosa en junio es alegre y emocionante. ${userData.name} experimenta renovación emocional y alegría en relaciones. Es un mes favorable para celebración y diversión.`,
        `Junio muestra alegría y romance. Las relaciones experimentan renovación y emoción durante este período.`
      ],
      health: [
        `La fortuna de la salud en junio es excelente. ${userData.name} siente energía vibrante. Es un buen momento para actividades al aire libre y ejercicio disfrutado.`,
        `Junio muestra salud vibrante y energía. Es un mes favorable para ejercicio activo y disfrute de la naturaleza.`
      ],
      relationships: [
        `La fortuna interpersonal en junio es alegre y social. ${userData.name} disfruta de compañía y conexiones significativas. Es un mes favorable para socializar y construir comunidad.`,
        `Junio favorece la socialización y la alegría compartida. Es un buen tiempo para actividades de grupo y celebraciones.`
      ]
    },
    7: {
      overall: [
        `Julio es el mes de plenitud para ${userData.name}. El verano está en su apogeo, y tu energía también. Tu carta astral muestra un período de máxima vitalidad. Es un buen momento para grandes logros.`,
        `En julio, ${userData.name} experimenta plenitud y fuerza máxima. Es un mes favorable para perseguir objetivos ambiciosos y hacer logros significativos.`
      ],
      wealth: [
        `La fortuna de riqueza en julio es muy favorable. ${userData.name} puede experimentar ganancias significativas. El momento es propicio para decisiones financieras importantes.`,
        `Julio muestra fortuna financiera en su apogeo. Es un mes favorable para inversiones importantes y decisiones financieras significativas.`
      ],
      business: [
        `La fortuna empresarial en julio es excelente. ${userData.name} puede lograr objetivos empresariales ambiciosos. Tu liderazgo y energía son fuertes durante este período.`,
        `Julio favorece el éxito empresarial. Es un mes ideal para perseguir ambiciones empresariales importantes.`
      ],
      love: [
        `La fortuna amorosa en julio es pasional e intensa. ${userData.name} experimenta conexiones emocionales profundas. Es un mes favorable para compromisos significativos.`,
        `Julio muestra pasión y intensidad romántica. Las conexiones amorosas se profundizan durante este período.`
      ],
      health: [
        `La fortuna de la salud en julio es robusta. ${userData.name} siente máxima energía física. Es un buen momento para actividades exigentes y desafíos físicos.`,
        `Julio muestra salud en su punto máximo. Es un buen mes para actividades físicas desafiantes y aventuras.`
      ],
      relationships: [
        `La fortuna interpersonal en julio es radiante. ${userData.name} es el centro de atención positiva. Es un mes favorable para liderazgo y influencia social.`,
        `Julio favorece el liderazgo e influencia. Tu carisma es fuerte durante este período, atrayendo a otros hacia ti.`
      ]
    },
    8: {
      overall: [
        `Agosto es el mes de transición para ${userData.name}. Mientras el verano comienza a desvanecerse, la energía también se transforma. Tu carta astral muestra un período de preparación para cambios. Es un buen momento para planificación estratégica.`,
        `En agosto, ${userData.name} experimenta transición y preparación. Es un buen momento para evaluación de mid-año y ajuste de objetivos.`
      ],
      wealth: [
        `La fortuna de riqueza en agosto requiere prudencia. ${userData.name} debe consolidar ganancias e evitar riesgos innecesarios. Es un buen mes para revisión financiera.`,
        `Agosto favorece la prudencia financiera. Es un buen momento para revisar finanzas y prepararse para cambios próximos.`
      ],
      business: [
        `La fortuna empresarial en agosto requiere evaluación. ${userData.name} debe revisar el desempeño empresarial y prepararse para ajustes. Es un mes para análisis estratégico.`,
        `Agosto favorece la evaluación empresarial. Es un buen mes para revisar desempeño e identificar necesidades de cambio.`
      ],
      love: [
        `La fortuna amorosa en agosto es reflexiva. ${userData.name} experimenta un tiempo para profunda reflexión sobre relaciones. Las evaluaciones emocionales son importantes.`,
        `Agosto muestra reflexión emocional. Es un buen tiempo para considerar la dirección de relaciones.`
      ],
      health: [
        `La fortuna de la salud en agosto es moderada. ${userData.name} debe mantener equilibrio y evitar agotamiento. Es importante descanso y cuidado durante este período.`,
        `Agosto muestra la necesidad de equilibrio en salud. Asegura descanso adecuado mientras te preparas para cambios.`
      ],
      relationships: [
        `La fortuna interpersonal en agosto es estable. ${userData.name} experimenta relaciones equilibradas pero con cierta introspección. Es un mes para evaluación de conexiones.`,
        `Agosto favorece la evaluación de relaciones. Es un buen tiempo para considerar la calidad y dirección de amistades.`
      ]
    },
    9: {
      overall: [
        `Septiembre es el mes de nueva cosecha para ${userData.name}. El otoño trae perspectiva nueva y resultados visibles. Tu carta astral muestra que es un tiempo de recompensas. Es un buen momento para celebrar logros.`,
        `En septiembre, ${userData.name} experimenta nuevas perspectivas y recompensas. Es un mes favorable para ver resultados del trabajo realizado.`
      ],
      wealth: [
        `La fortuna de riqueza en septiembre es muy positiva. ${userData.name} puede ver resultados de inversiones y esfuerzos previos. Es un mes favorable para evaluación financiera positiva.`,
        `Septiembre muestra resultados financieros positivos. Es un buen mes para evaluar ganancias y planificar para el futuro próximo.`
      ],
      business: [
        `La fortuna empresarial en septiembre es satisfactoria. ${userData.name} puede ver frutos de los esfuerzos empresariales. Es un mes favorable para evaluación positiva y celebración.`,
        `Septiembre favorece resultados empresariales visibles. Es un buen mes para evaluar éxitos y planificar siguientes pasos.`
      ],
      love: [
        `La fortuna amorosa en septiembre es profunda y satisfactoria. ${userData.name} experimenta solidez en relaciones. Es un mes favorable para compromisos duraderos.`,
        `Septiembre muestra solidez emocional. Las relaciones se estabilizan y profundizan durante este período.`
      ],
      health: [
        `La fortuna de la salud en septiembre es excelente. ${userData.name} siente equilibrio y bienestar. Es un buen mes para mantener hábitos saludables establecidos.`,
        `Septiembre muestra salud en equilibrio perfecto. Es un mes favorable para mantener rutinas saludables establecidas.`
      ],
      relationships: [
        `La fortuna interpersonal en septiembre es armoniosa. ${userData.name} experimenta satisfacción en conexiones. Es un mes favorable para apreciar y fortalecer amistades significativas.`,
        `Septiembre favorece la armonía y satisfacción en relaciones. Es un buen tiempo para celebrar conexiones significativas.`
      ]
    },
    10: {
      overall: [
        `Octubre es el mes de madurez para ${userData.name}. Mientras el otoño profundiza, tu perspectiva también se vuelve más profunda. Tu carta astral muestra un período de sabiduría y claridad. Es un buen momento para decisiones importantes.`,
        `En octubre, ${userData.name} experimenta madurez y claridad. Es un buen momento para tomar decisiones significativas con sabiduría.`
      ],
      wealth: [
        `La fortuna de riqueza en octubre es sólida y segura. ${userData.name} puede consolidar activos y proteger riqueza. Es un mes favorable para planificación financiera a largo plazo.`,
        `Octubre muestra solidez financiera. Es un buen mes para planificación a largo plazo y protección de riqueza.`
      ],
      business: [
        `La fortuna empresarial en octubre es madura. ${userData.name} puede tomar decisiones empresariales importantes con confianza. Es un mes favorable para cambios estratégicos.`,
        `Octubre favorece la toma de decisiones empresariales importantes. Es un buen mes para cambios estratégicos y realinamiento.`
      ],
      love: [
        `La fortuna amorosa en octubre es profunda y estable. ${userData.name} experimenta madurez emocional en relaciones. Es un mes favorable para compromisos serios.`,
        `Octubre muestra profundidad y estabilidad emocional. Las relaciones se vuelven más serias y significativas durante este período.`
      ],
      health: [
        `La fortuna de la salud en octubre es muy buena. ${userData.name} mantiene excelente salud con energía consistente. Es importante mantener rutinas saludables.`,
        `Octubre muestra salud muy buena. Es un mes favorable para mantener bienestar a través de disciplina y consistencia.`
      ],
      relationships: [
        `La fortuna interpersonal en octubre es profunda y significativa. ${userData.name} experimenta conexiones maduras y significativas. Es un mes favorable para relaciones serias.`,
        `Octubre favorece las relaciones profundas y significativas. Es un buen tiempo para conectar en niveles más profundos con otros.`
      ]
    },
    11: {
      overall: [
        `Noviembre es el mes de culminación para ${userData.name}. El año se acerca a su fin, y es un buen momento para prepararse. Tu carta astral muestra un período de reflejo y preparación. Es importante completar lo iniciado.`,
        `En noviembre, ${userData.name} experimenta culminación y preparación. Es un buen momento para completar proyectos y prepararse para el nuevo año.`
      ],
      wealth: [
        `La fortuna de riqueza en noviembre requiere consolidación. ${userData.name} debe hacer un balance anual y preparar finanzas para el nuevo año. Es un mes para planificación final.`,
        `Noviembre favorece la consolidación financiera. Es un buen mes para hacer balance anual y preparar estrategias para el próximo año.`
      ],
      business: [
        `La fortuna empresarial en noviembre requiere enfoque en conclusión. ${userData.name} debe completar proyectos del año y prepararse para nuevas iniciativas. Es un mes para planificación de final de año.`,
        `Noviembre favorece la conclusión de proyectos. Es un buen mes para completar el trabajo del año y planificar para el próximo.`
      ],
      love: [
        `La fortuna amorosa en noviembre es reflexiva y profunda. ${userData.name} experimenta reflexión sobre relaciones durante el año. Es un mes para apreciación profunda de seres queridos.`,
        `Noviembre muestra reflexión profunda. Es un buen tiempo para apreciar a seres queridos y reflexionar sobre relaciones.`
      ],
      health: [
        `La fortuna de la salud en noviembre requiere atención. ${userData.name} debe preparar el cuerpo para la transición de estación. Es importante descanso y preparación para el invierno.`,
        `Noviembre muestra la necesidad de preparación de salud. Es un buen mes para descanso y preparación para los meses más fríos.`
      ],
      relationships: [
        `La fortuna interpersonal en noviembre es reflexiva. ${userData.name} experimenta gratitud hacia amigos y seres queridos. Es un mes para expresar aprecio profundo.`,
        `Noviembre favorece la gratitud y aprecio. Es un buen tiempo para expresar agradecimiento a personas importantes.`
      ]
    },
    12: {
      overall: [
        `Diciembre es el mes de conclusión para ${userData.name}. El año termina, trayendo cierre y nuevos comienzos. Tu carta astral muestra un período de reflexión profunda y preparación. Es un buen momento para evaluar el año completo.`,
        `En diciembre, ${userData.name} experimenta conclusión y renovación. Es un buen momento para reflexionar sobre el año y prepararse para nuevos comienzos.`
      ],
      wealth: [
        `La fortuna de riqueza en diciembre es reflexiva. ${userData.name} debe hacer una evaluación completa financiera anual. Es un mes para planificación cuidadosa para el próximo año.`,
        `Diciembre favorece la evaluación financiera anual. Es un buen mes para reflexión sobre finanzas y planificación para el año nuevo.`
      ],
      business: [
        `La fortuna empresarial en diciembre es contemplativa. ${userData.name} debe evaluar logros empresariales anuales. Es un mes para reflexión y planificación de nuevas estrategias.`,
        `Diciembre favorece la evaluación empresarial anual. Es un buen mes para reflexión y planificación de nuevas direcciones.`
      ],
      love: [
        `La fortuna amorosa en diciembre es cálida y reflexiva. ${userData.name} experimenta profunda apreciación por seres queridos. Es un mes para celebración familiar y conexión emocional.`,
        `Diciembre muestra calidez y conexión emocional. Es un buen tiempo para celebración familiar y expresión de amor.`
      ],
      health: [
        `La fortuna de la salud en diciembre requiere cuidado integral. ${userData.name} debe descansar adecuadamente mientras reflexiona. Es un mes para cuidado personal y recuperación.`,
        `Diciembre muestra la importancia del descanso. Es un buen mes para cuidado personal integral y recuperación.`
      ],
      relationships: [
        `La fortuna interpersonal en diciembre es profunda y significativa. ${userData.name} experimenta conexiones significativas con seres queridos. Es un mes para celebración y conexión profunda.`,
        `Diciembre favorece la profundidad y significado en relaciones. Es un buen tiempo para celebrar conexiones y expresar amor genuino.`
      ]
    }
  };

  const monthlyTemplatesDe: Record<number, Record<string, string[]>> = {
    1: { overall: [`Januar für ${userData.name} ist voll neuer Anfänge und Energie. Neujahrsenergien beeinflussen alle Bereiche positiv, frische Schicksal-Energie stärkt Neujahrspläne. Januarentscheidungen sind entscheidend für die Zukunft.`], wealth: [`Januars Vermögensglück deutet neue Einnahmemöglichkeiten an. ${userData.name} kann neue finanzielle Chancen haben, mit der positiven Schicksal-Energie werden neue Einnahmequellen sichtbar.`], business: [`Januars Geschäftsglück ist Planung und Vorbereitung. Dies ist die Zeit, Geschäftsziele zu klären und konkrete Implementierungspläne zu erstellen.`], love: [`Januars Liebesglück zeigt neue Begegnungen. Die positive Schicksal-Energie bringt gute Beziehungen an, neue Romanzen sind möglich.`], health: [`Januars Gesundheit ist optimal. Körper und Geist sind aktivgefüllt, die beste Zeit für Gesundheitsinvestitionen.`], relationships: [`Januars soziales Glück zeigt Netzwerk-Gelegenheiten. Neue Menschen treten in dein Leben, Beziehungen vertiefen sich.`] },
    2: { overall: [`Februar ist Zeit der Konsolidierung für ${userData.name}. Januars Energie setzt sich fort, verfeinert sich aber zu stabilerer Kraft, detaillierte Planung wird wichtig.`], wealth: [`Februars Vermögensglück betont kontinuierliche Stabilität. Neue Finanzplanung sollte überprüft und verfeinert werden.`], business: [`Februars Geschäftsglück zeigt stetige Fortschritte. Basierend auf Januar werden Details poliert, Implementierung vorbereitet.`], love: [`Februars Liebesglück baut auf Januar auf. Beziehungen vertieft sich, gegenseitiges Verständnis ist zentral.`], health: [`Februars Gesundheit bleibt stabil. Kontinuierliche Aufmerksamkeit auf Ernährung und Bewegung ist wichtig.`], relationships: [`Februars soziales Glück vertieft Januars Verbindungen. Bedeutungsvolle Gespräche und gegenseitiges Verständnis wachsen.`] },
    3: { overall: [`März trägt neue Vitalität für ${userData.name}. Frühlings-Lebendigkeit manifestiert sich als positive Energie, neue Projekte keimen auf.`], wealth: [`Märzs Vermögensglück zeigt Verbesserung. Finanzielle Chancen entstehen, Investitionsentscheidungen vielversprechend.`], business: [`Märzs Geschäftsglück ist Handlung und Expansion. Die Zeit der Vorbereitung endet, konkrete Schritte sollten unternommen werden.`], love: [`Märzs Liebesglück erwärmt sich. Beziehungen entfalten sich mit neuer Energie, neue Begegnungen möglich.`], health: [`Märzs Gesundheit ist vital. Frühlingskraft unterstützt körperliche Aktivität und Vitalität.`], relationships: [`Märzs soziales Glück erweitert Netzwerke. Neue Kontakte entstehen natürlich, Beziehungen werden vielfältiger.`] },
    4: { overall: [`April ist kritischer Wendepunkt für ${userData.name}. Frühlingswachstum manifestiert sich als Expansion und Chancen, März-Bemühungen zeigen Früchte.`], wealth: [`Aprils Vermögensglück verbessert sich merklich. Finanzielle Investitionen zeigen Ergebnisse, Vermögen wächst sichtbar.`], business: [`Aprils Geschäftsglück ist stark. Geschäftsziele rücken näher, Erfolg wird greifbar.`], love: [`Aprils Liebesglück blüht. Beziehungen entwickeln sich bedeutungsvoll, wichtige Meilensteine entstehen.`], health: [`Aprils Gesundheit ist ausgezeichnet. Körperliche Fähigkeit und Ausdauer sind maximal.`], relationships: [`Aprils soziales Glück zeigt Entwicklung. Beziehungen werden tiefe und bedeutungsvoller, wichtige Personen offenbaren sich.`] },
    5: { overall: [`Mai bringt volle Energie für ${userData.name}. Spätfrühjahr manifestiert sich als aktive Kraft, Höhepunkt von Aktivität und Erfolg erreicht.`], wealth: [`Mais Vermögensglück zeigt Höhepunkt. Finanzielle Gewinne sind signifikant, neue Chancen entstehen ständig.`], business: [`Mais Geschäftsglück ist erfolgreich. Geschäfte expandieren schnell, neue Chancen entstehen.`], love: [`Mais Liebesglück ist intensiv. Gefühle vertiefen sich, Beziehungen werden bedeutungsvoller.`], health: [`Mais Gesundheit bleibt hoch. Körperliche Vitality ist maximal, beste Zeit für intensive Aktivität.`], relationships: [`Mais soziales Glück ist aktiv. Viele Treffen, soziale Aktivitäten häufen sich, Beziehungen blühen.`] },
    6: { overall: [`Juni bringt einen Wendepunkt für ${userData.name}. Hochsommer zeigt Energiewechsel, innere Gedanken entstehen, Intuition wird wichtig.`], wealth: [`Junis Vermögensglück erfordert Vorsicht. Pause bei neuen Investitionen, bestehende Vermögenswerte konsolidieren.`], business: [`Junis Geschäftsglück zeigt Bedenklichkeit. Nicht die beste Zeit für neue Initiativen, bestehende Projekte stabilisieren.`], love: [`Junis Liebesglück ist kontemplativ. Beziehungen brauchen tiefe Reflexion, gegenseitiges Verständnis ist zentral.`], health: [`Junis Gesundheit erfordert Aufmerksamkeit. Sommerhitze kann ermüdend sein, ausreichend Wasser und Ruhe sind wichtig.`], relationships: [`Junis soziales Glück zeigt Tiefe. Weniger Treffen, aber bedeutungsvoller, echte Verbindungen werden wichtig.`] },
    7: { overall: [`Juli ist Leidenschafts-Gipfel für ${userData.name}. Hochsommer bringt Leidenschaft und Kraft auf höchste Stufe, Führung und Energie sind maximal.`], wealth: [`Julis Vermögensglück zeigt Aufschwung. Finanzielle Chancen entstehen erneut, Vermögen wächst schnell.`], business: [`Julis Geschäftsglück ist expansionär. Geschäfte wachsen rasch, neue Märkte können erkundet werden.`], love: [`Julis Liebesglück ist intensiv. Leidenschaft erreichth Höhepunkt, Beziehungen werden tiefe und erfüllend.`], health: [`Julis Gesundheit ist robust. Körperliche Kraft ist maximal, intensive Aktivität ist unterstützt.`], relationships: [`Julis soziales Glück ist führend. Soziale Aktivitäten intensivieren, deine Einfluss nimmt zu.`] },
    8: { overall: [`August ist Übergangsherbst für ${userData.name}. Hochsommer verblasst, Herbst naht, ideale Zeit zum Übergang vorbereiten.`], wealth: [`Augusts Vermögensglück zeigt Übergange. Finanzielle Planung für Herbst ist wichtig, Vermögen konsolidieren.`], business: [`Augusts Geschäftsglück ist Reorganisation. Geschäftsstruktur überprüfen, Herbst-Strategie planen.`], love: [`Augusts Liebesglück zeigt Reife. Beziehungen werden stabiler, tiefe und Verständnis wachsen.`], health: [`Augusts Gesundheit ist übergangsreich. Leichte Ermüdung möglich, ausreichend Ruhe hilft.`], relationships: [`Augusts soziales Glück zeigt Veränderung. Beziehungen werden selektiver, echte Verbindungen bleiben.`] },
    9: { overall: [`September bringt Ernte für ${userData.name}. Herbst bedeutet Ernte – frühere Anpflanzungen tragen nun Früchte, ruhige stabile Energie.`], wealth: [`Septembers Vermögensglück zeigt Ernte. Finanzielle Ergebnisse sichtbar, Vermögen stabil und wachsend.`], business: [`Septembers Geschäftsglück ist Abschluss. Erste-Jahres-Projekte zeigen Ergebnisse, Herbst-Pläne umgesetzt.`], love: [`Septembers Liebesglück ist erfüllt. Beziehungen zeigen ihre Früchte, tiefe Zufriedenheit entsteht.`], health: [`Septembers Gesundheit ist stabil. Körper und Geist sind ausgeglichen, gute Energie.`], relationships: [`Septembers soziales Glück ist gefestigt. Beziehungen sind gefestigt, gegenseitige Unterstützung wächst.`] },
    10: { overall: [`Oktober betont Bewertung für ${userData.name}. Herbst vertieft, Ergebnis-Evaluierung und nächstes Jahr Planung werden wichtig.`], wealth: [`Oktobers Vermögensglück zeigt Fokus. Jahresfinanzplanung überprüfen, nächstes Jahr planen.`], business: [`Oktobers Geschäftsglück ist konsolidierend. Jahresergebnisse evaluieren, nächstes Jahr strategi planen.`], love: [`Oktobers Liebesglück ist stabil. Beziehungen sind gefestigt, nächste Entwicklungsstufen überlegbar.`], health: [`Oktobers Gesundheit ist organisiert. Präventive Gesundheitsmaßnahmen wichtig, Herbst-Umstellung beachten.`], relationships: [`Oktobers soziales Glück ist würdevoll. Beziehungen sind stabil, gegenseitige Wertschätzung offensichtlich.`] },
    11: { overall: [`November betont Vorbereitung für ${userData.name}. Winter-Nahen bringt Jahresabschluss-Dringlichkeit, Schluss-Sprint ist angesagt.`], wealth: [`Novembers Vermögensglück zeigt Vorbereitung. Jahresfinanzabschluss planen, nächstes Jahr budgetieren.`], business: [`Novembers Geschäftsglück ist Finalspurt. Jahres-Geschäftsziele erreichen, Jahresbilanz erstellen.`], love: [`Novembers Liebesglück ist reif. Beziehungen sind tiefe und ausgereift, gemeinsame Zukunft absehbar.`], health: [`Novembers Gesundheit zeigt Ermüdung. Winter-Vorbereitung wichtig, ausreichend Ruhe helfen.`], relationships: [`Novembers soziales Glück zeigt Dankbarkeit. Jahrespersonen würdigen, tiefe Verbindungen zeigen sich.`] },
    12: { overall: [`Dezember bringt Stille für ${userData.name}. Winter-Ruhe bedeutet Jahresabschluss und neue Jahres-Vorbereitung, Meditation und Besinnung.`], wealth: [`Dezembers Vermögensglück zeigt Erhalt. Jahresfinanzen abschließen, neue Jahr Finanzziele setzen.`], business: [`Dezembers Geschäftsglück ist Ruhe. Jahresgeschäft abschließen, neue Jahr strategie planen.`], love: [`Dezembers Liebesglück ist harmonisch. Jahresbeziehungen feiern, neue Jahr gemeinsam starten.`], health: [`Dezembers Gesundheit zeigt Ruhe. Jahresermüdung ablegen, erholsam zu Jahresende ruhen.`], relationships: [`Dezembers soziales Glück zeigt tiefe Verbindung. Jahrespersonen zusammen feiern, tiefe Gratitude zeigen.`] }
  };

  const monthlyTemplatesPt: Record<number, Record<string, string[]>> = {
    1: { overall: [`Janeiro para ${userData.name} é cheio de novos começos e energia renovada. As energias de ano novo influenciam tudo positivamente, a energia fresca do seu destino apoia planos de ano novo. Decisões de janeiro são cruciais para o futuro.`], wealth: [`A fortuna financeira de janeiro indica novas oportunidades de renda. ${userData.name} pode ter novas chances financeiras, com a energia positiva do destino novas fontes de renda aparecem.`], business: [`A fortuna comercial de janeiro é planejamento e preparação. Este é o momento para esclarecer objetivos comerciais e criar planos de implementação concretos.`], love: [`A fortuna amorosa de janeiro mostra novos encontros. A energia positiva do destino traz bons relacionamentos, novos romances são possíveis.`], health: [`A saúde de janeiro é ótima. Corpo e mente estão cheios de vitalidade, melhor época para investimentos em saúde.`], relationships: [`A fortuna interpessoal de janeiro mostra oportunidades de rede. Novas pessoas entram em sua vida, relacionamentos se aprofundam.`] },
    2: { overall: [`Fevereiro é tempo de consolidação para ${userData.name}. A energia de janeiro continua, mas se refina em força mais estável, planejamento detalhado se torna importante.`], wealth: [`A fortuna financeira de fevereiro enfatiza estabilidade contínua. Novo planejamento financeiro deve ser revisado e refinado.`], business: [`A fortuna comercial de fevereiro mostra progresso constante. Com base em janeiro, detalhes são polidos, implementação é preparada.`], love: [`A fortuna amorosa de fevereiro se desenvolve a partir de janeiro. Relacionamentos se aprofundam, compreensão mútua é central.`], health: [`A saúde de fevereiro permanece estável. Atenção contínua a nutrição e exercício é importante.`], relationships: [`A fortuna interpessoal de fevereiro aprofunda conexões de janeiro. Conversas significativas e compreensão mútua crescem.`] },
    3: { overall: [`Março traz nova vitalidade para ${userData.name}. A vivacidade da primavera se manifesta como energia positiva, novos projetos brotam.`], wealth: [`A fortuna financeira de março mostra melhora. Oportunidades financeiras surgem, decisões de investimento são promissoras.`], business: [`A fortuna comercial de março é ação e expansão. O tempo de preparação termina, passos concretos devem ser tomados.`], love: [`A fortuna amorosa de março se aquece. Relacionamentos se desdobram com nova energia, novos encontros são possíveis.`], health: [`A saúde de março é vital. O poder da primavera apoia atividade corporal e vitalidade.`], relationships: [`A fortuna interpessoal de março expande redes. Novos contatos surgem naturalmente, relacionamentos se tornam mais diversos.`] },
    4: { overall: [`Abril é ponto de virada crítico para ${userData.name}. O crescimento da primavera se manifesta como expansão e oportunidades, esforços de março mostram frutos.`], wealth: [`A fortuna financeira de abril melhora notavelmente. Investimentos financeiros mostram resultados, patrimônio cresce visivelmente.`], business: [`A fortuna comercial de abril é forte. Objetivos comerciais se aproximam, sucesso fica tangível.`], love: [`A fortuna amorosa de abril floresce. Relacionamentos se desenvolvem significativamente, marcos importantes surgem.`], health: [`A saúde de abril é excelente. Capacidade física e resistência são máximas.`], relationships: [`A fortuna interpessoal de abril mostra desenvolvimento. Relacionamentos se tornam profundos e significativos, pessoas importantes se revelam.`] },
    5: { overall: [`Maio traz energia plena para ${userData.name}. O final da primavera se manifesta como força ativa, pico de atividade e sucesso é atingido.`], wealth: [`A fortuna financeira de maio mostra pico. Ganhos financeiros são significativos, novas oportunidades surgem constantemente.`], business: [`A fortuna comercial de maio é bem-sucedida. Negócios se expandem rapidamente, novas oportunidades surgem.`], love: [`A fortuna amorosa de maio é intensa. Sentimentos se aprofundam, relacionamentos se tornam mais significativos.`], health: [`A saúde de maio permanece alta. A vitalidade corporal é máxima, melhor época para atividade intensa.`], relationships: [`A fortuna interpessoal de maio é ativa. Muitos encontros, atividades sociais se acumulam, relacionamentos florescem.`] },
    6: { overall: [`Junho traz um ponto de virada para ${userData.name}. O verão mostrado mudança de energia, pensamentos internos surgem, intuição se torna importante.`], wealth: [`A fortuna financeira de junho requer cautela. Pausa com novos investimentos, consolidar ativos existentes.`], business: [`A fortuna comercial de junho mostra preocupação. Não é melhor época para novas iniciativas, estabilizar projetos existentes.`], love: [`A fortuna amorosa de junho é contemplativa. Relacionamentos precisam reflexão profunda, compreensão mútua é central.`], health: [`A saúde de junho requer atenção. O calor do verão pode ser cansativo, água e descanso suficientes são importantes.`], relationships: [`A fortuna interpessoal de junho mostra profundidade. Menos encontros, mas mais significativos, conexões verdadeiras se tornam importantes.`] },
    7: { overall: [`Julho é o ápice da paixão para ${userData.name}. O verão pleno traz paixão e força ao nível mais alto, liderança e energia são máximas.`], wealth: [`A fortuna financeira de julho mostra melhora. Oportunidades financeiras surgem novamente, patrimônio cresce rapidamente.`], business: [`A fortuna comercial de julho é expansionista. Negócios crescem rapidamente, novos mercados podem ser explorados.`], love: [`A fortuna amorosa de julho é intensa. Paixão atinge seu pico, relacionamentos se tornam profundos e gratificantes.`], health: [`A saúde de julho é robusta. Força física é máxima, atividade intensa é apoiada.`], relationships: [`A fortuna interpessoal de julho é liderança. Atividades sociais se intensificam, sua influência aumenta.`] },
    8: { overall: [`Agosto é a transição para o outono para ${userData.name}. O verão pleno desvanece, o outono se aproxima, tempo ideal para preparar a transição.`], wealth: [`A fortuna financeira de agosto mostra transição. Planejamento financeiro para o outono é importante, consolidar patrimônio.`], business: [`A fortuna comercial de agosto é reorganização. Revisar estrutura comercial, planejar estratégia de outono.`], love: [`A fortuna amorosa de agosto mostra maturidade. Relacionamentos se tornam mais estáveis, profundidade e compreensão crescem.`], health: [`A saúde de agosto é transicional. Ligeira fadiga é possível, descanso suficiente ajuda.`], relationships: [`A fortuna interpessoal de agosto mostra mudança. Relacionamentos se tornam mais seletivos, conexões verdadeiras permanecem.`] },
    9: { overall: [`Setembro traz colheita para ${userData.name}. O outono significa colheita - plantios anteriores agora trazem frutos, energia tranquila e estável.`], wealth: [`A fortuna financeira de setembro mostra colheita. Resultados financeiros visíveis, patrimônio estável e crescente.`], business: [`A fortuna comercial de setembro é conclusão. Projetos do primeiro ano mostram resultados, planos de outono são implementados.`], love: [`A fortuna amorosa de setembro é cumprida. Relacionamentos mostram seus frutos, satisfação profunda emerge.`], health: [`A saúde de setembro é estável. Corpo e mente estão equilibrados, boa energia.`], relationships: [`A fortuna interpessoal de setembro é sólida. Relacionamentos são firmados, apoio mútuo cresce.`] },
    10: { overall: [`Outubro enfatiza avaliação para ${userData.name}. O outono se aprofunda, avaliação de resultados e planejamento do próximo ano se tornam importantes.`], wealth: [`A fortuna financeira de outubro mostra foco. Revisar planejamento financeiro anual, planejar o próximo ano.`], business: [`A fortuna comercial de outubro é consolidação. Avaliar resultados anuais, planejar estratégia do próximo ano.`], love: [`A fortuna amorosa de outubro é estável. Relacionamentos são firmados, próximos estágios de desenvolvimento são consideráveis.`], health: [`A saúde de outubro é organizada. Medidas preventivas de saúde são importantes, considerar mudança de outono.`], relationships: [`A fortuna interpessoal de outubro é digna. Relacionamentos são estáveis, apreciação mútua é óbvia.`] },
    11: { overall: [`Novembro enfatiza preparação para ${userData.name}. A aproximação do inverno traz urgência de conclusão anual, sprint final é necessário.`], wealth: [`A fortuna financeira de novembro mostra preparação. Planejar fechamento financeiro anual, orçar o próximo ano.`], business: [`A fortuna comercial de novembro é final intenso. Atingir objetivos comerciais anuais, criar balanço anual.`], love: [`A fortuna amorosa de novembro é madura. Relacionamentos são profundos e amadurecidos, futuro compartilhado é previsível.`], health: [`A saúde de novembro mostra fadiga. Preparação para o inverno é importante, descanso suficiente ajuda.`], relationships: [`A fortuna interpessoal de novembro mostra gratidão. Honrar pessoas anuais, conexões profundas se revelam.`] },
    12: { overall: [`Dezembro traz quietude para ${userData.name}. A quietude do inverno significa conclusão anual e preparação para novo ano, meditação e reflexão.`], wealth: [`A fortuna financeira de dezembro mostra retenção. Encerrar finanças anuais, estabelecer objetivos financeiros do novo ano.`], business: [`A fortuna comercial de dezembro é quietude. Encerrar negócio anual, planejar estratégia do novo ano.`], love: [`A fortuna amorosa de dezembro é harmoniosa. Celebrar relacionamentos anuais, começar novo ano juntos.`], health: [`A saúde de dezembro mostra quietude. Descartar fadiga anual, descansar confortavelmente até final do ano.`], relationships: [`A fortuna interpessoal de dezembro mostra conexão profunda. Celebrar pessoas anuais juntos, mostrar gratidão profunda.`] }
  };

  const monthlyTemplatesHi: Record<number, Record<string, string[]>> = {
    1: { overall: [`जनवरी में ${userData.name} के लिए नई शुरुआत की जीवन शक्ति है। नव वर्ष की ऊर्जा सभी क्षेत्रों में सकारात्मक प्रभाव डालती है और आपके भाग्य की ताजी ऊर्जा नई योजनाओं को वास्तविक करने की शक्ति देती है। जनवरी के निर्णय पूरे वर्ष का मार्ग तय करते हैं।`], wealth: [`जनवरी का धन भाग्य नई आय के अवसर दिखाता है। ${userData.name} के लिए यह वर्ष की वित्तीय योजना बनाने का सही समय है - नए आय स्रोत भी दिख सकते हैं। सावधानीपूर्वक निवेश निर्णय लें।`], business: [`जनवरी का व्यावसायिक भाग्य योजना और तैयारी का महीना है। इस वर्ष के व्यावसायिक लक्ष्य स्पष्ट करें और ठोस कार्य योजना बनाएं। आपके भाग्य की ऊर्जा नई शुरुआत के लिए अनुकूल है।`], love: [`जनवरी का प्रेम भाग्य नई मुलाकातों की संभावना दर्शाता है। ${userData.name} का आकर्षण चमकता है - आपके भाग्य की सकारात्मक ऊर्जा अच्छे संबंध लाएगी।`], health: [`जनवरी का स्वास्थ्य भाग्य जीवन शक्ति से भरा है। नव वर्ष की ऊर्जा से सर्वोत्तम स्वास्थ्य बनाए रखें - नियमित जीवन जीएं।`], relationships: [`जनवरी का सामाजिक भाग्य नई संबंध निर्माण का महीना है। नव वर्ष के अभिनंदन में बहुत से लोगों से मिलेंगे - महत्वपूर्ण संबंध बन सकते हैं।`] },
    2: { overall: [`फरवरी ${userData.name} के लिए सावधान तैयारी और नींव डालने का समय है। जनवरी की ऊर्जा जारी रहती है, लेकिन आपके भाग्य की ऊर्जा स्थिर होने लगती है। विस्तृत योजना महत्वपूर्ण हो जाती है।`], wealth: [`फरवरी का धन भाग्य सावधान प्रबंधन की मांग करता है। इस वर्ष की वित्तीय योजना की समीक्षा करें और अनावश्यक खर्च कम करें।`], business: [`फरवरी का व्यावसायिक भाग्य योजना परिष्कृत करने का महीना है। जनवरी की योजना को अधिक ठोस रूप दें और संसाधन तैयार करें।`], love: [`फरवरी का प्रेम भाग्य गहराई और समझ पर जोर देता है। दूसरे को गहराई से समझें और सच्ची बातचीत करें।`], health: [`फरवरी का स्वास्थ्य भाग्य सावधानी की मांग करता है। सर्दी की थकान महसूस हो रही है - पर्याप्त विश्राम लें।`], relationships: [`फरवरी का सामाजिक भाग्य संबंध की गहराई पर जोर देता है। अर्थपूर्ण मानवीय संबंधों पर ध्यान दें।`] },
    3: { overall: [`मार्च ${userData.name} के लिए वास्तविक वसंत की शुरुआत ताजी ऊर्जा लाती है। वसंत की जीवंतता सकारात्मक ऊर्जा में प्रकट होती है - नई परियोजनाएं तेजी से आगे बढ़ती हैं।`], wealth: [`मार्च का धन भाग्य सुधार और अवसर दिखाता है। नए वित्तीय अवसर उत्पन्न होते हैं - इन्हें सक्रियता से खोजें।`], business: [`मार्च का व्यावसायिक भाग्य कार्य और विस्तार है। तैयारी समाप्त - अब ठोस कदम उठाएं।`], love: [`मार्च का प्रेम भाग्य गर्माहट लाता है। संबंध नई ऊर्जा से विकसित होते हैं।`], health: [`मार्च का स्वास्थ्य भाग्य जीवंत है। व्यायाम शुरू करने का अच्छा समय है।`], relationships: [`मार्च का सामाजिक भाग्य नई संबंध विस्तार के अवसर दिखाता है।`] },
    4: { overall: [`अप्रैल ${userData.name} के लिए महत्वपूर्ण मोड़ है। वसंत की चरम स्थिति में विस्तार और अवसर मजबूत होते हैं - मार्च के प्रयास फल देने लगते हैं।`], wealth: [`अप्रैल का धन भाग्य उल्लेखनीय रूप से सुधरता है। वित्तीय निवेश बेहतर परिणाम दिखाता है - संपत्ति दृश्यमान बढ़ती है।`], business: [`अप्रैल का व्यावसायिक भाग्य मजबूत है। व्यावसायिक लक्ष्य निकट आते हैं - नई संभावनाएं दिखाई देती हैं।`], love: [`अप्रैल का प्रेम भाग्य खिलता है। संबंध गहरे अर्थ के साथ विकसित होते हैं।`], health: [`अप्रैल का स्वास्थ्य भाग्य बेहतरीन है। शारीरिक क्षमता अधिकतम है।`], relationships: [`अप्रैल का सामाजिक भाग्य विकास दिखाता है - महत्वपूर्ण लोग प्रकट होते हैं।`] },
    5: { overall: [`मई ${userData.name} के लिए गर्मी की शुरुआत है। गतिविधि शिखर पर है लेकिन थकान भी जमा होने लगती है - संतुलन बनाना महत्वपूर्ण है।`], wealth: [`मई का धन भाग्य जारी सफलता दिखाता है, लेकिन संतुलन आवश्यक है। सावधानीपूर्वक निर्णय लें।`], business: [`मई का व्यावसायिक भाग्य व्यस्त है। प्राथमिकताओं पर ध्यान दें।`], love: [`मई का प्रेम भाग्य स्थिर रहता है। विशेष ध्यान देकर संबंध मजबूत रखें।`], health: [`मई का स्वास्थ्य भाग्य में चेतावनी आती है। थकान जमा हो सकती है - विश्राम महत्वपूर्ण है।`], relationships: [`मई का सामाजिक भाग्य रखरखाव की अवधि है। मौजूदा संबंधों की देखभाल करें।`] },
    6: { overall: [`जून ${userData.name} के लिए गर्मी के बीच ऊर्जा में मोड़ आता है। अंतर्ज्ञान विकसित होता है - आंतरिक प्रतिबिंब महत्वपूर्ण है।`], wealth: [`जून का धन भाग्य विचार करने का समय है। भावी योजना बनाएं - वित्तीय रक्षणात्मक दृष्टिकोण अच्छा है।`], business: [`जून का व्यावसायिक भाग्य पुनर्विचार की अवधि है। महत्वपूर्ण कार्यों पर ध्यान दें - रणनीति समायोजित करें।`], love: [`जून का प्रेम भाग्य अंतर्दृष्टि लाता है। ईमानदार संवाद महत्वपूर्ण है।`], health: [`जून का स्वास्थ्य भाग्य ध्यान की मांग करता है। आंतरिक शांति खोजें।`], relationships: [`जून का सामाजिक भाग्य आत्मचिंतन की अवधि है - गहन संबंधों पर ध्यान दें।`] },
    7: { overall: [`जुलाई ${userData.name} के लिए गर्मी के शीर्ष पर जुनून चरम पर होती है। नेतृत्व शक्ति बढ़ जाती है - महत्वपूर्ण निर्णयों के लिए अनुकूल है।`], wealth: [`जुलाई का धन भाग्य सक्रिय है। सक्रिय निवेश अच्छे परिणाम दे सकते हैं - साहसी निर्णय लें।`], business: [`जुलाई का व्यावसायिक भाग्य शक्तिशाली है। नेतृत्व प्रदर्शन करें - महत्वपूर्ण निर्णय लें।`], love: [`जुलाई का प्रेम भाग्य आकर्षण का समय है। व्यक्तित्व चमकता है - भावनाएं व्यक्त करें।`], health: [`जुलाई का स्वास्थ्य भाग्य उच्च ऊर्जा दिखाता है - व्यायाम स्वास्थ्य बढ़ाता है।`], relationships: [`जुलाई का सामाजिक भाग्य प्रभाव दिखाता है - नेटवर्किंग अवसर आते हैं।`] },
    8: { overall: [`अगस्त ${userData.name} के लिए परिवर्तन काल है। पहली छमाही का सारांश बनाएं - दूसरी छमाही की तैयारी करें।`], wealth: [`अगस्त का धन भाग्य संक्रमण है। मध्य-वर्ष की वित्तीय समीक्षा करें - आवश्यक समायोजन करें।`], business: [`अगस्त का व्यावसायिक भाग्य मूल्यांकन है। पहली छमाही विश्लेषण करें - दूसरी छमाही की रणनीति बनाएं।`], love: [`अगस्त का प्रेम भाग्य परिवर्तन सुझाता है - संबंधों का मूल्यांकन करें।`], health: [`अगस्त का स्वास्थ्य भाग्य संतुलन की मांग करता है - गर्मी की थकान दूर करें।`], relationships: [`अगस्त का सामाजिक भाग्य परिवर्तन काल है - संबंधों का मूल्यांकन करें।`] },
    9: { overall: [`सितंबर ${userData.name} के लिए शरद ऋतु की शुरुआत है - संगठन और फसल काटने का समय। पहली छमाही के प्रयास फल देने लगते हैं।`], wealth: [`सितंबर का धन भाग्य फलाफल का समय है। प्रारंभिक निवेश अब पैदावार दे रहे हैं।`], business: [`सितंबर का व्यावसायिक भाग्य पूर्ण करने का समय है। परियोजनाएं परिणाम दे रही हैं।`], love: [`सितंबर का प्रेम भाग्य शांति लाता है। संबंध परिपक्व होते हैं।`], health: [`सितंबर का स्वास्थ्य भाग्य स्थिर है। गर्मी की थकान दूर - स्वास्थ्य सुधरता है।`], relationships: [`सितंबर का सामाजिक भाग्य परिपक्व संबंध दिखाता है।`] },
    10: { overall: [`अक्टूबर ${userData.name} के लिए वास्तविक परिणामों का मूल्यांकन महत्वपूर्ण है। आने वाले वर्ष की योजना बनाएं।`], wealth: [`अक्टूबर का धन भाग्य विश्लेषण का समय है। वर्ष भर की वित्तीय स्थिति का मूल्यांकन करें।`], business: [`अक्टूबर का व्यावसायिक भाग्य चयन है। अनावश्यक गतिविधियां छोड़ें - मूल कार्य पर ध्यान दें।`], love: [`अक्टूबर का प्रेम भाग्य आकलन है - संबंध की वास्तविकता देखें।`], health: [`अक्टूबर का स्वास्थ्य भाग्य रखरखाव की अवधि है।`], relationships: [`अक्टूबर का सामाजिक भाग्य गहराई पर फोकस है।`] },
    11: { overall: [`नवंबर ${userData.name} के लिए सर्दी निकट है। अंतिम संगठन और संचय का समय है।`], wealth: [`नवंबर का धन भाग्य अंतिम अवसर दिखाता है - वर्ष के अंत में लक्ष्य पूरा करें।`], business: [`नवंबर का व्यावसायिक भाग्य अंतिम दौड़ है - परियोजनाएं समाप्त करें।`], love: [`नवंबर का प्रेम भाग्य कृतज्ञता का समय है - संबंध को मजबूत करें।`], health: [`नवंबर का स्वास्थ्य भाग्य सावधानी की मांग करता है - सर्दी की तैयारी करें।`], relationships: [`नवंबर का सामाजिक भाग्य कृतज्ञता है - महत्वपूर्ण लोगों को धन्यवाद दें।`] },
    12: { overall: [`दिसंबर ${userData.name} के लिए साल समाप्त होता है - शांत समय। ध्यान और प्रतिबिंब करें - नए वर्ष की नींव तैयार करें।`], wealth: [`दिसंबर का धन भाग्य संरक्षण है। वर्षांत की आर्थिक समीक्षा करें - नई योजनाएं बनाएं।`], business: [`दिसंबर का व्यावसायिक भाग्य संपन्न करने का समय है।`], love: [`दिसंबर का प्रेम भाग्य परिवार के साथ समय है - संबंधों को गहरा करें।`], health: [`दिसंबर का स्वास्थ्य भाग्य आराम है - विश्राम लें।`], relationships: [`दिसंबर का सामाजिक भाग्य परिवार के साथ है - समय बिताएं।`] },
  };

  const monthlyTemplatesVi: Record<number, Record<string, string[]>> = {
    1: {
      overall: [`Tháng 1 ${userData.name} cảm nhận được sự sôi động của năm mới. Khí vận hoạt động trong tứ trụ, mang lại cơ hội và khả năng mới. Lựa chọn và hành động trong tháng này sẽ định hình hướng đi của năm. Hãy can đảm mà thận trọng.`],
      wealth: [`Vận may tài lộc tháng 1 báo hiệu các cơ hội thu nhập mới. Hoạt động kinh tế sẽ tích cực, và ${userData.name} có thể tìm thấy những cách kiếm tiền mới.`],
      business: [`Vận may sự nghiệp tháng 1 là thời kỳ bắt đầu mới. Nên lập kế hoạch rõ ràng cho năm và chuẩn bị khởi động các dự án mới.`],
      love: [`Vận may tình yêu tháng 1 mang sự hứng khởi mới. Những cuộc gặp gỡ và kết nối cảm xúc có khả năng xảy ra.`],
      health: [`Vận may sức khỏe tháng 1 tốt. Năng lượng sinh lực cao, là thời điểm tốt để bắt đầu những thói quen sống lành mạnh mới.`],
      relationships: [`Vận may giao tiếp tháng 1 mang sự mở cửa. Những cuộc gặp gỡ xã hội và mối duyên mới có khả năng hình thành.`]
    },
    2: {
      overall: [`Tháng 2 ${userData.name} cần sự thận trọng và chuẩn bị kỹ lưỡng. Khí vận của tháng nhấn mạnh tầm quan trọng của chi tiết và kiểm tra kỹ lưỡng trước khi hành động.`],
      wealth: [`Vận may tài lộc tháng 2 yêu cầu quản lý thận trọng. Tránh quyết định vội vàng, kiểm tra kỹ lưỡng và chuẩn bị kỹ lưỡng.`],
      business: [`Vận may sự nghiệp tháng 2 là thời kỳ lập kế hoạch chi tiết. Hoàn thiện các kế hoạch từ tháng 1 với các chi tiết cụ thể.`],
      love: [`Vận may tình yêu tháng 2 nhấn mạnh sự hiểu biết. Giao tiếp chân thành và sự hiểu biết lẫn nhau trở nên quan trọng.`],
      health: [`Vận may sức khỏe tháng 2 cần chú ý. Tránh làm việc quá sức, nhận biết tín hiệu mệt mỏi từ cơ thể.`],
      relationships: [`Vận may giao tiếp tháng 2 nhấn mạnh chất lượng. Xây dựng những mối quan hệ sâu hơn hơn là mở rộng mạng lưới.`]
    },
    3: {
      overall: [`Tháng 3 ${userData.name} cảm nhận được sức mạnh của mùa xuân. Khí vận phát triển trong tứ trụ, mang lại cơ hội và động lực mới. Đây là thời điểm lý tưởng để bắt đầu những điều mới.`],
      wealth: [`Vận may tài lộc tháng 3 tích cực. Các cơ hội kiếm tiền xuất hiện, hoạt động kinh tế diễn ra tự nhiên.`],
      business: [`Vận may sự nghiệp tháng 3 là thời kỳ khởi động. Các dự án chuẩn bị từ trước có thể bắt đầu, và những cơ hội mới xuất hiện.`],
      love: [`Vận may tình yêu tháng 3 mang sự phát triển. Những mối quan hệ hiện tại sẽ phát triển, những cuộc gặp gỡ mới cũng có thể xảy ra.`],
      health: [`Vận may sức khỏe tháng 3 tốt. Năng lượng tăng cao, điều kiện lý tưởng để bắt đầu tập luyện thường xuyên.`],
      relationships: [`Vận may giao tiếp tháng 3 mang sự mở rộng. Với năng lượng của mùa xuân, những mối quan hệ mới tự nhiên hình thành.`]
    },
    4: {
      overall: [`Tháng 4 ${userData.name} bước vào giai đoạn ổn định và phát triển. Nỗ lực từ những tháng trước bắt đầu cho kết quả, khí vận của tứ trụ hỗ trợ sự trưởng thành.`],
      wealth: [`Vận may tài lộc tháng 4 biểu thị sự tăng trưởng. Những nỗ lực kiếm tiền bắt đầu có kết quả, tài sản tích lũy.`],
      business: [`Vận may sự nghiệp tháng 4 mang kết quả thực tế. Những dự án từ trước có thể đạt những thành tích đáng chú ý.`],
      love: [`Vận may tình yêu tháng 4 mang sự ổn định. Những mối quan hệ phát triển tự nhiên, tình cảm sâu sắc hơn.`],
      health: [`Vận may sức khỏe tháng 4 ở đỉnh cao. Cơ thể ở trong tình trạng tốt nhất, là thời điểm hoàn hảo để đạt được mục tiêu sức khỏe.`],
      relationships: [`Vận may giao tiếp tháng 4 mang tin cậy. Những mối quan hệ trở nên vững chắc hơn, danh tiếng tăng lên.`]
    },
    5: {
      overall: [`Tháng 5 ${userData.name} đạt đỉnh cao của hoạt động. Khí vận mạnh mẽ trong tứ trụ, mang lại những cơ hội tuyệt vời và năng lượng sáng sủa. Đây là thời điểm tốt để nắm bắt cơ hội to lớn.`],
      wealth: [`Vận may tài lộc tháng 5 ở đỉnh cao. Tất cả hoạt động kiếm tiền mang lại kết quả tốt, thu nhập có thể vượt kỳ vọng.`],
      business: [`Vận may sự nghiệp tháng 5 là thời kỳ thành công. Tất cả dự án tiến hành suôn sẻ, những cơ hội mới xuất hiện.`],
      love: [`Vận may tình yêu tháng 5 mang cảm xúc mãnh liệt. Đây là thời kỳ tốt nhất cho những quyết định tình cảm quan trọng.`],
      health: [`Vận may sức khỏe tháng 5 tuyệt vời. Năng lượng cơ thể ở mức cao nhất, có thể hoàn thành những điều không thể.`],
      relationships: [`Vận may giao tiếp tháng 5 mang sức ảnh hưởng. ${userData.name} ở tâm điểm của sự chú ý, những mối quan hệ quan trọng hình thành.`]
    },
    6: {
      overall: [`Tháng 6 ${userData.name} bước vào thời kỳ bán kỳ - đánh giá và điều chỉnh. Khí vận của tứ trụ gợi ý nên tóm tắt nửa năm và chuẩn bị cho nửa năm còn lại.`],
      wealth: [`Vận may tài lộc tháng 6 là thời kỳ kiểm tra. Nên tổng kết tài chính nửa năm, lập kế hoạch chi tiêu cho nửa năm tới.`],
      business: [`Vận may sự nghiệp tháng 6 là thời kỳ đánh giá. Kiểm tra tiến độ các dự án, điều chỉnh chiến lược nếu cần.`],
      love: [`Vận may tình yêu tháng 6 là thời kỳ suy ngẫm. Xem xét mối quan hệ từ giai đoạn nửa năm, định hướng cho giai đoạn tới.`],
      health: [`Vận may sức khỏe tháng 6 yêu cầu cân bằng. Sau những tháng hoạt động mạnh, cần nghỉ ngơi và phục hồi.`],
      relationships: [`Vận may giao tiếp tháng 6 là thời kỳ hợp nhất. Tổng kết những mối quan hệ, giữ những mối liên hệ quan trọng.`]
    },
    7: {
      overall: [`Tháng 7 ${userData.name} cảm nhận sự hào hứng của giữa hè. Khí vận của tứ trụ mạnh mẽ, hỗ trợ lãnh đạo và quyết định can đảm.`],
      wealth: [`Vận may tài lộc tháng 7 mang sự phong phú. Những cơ hội kiếm tiền xuất hiện, hoạt động kinh tế tích cực.`],
      business: [`Vận may sự nghiệp tháng 7 là thời kỳ mở rộng. Những quyết định dũng cảm được hỗ trợ, sẵn sàng mở rộng kinh doanh.`],
      love: [`Vận may tình yêu tháng 7 mang mãnh lực. Cảm xúc sáng sủa, là thời điểm tốt cho những biểu hiện tình cảm can đảm.`],
      health: [`Vận may sức khỏe tháng 7 cao. Năng lượng mạnh mẽ, có thể thực hiện những hoạt động thách thức.`],
      relationships: [`Vận may giao tiếp tháng 7 mang sự lãnh đạo. ${userData.name} trở thành trung tâm của sự chú ý, ảnh hưởng cao.`]
    },
    8: {
      overall: [`Tháng 8 ${userData.name} bước vào thời kỳ chuẩn bị cho mùa thu. Khí vận của tứ trụ chuyển đổi, nhấn mạnh tầm quan trọng của sự thích ứng và chuẩn bị.`],
      wealth: [`Vận may tài lộc tháng 8 là thời kỳ cân bằng. Duy trì những kết quả tốt từ những tháng trước, chuẩn bị cho giai đoạn thu.`],
      business: [`Vận may sự nghiệp tháng 8 là thời kỳ điều chỉnh. Cân nhắc cách tiếp cận, chuẩn bị cho những thay đổi có thể xảy ra.`],
      love: [`Vận may tình yêu tháng 8 là thời kỳ suy ngẫm. Xem xét mối quan hệ, hiểu bản chất thực của tình cảm.`],
      health: [`Vận may sức khỏe tháng 8 yêu cầu chú ý. Sau những tháng hoạt động mạnh, cơ thể cần nghỉ ngơi và điều chỉnh.`],
      relationships: [`Vận may giao tiếp tháng 8 là thời kỳ chọn lọc. Tập trung vào những mối quan hệ chất lượng cao hơn.`]
    },
    9: {
      overall: [`Tháng 9 ${userData.name} bước vào mùa thu - thời kỳ gặt hái. Khí vận của tứ trụ báo hiệu những kết quả từ những nỗ lực từ trước sẽ hiện thực hóa.`],
      wealth: [`Vận may tài lộc tháng 9 là thời kỳ gặt hái. Những khoản đầu tư và nỗ lực kiếm tiền từ trước mang lại kết quả.`],
      business: [`Vận may sự nghiệp tháng 9 mang kết quả thực tế. Những dự án trong năm bắt đầu phát sinh kết quả, cần hoàn thành.`],
      love: [`Vận may tình yêu tháng 9 là thời kỳ cam kết. Mối quan hệ bước vào giai đoạn mới, có thể có quyết định quan trọng.`],
      health: [`Vận may sức khỏe tháng 9 ổn định. Cơ thể tới trạng thái ổn định sau những biến đổi của hè.`],
      relationships: [`Vận may giao tiếp tháng 9 là thời kỳ kết nối. Những mối quan hệ quan trọng trở nên bền bỉ hơn.`]
    },
    10: {
      overall: [`Tháng 10 ${userData.name} tiếp tục giai đoạn gặt hái. Khí vận của tứ trụ hỗ trợ sự đánh giá thực tế và lựa chọn quan trọng.`],
      wealth: [`Vận may tài lộc tháng 10 là thời kỳ lựa chọn. Đánh giá kết quả tài chính, lập kế hoạch cho năm tới.`],
      business: [`Vận may sự nghiệp tháng 10 là thời kỳ chọn lọc. Tập trung vào những dự án chính yếu, hoàn thành những công việc quan trọng.`],
      love: [`Vận may tình yêu tháng 10 là thời kỳ thực tế. Nhìn vào bản chất thực của mối quan hệ, đưa ra quyết định sáng suốt.`],
      health: [`Vận may sức khỏe tháng 10 yêu cầu khám phá. Chú ý đến những tín hiệu sức khỏe, thực hiện kiểm tra định kỳ nếu cần.`],
      relationships: [`Vận may giao tiếp tháng 10 là thời kỳ sâu sắc. Xây dựng những mối quan hệ sâu hơn, loại bỏ những mối liên hệ bề ngoài.`]
    },
    11: {
      overall: [`Tháng 11 ${userData.name} cảm nhận sự tiến gần của năm cuối. Khí vận của tứ trụ nhấn mạnh tầm quan trọng của sự hoàn thiện và chuẩn bị.`],
      wealth: [`Vận may tài lộc tháng 11 là thời kỳ chuẩn bị. Kết thúc những công việc tài chính chưa hoàn thành, chuẩn bị kết toán năm.`],
      business: [`Vận may sự nghiệp tháng 11 là thời kỳ hoàn thành. Kết thúc những dự án còn lại, chuẩn bị cho năm mới.`],
      love: [`Vận may tình yêu tháng 11 là thời kỳ biết ơn. Cảm ơn bạn đời hay những người quan trọng, tăng cường kết nối.`],
      health: [`Vận may sức khỏe tháng 11 yêu cầu chuẩn bị. Tự chuẩn bị cho mùa đông, tăng cường sức đề kháng.`],
      relationships: [`Vận may giao tiếp tháng 11 là thời kỳ lòng biết ơn. Tính toán những mối quan hệ quan trọng trong năm, biểu thị lòng biết ơn.`]
    },
    12: {
      overall: [`Tháng 12 ${userData.name} kết thúc năm trong sự bình yên. Khí vận của tứ trụ nhấn mạnh tầm quan trọng của suy ngẫm và chuẩn bị cho năm mới.`],
      wealth: [`Vận may tài lộc tháng 12 là thời kỳ tổng kết. Kiểm tra kết quả tài chính năm, lập kế hoạch cho năm mới.`],
      business: [`Vận may sự nghiệp tháng 12 là thời kỳ bế mạc. Hoàn thành những công việc còn lại, suy ngẫm về năm qua.`],
      love: [`Vận may tình yêu tháng 12 là thời kỳ gia đình. Dành thời gian với những người yêu thương, tăng cường những liên kết.`],
      health: [`Vận may sức khỏe tháng 12 là thời kỳ phục hồi. Nghỉ ngơi và phục hồi, chuẩn bị năng lượng cho năm mới.`],
      relationships: [`Vận may giao tiếp tháng 12 là thời kỳ gia đình. Tập trung vào những mối quan hệ gia đình, chia sẻ thời gian với những người yêu thương.`]
    }
  };

  const monthlyTemplatesTh: Record<number, Record<string, string[]>> = {
    1: {
      overall: [`มกราคม ${userData.name} มีโชคชะตาที่เต็มไปด้วยชีวิตชีวาของจุดเริ่มต้นใหม่ ด้วยเป็นเดือนแรกของปี พลังงานแห่งปีใหม่มีอิทธิพลทางบวกต่อทุกด้าน พลังงานที่สดใหม่ของสาเหตุให้พลังในการดำเนินการตามแผนใหม่ การเลือกและการกระทำของเดือนมกราคมกำหนดการไหลของปี`, `เดือนมกราคม เดือนแรกของปี เปิดประตูแห่งโอกาสและความเป็นไปได้สำหรับ ${userData.name} พลังงานแข็งแกร่งของสาเหตุกระทำ และคุณสามารถคาดหวังความก้าวหน้าที่รวดเร็วและผลลัพธ์ที่ดีในทุกเรื่อง อย่ากลัวการเริ่มต้นใหม่และไปข้างหน้า`],
      wealth: [`โชคชะตาด้านการเงินในเดือนมกราคมบ่งชี้ถึงโอกาสรายได้ใหม่ ${userData.name} นี่คือช่วงเวลาที่ดีในการวางแผนการเงินประจำปี และพลังงานของสาเหตุอาจนำเอาแหล่งรายได้ใหม่มา หลังการตรวจสอบอย่างรอบคอบ ตัดสินใจลงทุนจะนำผลลัพธ์ที่ดี`, `โชคชะตาด้านการเงินในเดือนมกราคมคือช่วงเวลาในการจัดตั้งรากฐาน ตั้งแผนการจัดการสินทรัพย์ของปี และสำรวจโอกาสในการสร้างรายได้ที่ใช้ประโยชน์จากความพิเศษของปีใหม่`],
      business: [`โชคชะตาด้านธุรกิจในเดือนมกราคมคือเดือนแห่งแผนการและการเตรียมการ ${userData.name} ควรชี้แจงเป้าหมายธุรกิจประจำปี และสร้างแผนการดำเนินการที่เฉพาะเจาะจง พลังงานแข็งแกร่งของสาเหตุให้สภาแวดล้อมที่เหมาะสมสำหรับการเริ่มต้นธุรกิจปีใหม่`, `โชคชะตาด้านธุรกิจในเดือนมกราคมเต็มไปด้วยพลังงานแห่งจุดเริ่มต้น ปีนี้คือเวลาสำคัญในการกำหนดทิศทางและกลยุทธ์ของธุรกิจ และการเตรียมการอย่างรอบคอบกำหนดความสำเร็จตลอดปี`],
      love: [`โชคชะตาด้านความรักในเดือนมกราคมแสดงถึงความเป็นไปได้ของการพบปะใหม่ ${userData.name} 魅力ของคุณส่องแสง และพลังงานของสาเหตุจะนำเอาความเชื่อมโยงที่ดี ความสัมพันธ์ที่มีอยู่ยังจะแข็งแกร่งขึ้นด้วยข่าวสารของปีใหม่`, `โชคชะตาด้านความรักในเดือนมกราคมแสดงความตื่นเต้นและความใหม่ของพลังงาน การพบปะใหม่เป็นไปได้ และความสัมพันธ์ที่มีอยู่อาจพัฒนาเป็นขั้นสูงขึ้น`],
      health: [`โชคชะตาด้านสุขภาพในเดือนมกราคมเต็มไปด้วยชีวิตชีวา ร่างกายและจิตใจของ ${userData.name} ในสภาพที่ดีที่สุด - นิสัยชีวิตที่มีสุขภาพที่สร้างขึ้นในช่วงเวลานี้จะส่งผลต่อชีวิตทั้งหมด รักษาการออกกำลังกายเป็นประจำและวิถีชีวิตที่มีสุขภาพ`, `โชคชะตาด้านสุขภาพในเดือนมกราคมดี ร่างกายและจิตใจทั้งสองอยู่ในสภาพที่เหมาะสม - นี่คือเวลาที่เหมาะสมในการเริ่มต้นนิสัยชีวิตที่มีสุขภาพใหม่`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนมกราคมคือเดือนแห่งการสร้างเครือข่ายใหม่ ${userData.name} คุณจะพบปะผู้คนมากมาย ผ่านการทักทายปีใหม่ - ความเชื่อมโยงที่สำคัญในชีวิตอาจอยู่ในหมู่คนเหล่านี้`, `โชคชะตาด้านความสัมพันธ์ในเดือนมกราคมแสดงความเปิดกว้างและพลังงานแห่งการพบปะ สังเกตรอบข้างอย่างระมัดระวังและสร้างความสัมพันธ์ที่ดี - คุณสามารถพบปะคนที่มีคุณค่าตลอดชีวิตในช่วงเวลานี้`]
    },
    2: {
      overall: [`กุมภาพันธ์ ${userData.name} คือช่วงเวลาแห่งการพิจารณาอย่างรอบคอบและการวางรากฐาน ความเป็นสดใจของเดือนมกราคมยังคงดำเนินต่อ แต่พลังงานของสาเหตุค่อยๆ เปลี่ยนเป็นเสถียรภาพ และการวางแผนโดยละเอียดกลายเป็นสิ่งสำคัญ ทำงานอย่างไม่รีบเร่งและผ่านการตรวจสอบเพียงพอ เพื่อวางรากฐานให้มั่น`, `กุมภาพันธ์ให้ ${userData.name} เวลาแห่งการสำเร็จและการปรับปรุงแผนการ ตรวจสอบแผนของเดือนมกราคมและปรับปรุงชิ้นส่วนที่จำเป็น - การเตรียมการอย่างรอบคอบกำหนดความสำเร็จในภายหลัง`],
      wealth: [`โชคชะตาด้านการเงินในเดือนกุมภาพันธ์ต้องการการจัดการอย่างรอบคอบ ${userData.name} ควรตรวจสอบแผนการเงินประจำปีใหม่ และลดการใช้จ่ายที่ไม่จำเป็น`, `โชคชะตาด้านการเงินในเดือนกุมภาพันธ์มีเสถียรภาพ มุ่งเน้นไปที่การจัดการสินทรัพย์ที่เสถียรในปัจจุบันแทนการลงทุนใหม่`],
      business: [`โชคชะตาด้านธุรกิจในเดือนกุมภาพันธ์คือเดือนแห่งการปรับปรุงแผนการ ${userData.name} ควรจำหน่ายแผนของเดือนมกราคมให้ละเอียดมากขึ้น และเตรียมทรัพยากรที่จำเป็น`, `โชคชะตาด้านธุรกิจในเดือนกุมภาพันธ์คือเวลาของการตรวจสอบรากฐาน ดำเนินการตรวจสอบและเตรียมการทั้งหมดให้เสร็จสิ้นก่อนการผลักดัน`],
      love: [`โชคชะตาด้านความรักในเดือนกุมภาพันธ์เน้นถึงความลึกและความเข้าใจ ${userData.name} ควรเข้าใจคู่ของคุณให้ลึกกว่า และมีการสื่อสารที่จริงใจ นี่คือช่วงเวลาที่สำคัญในการนำความสัมพันธ์ไปยังขั้นสูงขึ้น`, `โชคชะตาด้านความรักในเดือนกุมภาพันธ์แสดงการสมบูรณ์ของความสัมพันธ์ ขั้นตอนต่อไปคือการออกไปจากการพบปะแนวพื้นผิวและมีการสนทนาที่มีความหมาย`],
      health: [`โชคชะตาด้านสุขภาพในเดือนกุมภาพันธ์ต้องระมัดระวัง ${userData.name} อาจรู้สึกถึงความเหนื่อยที่สะสมขณะวิดพื้นฤดูหนาว - พักผ่อนอย่างเพียงพอเป็นสิ่งสำคัญ`, `โชคชะตาด้านสุขภาพในเดือนกุมภาพันธ์คือช่วงเวลาของการฟื้นตัว แก้ความเหนื่อยของฤดูหนาวและเตรียมการต้อนรับฤดูใบไม้ผลิ`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนกุมภาพันธ์เน้นถึงความลึกของความสัมพันธ์ ${userData.name} ควรมุ่งเน้นไปที่ความสัมพันธ์ด้านมนุษยศาสตร์ที่มีความหมายแทนการพบปะแนวพื้นผิว`, `โชคชะตาด้านความสัมพันธ์ในเดือนกุมภาพันธ์คือเวลาแห่งการสร้างความเชื่อถือ ปฏิบัติต่อผู้คนรอบข้างด้วยหัวใจที่จริงใจ`]
    },
    3: {
      overall: [`มีนาคม ${userData.name} มีโชคชะตาที่พบกับชีวิตชีวาของฤดูใบไม้ผลิและพลังงานแห่งการเปลี่ยนแปลงและการเติบโต การเตรียมการจนถึงขณะนี้จะเปลี่ยนเป็นการกระทำ และโอกาสใหม่จะปรากฏขึ้นตามธรรมชาติ ใช้พลังงานแห่งการเติบโตในสาเหตุของคุณอย่างกระตือรือร้น`, `มีนาคมนำพลังงานแห่งการทำใจเข้าและการพิชิตสำหรับ ${userData.name} ประสบการณ์ของการเตรียมการจำนวนมากเริ่มแสดงผลลัพธ์ที่ชัดเจน พลังงานของสาเหตุสนับสนุนการดำเนินการและการแก้ไขสถานการณ์ที่ซับซ้อน - ช่วงเวลานี้เป็นช่วงเวลาที่ส่องแสง`],
      wealth: [`โชคชะตาด้านการเงินในเดือนมีนาคมเป็นผลจากการสะสม ความพยายามของ ${userData.name} เปลี่ยนเป็นกำไร และทรัพย์สินเพิ่มขึ้นอย่างชัดเจน การตัดสินใจลงทุนที่ชาญฉลาดตามพลังงานของสาเหตุจะนำเอาความมั่งคั่งจำนวนมาก`, `โชคชะตาด้านการเงินในเดือนมีนาคมคือช่วงเวลาแห่งความอุดมสมบูรณ์ รากฐานของเดือนก่อนและความพยายามเปลี่ยนเป็นความสำเร็จทางเศรษฐกิจที่แท้จริง`],
      business: [`โชคชะตาด้านธุรกิจในเดือนมีนาคมคือช่วงเวลาแห่งการขยายตัวและความสำเร็จ ${userData.name} สามารถขยายธุรกิจอย่างมีนัยสำคัญบนพื้นฐานของประสบการณ์ที่ผ่านมา และพลังงานที่กระตือรือร้นในสาเหตุสนับสนุนการประกอบการทั้งหมด`, `โชคชะตาด้านธุรกิจในเดือนมีนาคมอยู่ที่จุดสูงสุด ประสบการณ์และความสามารถถึงจุดสูงสุด ขณะเดียวกัน โอกาสธุรกิจใหม่และความเป็นคู่ค้าปรากฏตามธรรมชาติ`],
      love: [`โชคชะตาด้านความรักในเดือนมีนาคมเป็นความลึกและเสถียรภาพ ความสัมพันธ์ของ ${userData.name} ผู้ใหญ่ยิ่งขึ้น และคุณเข้าใจความหมายของความรักที่แท้จริง พลังงานที่เสถียรในสาเหตุจะทำให้ความเชื่อมั่นในความสัมพันธ์ที่ยาวนานลึกซึ้งขึ้น`, `โชคชะตาด้านความรักในเดือนมีนาคมคือช่วงเวลาแห่งความอุทิศและความรับผิดชอบ คุณรู้สึกถึงความหมายของความรักที่แท้จริงกับคู่ชีวิตหรือครอบครัว`],
      health: [`โชคชะตาด้านสุขภาพในเดือนมีนาคมแสดงความเป็นไปได้ที่ดี ร่างกายของ ${userData.name} ไม่แสดงสัญญาณอื่นใดเมื่อเข้าสู่ฤดูใบไม้ผลิ แต่ต้องระมัดระวังเกี่ยวกับการเปลี่ยนแปลงฤดูกาลอื่นๆ พลังงานของสาเหตุชี้ให้เห็นถึงความสำคัญของการป้องกัน`, `โชคชะตาด้านสุขภาพในเดือนมีนาคมเข้าสู่จุดชี้เข็ม ร่างกายเข้าใจการเปลี่ยนแปลงฤดูกาล และการเตรียมการที่เหมาะสมและการจัดการรับประกันสุขภาพตลอดฤดูหนาว`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนมีนาคมนำอิทธิพลและความเชื่อถือ ${userData.name} ได้รับสถานะทางสังคมและอิทธิพลบนพื้นฐานของเครือข่ายในเดือนก่อน พลังงานของสาเหตุชี้ให้เห็นว่าความสัมพันธ์ของช่วงเวลานี้กลายเป็นทรัพย์สินที่ยิ่งใหญ่ที่สุด`, `โชคชะตาด้านความสัมพันธ์ในเดือนมีนาคมเป็นความสำเร็จและความเชื่อถือ ความสัมพันธ์ที่ยาวนานเข้มแข็ง และคู่ค้าที่สำคัญใหม่ยังจะปรากฏขึ้น`]
    },
    4: {
      overall: [`เมษายน ${userData.name} มีโชคชะตาที่มีความสมดุลและเสถียรภาพ ความสดใจของเดือนที่ผ่านมายังคงอยู่ แต่พลังงานของสาเหตุเข้าสู่ส่วน ต้องการให้ความสนใจกับการพัฒนาที่สูงขึ้น ช่วงเวลานี้เหมาะสำหรับการรวมความสำเร็จและการเตรียมการสำหรับการพัฒนาเพิ่มเติม`, `เมษายนนำความเสถียรและการปรับปรุงสำหรับ ${userData.name} พลังงานที่มั่นคงในสาเหตุช่วยให้คุณสามารถจัดเรียงและพัฒนาผลลัพธ์ของเดือนที่ผ่านมา นี่คือเวลาที่เหมาะสมสำหรับการวางแผนระยะปานกลาง`],
      wealth: [`โชคชะตาด้านการเงินในเดือนเมษายนต้องการให้ความสนใจ ความสำเร็จของเดือนที่ผ่านมาต้องการการจัดการที่รอบคอบ ${userData.name} ควรปรับปรุงแผนการเงินและพยายามสร้างระบบการจัดการที่ยั่งยืน`, `โชคชะตาด้านการเงินในเดือนเมษายนต้องการความระมัดระวัง ม่อบการจัดการและการวางแผนที่ชาญฉลาดในการรักษาความสำเร็จทางการเงิน`],
      business: [`โชคชะตาด้านธุรกิจในเดือนเมษายนต้องความสมดุลและการปรับปรุง ${userData.name} ควรรวมผลลัพธ์ของเดือนที่ผ่านมาและปรับปรุงจุดด้อย การเปลี่ยนแปลงและปรับปรุงการตัดสินใจทำให้ธุรกิจแข็งแกร่งขึ้น`, `โชคชะตาด้านธุรกิจในเดือนเมษายนเน้นถึงการพัฒนาในระยะปานกลาง วางแผนเพื่อปรับปรุงและเปลี่ยนแปลงตัวเอง`],
      love: [`โชคชะตาด้านความรักในเดือนเมษายนแสดงความสมดุล ความสัมพันธ์ของ ${userData.name} ต้องการให้ความสนใจอย่างรอบคอบ ยืดหยุ่นและดูแลอย่างรอบคอบ`, `โชคชะตาด้านความรักในเดือนเมษายนต้องการการปรับปรุง นี่คือช่วงเวลาที่เหมาะสำหรับการทำความเข้าใจความสัมพันธ์และการรักษาการพัฒนา`],
      health: [`โชคชะตาด้านสุขภาพในเดือนเมษายนมีความสมดุล ร่างกายของ ${userData.name} เข้าสู่ภาวะสมดุลตามฤดูกาล - การจัดการตัวเองที่เหมาะสมรับประกันสุขภาพที่ดี`, `โชคชะตาด้านสุขภาพในเดือนเมษายนต้องการให้ความสนใจต่อการยืดหยุ่น วิถีชีวิตที่สมดุลเหมาะสำหรับสุขภาพ`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนเมษายนต้องการให้ความสนใจ ความสัมพันธ์ที่ได้รับการพัฒนาในเดือนที่ผ่านมาต้องการการดูแลอย่างรอบคอบ ${userData.name} ควรรักษาและปรับปรุงความสัมพันธ์`, `โชคชะตาด้านความสัมพันธ์ในเดือนเมษายนเน้นถึงการดูแล คุณความสัมพันธ์ที่มีอยู่จำเป็นต้องมีสมมาและการฟื้นตัว`]
    },
    5: {
      overall: [`พฤษภาคม ${userData.name} มีโชคชะตาที่เต็มไปด้วยพลังงานของการเปลี่ยนแปลงที่แข็งแกร่ง การประเมินครึ่งปีแรกและการเตรียมการสำหรับสัปดาห์ที่สอง ต้องการการตัดสินใจสำคัญบางอย่าง พลังงานอีกครั้งในสาเหตุบ่งชี้ถึงความสำคัญของการตัดสินใจ`, `พฤษภาคมนำการเปลี่ยนแปลงและการทำให้ชีวิตส่องแสง ${userData.name} คุณเข้าใจสิ่งที่คุณได้รับเรียนรู้ในช่วง 4 เดือนแรก และความพยายามเหล่านั้นเริ่มปรากฏออกมา นี่คือโอกาสที่ดีในการเปลี่ยนแปลง`],
      wealth: [`โชคชะตาด้านการเงินในเดือนพฤษภาคมแสดงโอกาสใหม่ ${userData.name} อาจพบกับโอกาสที่จะเพิ่มรายได้ และการตัดสินใจของบ่างอักษรอาจให้ผลลัพธ์ที่ดี`, `โชคชะตาด้านการเงินในเดือนพฤษภาคมมีเสถียรภาพของการเติบโต รายได้อยู่ในช่วงที่มั่นคง และมีแนวโน้มที่จะเพิ่มขึ้น`],
      business: [`โชคชะตาด้านธุรกิจในเดือนพฤษภาคมคือช่วงเวลาของการเปลี่ยนแปลงอย่างมีนัยสำคัญ ${userData.name} ต้องการพิจารณาการแนวทางใหม่และการแก้ไข การตัดสินใจเพิ่มเติมในจุดนี้กำหนดทิศทางของธุรกิจสำหรับระยะ 6 เดือน`, `โชคชะตาด้านธุรกิจในเดือนพฤษภาคมอยู่ในจุดเปลี่ยน ทีมองค์ประกอบธุรกิจ ได้รับการอัปเดต การตัดสินใจและการกำหนดเป้าหมายใหม่จำเป็น`],
      love: [`โชคชะตาด้านความรักในเดือนพฤษภาคมมีความท้าทาย ความสัมพันธ์ของ ${userData.name} ต้องมีการปรับตัวบางอย่าง แต่สิ่งเหล่านี้นำไปสู่ความสำเร็จที่ยิ่งใหญ่ หน้าที่ของคู่ชีวิตต้องอยู่บนพื้นฐานใหม่`, `โชคชะตาด้านความรักในเดือนพฤษภาคมมีการเปลี่ยนแปลง ความสัมพันธ์ต้องการความพยายามเพิ่มเติมสำหรับความก้าวหน้า`],
      health: [`โชคชะตาด้านสุขภาพในเดือนพฤษภาคมต้องระมัดระวัง ร่างกายของ ${userData.name} เข้าสู่ฤดูร้อนและการเปลี่ยนแปลงของสภาพอากาศ - ดูแลตนเองอย่างระมัดระวัง`, `โชคชะตาด้านสุขภาพในเดือนพฤษภาคมต้องให้ความสนใจต่อการป้องกัน การเปลี่ยนแปลงฤดูกาลต้องการการปรับตัวของร่างกาย`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนพฤษภาคมมีการเปลี่ยนแปลง ความสัมพันธ์เก่าจำเป็นต้องประเมินใหม่ และความสัมพันธ์ใหม่อาจปรากฏขึ้น ${userData.name} ต้องเปิดกว้างต่อการเปลี่ยนแปลง`, `โชคชะตาด้านความสัมพันธ์ในเดือนพฤษภาคมต้องการให้ความสนใจต่อการปรับปรุง การสื่อสารที่ชัดเจนกับผู้อื่นจำเป็น`]
    },
    6: {
      overall: [`มิถุนายน ${userData.name} มีโชคชะตาที่ร่มเงาด้วยเซี่ยงซี่ฤดูร้อน การเปลี่ยนแปลงที่เกิดขึ้นจนถึงตอนนี้ได้ผลงาน และพลังงานของสาเหตุค่อยๆ ด้านหลัง ช่วงเวลานี้เป็นช่วงเวลาแห่งการเบิกออกและการสะสมพลัง ไม่ควรเร่งรีบ`, `มิถุนายนนำการรวมตัวและการสะสมพลังสำหรับ ${userData.name} ความปั่นป่วนของเดือนก่อนปลอบใจ และพลังงานเข้าสู่สภาวะการรักษา ช่วงเวลานี้เหมาะสำหรับการพักผ่อนและการชาร์จพลังงานอีกครั้ง`],
      wealth: [`โชคชะตาด้านการเงินในเดือนมิถุนายนต้องให้ความสนใจ ความมั่งคั่งนั้นไม่มีการขยายตัว แต่มีเสถียรภาพ ${userData.name} ควรรักษารายได้ที่ได้รับและหลีกเลี่ยงการใช้จ่ายที่ไม่ควร`, `โชคชะตาด้านการเงินในเดือนมิถุนายนเป็นเสถียรภาพ ลดการใช้จ่ายที่ไม่จำเป็นและรักษาสภาพการเงินปัจจุบัน`],
      business: [`โชคชะตาด้านธุรกิจในเดือนมิถุนายนต้องความประมาณน้อย ${userData.name} ควรรักษาสภาพธุรกิจปัจจุบันแทนที่จะติดตามความเสี่ยง ช่วงเวลาแห่งการรักษาและการสะสมพลังสำหรับการก้าวต่อไป`, `โชคชะตาด้านธุรกิจในเดือนมิถุนายนต้องให้ความสนใจต่อความเสถียร รักษาสิ่งที่มีอยู่และเตรียมพลังสำหรับการสู้รบระหว่างครึ่งหลังของปี`],
      love: [`โชคชะตาด้านความรักในเดือนมิถุนายนมีความสงบสุข ความสัมพันธ์ของ ${userData.name} ต้องการการรักษาและการเนื่องสายเวลา ช่วงเวลาแห่งการชื่นชมและการสะสมความสัมพันธ์`, `โชคชะตาด้านความรักในเดือนมิถุนายนเป็นสงบ ให้ความสนใจต่อการชื่นชมคู่ชีวิตและการรักษาความสัมพันธ์`],
      health: [`โชคชะตาด้านสุขภาพในเดือนมิถุนายนต้องให้ความสนใจต่อการหลีกเลี่ยง ร่างกายของ ${userData.name} เข้าสู่ฤดูร้อนอย่างเต็มที่ - พักผ่อนเพียงพอและการชลประทานเป็นสิ่งสำคัญ`, `โชคชะตาด้านสุขภาพในเดือนมิถุนายนต้องระมัดระวังเกี่ยวกับความเหนื่อย รักษาทีมของคุณอย่างรอบคอบในฤดูร้อน`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนมิถุนายนต้องให้ความสนใจต่อการรักษา ความสัมพันธ์ที่มีอยู่ต้องดูแลและแสดงความชื่นชมค่า ${userData.name} ระงับการสร้างความสัมพันธ์ใหม่ชั่วคราว`, `โชคชะตาด้านความสัมพันธ์ในเดือนมิถุนายนคือช่วงเวลาแห่งการเนื่องสายเวลา ลงลึกและชื่นชมความสัมพันธ์ที่มีอยู่`]
    },
    7: {
      overall: [`กรกฎาคม ${userData.name} มีโชคชะตาที่ปล่อยออกด้วยความแข็งแกร่ง พลังงานของสาเหตุเพิ่มขึ้นอีกครั้ง และความพยายามใหม่เริ่มจนตอนนี้ ช่วงเวลานี้เป็นเวลาแห่งการขยายตัวอีกครั้งหลังจากการพักผ่อน ใช้ประโยชน์จากโอกาส`, `กรกฎาคมนำการปล่อยตัวอีกครั้งสำหรับ ${userData.name} พลังงานอีกครั้งไหลเข้า และคุณได้รับการชาร์จด้วยพลังสำหรับการสู้รบของครึ่งปีสุดท้าย นี่คือเวลาที่เหมาะสำหรับการก้าวต่อไป`],
      wealth: [`โชคชะตาด้านการเงินในเดือนกรกฎาคมแสดงโอกาสใหม่ ${userData.name} อาจพบกับโอกาสที่จะก้าวไปอีก และการรายได้อาจมีแนวโน้มขึ้น`, `โชคชะตาด้านการเงินในเดือนกรกฎาคมเป็นของคุณ พลังงานใหม่นำโอกาส และรายได้อาจเพิ่มขึ้น`],
      business: [`โชคชะตาด้านธุรกิจในเดือนกรกฎาคมคือช่วงเวลาแห่งการขยายตัวใหม่ ${userData.name} สามารถเริ่มต้นโครงการใหม่และการพยายามใหม่ พลังงานอีกครั้งสนับสนุนการประกอบการและการขยายตัว`, `โชคชะตาด้านธุรกิจในเดือนกรกฎาคมคือการเริ่มต้นใหม่ พลังงานฟื้นตัวและสามารถสนับสนุนการสู้รบใหม่`],
      love: [`โชคชะตาด้านความรักในเดือนกรกฎาคมมีความตื่นเต้นใหม่ ความสัมพันธ์ของ ${userData.name} เข้าสู่จังหวะใหม่ และอาจมีการพัฒนาใหม่`, `โชคชะตาด้านความรักในเดือนกรกฎาคมมีการปล่อยตัว ความสัมพันธ์ต้องการพลังงานใหม่และทิศทางใหม่`],
      health: [`โชคชะตาด้านสุขภาพในเดือนกรกฎาคมมีพลังงานฟื้นตัว ร่างกายของ ${userData.name} ได้รับการชาร์จพลังงานใหม่ - ความเป็นไปได้ของการฟื้นตัวจากความเหนื่อยในเดือนก่อน`, `โชคชะตาด้านสุขภาพในเดือนกรกฎาคมมีพลังงานใหม่ ร่างกายสามารถฟื้นตัวและเข้มแข็งขึ้น`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนกรกฎาคมมีโอกาสใหม่ ${userData.name} สามารถเริ่มต้นความสัมพันธ์ใหม่หรือพัฒนาความสัมพันธ์เดิม พลังงานใหม่นำเอาความเป็นไปได้`, `โชคชะตาด้านความสัมพันธ์ในเดือนกรกฎาคมมีการปล่อยตัว ความสัมพันธ์เข้าสู่ระยะใหม่และมีโอกาสใหม่`]
    },
    8: {
      overall: [`สิงหาคม ${userData.name} มีโชคชะตาที่แข็งแกร่งและผลผลิตสูง พลังงานอีกครั้งไหลเข้า และความพยายามของการขยายตัวเริ่มผลงาน ช่วงเวลานี้เป็นเวลาแห่งความสำเร็จและการเก็บเกี่ยว อย่าคิดวูบวาบ`, `สิงหาคมนำความแข็งแกร่งและผลผลิตสำหรับ ${userData.name} พลังงานแข็งแกร่งของสาเหตุสนับสนุนทุกอย่าง ช่วงเวลานี้เป็นจุดสูงสุดของปี`],
      wealth: [`โชคชะตาด้านการเงินในเดือนสิงหาคมคือช่วงเวลาแห่งความสำเร็จ ความพยายามของ ${userData.name} กำหนดผลลัพธ์ที่มองเห็นได้ และรายได้มีแนวโน้มขึ้นอย่างมีนัยสำคัญ`, `โชคชะตาด้านการเงินในเดือนสิงหาคมเป็นของคุณ พลังงานแข็งแกร่งนำเอาความมั่งคั่ง และการตัดสินใจของการลงทุนมีแนวโน้มดี`],
      business: [`โชคชะตาด้านธุรกิจในเดือนสิงหาคมอยู่ที่จุดสูงสุด ${userData.name} ความพยายามมากมายรวบรวมผลมากมาย และธุรกิจเข้าสู่ระยะแห่งความสำเร็จ อย่าคิดวูบวาบ`, `โชคชะตาด้านธุรกิจในเดือนสิงหาคมเป็นจุดสูงสุด พลังงานแข็งแกร่งและผลผลิตสูง`],
      love: [`โชคชะตาด้านความรักในเดือนสิงหาคมมีความพึงพอใจสูง ความสัมพันธ์ของ ${userData.name} ปรากฏในผลงานที่ดี และความแข็งแกร่งของความรักสูง`, `โชคชะตาด้านความรักในเดือนสิงหาคมคือจุดสูงสุด ความรักแสดงอย่างชัดเจน และความสัมพันธ์อยู่ในสภาพที่ดีที่สุด`],
      health: [`โชคชะตาด้านสุขภาพในเดือนสิงหาคมดี ร่างกายของ ${userData.name} อยู่ในสภาพที่ดีที่สุด - ใช้พลังงานนี้เพื่อสร้างความสุขภาพมั่นคง`, `โชคชะตาด้านสุขภาพในเดือนสิงหาคมเป็นของคุณ ร่างกายในสภาพที่ดีที่สุด`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนสิงหาคมมีการเพิ่มพูนอย่างมาก ${userData.name} ความสัมพันธ์เข้าสู่ระยะแห่งความมั่นใจและความรู้สึกอันดี`, `โชคชะตาด้านความสัมพันธ์ในเดือนสิงหาคมคือจุดสูงสุด ความสัมพันธ์ผลงานดี และการเชื่อถือสูง`]
    },
    9: {
      overall: [`กันยายน ${userData.name} มีโชคชะตาที่ลดลงจากจุดสูง แม้ว่ามันยังคงโปรดปราน ช่วงเวลานี้เป็นเวลาแห่งการสรุปครึ่งปี และการเตรียมการสำหรับครึ่งปีสุดท้าย พลังงานของสาเหตุลดลง แต่ยังสามารถสนับสนุนความพยายามเพิ่มเติม`, `กันยายนนำการสรุปและการเตรียมการสำหรับ ${userData.name} ความแข็งแกร่งของเดือนที่ผ่านมายังคงอยู่ แต่พลังงานค่อยๆ เปลี่ยน ช่วงเวลานี้เหมาะสำหรับการประเมินและการวางแผนอีกครั้ง`],
      wealth: [`โชคชะตาด้านการเงินในเดือนกันยายนต้องระมัดระวัง ความมั่งคั่งของเดือนก่อนต้องการการจัดการที่รอบคอบ ${userData.name} ควรเตรียมตัวสำหรับช่วงเวลาในอนาคต`, `โชคชะตาด้านการเงินในเดือนกันยายนต้องให้ความสนใจต่อการรักษา จัดการความมั่งคั่งที่มีอยู่`],
      business: [`โชคชะตาด้านธุรกิจในเดือนกันยายนต้องความสรุปและการเตรียมการ ${userData.name} ควรรวบรวมผลงานครึ่งปีและประเมินผล วางแผนใหม่สำหรับครึ่งปีสุดท้าย`, `โชคชะตาด้านธุรกิจในเดือนกันยายนเป็นเวลาแห่งการประเมิน สรุปผลลัพธ์ของหกเดือนแรก`],
      love: [`โชคชะตาด้านความรักในเดือนกันยายนต้องการให้ความสนใจ ความสัมพันธ์ของ ${userData.name} ต้องการการประเมินและการปรับปรุง`, `โชคชะตาด้านความรักในเดือนกันยายนต้องการความคิดสร้างสรรค์ ความสัมพันธ์ต้องการเป็นกำลังในการพัฒนา`],
      health: [`โชคชะตาด้านสุขภาพในเดือนกันยายนมีการลดลง ร่างกายของ ${userData.name} มีการเปลี่ยนแปลงเข้าสู่ฤดูหนาว - ดูแลตนเองอย่างระมัดระวัง`, `โชคชะตาด้านสุขภาพในเดือนกันยายนต้องระมัดระวัง เข้าสู่ฤดูหนาว ดูแลตนเอง`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนกันยายนต้องการให้ความสนใจต่อการประเมิน ความสัมพันธ์ต้องการการปรับปรุงในขั้นนี้ ${userData.name} ต้องทบทวน`, `โชคชะตาด้านความสัมพันธ์ในเดือนกันยายนต้องการการทบทวน ประเมินความสัมพันธ์`]
    },
    10: {
      overall: [`ตุลาคม ${userData.name} มีโชคชะตาที่มีความผันผวน การเปลี่ยนแปลงเข้าสู่ฤดูหนาว และพลังงานของสาเหตุเปลี่ยนไป ช่วงเวลานี้เป็นเวลาแห่งความระมัดระวัง ต้องมีการปรับตัวต่อการเปลี่ยนแปลง`, `ตุลาคมนำความผันผวนและการปรับตัวสำหรับ ${userData.name} พลังงานมีการเปลี่ยนแปลง และช่วงเวลานี้ต้องใจต่อการเปลี่ยนแปลง`],
      wealth: [`โชคชะตาด้านการเงินในเดือนตุลาคมมีความไม่แน่นอน ${userData.name} ควรระมัดระวังกับการตัดสินใจทางการเงิน และเตรียมตัวสำหรับการเปลี่ยนแปลง`, `โชคชะตาด้านการเงินในเดือนตุลาคมต้องระมัดระวัง ระงับการตัดสินใจที่สำคัญชั่วคราว`],
      business: [`โชคชะตาด้านธุรกิจในเดือนตุลาคมมีความท้าทาย ${userData.name} ต้องระมัดระวังกับการตัดสินใจและการเปลี่ยนแปลง ช่วงเวลานี้เน้นถึงความสำคัญของการปรับตัว`, `โชคชะตาด้านธุรกิจในเดือนตุลาคมต้องระมัดระวัง การเปลี่ยนแปลงเข้ามา`],
      love: [`โชคชะตาด้านความรักในเดือนตุลาคมมีความท้าทาย ความสัมพันธ์ของ ${userData.name} ต้องการการปรับตัว ช่วงเวลานี้ต่างจากเดือนที่ผ่านมา`, `โชคชะตาด้านความรักในเดือนตุลาคมต้องระมัดระวัง ความสัมพันธ์มีการเปลี่ยนแปลง`],
      health: [`โชคชะตาด้านสุขภาพในเดือนตุลาคมต้องระมัดระวัง ร่างกายของ ${userData.name} เข้าสู่ฤดูหนาว - ป้องกันไข้และมีการออกแบบหนาวเข้า`, `โชคชะตาด้านสุขภาพในเดือนตุลาคมต้องระมัดระวัง ป้องกันโรค`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนตุลาคมต้องระมัดระวัง ความสัมพันธ์มีการเปลี่ยนแปลง ${userData.name} ต้องปรับตัว`, `โชคชะตาด้านความสัมพันธ์ในเดือนตุลาคมต้องระมัดระวัง ความสัมพันธ์ต้องการการปรับ`]
    },
    11: {
      overall: [`พฤศจิกายน ${userData.name} มีโชคชะตาที่เข้าสู่ฤดูหนาว พลังงานของสาเหตุลดลงไปอีก ช่วงเวลานี้เป็นเวลาแห่งการสงบและการรักษา ต้องมีการลดความเร่งรีบและเน้นถึงการป้องกัน`, `พฤศจิกายนนำการสงบและการรักษาสำหรับ ${userData.name} พลังงานลดลง แต่นี่เป็นเวลาที่เหมาะสำหรับการสะสมพลังอีกครั้ง ช่วงเวลานี้เหมาะสำหรับการพักผ่อนและการป้องกัน`],
      wealth: [`โชคชะตาด้านการเงินในเดือนพฤศจิกายนต้องให้ความสนใจต่อการป้องกัน ${userData.name} รายได้ไม่มีการขยายตัว ควรรักษาสิ่งที่มี`, `โชคชะตาด้านการเงินในเดือนพฤศจิกายนต้องรักษา ไม่ควรมีการขยายตัว`],
      business: [`โชคชะตาด้านธุรกิจในเดือนพฤศจิกายนต้องให้ความสนใจต่อการป้องกัน ${userData.name} ควรรักษาธุรกิจปัจจุบัน ปลดปล่อยการขยายตัวชั่วคราว`, `โชคชะตาด้านธุรกิจในเดือนพฤศจิกายนต้องรักษา ไม่ควรเสี่ยง`],
      love: [`โชคชะตาด้านความรักในเดือนพฤศจิกายนเป็นเวลาแห่งการสงบ ความสัมพันธ์ของ ${userData.name} เข้าสู่ฤดูหนาว - ต้องการการดูแลอย่างนุ่มนวลและการที่จริงใจ`, `โชคชะตาด้านความรักในเดือนพฤศจิกายนต้องรักษา ความสัมพันธ์ต้องการการดูแลนุ่มนวล`],
      health: [`โชคชะตาด้านสุขภาพในเดือนพฤศจิกายนต้องระมัดระวัง ร่างกายของ ${userData.name} เข้าสู่ฤดูหนาวอย่างเต็มที่ - ต้องมีการป้องกันและการดูแลตนเอง`, `โชคชะตาด้านสุขภาพในเดือนพฤศจิกายนต้องป้องกัน เข้าสู่ฤดูหนาว`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนพฤศจิกายนต้องรักษา ความสัมพันธ์เข้าสู่ฤดูหนาว - ต้องการการดูแลอย่างนุ่มนวล ${userData.name} ให้ความสนใจ`, `โชคชะตาด้านความสัมพันธ์ในเดือนพฤศจิกายนต้องรักษา ให้ความสนใจ`]
    },
    12: {
      overall: [`ธันวาคม ${userData.name} มีโชคชะตาที่ปิดท้ายปี พลังงานของสาเหตุเข้าสู่ช่วงสุดท้าย ช่วงเวลานี้เป็นเวลาแห่งการสรุปและการเตรียมการสำหรับปีใหม่ ต้องมีการทบทวนปีที่ผ่านมาและการตั้งเป้าหมายใหม่`, `ธันวาคมนำการปิดท้ายปีและการเตรียมการสำหรับปีใหม่สำหรับ ${userData.name} ปีสิ้นสุดลง และเวลาแห่งการสรุป ตั้งเป้าหมายใหม่และเตรียมพลังสำหรับปีใหม่`],
      wealth: [`โชคชะตาด้านการเงินในเดือนธันวาคมเป็นเวลาแห่งการประเมิน ${userData.name} ควรประเมินทางการเงินประจำปี และเตรียมงบประมาณสำหรับปีใหม่`, `โชคชะตาด้านการเงินในเดือนธันวาคมต้องประเมิน ประเมินปีที่ผ่านมา`],
      business: [`โชคชะตาด้านธุรกิจในเดือนธันวาคมเป็นเวลาแห่งการสรุป ${userData.name} ควรรวบรวมผลประจำปี และวางแผนสำหรับปีใหม่ ตั้งเป้าหมายใหม่`, `โชคชะตาด้านธุรกิจในเดือนธันวาคมต้องสรุป เตรียมการสำหรับปีใหม่`],
      love: [`โชคชะตาด้านความรักในเดือนธันวาคมเป็นเวลาแห่งการทบทวน ความสัมพันธ์ของ ${userData.name} ต้องการการประเมิน และเตรียมการสำหรับอนาคต`, `โชคชะตาด้านความรักในเดือนธันวาคมต้องทบทวน ประเมินความสัมพันธ์`],
      health: [`โชคชะตาด้านสุขภาพในเดือนธันวาคมต้องระมัดระวัง ร่างกายของ ${userData.name} เข้าสู่สิ้นปี - ดูแลตนเองอย่างรอบคอบและเตรียมตัวสำหรับปีใหม่`, `โชคชะตาด้านสุขภาพในเดือนธันวาคมต้องระมัดระวัง เข้าสู่สิ้นปี`],
      relationships: [`โชคชะตาด้านความสัมพันธ์ในเดือนธันวาคมเป็นเวลาแห่งการทบทวน ความสัมพันธ์ของ ${userData.name} ต้องการการประเมิน - ตั้งเป้าหมายใหม่ร่วมกับคู่ชีวิต`, `โชคชะตาด้านความสัมพันธ์ในเดือนธันวาคมต้องทบทวน เตรียมการสำหรับปีใหม่`]
    }
  };

  const templates = language === 'en' ? monthlyTemplatesEn : (language === 'ja' ? monthlyTemplatesJa : (language === 'zh' ? monthlyTemplatesZh : (language === 'es' ? monthlyTemplatesEs : (language === 'fr' ? monthlyTemplatesFr : (language === 'de' ? monthlyTemplatesDe : (language === 'pt' ? monthlyTemplatesPt : (language === 'hi' ? monthlyTemplatesHi : (language === 'vi' ? monthlyTemplatesVi : (language === 'th' ? monthlyTemplatesTh : monthlyTemplates)))))))));
  const monthData = templates[month];
  if (!monthData) {
    return language === 'en' ? 'Unable to load fortune information.' : (language === 'hi' ? 'भाग्य जानकारी लोड नहीं की जा सकी।' : (language === 'ja' ? '運勢情報を読み込めません。' : (language === 'vi' ? 'Không thể tải thông tin vận mệnh.' : (language === 'th' ? 'ไม่สามารถโหลดข้อมูลโชคชะตา' : '운세 정보를 불러올 수 없습니다.'))));
  }

  const categoryTemplates = monthData[category] || monthData.overall;
  return categoryTemplates[categoryHash % categoryTemplates.length] || (language === 'en' ? 'Unable to load fortune information.' : (language === 'hi' ? 'भाग्य जानकारी लोड नहीं की जा सकी।' : (language === 'ja' ? '運勢情報を読み込めません。' : (language === 'vi' ? 'Không thể tải thông tin vận mệnh.' : (language === 'th' ? 'ไม่สามารถโหลดข้อมูลโชคชะตา' : '운세 정보를 불러올 수 없습니다.')))));
}

// 사주 계산
export function generateSaju(userData: UserData): {
  yearPillar: string;
  monthPillar: string;
  dayPillar: string;
  timePillar: string;
  zodiac: string;
} {
  const dateParts = userData.date.split('-');
  const year = parseInt(dateParts[0]);
  const zodiacAnimals = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  const zodiacIdx = (year - 1900) % 12;
  
  const heavenStems = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  const earthBranches = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

  const yearStemIdx = year % 10;
  const yearBranchIdx = year % 12;

  return {
    yearPillar: `${heavenStems[yearStemIdx]}${earthBranches[yearBranchIdx]}`,
    monthPillar: `${heavenStems[(year % 10 + Math.floor(parseInt(dateParts[1]) / 3)) % 10]}${earthBranches[(parseInt(dateParts[1]) - 1) % 12]}`,
    dayPillar: `${heavenStems[Math.abs(parseInt(dateParts[2])) % 10]}${earthBranches[Math.abs(parseInt(dateParts[2])) % 12]}`,
    timePillar: `${heavenStems[(yearStemIdx * 2 + Math.floor(parseInt(userData.time.split(':')[0]) / 2)) % 10]}${earthBranches[Math.floor(parseInt(userData.time.split(':')[0]) / 2) % 12]}`,
    zodiac: zodiacAnimals[zodiacIdx]
  };
}

// 오행 분석
export function generateFiveElementsAnalysis(userData: UserData): {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
} {
  const hash = generateUserHash(userData);
  const wood = 12 + (hash % 20);
  const fire = 14 + ((hash >> 5) % 20);
  const earth = 16 + ((hash >> 10) % 20);
  const metal = 13 + ((hash >> 15) % 20);
  const total = wood + fire + earth + metal;
  const water = 100 - total;

  return {
    wood: Math.max(10, Math.min(30, wood)),
    fire: Math.max(10, Math.min(30, fire)),
    earth: Math.max(10, Math.min(30, earth)),
    metal: Math.max(10, Math.min(30, metal)),
    water: Math.max(10, Math.min(30, water))
  };
}

export function generateCompatibility(person1: UserData, person2: UserData, language: string = 'ko'): string {
  const hash1 = generateUserHash(person1);
  const hash2 = generateUserHash(person2);
  const combinedHash = hash1 + hash2;
  
  // 기본 점수 계산
  const baseScore = 60 + (combinedHash % 40);
  const compatibility = Math.min(100, baseScore);
  
  // 생년월일 분석
  const date1 = person1.date.replace(" (음력)", "").replace(" (चंद्र)", "").replace(" (चंद्र तिथि)", "").split("-");
  const date2 = person2.date.replace(" (음력)", "").replace(" (चंद्र)", "").replace(" (चंद्र तिथि)", "").split("-");
  const [year1, month1, day1] = [parseInt(date1[0]), parseInt(date1[1]), parseInt(date1[2])];
  const [year2, month2, day2] = [parseInt(date2[0]), parseInt(date2[1]), parseInt(date2[2])];
  
  // 띠 계산 (양력 기준)
  const zodiacAnimalsKo = ["쥐", "소", "호랑이", "토끼", "용", "뱀", "말", "양", "원숭이", "닭", "개", "돼지"];
  const zodiacAnimalsEn = ["Rat", "Ox", "Tiger", "Rabbit", "Dragon", "Snake", "Horse", "Goat", "Monkey", "Rooster", "Dog", "Pig"];
  const zodiacAnimalsJa = ["鼠", "牛", "虎", "兎", "龍", "蛇", "馬", "羊", "猿", "鶏", "犬", "豚"];
  const zodiacAnimalsEs = ["Rata", "Buey", "Tigre", "Conejo", "Dragón", "Serpiente", "Caballo", "Cabra", "Mono", "Gallo", "Perro", "Cerdo"];
  const zodiacAnimalsFr = ["Rat", "Buffle", "Tigre", "Lapin", "Dragon", "Serpent", "Cheval", "Chèvre", "Singe", "Coq", "Chien", "Cochon"];
  const zodiacAnimalsPt = ["Rato", "Boi", "Tigre", "Coelho", "Dragão", "Cobra", "Cavalo", "Cabra", "Macaco", "Galo", "Cão", "Porco"];
  const zodiacAnimalsHi = ["चूहा", "गाय", "बाघ", "खरगोश", "ड्रेगन", "सांप", "घोड़ा", "बकरी", "बंदर", "मुर्गा", "कुत्ता", "सुअर"];
  const zodiacAnimalsVi = ["Chuột", "Trâu", "Hổ", "Thỏ", "Rồng", "Rắn", "Ngựa", "Dê", "Khỉ", "Gà", "Chó", "Lợn"];
  const zodiacAnimalsTh = ["หนู", "วัว", "เสือ", "กระต่าย", "มังกร", "งู", "ม้า", "แพะ", "ลิง", "ไก่", "สุนัข", "หมู"];
  const zodiacAnimals = language === 'ja' ? zodiacAnimalsJa : (language === 'en' ? zodiacAnimalsEn : (language === 'es' ? zodiacAnimalsEs : (language === 'fr' ? zodiacAnimalsFr : (language === 'pt' ? zodiacAnimalsPt : (language === 'hi' ? zodiacAnimalsHi : (language === 'vi' ? zodiacAnimalsVi : (language === 'th' ? zodiacAnimalsTh : zodiacAnimalsKo)))))));
  const zodiac1 = zodiacAnimals[(year1 - 1900) % 12];
  const zodiac2 = zodiacAnimals[(year2 - 1900) % 12];
  
  // 띠 궁합 분석 (해시 기반)
  const zodiacHash = Math.abs((year1 - 1900) - (year2 - 1900)) % 12;
  let zodiacAnalysis = "";
  if (language === 'ja') {
    if (zodiacHash === 0) zodiacAnalysis = "同じ干支：性格がとても似ていて、共感能力に優れ、相互の立場をよく理解できます。ただし同じ弱点を持つ可能性があるため、一緒に補う努力が必要です。";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "三合：自然で調和した関係です。互いに異なるエネルギーが完璧に相生し、一緒にいるときにシナジー効果が現れます。";
    else if (zodiacHash === 6) zodiacAnalysis = "対立：エネルギーが衝突する可能性がありますが、この違いが実はバランスの取れた関係を作ることができます。相互理解と尊重が重要です。";
    else zodiacAnalysis = "協力：互いに異なる強みを持っており、補完的です。違いを認め、一緒に成長できるよい関係です。";
  } else if (language === 'en') {
    if (zodiacHash === 0) zodiacAnalysis = "Same Sign: Your personalities are very similar, giving you excellent empathy. You understand each other's perspectives well. However, you may share similar weaknesses, so working together to supplement them is important.";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "Trine: Your relationship is natural and harmonious. Your different energies create perfect synergy, and together you achieve remarkable synergy effects.";
    else if (zodiacHash === 6) zodiacAnalysis = "Opposition: Your energies may clash, but this difference can actually create a balanced relationship. Mutual understanding and respect are essential.";
    else zodiacAnalysis = "Cooperation: You have different strengths that complement each other. Acknowledging differences and growing together creates a good relationship.";
  } else if (language === 'zh') {
    if (zodiacHash === 0) zodiacAnalysis = "同生肖：个性非常相似，具有出色的同理心，能够很好地理解彼此的立场。但是，可能会有相同的弱点，因此需要共同补充的努力。";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "三合：自然和谐的关系。彼此不同的能量完美相生，在一起时会产生协同效应。";
    else if (zodiacHash === 6) zodiacAnalysis = "相对：能量可能会发生冲突，但这种差异实际上可以创造一个平衡的关系。相互理解和尊重至关重要。";
    else zodiacAnalysis = "合作：彼此拥有不同的优势并相互补充。认可差异，共同成长才能形成良好的关系。";
  } else if (language === 'es') {
    if (zodiacHash === 0) zodiacAnalysis = "Mismo signo: Sus personalidades son muy similares, lo que les brinda una empatía excelente. Se entienden bien mutuamente. Sin embargo, pueden compartir debilidades similares, por lo que es importante trabajar juntos para compensarlas.";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "Trígono: Su relación es natural y armoniosa. Sus diferentes energías crean una sinergia perfecta, y juntos logran efectos sinérgicos notables.";
    else if (zodiacHash === 6) zodiacAnalysis = "Oposición: Sus energías pueden chocar, pero esta diferencia puede crear una relación equilibrada. La comprensión mutua y el respeto son esenciales.";
    else zodiacAnalysis = "Cooperación: Tienen fortalezas diferentes que se complementan entre sí. Reconocer las diferencias y crecer juntos crea una buena relación.";
  } else if (language === 'fr') {
    if (zodiacHash === 0) zodiacAnalysis = "Même signe : Vos personnalités sont très similaires, ce qui vous donne une excellente empathie. Vous vous comprenez bien mutuellement. Cependant, vous pouvez partager des faiblesses similaires, donc il est important de travailler ensemble pour les compenser.";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "Trigone : Votre relation est naturelle et harmonieuse. Vos énergies différentes créent une synergie parfaite, et ensemble vous réalisez des effets de synergie remarquables.";
    else if (zodiacHash === 6) zodiacAnalysis = "Opposition : Vos énergies peuvent entrer en collision, mais cette différence peut réellement créer une relation équilibrée. La compréhension mutuelle et le respect sont essentiels.";
    else zodiacAnalysis = "Coopération : Vous avez des forces différentes qui se complètent mutuellement. Reconnaître les différences et grandir ensemble crée une bonne relation.";
  } else if (language === 'de') {
    if (zodiacHash === 0) zodiacAnalysis = "Gleiches Zeichen: Ihre Persönlichkeiten sind sich sehr ähnlich, was Ihnen eine ausgezeichnete Empathie verleiht. Sie verstehen sich gegenseitig gut. Sie können jedoch ähnliche Schwächen teilen, daher ist es wichtig, zusammenzuarbeiten, um diese auszugleichen.";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "Trigon: Ihre Beziehung ist natürlich und harmonisch. Ihre unterschiedlichen Energien schaffen perfekte Synergie, und zusammen erzielen Sie bemerkenswerte synergistische Effekte.";
    else if (zodiacHash === 6) zodiacAnalysis = "Opposition: Ihre Energien können zusammenstoßen, aber dieser Unterschied kann tatsächlich eine ausgewogene Beziehung schaffen. Gegenseitiges Verständnis und Respekt sind wesentlich.";
    else zodiacAnalysis = "Zusammenarbeit: Sie haben unterschiedliche Stärken, die sich gegenseitig ergänzen. Unterschiede anzuerkennen und gemeinsam zu wachsen, schafft eine gute Beziehung.";
  } else if (language === 'pt') {
    if (zodiacHash === 0) zodiacAnalysis = "Mesmo signo: Suas personalidades são muito semelhantes, o que lhes proporciona excelente empatia. Vocês se entendem bem mutuamente. No entanto, podem compartilhar fraquezas similares, então é importante trabalhar juntos para compensá-las.";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "Trigono: Seu relacionamento é natural e harmonioso. Suas energias diferentes criam sinergia perfeita, e juntos vocês alcançam efeitos sinérgicos notáveis.";
    else if (zodiacHash === 6) zodiacAnalysis = "Oposição: Suas energias podem colidir, mas essa diferença pode realmente criar um relacionamento equilibrado. Compreensão e respeito mútuos são essenciais.";
    else zodiacAnalysis = "Cooperação: Vocês têm forças diferentes que se complementam mutuamente. Reconhecer as diferenças e crescer juntos cria um bom relacionamento.";
  } else if (language === 'hi') {
    if (zodiacHash === 0) zodiacAnalysis = "एक ही राशि: आपके व्यक्तित्व बहुत समान हैं, जो आपको उत्कृष्ट सहानुभूति देते हैं। आप एक दूसरे को अच्छी तरह समझते हैं। हालांकि, आप समान कमजोरियां साझा कर सकते हैं, इसलिए उन्हें पूरक करने के लिए एक साथ काम करना महत्वपूर्ण है।";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "त्रिकोण: आपका रिश्ता प्राकृतिक और सामंजस्यपूर्ण है। आपकी अलग-अलग ऊर्जाएं परिपूर्ण तालमेल बनाती हैं, और एक साथ आप उल्लेखनीय सहक्रिया प्रभाव प्राप्त करते हैं।";
    else if (zodiacHash === 6) zodiacAnalysis = "विरोध: आपकी ऊर्जाएं टकरा सकती हैं, लेकिन यह अंतर वास्तव में एक संतुलित रिश्ता बना सकता है। पारस्परिक समझ और सम्मान आवश्यक हैं।";
    else zodiacAnalysis = "सहयोग: आपके पास अलग-अलग शक्तियां हैं जो एक दूसरे को पूरक करती हैं। अंतर को स्वीकार करना और एक साथ बढ़ना एक अच्छा रिश्ता बनाता है।";
  } else if (language === 'vi') {
    if (zodiacHash === 0) zodiacAnalysis = "Cùng chân ngành: Tính cách của bạn rất giống nhau, tạo ra sự đồng cảm tuyệt vời. Bạn hiểu nhau rất tốt. Tuy nhiên, bạn có thể chia sẻ những điểm yếu tương tự, vì vậy hợp tác để bù đắp cho nhau là quan trọng.";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "Tam hợp: Mối quan hệ của bạn là tự nhiên và hài hòa. Năng lượng khác nhau của bạn tạo ra sự hợp lực hoàn hảo, và cùng nhau bạn đạt được những hiệu ứng synergy đáng chú ý.";
    else if (zodiacHash === 6) zodiacAnalysis = "Đối xung: Năng lượng của bạn có thể va chạm, nhưng sự khác biệt này thực sự có thể tạo ra một mối quan hệ cân bằng. Sự hiểu biết và tôn trọng lẫn nhau là cần thiết.";
    else zodiacAnalysis = "Hợp tác: Bạn có những điểm mạnh khác nhau bổ sung cho nhau. Chấp nhận sự khác biệt và cùng nhau phát triển tạo nên một mối quan hệ tốt.";
  } else if (language === 'th') {
    if (zodiacHash === 0) zodiacAnalysis = "สัญญาชาติเดียวกัน: บุคลิกภาพของคุณมีความคล้ายคลึงกันมาก ทำให้คุณมีความเอื้อเฟื้อเพื่อน ระหว่างกัน คุณเข้าใจมุมมองของกันและกันได้ดี อย่างไรก็ตาม คุณอาจมีจุดอ่อนที่คล้ายกัน ดังนั้นการทำงานร่วมกันเพื่อเสริมเต็มความสามารถของกันและกันจึงสำคัญ";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "ลัคน์สามเหลี่ยม: ความสัมพันธ์ของคุณเป็นธรรมชาติและกลมกลืนกัน พลังงานที่แตกต่างกันของคุณสร้างการทำงานร่วมกันที่สมบูรณ์แบบ และร่วมกันคุณบรรลุเอฟเฟกต์ของการทำงานร่วมกันที่โดดเด่น";
    else if (zodiacHash === 6) zodiacAnalysis = "ตรงข้าม: พลังงานของคุณอาจชนกัน แต่ความแตกต่างนี้จริง ๆ แล้วสามารถสร้างความสัมพันธ์ที่สมดุลได้ การเข้าใจและเคารพซึ่งกันและกันเป็นสิ่งจำเป็น";
    else zodiacAnalysis = "ความร่วมมือ: คุณมีจุดแข็งที่แตกต่างกันซึ่งเสริมเต็มซึ่งกันและกัน การยอมรับความแตกต่างและการเติบโตร่วมกันสร้างความสัมพันธ์ที่ดี";
  } else {
    if (zodiacHash === 0) zodiacAnalysis = "같은 띠: 성향이 매우 유사하여 공감 능력이 뛰어나고, 서로의 입장을 잘 이해할 수 있습니다. 다만 같은 약점을 가질 수 있어 함께 보완하는 노력이 필요합니다.";
    else if (zodiacHash === 4 || zodiacHash === 8) zodiacAnalysis = "삼합: 자연스럽고 조화로운 관계입니다. 서로 다른 에너지가 완벽하게 상생하며, 함께할 때 시너지 효과가 나타납니다.";
    else if (zodiacHash === 6) zodiacAnalysis = "대립: 에너지가 충돌할 수 있으나, 이러한 차이가 오히려 균형 있는 관계를 만들 수 있습니다. 상호 이해와 존중이 중요합니다.";
    else zodiacAnalysis = "협력: 서로 다른 강점을 가지고 있어 보완적입니다. 차이를 인정하고 함께 성장할 수 있는 좋은 관계입니다.";
  }
  
  // 성격 궁합 분석 (생일 기반)
  const personalityHash = (month1 + day1 + month2 + day2) % 10;
  const personalityAnalysisKo = [
    "대화: 한 사람은 잘 표현하는 반면, 다른 사람은 깊은 청자입니다. 이러한 차이는 당신의 대화를 풍부하게 하고 새로운 관점을 배우는 데 도움이 됩니다.\n감정 표현: 외향적 감정과 내향적 감정이 균형 잡힌 관계를 만듭니다.\n갈등 패턴: 의사소통에 어려움이 있을 수 있지만, 차이를 존중하면 더 강한 유대가 형성됩니다.",
    "대화: 둘 다 솔직하고 직접적인 표현을 좋아하며, 망설임 없이 대화할 수 있게 합니다.\n감정 표현: 명확하게 감정을 표현하여 서로의 진심을 쉽게 이해합니다.\n갈등 패턴: 의견 불일치 시 솔직한 논의가 빠르게 해결합니다.",
    "대화: 한 사람은 논리적이고 분석적이며, 다른 사람은 감정적이고 직관적입니다. 이 조합은 문제 해결을 다차원적으로 만듭니다.\n감정 표현: 감정과 논리의 균형이 안정적인 관계를 만듭니다.\n갈등 패턴: 다른 접근 방식이 갈등을 야기할 수 있지만, 상호 이해가 공동 성장을 가능하게 합니다.",
    "대화: 둘 다 감정과 직관을 소중히 여기며, 깊은 감정적 연결을 만듭니다. 서로의 감정을 빠르게 감지하고 공감합니다.\n감정 표현: 솔직한 감정적 유대가 자연스럽게 흐릅니다.\n갈등 패턴: 감정이 고조되면 조용한 시간이 빠른 회복을 가져옵니다.",
    "대화: 당신의 대화는 유머와 창의성으로 가득하며, 항상 즐겁고 신선합니다. 예상 밖의 주제들이 자연스럽게 당신 둘 사이를 흐릅니다.\n감정 표현: 장난스러운 분위기 속에서도 진정한 감정적 유대가 있습니다.\n갈등 패턴: 심각한 갈등을 웃음으로 해결하는 경향이 있습니다."
  ];

  const personalityAnalysisJa = [
    "会話スタイル：一人は表現力に富み、もう一人は深い傾聴者です。この違いによって会話がより豊かになり、互いに新しい視点を学びます。\n感情表現：外向的な表現と内向的な感情が出会い、バランスの取れた関係が形成されます。\n紛争パターン：コミュニケーションの困難があるかもしれませんが、違いを尊重すればより強い絆を作ることができます。",
    "会話スタイル：両者ともに正直で直接的な表現を好み、躊躇なく対話できます。誤解が少なく、素早い理解が成り立ちます。\n感情表現：感情を明確に表現し、互いの本心を容易に知ることができます。\n紛争パターン：意見の衝突がある場合、正直な議論により素早く解決される傾向があります。",
    "会話スタイル：一人は理性的で分析的、もう一人は感情的で直感的です。この組み合わせにより、問題解決がより多面的になります。\n感情表現：感情と理性のバランスで安定した関係が形成されます。\n紛争パターン：アプローチの違いで衝突がある可能性がありますが、互いに理解すれば相互成長できます。",
    "会話スタイル：両者ともに感情と直感を重視するため、深く感情的な結びつきが容易です。相手の感情を素早く感知し、共感します。\n感情表現：心からの感情交流が自然に起こります。\n紛争パターン：感情が高ぶった時は、落ち着いた時間を持つと金輪際に回復します。",
    "会話スタイル：ユーモアと創造性に満ちた会話で、常に楽しく新鮮です。予想外のテーマも自然に往来します。\n感情表現：遊びのような雰囲気でも、本当の感情交流が起こります。\n紛争パターン：深刻な対立よりも、笑いで解決する傾向があります。"
  ];
  
  const personalityAnalysisZh = [
    "对话风格：一方表现力丰富，另一方是深思熟虑的倾听者。这种差异使对话更加丰富，彼此学习新的视角。\n情感表达：外向的表达和内向的感受相结合，形成平衡的关系。\n冲突模式：可能存在沟通困难，但尊重差异可以建立更强的纽带。",
    "对话风格：两人都喜欢坦诚直接的表达，能够毫不犹豫地进行对话。误解很少，理解迅速。\n情感表达：清晰地表达感情，彼此容易了解真心。\n冲突模式：当意见不一致时，诚实的讨论往往能迅速解决。",
    "对话风格：一方理性分析，另一方感情直觉。这种结合使问题解决更加全面。\n情感表达：感情与理性的平衡形成稳定的关系。\n冲突模式：虽然方法差异可能导致冲突，但相互理解能实现共同成长。",
    "对话风格：两人都重视感情和直觉，容易形成深厚的情感联系。快速感知对方的情感，相互共鸣。\n情感表达：真挚的情感交流自然而然地发生。\n冲突模式：当情绪高涨时，通过平静的时间可以迅速恢复。",
    "对话风格：对话充满幽默和创意，总是有趣而新鲜。意想不到的话题自然而然地出现。\n情感表达：即使在轻松的氛围中，也会发生真实的情感交流。\n冲突模式：倾向于用笑声而不是严重的冲突来解决问题。"
  ];
  
  const personalityAnalysisEn = [
    "Conversation: One is expressive while the other is a deep listener. This difference enriches your conversations and helps you learn new perspectives.\nEmotional Expression: Extroverted and introverted emotions create a balanced relationship.\nConflict Pattern: Communication challenges may arise, but respecting differences builds stronger bonds.",
    "Conversation: Both prefer honest, direct expression, enabling open dialogue with few misunderstandings.\nEmotional Expression: You express feelings clearly, easily understanding each other's true hearts.\nConflict Pattern: When disagreements occur, honest discussion quickly resolves them.",
    "Conversation: One is rational and analytical, the other emotional and intuitive. This combination makes problem-solving multidimensional.\nEmotional Expression: Balancing emotion and logic creates a stable relationship.\nConflict Pattern: Different approaches may cause conflict, but mutual understanding enables mutual growth.",
    "Conversation: Both value emotion and intuition, creating deep emotional connections. You quickly sense and empathize with each other's feelings.\nEmotional Expression: Sincere emotional bonding flows naturally.\nConflict Pattern: When emotions run high, peaceful time brings quick recovery.",
    "Conversation: Humor and creativity overflow in your dialogue, always joyful and fresh. Unexpected topics flow naturally between you.\nEmotional Expression: Genuine emotional bonding occurs even in playful atmospheres.\nConflict Pattern: You tend to resolve serious conflicts with laughter."
  ];
  
  const personalityAnalysisEs = [
    "Conversación: Uno es expresivo mientras que el otro es un oyente profundo. Esta diferencia enriquece sus conversaciones y le ayuda a aprender nuevas perspectivas.\nExpresión emocional: Las emociones extravertidas e introvertidas crean una relación equilibrada.\nPatrón de conflicto: Pueden surgir desafíos de comunicación, pero respetar las diferencias construye vínculos más fuertes.",
    "Conversación: Ambos prefieren expresión honesta y directa, permitiendo diálogo abierto con pocos malentendidos.\nExpresión emocional: Expresan sentimientos claramente, entendiéndose fácilmente el corazón verdadero.\nPatrón de conflicto: Cuando surgen desacuerdos, la discusión honesta los resuelve rápidamente.",
    "Conversación: Uno es racional y analítico, el otro emocional e intuitivo. Esta combinación hace que la resolución de problemas sea multidimensional.\nExpresión emocional: Equilibrar emoción y lógica crea una relación estable.\nPatrón de conflicto: Los diferentes enfoques pueden causar conflicto, pero la comprensión mutua permite el crecimiento mutuo.",
    "Conversación: Ambos valoran emoción e intuición, creando conexiones emocionales profundas. Detectan rápidamente y empatían con los sentimientos del otro.\nExpresión emocional: El vínculo emocional sincero fluye naturalmente.\nPatrón de conflicto: Cuando las emociones se intensifican, el tiempo tranquilo trae recuperación rápida.",
    "Conversación: El humor y la creatividad desbordan en su diálogo, siempre alegre y fresco. Los temas inesperados fluyen naturalmente entre ustedes.\nExpresión emocional: El vínculo emocional genuino ocurre incluso en atmósferas lúdicas.\nPatrón de conflicto: Tienden a resolver conflictos serios con la risa."
  ];

  const personalityAnalysisFr = [
    "Conversation : L'un est expressif tandis que l'autre est un écouteur profond. Cette différence enrichit vos conversations et vous aide à apprendre de nouvelles perspectives.\nExpression émotionnelle : Les émotions extraverties et introverties créent une relation équilibrée.\nModèle de conflit : Des défis de communication peuvent survenir, mais respecter les différences construit des liens plus forts.",
    "Conversation : Les deux préfèrent une expression honnête et directe, permettant un dialogue ouvert avec peu de malentendus.\nExpression émotionnelle : Vous exprimez les sentiments clairement, vous comprenant facilement le cœur véritable.\nModèle de conflit : Lorsque des désaccords surviennent, la discussion honnête les résout rapidement.",
    "Conversation : L'un est rationnel et analytique, l'autre émotionnel et intuitif. Cette combinaison rend la résolution de problèmes multidimensionnelle.\nExpression émotionnelle : Équilibrer l'émotion et la logique crée une relation stable.\nModèle de conflit : Les différentes approches peuvent causer un conflit, mais la compréhension mutuelle permet une croissance mutuelle.",
    "Conversation : Les deux valorisent l'émotion et l'intuition, créant des connexions émotionnelles profondes. Vous percevez rapidement et avez de l'empathie pour les sentiments de l'autre.\nExpression émotionnelle : Le lien émotionnel sincère s'écoule naturellement.\nModèle de conflit : Lorsque les émotions s'intensifient, le temps calme apporte une récupération rapide.",
    "Conversation : L'humour et la créativité débordent dans votre dialogue, toujours joyeux et frais. Les sujets inattendus s'écoulent naturellement entre vous.\nExpression émotionnelle : Le lien émotionnel authentique se produit même dans les atmosphères ludiques.\nModèle de conflit : Vous avez tendance à résoudre les conflits sérieux par le rire."
  ];

  const romanticAnalysisFr = [
    "Forces : L'excitation entre vous dure, avec des frissons qui ne s'estompent jamais. Le désir de nouvelles expériences maintient la relation vibrante.\nMise en garde : Ne maintenez pas la relation uniquement sur les frissons initiaux. Construire une confiance profonde est nécessaire.",
    "Forces : La relation est stable et prévisible avec une confiance élevée. Un amour mature qui comprend et complète les faiblesses mutuelles est possible.\nMise en garde : La relation peut sembler devenir une routine, donc des efforts périodiques pour raviver l'émotion sont nécessaires.",
    "Forces : L'effort pour comprendre pleinement votre partenaire crée une relation très intime. Vous percevez les émotions cachées et montrez de la considération en premier.\nMise en garde : Évitez la déception de expectatives excessives. Acceptez votre partenaire tel qu'il est.",
    "Forces : Une passion intense et profonde crée des expériences significatives ensemble. Une forte volonté de grandir et de relever les défis ensemble.\nMise en garde : Les émotions peuvent s'intensifier, alors maintenez la calme et la rationalité.",
    "Forces : Une relation à la fois libre et fiable qui respecte la croissance personnelle. Une relation mature qui accepte les différences.\nMise en garde : Ne vous perdez pas dans la liberté et n'oubliez pas les priorités de la relation."
  ];

  const personalityAnalysisDe = [
    "Gespräch: Eine Person ist ausdrucksstark, während die andere ein tiefes Hörender ist. Dieser Unterschied bereichert Ihre Gespräche und hilft Ihnen, neue Perspektiven zu lernen.\nEmotionaler Ausdruck: Extrovertierte und introvertierte Emotionen schaffen eine ausgewogene Beziehung.\nKonfliktmuster: Kommunikationherausforderungen können auftreten, aber das Respektieren von Unterschieden schafft stärkere Bindungen.",
    "Gespräch: Beide bevorzugen ehrliche, direkte Ausdrücke, was offenen Dialog mit wenigen Missverständnissen ermöglicht.\nEmotionaler Ausdruck: Sie drücken Gefühle klar aus und verstehen gegenseitig leicht das wahre Herz.\nKonfliktmuster: Wenn Meinungsverschiedenheiten auftreten, lösen ehrliche Diskussionen sie schnell auf.",
    "Gespräch: Eine Person ist rational und analytisch, die andere emotional und intuitiv. Diese Kombination macht die Problemlösung mehrdimensional.\nEmotionaler Ausdruck: Das Ausgleich von Emotion und Logik schafft eine stabile Beziehung.\nKonfliktmuster: Unterschiedliche Herangehensweisen können zu Konflikten führen, aber gegenseitiges Verständnis ermöglicht gegenseitiges Wachstum.",
    "Gespräch: Beide legen Wert auf Emotion und Intuition und schaffen tiefe emotionale Verbindungen. Sie spüren schnell die Gefühle des anderen und haben Empathie dafür.\nEmotionaler Ausdruck: Aufrichtige emotionale Bindung fließt natürlich.\nKonfliktmuster: Wenn Emotionen eskalieren, bringt ruhige Zeit schnelle Genesung.",
    "Gespräch: Humor und Kreativität sprühen in Ihren Dialogen, immer fröhlich und frisch. Unerwartete Themen fließen natürlich zwischen Ihnen.\nEmotionaler Ausdruck: Echte emotionale Bindung findet auch in spielerischen Atmosphären statt.\nKonfliktmuster: Sie neigen dazu, ernsthafte Konflikte mit Lachen zu lösen."
  ];
  
  const personalityAnalysisPt = [
    "Conversa: Um é expressivo, enquanto o outro é um ouvinte profundo. Essa diferença enriquece suas conversas e ajuda a aprender novas perspectivas.\nExpressão emocional: Emoções extrovertidas e introvertidas criam um relacionamento equilibrado.\nPadrão de conflito: Desafios de comunicação podem surgir, mas respeitar as diferenças cria laços mais fortes.",
    "Conversa: Ambos preferem expressão honesta e direta, permitindo diálogo aberto com poucos mal-entendidos.\nExpressão emocional: Vocês expressam sentimentos claramente, entendendo facilmente o coração verdadeiro um do outro.\nPadrão de conflito: Quando desacordos surgem, discussão honesta os resolve rapidamente.",
    "Conversa: Um é racional e analítico, o outro emocional e intuitivo. Essa combinação torna a resolução de problemas multidimensional.\nExpressão emocional: Equilibrar emoção e lógica cria um relacionamento estável.\nPadrão de conflito: Abordagens diferentes podem causar conflito, mas compreensão mútua permite crescimento mútuo.",
    "Conversa: Ambos valorizam emoção e intuição, criando conexões emocionais profundas. Vocês percebem rapidamente e têm empatia pelos sentimentos um do outro.\nExpressão emocional: Vínculo emocional sincero flui naturalmente.\nPadrão de conflito: Quando as emoções se intensificam, tempo tranquilo traz rápida recuperação.",
    "Conversa: Humor e criatividade transbordam em seu diálogo, sempre alegre e fresco. Tópicos inesperados fluem naturalmente entre vocês.\nExpressão emocional: Vínculo emocional genuíno ocorre mesmo em atmosferas lúdicas.\nPadrão de conflito: Tendem a resolver conflitos sérios com gargalhadas."
  ];
  
  const personalityAnalysisHi = [
    "बातचीत: एक व्यक्ति अभिव्यक्तिपूर्ण है, जबकि दूसरा गहरा श्रोता है। यह अंतर आपकी बातचीत को समृद्ध करता है और नई दृष्टिकोण सीखने में मदद करता है।\nभावनात्मक अभिव्यक्ति: बहिर्मुखी और अंतर्मुखी भावनाएं एक संतुलित रिश्ता बनाती हैं।\nसंघर्ष पैटर्न: संचार की चुनौतियां हो सकती हैं, लेकिन अंतर का सम्मान करने से मजबूत बंधन बनते हैं।",
    "बातचीत: दोनों ईमानदार, सीधी अभिव्यक्ति पसंद करते हैं, जो बिना किसी संकोच के संवाद की अनुमति देती है।\nभावनात्मक अभिव्यक्ति: आप स्पष्ट रूप से भावनाओं को व्यक्त करते हैं, आसानी से एक दूसरे के सच्चे दिल को समझते हैं।\nसंघर्ष पैटर्न: जब असहमति होती है, तो ईमानदार चर्चा उन्हें जल्दी हल करती है।",
    "बातचीत: एक व्यक्ति तर्कसंगत और विश्लेषणात्मक है, दूसरा भावनात्मक और सहज है। यह संयोजन समस्या समाधान को बहुआयामी बनाता है।\nभावनात्मक अभिव्यक्ति: भावना और तर्क को संतुलित करना एक स्थिर रिश्ता बनाता है।\nसंघर्ष पैटर्न: विभिन्न दृष्टिकोण संघर्ष पैदा कर सकते हैं, लेकिन पारस्परिक समझ पारस्परिक वृद्धि सक्षम करती है।",
    "बातचीत: दोनों भावना और अंतर्ज्ञान को महत्व देते हैं, गहरे भावनात्मक संयोजन बनाते हैं। आप एक दूसरे की भावनाओं को जल्दी समझते हैं और सहानुभूति रखते हैं।\nभावनात्मक अभिव्यक्ति: ईमानदार भावनात्मक बंधन स्वाभाविक रूप से बहता है।\nसंघर्ष पैटर्न: जब भावनाएं तीव्र होती हैं, तो शांत समय तेजी से ठीक लाता है।",
    "बातचीत: आपकी बातचीत में हास्य और रचनात्मकता भरी होती है, हमेशा खुशी और ताज़ी रहती है। अप्रत्याशित विषय स्वाभाविक रूप से आप दोनों के बीच बहते हैं।\nभावनात्मक अभिव्यक्ति: यहां तक कि चंचल माहौल में भी सच्चा भावनात्मक बंधन होता है।\nसंघर्ष पैटर्न: आप गंभीर संघर्षों को हंसी से हल करते हैं।"
  ];
  
  const personalityAnalysisVi = [
    "Trò chuyện: Một người thể hiện rất tốt, người kia là người nghe sâu sắc. Sự khác biệt này làm phong phú thêm cuộc trò chuyện của bạn và giúp học những góc nhìn mới.\nBiểu hiện cảm xúc: Cảm xúc ngoại hướng và nội hướng tạo nên một mối quan hệ cân bằng.\nMô hình xung đột: Có thể có những thách thức về giao tiếp, nhưng tôn trọng sự khác biệt tạo ra những mối liên kết mạnh hơn.",
    "Trò chuyện: Cả hai đều thích biểu hiện thành thật và trực tiếp, cho phép đối thoại mà không do dự.\nBiểu hiện cảm xúc: Bạn thể hiện cảm xúc một cách rõ ràng, dễ dàng hiểu được trái tim thực sự của nhau.\nMô hình xung đột: Khi bất đồng xảy ra, cuộc thảo luận chân thành nhanh chóng giải quyết chúng.",
    "Trò chuyện: Một người lý tính và phân tích, người kia cảm xúc và trực giác. Sự kết hợp này làm cho việc giải quyết vấn đề trở nên đa chiều.\nBiểu hiện cảm xúc: Cân bằng cảm xúc và logic tạo nên một mối quan hệ ổn định.\nMô hình xung đột: Những cách tiếp cận khác nhau có thể gây xung đột, nhưng sự hiểu biết lẫn nhau cho phép sự phát triển chung.",
    "Trò chuyện: Cả hai đều coi trọng cảm xúc và trực giác, tạo ra những kết nối cảm xúc sâu sắc. Bạn nhanh chóng cảm nhận được những cảm xúc của nhau và có sự cảm thông.\nBiểu hiện cảm xúc: Sự gắn kết cảm xúc chân thành chảy tự nhiên.\nMô hình xung đột: Khi cảm xúc cao, thời gian yên tĩnh mang lại sự phục hồi nhanh chóng.",
    "Trò chuyện: Lời nói của bạn tràn ngập hài hước và sáng tạo, luôn vui vẻ và tươi mới. Những chủ đề bất ngờ chảy tự nhiên giữa bạn hai.\nBiểu hiện cảm xúc: Ngay cả trong không khí đùa cợt cũng có sự gắn kết cảm xúc thực sự.\nMô hình xung đột: Bạn có xu hướng giải quyết những xung đột nghiêm trọng bằng tiếng cười."
  ];
  
  const personalityAnalysisTh = [
    "การสนทนา: คนหนึ่งแสดงออกได้ดี คนอื่นเป็นผู้ฟังที่ลึกซึ้ง ความแตกต่างนี้ทำให้การสนทนาของคุณสมบูรณ์ขึ้น\nการแสดงออกทางอารมณ์: อารมณ์นอกสัญชาติและในสัญชาติสร้างความสัมพันธ์ที่สมดุล\nรูปแบบการขัดแย้ง: ความเข้าใจและเคารพความแตกต่างสร้างพันธะที่แข็งแกร่ง",
    "การสนทนา: ทั้งสองชื่นชอบการแสดงออกที่ซื่อสัตย์และตรงไปตรงมา\nการแสดงออกทางอารมณ์: คุณแสดงความรู้สึกได้อย่างชัดเจน เข้าใจหัวใจที่แท้จริงของกันและกัน\nรูปแบบการขัดแย้ง: การอภิปรายอย่างสุจริตแก้ไขความไม่ตรงกันได้อย่างรวดเร็ว",
    "การสนทนา: คนหนึ่งมีเหตุผลและวิเคราะห์ คนอื่นอารมณ์และสัญชาตญาณ การรวมกลุ่มนี้ทำให้การแก้ปัญหามีความหลากหลาย\nการแสดงออกทางอารมณ์: การสมดุลระหว่างอารมณ์และตรรกะสร้างความสัมพันธ์ที่เสถียร\nรูปแบบการขัดแย้ง: การเข้าใจซึ่งกันและกันทำให้สามารถเติบโตร่วมกันได้",
    "การสนทนา: ทั้งสองคนให้ความสำคัญกับอารมณ์และสัญชาตญาณ สร้างการเชื่อมต่ออารมณ์ที่ลึกซึ้ง\nการแสดงออกทางอารมณ์: การผูกพันอารมณ์ที่จริงใจไหลลื่นอย่างธรรมชาติ\nรูปแบบการขัดแย้ง: เวลานิ่งนวลนำมาซึ่งการฟื้นตัวอย่างรวดเร็ว",
    "การสนทนา: ความสนทนาของคุณเต็มไปด้วยอารมณ์ขันและความสร้างสรรค์ สนุกสนานและสดใหม่เสมอ\nการแสดงออกทางอารมณ์: แม้ในบรรยากาศที่เล่นสนุก การผูกพันอารมณ์ที่แท้จริงก็เกิดขึ้น\nรูปแบบการขัดแย้ง: คุณมีแนวโน้มที่จะแก้ไขความขัดแย้งร้ายแรงด้วยเสียงหัวเราะ"
  ];
  
  
  const personalityAnalysis = language === 'vi' ? personalityAnalysisVi : (language === 'ja' ? personalityAnalysisJa : (language === 'zh' ? personalityAnalysisZh : (language === 'en' ? personalityAnalysisEn : (language === 'es' ? personalityAnalysisEs : (language === 'fr' ? personalityAnalysisFr : (language === 'de' ? personalityAnalysisDe : (language === 'pt' ? personalityAnalysisPt : (language === 'hi' ? personalityAnalysisHi : (language === 'th' ? personalityAnalysisTh : personalityAnalysisKo))))))))));  // 연애 궁합 분석
  const romanticHash = (year1 + year2 + month1 + month2) % 5;
  const romanticAnalysisKo = [
    "장점: 서로에 대한 설렘이 오래 지속되며, 함께할 때의 스릴이 결코 사라지지 않습니다. 새로운 경험을 하고 싶은 욕망이 관계를 생생하게 유지합니다.\n주의: 초기 스릴만으로 관계를 유지하지 마세요. 깊은 신뢰를 구축하는 것이 필요합니다.",
    "장점: 관계가 안정적이고 예측 가능하며 높은 신뢰가 있습니다. 서로의 약점을 이해하고 보완하는 성숙한 사랑이 가능합니다.\n주의: 관계가 일상화될 수 있으므로 주기적인 노력으로 감정을 되살리는 것이 필요합니다.",
    "장점: 파트너를 완전히 이해하려는 노력이 매우 친밀한 관계를 만듭니다. 숨겨진 감정을 감지하고 먼저 배려를 보여줍니다.\n주의: 과도한 기대감으로 인한 실망을 피하세요. 파트너를 있는 그대로 받아들이세요.",
    "장점: 격정적이고 깊은 사랑이 함께 의미 있는 인생을 만듭니다. 함께 성장하고 도전을 극복하려는 강한 의지가 있습니다.\n주의: 감정이 과할 수 있으므로 침착함과 이성을 유지하세요.",
    "장점: 자유로우면서도 신뢰할 수 있는 관계로 개인적 성장을 존중합니다. 차이를 받아들이는 성숙한 관계입니다.\n주의: 자유 속에서 잃어버리지 말고 관계의 우선순위를 잊지 마세요."
  ];

  const romanticAnalysisJa = [
    "長所：互いに対する喜びの気持ちが長く続き、一緒にいるときにその喜びが消えません。新しい経験を一緒にしたいという欲求が関係を活気付けます。\n注意点：最初の喜びだけで関係を保とうとしないように注意してください。深い信頼構築が必要です。",
    "長所：安定的で予測可能な関係で信頼感が高いです。互いの弱点を理解し補完する成熟した愛が可能です。\n注意点：関係が日常的に感じられる可能性があるので、定期的に喜びを復活させようとする努力が必要です。",
    "長所：相手を完全に理解しようとする努力により、非常に親密な関係が形成されます。互いの隠れた感情も読み取り、先に思いやります。\n注意点：過度な期待による失望を避け、相手をありのままに受け入れてください。",
    "長所：情熱的で熱烈な愛で、人生の中で意味のある経験を一緒にします。一緒に成長し、挑戦しようとする意志が強いです。\n注意点：感情が高ぶる可能性があるため、冷静さと合理性も一緒に保つようにしてください。",
    "長所：自由でありながら信頼できる関係で、個人の成長を尊重します。互いの違いを認める成熟した関係です。\n注意点：自由さに夢中になって関係の優先順位を忘れないように注意してください。"
  ];

  const romanticAnalysisZh = [
    "优点：对彼此的喜悦之情持久不衰，在一起时这种喜悦不会消失。想要一起体验新事物的欲望使关系充满活力。\n注意事项：避免仅凭初期的喜悦来维持关系。需要建立深厚的信任。",
    "优点：关系稳定可预测，信任感很高。能够形成理解并补充彼此弱点的成熟爱情。\n注意事项：关系可能会感到单调，因此需要定期努力恢复喜悦。",
    "优点：通过完全理解对方的努力，形成非常亲密的关系。能够感受到隐藏的情感并首先表现出关怀。\n注意事项：避免因过度期待而失望。接受对方的本来面目。",
    "优点：通过热情而炽热的爱，一起体验生活中有意义的经历。共同成长和挑战的意愿很强。\n注意事项：情绪可能会高涨，因此需要同时保持冷静和理性。",
    "优点：既自由又可信赖的关系，尊重个人成长。是认可彼此差异的成熟关系。\n注意事项：不要沉溺于自由而忘记关系的优先性。"
  ];
  
  const romanticAnalysisEn = [
    "Strengths: The excitement about each other lasts, with thrills that never fade together. Desire for new experiences keeps the relationship vibrant.\nCaution: Don't maintain the relationship on initial thrills alone. Building deep trust is necessary.",
    "Strengths: The relationship is stable and predictable with high trust. Mature love that understands and complements each other's weaknesses is possible.\nCaution: The relationship may feel routine, so periodic efforts to revive excitement are needed.",
    "Strengths: Effort to completely understand your partner creates a very intimate relationship. You sense hidden emotions and show consideration first.\nCaution: Avoid disappointment from excessive expectations. Accept your partner as they are.",
    "Strengths: Passionate, intense love creates meaningful life experiences together. Strong desire to grow and challenge together.\nCaution: Emotions may become intense, so maintain calm and rationality.",
    "Strengths: A relationship that is free yet trustworthy, respecting personal growth. A mature relationship acknowledging differences.\nCaution: Don't get lost in freedom and forget relationship priorities."
  ];
  
  const romanticAnalysisEs = [
    "Fortalezas: La emoción entre ustedes perdura, sin que los temblores se desvanezcan juntos. El deseo de nuevas experiencias mantiene la relación vibrante.\nPrecaución: No mantengan la relación solo en emociones iniciales. Es necesario construir confianza profunda.",
    "Fortalezas: La relación es estable y predecible con alta confianza. Es posible un amor maduro que comprenda y complemente las debilidades mutuas.\nPrecaución: La relación puede parecer rutinaria, por lo que se necesitan esfuerzos periódicos para revivir la emoción.",
    "Fortalezas: El esfuerzo por comprender completamente a su pareja crea una relación muy íntima. Detectan emociones ocultas y muestran consideración primero.\nPrecaución: Eviten decepción de expectativas excesivas. Acepten a su pareja tal como es.",
    "Fortalezas: Pasión e intensidad en el amor crean experiencias significativas en la vida juntos. Fuerte voluntad de crecer y enfrentar desafíos juntos.\nPrecaución: Las emociones pueden intensificarse, así que mantengan la calma y la racionalidad.",
    "Fortalezas: Una relación libre pero confiable que respeta el crecimiento personal. Una relación madura que reconoce las diferencias.\nPrecaución: No se pierdan en la libertad y olviden las prioridades de la relación."
  ];

  const romanticAnalysisDe = [
    "Stärken: Die Aufregung über einander hält an, mit Thrills, die zusammen nicht verblassen. Der Wunsch nach neuen Erfahrungen hält die Beziehung lebendig.\nVorsicht: Bewahren Sie die Beziehung nicht nur auf anfänglichen Nervenkitzeln. Das Aufbauen von tiefem Vertrauen ist notwendig.",
    "Stärken: Die Beziehung ist stabil und vorhersehbar mit hohem Vertrauen. Reife Liebe, die die Schwächen des anderen versteht und ergänzt, ist möglich.\nVorsicht: Die Beziehung kann sich routinemäßig anfühlen, daher sind periodische Bemühungen, Aufregung wiederzubeleben, erforderlich.",
    "Stärken: Anstrengungen, Ihren Partner vollständig zu verstehen, schaffen eine sehr intime Beziehung. Sie spüren verborgene Emotionen und zeigen Rücksicht zuerst.\nVorsicht: Vermeiden Sie Enttäuschung durch übermäßige Erwartungen. Akzeptieren Sie Ihren Partner, wie er ist.",
    "Stärken: Leidenschaftliche, intensive Liebe schafft bedeutungsvolle Lebenserfahrungen zusammen. Starker Wunsch, zusammen zu wachsen und sich Herausforderungen zu stellen.\nVorsicht: Emotionen können intensiv werden, daher bewahren Sie Ruhe und Rationalität.",
    "Stärken: Eine Beziehung, die frei und doch vertrauenswürdig ist, respektiert persönliches Wachstum. Eine reife Beziehung, die Unterschiede anerkennt.\nVorsicht: Gehen Sie nicht in Freiheit verloren und vergessen Sie die Beziehungsprioritäten nicht."
  ];

  const romanticAnalysisPt = [
    "Pontos fortes: A emoção um pelo outro perdura, com vibrações que nunca desaparecem juntos. O desejo de novas experiências mantém o relacionamento vibrante.\nPrecaução: Não mantenha o relacionamento apenas nas emoções iniciais. Construir confiança profunda é necessário.",
    "Pontos fortes: O relacionamento é estável e previsível com alta confiança. Amor maduro que compreende e complementa as fraquezas um do outro é possível.\nPrecaução: O relacionamento pode parecer rotineiro, portanto, esforços periódicos para reviver emoção são necessários.",
    "Pontos fortes: O esforço para compreender completamente seu parceiro cria um relacionamento muito íntimo. Vocês sentem emoções ocultas e mostram consideração primeiro.\nPrecaução: Evite decepção com expectativas excessivas. Aceite seu parceiro como ele é.",
    "Pontos fortes: Amor apaixonado e intenso cria experiências de vida significativas juntos. Vontade forte de crescer e enfrentar desafios juntos.\nPrecaução: As emoções podem se intensificar, portanto, mantenha calma e racionalidade.",
    "Pontos fortes: Um relacionamento que é livre e confiável, respeitando o crescimento pessoal. Um relacionamento maduro reconhecendo diferenças.\nPrecaução: Não se perca na liberdade e esqueça as prioridades do relacionamento."
  ];
  
  const romanticAnalysisHi = [
    "शक्तियां: एक दूसरे के प्रति उत्तेजना लंबे समय तक रहती है, साथ में रोमांच कभी फीका नहीं पड़ता। नए अनुभवों की इच्छा रिश्ते को जीवंत रखती है।\nसावधानी: रिश्ते को केवल प्रारंभिक रोमांच पर बनाए न रखें। गहरा विश्वास बनाना आवश्यक है।",
    "शक्तियां: रिश्ता स्थिर और पूर्वानुमेय है, उच्च विश्वास के साथ। परिपक्व प्रेम जो एक दूसरे की कमजोरियों को समझता और पूरक है, संभव है।\nसावधानी: रिश्ता दिनचर्या महसूस कर सकता है, इसलिए भावना को पुनः जीवित करने के लिए नियमित प्रयास आवश्यक हैं।",
    "शक्तियां: अपने साथी को पूरी तरह समझने का प्रयास एक बहुत ही अंतरंग रिश्ता बनाता है। आप छिपी हुई भावनाओं को महसूस करते हैं और पहले विचार दिखाते हैं।\nसावधानी: अत्यधिक अपेक्षाओं से निराशा से बचें। अपने साथी को वैसे ही स्वीकार करें।",
    "शक्तियां: आवेगपूर्ण, तीव्र प्रेम एक साथ जीवन के सार्थक अनुभव बनाता है। एक साथ बढ़ने और चुनौतियों का सामना करने की मजबूत इच्छा।\nसावधानी: भावनाएं तीव्र हो सकती हैं, इसलिए शांति और तर्कसंगतता बनाए रखें।",
    "शक्तियां: एक रिश्ता जो मुक्त और विश्वसनीय दोनों है, व्यक्तिगत विकास का सम्मान करता है। अंतर को स्वीकार करने वाला परिपक्व रिश्ता।\nसावधानी: स्वतंत्रता में खोए न जाएं और रिश्ते की प्राथमिकताओं को भूल न जाएं।"
  ];
  
  const romanticAnalysisVi = [
    "Điểm mạnh: Sự phấn khích với nhau kéo dài, với những rung động không bao giờ mờ nhạt cùng nhau. Mong muốn trải nghiệm mới giữ cho mối quan hệ sống động.\nCảnh báo: Đừng duy trì mối quan hệ chỉ dựa trên những rung động ban đầu. Xây dựng lòng tin sâu là cần thiết.",
    "Điểm mạnh: Mối quan hệ ổn định và có thể dự đoán được với lòng tin cao. Tình yêu trưởng thành hiểu và bổ sung cho những điểm yếu của nhau là có thể.\nCảnh báo: Mối quan hệ có thể cảm thấy như một thói quen, vì vậy nỗ lực định kỳ để phục hồi sự phấn khích là cần thiết.",
    "Điểm mạnh: Nỗ lực để hiểu hoàn toàn đối tác tạo nên một mối quan hệ rất mật thiết. Bạn cảm nhận được những cảm xúc ẩn giấu và thể hiện sự quan tâm trước.\nCảnh báo: Tránh thất vọng từ những kỳ vọng quá mức. Chấp nhận đối tác của bạn như họ.",
    "Điểm mạnh: Tình yêu đam mê và sâu sắc tạo nên những trải nghiệm cuộc sống ý nghĩa cùng nhau. Ý chí mạnh mẽ để phát triển và đối mặt với những thách thức cùng nhau.\nCảnh báo: Cảm xúc có thể trở nên mãnh liệt, vì vậy hãy giữ sự bình tĩnh và lý tính.",
    "Điểm mạnh: Một mối quan hệ vừa tự do vừa đáng tin cậy, tôn trọng sự phát triển cá nhân. Một mối quan hệ trưởng thành công nhân sự khác biệt.\nCảnh báo: Đừng bị mất trong tự do và quên những ưu tiên của mối quan hệ."
  ];
  
  const romanticAnalysisTh = [
    "จุดแข็ง: ความตื่นเต้นต่อกันนั้นยาวนาน มีการสั่นสะเทือนที่ไม่เคยจางหายไปเมื่ออยู่ด้วยกัน ความปรารถนาที่จะประสบการณ์ใหม่ทำให้ความสัมพันธ์มีชีวิตชีวา\nเตือน: อย่าเก็บรักษาความสัมพันธ์เพียงบนพื้นฐานของการสั่นสะเทือนเบื้องต้น การสร้างความไว้วางใจอย่างลึกซึ้งเป็นสิ่งจำเป็น",
    "จุดแข็ง: ความสัมพันธ์มีเสถียรภาพและคาดการณ์ได้ด้วยความไว้วางใจสูง ความรักที่เป็นผู้ใหญ่ที่เข้าใจและเสริมเต็มจุดอ่อนของกันและกันนั้นเป็นไปได้\nเตือน: ความสัมพันธ์อาจรู้สึกเหมือนกับนิสัย ดังนั้นความพยายามในการฟื้นฟูความตื่นเต้นจึงเป็นสิ่งจำเป็น",
    "จุดแข็ง: ความพยายามที่จะเข้าใจคู่ครองอย่างสมบูรณ์นั้นสร้างความสัมพันธ์ที่ใกล้ชิดมาก คุณรู้สึกถึงอารมณ์ที่ซ่อนไว้และแสดงความเห็นอก\nเตือน: หลีกเลี่ยงความผิดหวังจากความคาดหวังที่มากเกินไป ยอมรับคู่ครองของคุณอย่างที่พวกเขาเป็น",
    "จุดแข็ง: ความรักที่หลงใหลและลึกซึ้งสร้างประสบการณ์ชีวิตที่มีความหมายร่วมกัน ความปรารถนาที่จะเติบโตและต่อสู้กับความท้าทายร่วมกันมีความแข็งแกร่ง\nเตือน: อารมณ์อาจรุนแรง ดังนั้นจงรักษาความสงบและเหตุผล",
    "จุดแข็ง: ความสัมพันธ์ที่เป็นอิสระแต่น่าเชื่อถือ เคารพการเติบโตส่วนตัว ความสัมพันธ์ที่เป็นผู้ใหญ่ที่ยอมรับความแตกต่าง\nเตือน: อย่าหลงใหลในเสรีภาพและลืมลำดับความสำคัญของความสัมพันธ์"
  ];
  
  const romanticAnalysis = language === 'vi' ? romanticAnalysisVi : (language === 'ja' ? romanticAnalysisJa : (language === 'zh' ? romanticAnalysisZh : (language === 'en' ? romanticAnalysisEn : (language === 'es' ? romanticAnalysisEs : (language === 'fr' ? romanticAnalysisFr : (language === 'de' ? romanticAnalysisDe : (language === 'pt' ? romanticAnalysisPt : (language === 'hi' ? romanticAnalysisHi : (language === 'th' ? romanticAnalysisTh : romanticAnalysisKo))))))))));  // 친구 궁합 분석
  const friendshipHash = (day1 + day2) % 4;
  const friendshipAnalysisKo = [
    "처음부터 끝까지 함께할 수 있는 평생의 친구입니다. 공통의 관심사와 가치관을 가지고 함께 웃고 울 수 있습니다.",
    "서로 다른 경험을 나누며 함께 성장하는 친구입니다. 차이점이 더 많은 것을 배우게 하며 흥미롭게 만듭니다.",
    "힘든 시간에 가장 먼저 찾는 친구입니다. 상대의 감정을 이해하고 무조건적인 지원을 제공합니다.",
    "함께 모험을 떠나고 새로운 것을 경험하는 친구입니다. 항상 예상 밖의 재미있는 일들과 함께합니다."
  ];

  const friendshipAnalysisJa = [
    "最初から最後まで一緒にいられる生涯の友です。同じ興味と価値観で一緒に笑ったり泣いたりできます。",
    "異なる経験を共有し、一緒に成長する友です。違いがあるからこそより興味深く、学ぶことが多いです。",
    "大変なことが起きた時に真っ先に頼れる友です。相手の感情を理解し、無条件のサポートをしてくれます。",
    "一緒に冒険し、新しいものを経験する友です。常に楽しく、予想外のことが起きます。"
  ];

  const friendshipAnalysisZh = [
    "从始至终都能在一起的终身朋友。你们拥有相同的兴趣和价值观，能够一起笑和哭。",
    "一个分享不同经历并一起成长的朋友。正因为有所不同，才更有趣，也有更多东西需要学习。",
    "困难时刻首先可以依赖的朋友。理解对方的感受，提供无条件的支持。",
    "一个一起冒险并体验新事物的朋友。总是充满乐趣，总会发生意想不到的事情。"
  ];
  
  const friendshipAnalysisEn = [
    "A lifelong friend you can be with from beginning to end. You laugh and cry together with shared interests and values.",
    "A friend who shares different experiences and grows together. Differences make things more interesting with much to learn.",
    "The first friend you reach out to in difficult times. You understand their emotions and provide unconditional support.",
    "A friend who adventures together and experiences new things. Always fun with unexpected events happening."
  ];
  
  const friendshipAnalysisEs = [
    "Un amigo de por vida con el que pueden estar de principio a fin. Ríen y lloran juntos con intereses y valores compartidos.",
    "Un amigo que comparte diferentes experiencias y crece junto a ustedes. Las diferencias hacen las cosas más interesantes con mucho que aprender.",
    "El primer amigo que buscan en tiempos difíciles. Comprenden sus emociones y brindan apoyo incondicional.",
    "Un amigo que aventura juntos y experimenta cosas nuevas. Siempre divertido con eventos inesperados."
  ];

  const friendshipAnalysisFr = [
    "Un ami de toujours avec lequel vous pouvez être du début à la fin. Vous riez et pleurez ensemble avec des intérêts et des valeurs partagés.",
    "Un ami qui partage différentes expériences et grandit avec vous. Les différences rendent les choses plus intéressantes avec beaucoup à apprendre.",
    "Le premier ami que vous recherchez en période difficile. Vous comprenez leurs émotions et offrez un soutien inconditionnel.",
    "Un ami qui aventure ensemble et expérimente de nouvelles choses. Toujours amusant avec des événements inattendus."
  ];

  const friendshipAnalysisDe = [
    "Ein lebenslanger Freund, bei dem Sie von Anfang bis Ende zusammen sein können. Sie lachen und weinen zusammen mit gemeinsamen Interessen und Werten.",
    "Ein Freund, der unterschiedliche Erfahrungen teilt und zusammen mit Ihnen wächst. Unterschiede machen die Dinge interessanter und haben viel zum Lernen.",
    "Der erste Freund, den Sie in schwierigen Zeiten aufsuchen. Sie verstehen ihre Emotionen und bieten bedingungslose Unterstützung.",
    "Ein Freund, der zusammen mit Ihnen Abenteuer erlebt und neue Dinge erlebt. Immer Spaß mit unerwarteten Ereignissen."
  ];

  const friendshipAnalysisPt = [
    "Um amigo de por vida com o que podem estar de principio a fim. Ríem e choram juntos com interesses e valores compartilhados.",
    "Um amigo que compartilha diferentes experiências e cresce junto a vocês. As diferenças fazem as coisas mais interessantes com muito que aprender.",
    "O primeiro amigo que buscam em tempos difíceis. Compreendem suas emoções e brindam apoio incondicional.",
    "Um amigo que aventura juntos e experimenta coisas novas. Sempre divertido com eventos inesperados."
  ];

  const friendshipAnalysisHi = [
    "एक आजीवन मित्र जिसके साथ आप शुरुआत से अंत तक हो सकते हैं। आप साझा हित और मूल्यों के साथ एक साथ हंसते और रोते हैं।",
    "एक मित्र जो विभिन्न अनुभव साझा करता है और आपके साथ बढ़ता है। अंतर चीजों को अधिक दिलचस्प बनाते हैं और सीखने के लिए बहुत कुछ है।",
    "कठिन समय में सबसे पहले खोजने वाला मित्र। आप उनकी भावनाओं को समझते हैं और बिना शर्त सहायता प्रदान करते हैं।",
    "एक मित्र जो एक साथ रोमांच करता है और नई चीजें अनुभव करता है। हमेशा मजेदार अप्रत्याशित घटनाओं के साथ।"
  ];
  
  const friendshipAnalysisVi = [
    "Một người bạn trọn đời mà bạn có thể ở cùng từ đầu đến cuối. Bạn cười và khóc cùng nhau với những sở thích và giá trị chung.",
    "Một người bạn chia sẻ những trải nghiệm khác nhau và phát triển cùng bạn. Những khác biệt làm cho mọi thứ thú vị hơn với nhiều điều để học.",
    "Người bạn đầu tiên bạn tìm kiếm trong những lúc khó khăn. Bạn hiểu cảm xúc của họ và cung cấp hỗ trợ vô điều kiện.",
    "Một người bạn phiêu lưu cùng nhau và trải nghiệm những điều mới. Luôn vui vẻ với những sự kiện bất ngờ."
  ];
  
  const friendshipAnalysisTh = [
    "เพื่อนตลอดชีวิตที่คุณสามารถอยู่ด้วยกันตั้งแต่ต้นจนจบ คุณหัวเราะและร่ำไห้ด้วยกันด้วยความสนใจและค่านิยมที่เหมือนกัน",
    "เพื่อนที่แบ่งปันประสบการณ์ที่แตกต่างกันและเติบโตด้วยกัน ความแตกต่างทำให้ทุกอย่างน่าสนใจมากขึ้นด้วยสิ่งมากมายที่จะเรียนรู้",
    "เพื่อนที่คุณหันหาเป็นอันดับแรกในช่วงเวลาที่ยากลำบาก คุณเข้าใจอารมณ์ของพวกเขาและให้การสนับสนุนอย่างไม่มีเงื่อนไข",
    "เพื่อนที่ผจญภัยไปและสัมผัสสิ่งใหม่ ๆ ด้วยกัน มีความสุขเสมอด้วยเหตุการณ์ที่ไม่คาดคิด"
  ];
  
  const friendshipAnalysis = language === 'vi' ? friendshipAnalysisVi : (language === 'ja' ? friendshipAnalysisJa : (language === 'zh' ? friendshipAnalysisZh : (language === 'en' ? friendshipAnalysisEn : (language === 'es' ? friendshipAnalysisEs : (language === 'fr' ? friendshipAnalysisFr : (language === 'de' ? friendshipAnalysisDe : (language === 'pt' ? friendshipAnalysisPt : (language === 'hi' ? friendshipAnalysisHi : (language === 'th' ? friendshipAnalysisTh : friendshipAnalysisKo))))))))));  
  // 오래 가는 팁
  const tipHash = (year1 % 3 + year2 % 3) % 3;
  const tipsKo = [
    "1. 정기적인 데이트 문화: 바쁜 일상 속에서도 정해진 시간에 함께 시간을 보내세요. 특별한 장소보다 일상 속 함께 보내는 시간의 질이 중요합니다.\n2. 솔직한 감정 표현: 작은 감정도 미루지 말고 직접 전하세요. 오해가 쌓이기 전에 대화하는 것이 관계를 건강하게 유지합니다.\n3. 개인 시간 존중: 함께 있는 시간만큼 개인의 성장 시간도 소중히 여기세요. 각자 관심사를 추구할 때 관계가 더 건강해집니다.",
    "1. 감사 표현하기: 당연하다고 생각하지 말고 작은 것도 감사해하세요. 감사가 쌓이면 사랑은 더 깊어집니다.\n2. 공동 목표 세우기: 함께 이루고 싶은 꿈과 목표를 가지세요. 함께 이룰 것이 있을 때 관계는 더 견고해집니다.\n3. 웃음과 즐거움: 진지한 대화도 중요하지만, 함께 웃고 즐기는 시간도 필요합니다. 행복한 추억이 관계의 자산입니다.",
    "1. 갈등 해결 능력: 의견이 다를 때 이기려 하기보다 이해하려고 노력하세요. '내가 맞다'에서 '우리가 함께하기 위해'로 생각을 바꾸면 모든 것이 달라집니다.\n2. 정기적인 점검: 매달 한 번씩 관계를 돌아볼 시간을 가지세요. 최근에 좋았던 점과 개선할 점을 나누어 봅시다.\n3. 새로운 도전: 함께 새로운 취미나 여행을 계획해 보세요. 새로운 경험이 관계를 더 생생하게 만듭니다."
  ];

  const tipsJa = [
    "1. 定期的なデート文化：忙しい日常の中でも、決められた時間に一緒に過ごしましょう。特別な場所より、日常で一緒に過ごす時間の質が重要です。\n2. 正直な感情表現：小さな感情も後回しにせず、直接相手に伝えてください。誤解が溜まる前に対話することが関係を健全に保ちます。\n3. 個人の時間の尊重：一緒にいることと同じくらい、個人の成長時間も大切にしてください。それぞれの関心事を追求するとき、関係はより健全になります。",
    "1. 感謝の表現：当たり前と思わず、小さなことにも感謝を表現してください。感謝が積み重なると、愛も深まります。\n2. 共通の目標設定：共通の夢と目標を持ってください。一緒に成し遂げたいものがあるとき、関係はより堅牢になります。\n3. ユーモアと楽しみ：重い話も大切ですが、一緒に笑ったり楽しんだりする時間も必須です。幸せな思い出は関係の資産です。",
    "1. 紛争解決能力：意見が異なるとき、相手に勝とうとせず理解しようとしてください。「私が正しい」から「私たちが一緒にいるために」に考えを変えると、すべてが変わります。\n2. 定期的なチェック：月に1回は関係をチェックする時間を持ってください。「最近うまくいったこと、改善すべきこと」を一緒に共有してください。\n3. 新しい挑戦：一緒に新しい趣味や旅行を計画してください。新しい経験を共有すると、関係に活力が生まれます。"
  ];

  const tipsZh = [
    "1. 定期的约会文化：即使在忙碌的日常中，也要留出固定的时间一起度过。普通日常共处的质量比特殊场所更重要。\n2. 坦诚的情感表达：不要搁置小情绪，直接向对方表达。在误会堆积之前进行沟通才能保持健康关系。\n3. 尊重个人时间：和在一起一样珍视个人成长时间。当各自追求兴趣时，关系才会更加健康。",
    "1. 表达感谢：不要想当然，对小事也要表达感谢。累积的感谢能深化爱。\n2. 设定共同目标：拥有共同的梦想和目标。当有想一起实现的东西时，关系会变得更稳固。\n3. 幽默和快乐：虽然严肃话题很重要，但一起笑和享受的时间也至关重要。快乐的回忆是关系的资产。",
    "1. 冲突解决能力：当意见不同时，要理解而非战胜对方。改变从'我是对的'到'为了我们在一起'的想法能改变一切。\n2. 定期检查：每月留出时间检查关系。一起分享'最近进展顺利的事、需要改进的事'。\n3. 新挑战：一起计划新的爱好或旅行。分享新经验能为关系注入活力。"
  ];
  
  const tipsEn = [
    "1. Regular Date Culture: Spend time together at set times even in busy daily life. The quality of everyday time together matters more than special places.\n2. Honest Emotional Expression: Don't delay small feelings; communicate them directly. Discussing before misunderstandings accumulate maintains relationship health.\n3. Respect Individual Time: Value personal growth time as much as time together. When each pursues interests, relationships become healthier.",
    "1. Express Gratitude: Don't take things for granted; express thanks for small things. Accumulated gratitude deepens love.\n2. Set Shared Goals: Have common dreams and goals. When you have something to achieve together, relationships become stronger.\n3. Humor and Joy: While serious conversations matter, time laughing and enjoying together is essential. Happy memories are relationship assets.",
    "1. Conflict Resolution: When opinions differ, seek understanding rather than victory. Changing from 'I'm right' to 'For us to be together' changes everything.\n2. Regular Check-ins: Set aside monthly time to review your relationship. Share what's gone well and what needs improvement.\n3. New Challenges: Plan new hobbies or trips together. New experiences revitalize relationships."
  ];
  
  const tipsEs = [
    "1. Cultura de citas regulares: Dediquen tiempo juntos en momentos establecidos incluso en la vida diaria ocupada. La calidad del tiempo cotidiano juntos importa más que lugares especiales.\n2. Expresión emocional honesta: No demoren sentimientos pequeños; comuníquenlos directamente. Discutir antes de que se acumulen malentendidos mantiene la salud de la relación.\n3. Respetar el tiempo individual: Valoren el tiempo de crecimiento personal tanto como el tiempo juntos. Cuando cada uno persigue intereses, las relaciones se vuelven más saludables.",
    "1. Expresen gratitud: No den por sentado nada; expresen agradecimiento por cosas pequeñas. La gratitud acumulada profundiza el amor.\n2. Establezcan objetivos compartidos: Tengan sueños y objetivos comunes. Cuando tienen algo que lograr juntos, las relaciones se fortalecen.\n3. Humor y alegría: Aunque las conversaciones serias importan, el tiempo riendo y disfrutando juntos es esencial. Los recuerdos felices son activos de la relación.",
    "1. Resolución de conflictos: Cuando las opiniones difieren, busquen comprensión en lugar de victoria. Cambiar de 'Tengo razón' a 'Para estar juntos' lo cambia todo.\n2. Revisiones regulares: Dediquen tiempo mensual para revisar su relación. Compartan qué ha ido bien y qué necesita mejorar.\n3. Nuevos desafíos: Planifiquen nuevos pasatiempos o viajes juntos. Las nuevas experiencias revitalizan relaciones."
  ];

  const tipsFr = [
    "1. Culture de rendez-vous réguliers : Passez du temps ensemble à des moments établis, même dans la vie quotidienne chargée. La qualité du temps quotidien ensemble importe plus que les lieux spéciaux.\n2. Expression émotionnelle honnête : Ne retardez pas les petits sentiments ; communiquez-les directement. Discuter avant que les malentendus s'accumulent maintient la santé de la relation.\n3. Respecter le temps individuel : Valorisez le temps de croissance personnelle autant que le temps ensemble. Lorsque chacun poursuit ses intérêts, les relations deviennent plus saines.",
    "1. Exprimez de la gratitude : Ne tenez rien pour acquis ; exprimez votre gratitude pour les petites choses. La gratitude accumulée approfondit l'amour.\n2. Définissez des objectifs communs : Ayez des rêves et des objectifs communs. Lorsque vous avez quelque chose à accomplir ensemble, les relations se renforcent.\n3. Humour et joie : Bien que les conversations sérieuses importent, le temps à rire et à profiter ensemble est essentiel. Les souvenirs heureux sont des atouts de la relation.",
    "1. Résolution de conflits : Lorsque les opinions diffèrent, cherchez la compréhension plutôt que la victoire. Passer de 'J'ai raison' à 'Pour que nous soyons ensemble' change tout.\n2. Révisions régulières : Réservez du temps chaque mois pour examiner votre relation. Partagez ce qui s'est bien passé et ce qui doit s'améliorer.\n3. Nouveaux défis : Planifiez de nouveaux loisirs ou voyages ensemble. Les nouvelles expériences revitalisent les relations."
  ];

  const tipsDe = [
    "1. Regelmäßige Verabredungskultur: Verbringen Sie Zeit zusammen zu festgelegten Zeiten, auch im hektischen Alltag. Die Qualität der gemeinsamen Alltagszeit ist wichtiger als besondere Orte.\n2. Ehrliche emotionale Ausdrücke: Verschieben Sie nicht einmal kleine Gefühle; kommunizieren Sie sie direkt. Ein Gespräch, bevor sich Missverständnisse ansammeln, erhält die Gesundheit der Beziehung.\n3. Respekt für persönliche Zeit: Schätzen Sie persönliche Wachstumszeit genauso wie gemeinsame Zeit. Wenn jeder seine Interessen verfolgt, werden Beziehungen gesünder.",
    "1. Dankbarkeit ausdrücken: Nehmen Sie nichts als selbstverständlich hin; drücken Sie Dankbarkeit für kleine Dinge aus. Angesammelte Dankbarkeit vertieft die Liebe.\n2. Gemeinsame Ziele setzen: Haben Sie gemeinsame Träume und Ziele. Wenn Sie etwas gemeinsam erreichen wollen, werden Beziehungen stärker.\n3. Humor und Freude: Obwohl ernsthafte Gespräche wichtig sind, ist Zeit zum gemeinsamen Lachen und Genießen essentiell. Glückliche Erinnerungen sind Beziehungsvermögen.",
    "1. Konfliktlösung: Wenn Meinungen unterschiedlich sind, suchen Sie nach Verständnis statt Sieg. Der Wechsel von 'Ich habe recht' zu 'Damit wir zusammen sein können' ändert alles.\n2. Regelmäßige Überprüfungen: Reservieren Sie sich jeden Monat Zeit, um Ihre Beziehung zu überprüfen. Teilen Sie mit, was gut gelaufen ist und was verbessert werden muss.\n3. Neue Herausforderungen: Planen Sie zusammen neue Hobbys oder Reisen. Neue Erfahrungen beleben Beziehungen."
  ];

  const tipsPt = [
    "1. Cultura de encontros regulares: Gastem tempo juntos em momentos estabelecidos, mesmo na vida diária ocupada. A qualidade do tempo cotidiano juntos importa mais que lugares especiais.\n2. Expressão emocional honesta: Não demorem sentimentos pequenos; comuniquem-os diretamente. Discutir antes que mal-entendidos se acumulem mantém a saúde do relacionamento.\n3. Respeitar o tempo individual: Valorem o tempo de crescimento pessoal tanto quanto o tempo juntos. Quando cada um persegue interesses, relacionamentos se tornam mais saudáveis.",
    "1. Expressar gratidão: Não deem nada como certo; expressem gratidão pelas pequenas coisas. Gratidão acumulada aprofunda o amor.\n2. Estabelecer objetivos compartilhados: Tenham sonhos e objetivos comuns. Quando têm algo para alcançar juntos, relacionamentos se fortalecem.\n3. Humor e alegria: Embora conversas sérias importem, tempo rindo e desfrutando juntos é essencial. Memórias felizes são ativos do relacionamento.",
    "1. Resolução de conflitos: Quando opiniões diferem, busquem compreensão em vez de vitória. Mudar de 'Tenho razão' para 'Para estarmos juntos' muda tudo.\n2. Revisões regulares: Reserve tempo mensalmente para revisar seu relacionamento. Compartilhem o que correu bem e o que precisa melhorar.\n3. Novos desafios: Planejem novos hobbies ou viagens juntos. Novas experiências revigoram relacionamentos."
  ];
  
  const tipsHi = [
    "1. नियमित डेट संस्कृति: व्यस्त दैनिक जीवन में भी निर्धारित समय पर एक साथ समय बिताएं। विशेष स्थानों की तुलना में दैनिक जीवन में एक साथ बिताए गए समय की गुणवत्ता महत्वपूर्ण है।\n2. ईमानदार भावनात्मक अभिव्यक्ति: छोटी भावनाओं को भी न छोड़ें; उन्हें सीधे दूसरे को बताएं। गलतफहमी जमा होने से पहले बात करना रिश्ते को स्वस्थ रखता है।\n3. व्यक्तिगत समय का सम्मान: एक दूसरे के साथ बिताए गए समय जितना ही व्यक्तिगत विकास के समय को महत्व दें। जब प्रत्येक अपनी रुचियों का पालन करता है, तो रिश्ते स्वस्थ होते हैं।",
    "1. कृतज्ञता व्यक्त करें: बातों को हल्के-फुल्के न लें; छोटी चीजों के लिए भी कृतज्ञता व्यक्त करें। जमा हुई कृतज्ञता प्रेम को गहरा करती है।\n2. साझा लक्ष्य निर्धारित करें: सामान्य सपने और लक्ष्य रखें। जब आपके पास कुछ साथ हासिल करना हो, तो रिश्ते मजबूत होते हैं।\n3. हास्य और खुशी: गंभीर बातें महत्वपूर्ण हैं, लेकिन एक साथ हंसना और आनंद लेना भी आवश्यक है। खुशी की यादें रिश्ते की संपत्ति हैं।",
    "1. संघर्ष समाधान क्षमता: जब मत अलग हों, तो जीतने की कोशिश करने के बजाय समझने की कोशिश करें। 'मैं सही हूँ' से 'हम एक साथ रहने के लिए' में सोच बदलने से सब कुछ बदल जाता है।\n2. नियमित जांच: महीने में एक बार अपने रिश्ते की जांच करने का समय निकालें। 'हाल ही में क्या अच्छा हुआ और क्या सुधार की जरूरत है' यह साझा करें।\n3. नई चुनौतियां: नई शौक या यात्रा की योजना बनाएं। नए अनुभव रिश्ते को जीवंत बनाते हैं।"
  ];
  
  const tipsVi = [
    "1. Văn hóa hẹn hò thường xuyên: Dành thời gian với nhau vào những lúc được quy định, ngay cả trong cuộc sống hàng ngày bận rộn. Chất lượng thời gian hàng ngày bên nhau quan trọng hơn những địa điểm đặc biệt.\n2. Biểu hiện cảm xúc chân thành: Đừng trì hoãn những cảm xúc nhỏ; truyền đạt chúng trực tiếp. Thảo luận trước khi những hiểu lầm tích tụ duy trì sức khỏe của mối quan hệ.\n3. Tôn trọng thời gian cá nhân: Coi trọng thời gian phát triển cá nhân cũng như thời gian bên nhau. Khi mỗi người theo đuổi sở thích, mối quan hệ trở nên lành mạnh hơn.",
    "1. Bày tỏ lòng biết ơn: Đừng coi gì như đương nhiên; bày tỏ lòng biết ơn cho những điều nhỏ. Lòng biết ơn tích tụ làm sâu sắc thêm tình yêu.\n2. Đặt mục tiêu chung: Có những giấc mơ và mục tiêu chung. Khi bạn có gì để đạt được cùng nhau, mối quan hệ trở nên mạnh mẽ hơn.\n3. Hài hước và niềm vui: Mặc dù những cuộc trò chuyện nghiêm túc quan trọng, thời gian cười và tận hưởng cùng nhau là cần thiết. Những kỷ niệm vui vẻ là những tài sản của mối quan hệ.",
    "1. Giải quyết xung đột: Khi ý kiến khác nhau, tìm kiếm sự hiểu biết thay vì chiến thắng. Thay đổi từ 'Tôi đúng' thành 'Để chúng ta ở cùng nhau' sẽ thay đổi mọi thứ.\n2. Kiểm tra thường xuyên: Dành thời gian hàng tháng để xem lại mối quan hệ của bạn. Chia sẻ những gì đã diễn ra tốt và những gì cần cải thiện.\n3. Những thách thức mới: Lên kế hoạch cho những sở thích hoặc chuyến đi mới cùng nhau. Những trải nghiệm mới làm cho mối quan hệ sôi động."
  ];
  
  const tipsTh = [
    "1. รักษาวัฒนธรรมการออกนัดสม่ำเสมอ: ใช้เวลากับกันในช่วงเวลาที่กำหนดไว้ แม้ว่าชีวิตประจำวันจะยุ่ง เวลาที่มีคุณภาพทุกวันด้วยกันสำคัญกว่าการไปยังสถานที่พิเศษ\n2. แสดงอารมณ์อย่างสุจริต: อย่าชะลอเวลาเรื่องอารมณ์เล็ก ๆ ส่งต่อพวกเขาโดยตรง หารือก่อนที่การเข้าใจผิดจะสะสมเพื่อรักษาสุขภาพของความสัมพันธ์\n3. เคารพเวลาส่วนตัว: ให้ความสำคัญกับเวลาสำหรับการเติบโตส่วนตัวเช่นเดียวกับเวลาด้วยกัน เมื่อแต่ละคนติดตามความสนใจของพวกเขา ความสัมพันธ์ก็มีความสุขขึ้น",
    "1. แสดงความขอบคุณ: อย่าคิดว่ามีอะไรถูกมองข้าม แสดงความขอบคุณสำหรับสิ่งเล็ก ๆ ความขอบคุณที่สะสมทำให้ความรักลึกซึ้งขึ้น\n2. ตั้งเป้าหมายร่วมกัน: มีความฝันและเป้าหมายร่วมกัน เมื่อคุณมีอะไรที่จะบรรลุผลร่วมกัน ความสัมพันธ์ก็เข้มแข็งขึ้น\n3. อารมณ์ขันและความสุข: แม้ว่าการสนทนาจริงจังสำคัญ แต่เวลาหัวเราะและสนุกสนานร่วมกันก็จำเป็น ความทรงจำที่สุขสันต์คือสินทรัพย์ของความสัมพันธ์",
    "1. แก้ไขความขัดแย้ง: เมื่อมีความเห็นต่างกัน ให้แสวงหาความเข้าใจแทนที่ชัยชนะ การเปลี่ยนจาก 'ฉันถูก' เป็น 'ให้เราอยู่ด้วยกัน' จะเปลี่ยนทุกอย่าง\n2. ตรวจสอบประจำ: ใช้เวลารายเดือนเพื่อทบทวนความสัมพันธ์ของคุณ แบ่งปันสิ่งที่เป็นไปได้ดีและสิ่งที่ต้องปรับปรุง\n3. ความท้าทายใหม่: วางแผนสำหรับความสนใจหรือการเดินทางใหม่ร่วมกัน ประสบการณ์ใหม่ทำให้ความสัมพันธ์มีชีวิตชีวา"
  ];
  
  const tips = language === 'vi' ? tipsVi : (language === 'ja' ? tipsJa : (language === 'zh' ? tipsZh : (language === 'en' ? tipsEn : (language === 'es' ? tipsEs : (language === 'fr' ? tipsFr : (language === 'de' ? tipsDe : (language === 'pt' ? tipsPt : (language === 'hi' ? tipsHi : (language === 'th' ? tipsTh : tipsKo))))))))));
  // 총평
  const summaryHash = (combinedHash) % 5;
  const summariesKo = [
    `${person1.name}님과 ${person2.name}님은 서로를 완벽하게 보완합니다. ${zodiac1}띠와 ${zodiac2}띠의 조합이 자연스럽고 조화로운 에너지 흐름을 만듭니다. 함께 있을 때 개별로는 불가능한 놀라운 것들을 이룰 수 있으며, 이는 단순한 우연이 아니라 상호 성장을 촉진하는 관계입니다. 이 인연을 소중히 여기고 진심으로 키워낸다면 평생 함께할 의미 있는 관계가 될 것입니다.`,
    `${person1.name}님과 ${person2.name}님의 만남은 운명이 이끄는 특별한 인연입니다. ${zodiac1}띠와 ${zodiac2}띠의 특성이 독특하고 강력한 시너지를 만듭니다. 처음에는 오해가 있을 수 있지만, 이러한 차이들이 실제로는 더 깊은 관계 발전의 기초가 됩니다. 서로를 있는 그대로 받아들일 때 당신의 궁합은 시간이 지날수록 더욱 강해질 것입니다.`,
    `${person1.name}님과 ${person2.name}님은 자연스럽게 서로를 향해 끌립니다. ${zodiac1}띠와 ${zodiac2}띠의 조합에서 오는 따뜻함과 안정감이 당신을 더 가까이 만듭니다. 서로의 부족한 점을 자연스레 보완하려는 마음이 함께 있을 때의 편안함을 만듭니다. 이 관계를 유지하려면 매일매일 감사를 표현하고 천천히 모든 것을 쌓아가세요.`,
    `${person1.name}님과 ${person2.name}님의 만남은 설렘과 안정 모두가 있는 소중한 관계입니다. ${zodiac1}띠와 ${zodiac2}띠의 독특한 에너지가 항상 예측 불가능하지만 안심할 수 있는 조화를 만듭니다. 이러한 균형 잡힌 관계는 시간이 지날수록 더욱 소중해집니다. 이 순간을 붙잡고 세심하게 가꾼다면 평생 함께할 진정한 인연이 될 수 있습니다.`,
    `${person1.name}님과 ${person2.name}님은 서로의 성장을 촉진합니다. ${zodiac1}띠와 ${zodiac2}띠의 창의적이고 진보적인 에너지가 당신을 더 큰 높이로 이끌 것입니다. 공동의 꿈과 도전을 통해 더욱 강해지며, 이 관계는 로맨스를 넘어 인생의 동반자가 됩니다. 현재의 믿음과 신뢰로 진정 특별한 사랑 이야기를 만들어가세요.`
  ];

  const summariesJa = [
    `${person1.name}様と${person2.name}様は、互いに完璧に補完する関係です。特に${zodiac1}年と${zodiac2}年の組み合わせで、自然で調和したエネルギーの流れが生まれます。二人が一緒にいるとき、個別ではできない素晴らしいことを成し遂げることができ、これは単なる運の一致ではなく、互いに成長させる関係です。この縁を大切にし、真摯に育てるなら、生涯一緒にいられる意味のある関係になるでしょう。`,
    `${person1.name}様と${person2.name}様の出会いは、運命の導きの中で実現した特別な縁です。${zodiac1}年の特性と${zodiac2}年の特性が出会い、ユニークで強力なシナジーを生み出します。最初は理解できない部分があるかもしれませんが、この違いが実は深い関係に発展する基礎となります。相手をあるがままに受け入れるとき、二人の相性は時間が経つほどますます堅牢になるでしょう。`,
    `${person1.name}様と${person2.name}様は、自然に引き付け合う関係です。${zodiac1}年と${zodiac2}年の組み合わせから生まれる温かみと安定感が、二人をより一層近づけます。互いの弱点を補いたいという気持ちが自然に生じる関係で、一緒にいるときに心が落ち着きます。この関係を長く保つには、現在の大切さを毎日表現し、小さなことから一緒に作り上げていくことをお勧めします。`,
    `${person1.name}様と${person2.name}様の出会いは、ときめきと安定性を同時に持つ貴重な関係です。${zodiac1}年と${zodiac2}年が作る独特のエネルギーで、常に予測不可能でありながらも安心できる調和が生まれます。このバランスの取れた関係は、時間が経つにつれてその価値がより一層輝くようになります。この瞬間を逃さず、真摯に育てるなら、生涯を共にするに値する本当の縁になる可能性があります。`,
    `${person1.name}様と${person2.name}様は、互いに成長させる関係です。${zodiac1}年と${zodiac2}年の出会いから生まれる創造的で進取的なエネルギーは、二人をより高い場所へ導くでしょう。共に夢を見、挑戦する過程でより強い関係になり、これは単なるロマンスを超えて人生のパートナーとしての意味を持ちます。現在の信頼と信仰を基盤に前に進むなら、本当に特別な愛の物語が生まれるでしょう。`
  ];

  const summariesZh = [
    `${person1.name}和${person2.name}是相互完美补充的关系。特别是${zodiac1}年和${zodiac2}年的组合，产生了自然和谐的能量流。两个人在一起时能完成各自无法完成的非凡事物，这不仅仅是命运的巧合，而是相互成长的关系。珍惜这份缘分，认真培养它，就会成为可以相伴一生的有意义的关系。`,
    `${person1.name}和${person2.name}的相遇是在命运引导下实现的特殊缘分。${zodiac1}年的特性和${zodiac2}年的特性相遇，产生独特而强大的协同效应。虽然一开始可能存在理解不了的部分，但这种差异实际上成为深入关系发展的基础。当接纳对方的本来面目时，你们的配对会随着时间的推移而变得更加牢固。`,
    `${person1.name}和${person2.name}是自然相吸的关系。${zodiac1}年和${zodiac2}年的组合产生的温暖感和稳定感使你们更加亲近。自然产生相互补充彼此缺点的心情的关系，在一起时心感安宁。要长久维持这份关系，建议每天表达对当下的珍视，从小事开始一起创造。`,
    `${person1.name}和${person2.name}的相遇是同时具备兴奋和稳定性的珍贵关系。${zodiac1}年和${zodiac2}年创造的独特能量既不可预测又能给人安心的和谐。这种平衡的关系会随时间推移而更加闪耀。如果不错过这一刻，认真培养，就能成为值得共度一生的真正缘分。`,
    `${person1.name}和${person2.name}是相互促进成长的关系。${zodiac1}年和${zodiac2}年的相遇产生的创意和进取能量会将你们引向更高的地方。在共同梦想和挑战的过程中关系会变得更加坚强，这超越了单纯的浪漫，具有人生伴侣的意义。以当下的信任和信心为基础向前迈进，就会创造出真正特殊的爱情故事。`
  ];
  
  const summariesEn = [
    `${person1.name} and ${person2.name} are perfectly complementary to each other. The combination of ${zodiac1} and ${zodiac2} creates natural and harmonious energy flow. Together you can achieve remarkable things impossible individually. This isn't mere chance but a relationship promoting mutual growth. Treasuring this connection and nurturing it will create a meaningful relationship for a lifetime.`,
    `The meeting of ${person1.name} and ${person2.name} is a special connection guided by fate. The ${zodiac1} and ${zodiac2} characteristics create unique and powerful synergy. While initial misunderstandings may occur, these differences become foundations for deeper relationships. When you accept each other as you are, your compatibility strengthens over time.`,
    `${person1.name} and ${person2.name} are naturally drawn to each other. The warmth and stability from the ${zodiac1} and ${zodiac2} combination draw you closer. The natural desire to complement each other's weaknesses creates comfort together. To maintain this relationship, express daily appreciation and build things together gradually.`,
    `The meeting of ${person1.name} and ${person2.name} is a precious relationship with both excitement and stability. The unique energy of ${zodiac1} and ${zodiac2} creates harmony that's always unpredictable yet reassuring. This balanced relationship becomes more valuable over time. Seizing this moment and nurturing it carefully can create a genuine lifelong connection.`,
    `${person1.name} and ${person2.name} promote each other's growth. The creative and progressive energy from ${zodiac1} and ${zodiac2} will lead you to greater heights. Growing stronger through shared dreams and challenges, this relationship transcends romance to become life partners. With current trust and faith, you'll create a truly special love story.`
  ];
  
  const summariesEs = [
    `${person1.name} y ${person2.name} son perfectamente complementarios uno del otro. La combinación de ${zodiac1} y ${zodiac2} crea un flujo de energía natural y armoniosa. Juntos pueden lograr cosas notables imposibles individualmente. Esto no es pura coincidencia sino una relación que promueve el crecimiento mutuo. Valorar esta conexión y nutrirla creará una relación significativa de por vida.`,
    `El encuentro de ${person1.name} y ${person2.name} es una conexión especial guiada por el destino. Las características de ${zodiac1} y ${zodiac2} crean una sinergia única y poderosa. Aunque pueden ocurrir malentendidos iniciales, estas diferencias se convierten en bases para relaciones más profundas. Cuando se aceptan mutuamente tal como son, su compatibilidad se fortalece con el tiempo.`,
    `${person1.name} y ${person2.name} se atraen naturalmente. La calidez y estabilidad de la combinación de ${zodiac1} y ${zodiac2} los acerca más. El deseo natural de complementar las debilidades del otro crea comodidad juntos. Para mantener esta relación, expresen aprecio diario y construyan cosas gradualmente.`,
    `El encuentro de ${person1.name} y ${person2.name} es una relación valiosa con tanto emoción como estabilidad. La energía única de ${zodiac1} y ${zodiac2} crea una armonía siempre impredecible pero reconfortante. Esta relación equilibrada se vuelve más valiosa con el tiempo. Captar este momento y nutrirlo cuidadosamente puede crear una conexión genuina de por vida.`,
    `${person1.name} y ${person2.name} promueven el crecimiento mutuo. La energía creativa y progresiva de ${zodiac1} y ${zodiac2} los llevará a alturas mayores. Al fortalecerse a través de sueños compartidos y desafíos, esta relación trasciende el romance para convertirse en compañeros de vida. Con confianza y fe actuales, crearán una historia de amor verdaderamente especial.`
  ];

  const summariesFr = [
    `${person1.name} et ${person2.name} se complètent parfaitement l'un l'autre. La combinaison du ${zodiac1} et du ${zodiac2} crée un flux d'énergie naturel et harmonieux. Ensemble, vous pouvez accomplir des choses remarquables impossibles individuellement. Ce n'est pas une simple coïncidence mais une relation favorisant la croissance mutuelle. Valoriser cette connexion et la cultiver créera une relation significative à vie.`,
    `La rencontre de ${person1.name} et ${person2.name} est une connexion spéciale guidée par le destin. Les caractéristiques du ${zodiac1} et du ${zodiac2} créent une synergie unique et puissante. Bien que des malentendus initiaux puissent survenir, ces différences deviennent des fondations pour des relations plus profondes. Lorsque vous vous acceptez mutuellement tel que vous êtes, votre compatibilité se renforce au fil du temps.`,
    `${person1.name} et ${person2.name} sont naturellement attirés l'un vers l'autre. La chaleur et la stabilité de la combinaison du ${zodiac1} et du ${zodiac2} vous rapprochent davantage. Le désir naturel de compléter les faiblesses de l'autre crée du confort ensemble. Pour maintenir cette relation, exprimez l'appréciation quotidienne et construisez graduellement les choses.`,
    `La rencontre de ${person1.name} et ${person2.name} est une relation précieuse avec à la fois l'émotion et la stabilité. L'énergie unique du ${zodiac1} et du ${zodiac2} crée une harmonie toujours imprévisible mais réconfortante. Cette relation équilibrée devient plus précieuse au fil du temps. Saisir ce moment et le cultiver attentivement peut créer une connexion authentique à vie.`,
    `${person1.name} et ${person2.name} favorisent la croissance mutuelle. L'énergie créative et progressive du ${zodiac1} et du ${zodiac2} vous mènera à de plus grandes hauteurs. En se renforçant à travers des rêves partagés et des défis, cette relation transcende la romance pour devenir des compagnons de vie. Avec la confiance et la foi actuelles, vous créerez une histoire d'amour véritablement spéciale.`
  ];

  const summariesDe = [
    `${person1.name} und ${person2.name} ergänzen sich perfekt gegenseitig. Die Kombination von ${zodiac1} und ${zodiac2} schafft einen natürlichen und harmonischen Energiefluss. Zusammen können Sie bemerkenswerte Dinge erreichen, die einzeln unmöglich sind. Dies ist kein Zufall, sondern eine Beziehung, die gegenseitiges Wachstum fördert. Diese Verbindung zu schätzen und zu pflegen wird eine bedeutungsvolle Beziehung für ein Leben schaffen.`,
    `Die Begegnung von ${person1.name} und ${person2.name} ist eine besondere Verbindung, die vom Schicksal geleitet wird. Die Eigenschaften von ${zodiac1} und ${zodiac2} schaffen einzigartige und starke Synergie. Obwohl anfängliche Missverständnisse auftreten können, werden diese Unterschiede zur Grundlage für tiefere Beziehungen. Wenn Sie sich gegenseitig so akzeptieren, wie Sie sind, wird Ihre Kompatibilität im Laufe der Zeit stärker.`,
    `${person1.name} und ${person2.name} werden natürlich zueinander hingezogen. Die Wärme und Stabilität der Kombination von ${zodiac1} und ${zodiac2} zieht Sie enger zusammen. Der natürliche Wunsch, die Schwächen des anderen zu ergänzen, schafft Komfort zusammen. Um diese Beziehung zu erhalten, drücken Sie tägliche Wertschätzung aus und bauen Sie Dinge allmählich auf.`,
    `Die Begegnung von ${person1.name} und ${person2.name} ist eine kostbare Beziehung mit Aufregung und Stabilität. Die einzigartige Energie von ${zodiac1} und ${zodiac2} schafft Harmonie, die immer unvorhersehbar und doch beruhigend ist. Diese ausgewogene Beziehung wird im Laufe der Zeit wertvoller. Diesen Moment zu ergreifen und ihn sorgfältig zu pflegen kann eine echte lebenslange Verbindung schaffen.`,
    `${person1.name} und ${person2.name} fördern gegenseitiges Wachstum. Die kreative und progressive Energie von ${zodiac1} und ${zodiac2} wird Sie zu größeren Höhen führen. Durch gemeinsame Träume und Herausforderungen wird diese Beziehung stärker und transzendiert Romantik, um Lebenspartner zu werden. Mit aktuellem Vertrauen und Glauben werden Sie eine wirklich besondere Liebesgeschichte schaffen.`
  ];

  const summariesPt = [
    `${person1.name} e ${person2.name} se complementam perfeitamente. A combinação de ${zodiac1} e ${zodiac2} cria um fluxo de energia natural e harmonioso. Juntos vocês podem alcançar coisas notáveis impossíveis individualmente. Isso não é coincidência, mas um relacionamento que promove crescimento mútuo. Valorizar esta conexão e cultivá-la criará um relacionamento significativo para a vida toda.`,
    `O encontro de ${person1.name} e ${person2.name} é uma conexão especial guiada pelo destino. As características de ${zodiac1} e ${zodiac2} criam uma sinergia única e poderosa. Embora mal-entendidos iniciais possam ocorrer, essas diferenças se tornam fundação para relacionamentos mais profundos. Quando vocês se aceitam mutuamente como são, sua compatibilidade se fortalece com o tempo.`,
    `${person1.name} e ${person2.name} são naturalmente atraídos um pelo outro. O calor e a estabilidade da combinação de ${zodiac1} e ${zodiac2} os aproximam mais. O desejo natural de complementar as fraquezas do outro cria conforto juntos. Para manter este relacionamento, expressem apreço diário e construam coisas gradualmente.`,
    `O encontro de ${person1.name} e ${person2.name} é um relacionamento precioso com emoção e estabilidade. A energia única de ${zodiac1} e ${zodiac2} cria harmonia sempre imprevisível mas reconfortante. Este relacionamento equilibrado se torna mais valioso com o tempo. Aproveitar este momento e cultivá-lo cuidadosamente pode criar uma conexão autêntica para a vida toda.`,
    `${person1.name} e ${person2.name} promovem crescimento mútuo. A energia criativa e progressiva de ${zodiac1} e ${zodiac2} os levará a alturas maiores. Ao se fortalecerem através de sonhos compartilhados e desafios, este relacionamento transcende o romance para se tornar companheiros de vida. Com confiança e fé atuais, vocês criarão uma história de amor verdadeiramente especial.`
  ];
  
  const summariesHi = [
    `${person1.name} और ${person2.name} एक दूसरे को पूरी तरह से पूरक हैं। ${zodiac1} और ${zodiac2} का संयोजन प्राकृतिक और सामंजस्यपूर्ण ऊर्जा प्रवाह बनाता है। एक साथ आप ऐसी उल्लेखनीय चीजें हासिल कर सकते हैं जो अलग-अलग असंभव हैं। यह महज संयोग नहीं है बल्कि एक ऐसा रिश्ता है जो पारस्परिक वृद्धि को बढ़ावा देता है। इस जुड़ाव को मूल्य दें और इसे पोषित करें तो यह जीवन भर के लिए एक सार्थक रिश्ता बन जाएगा।`,
    `${person1.name} और ${person2.name} की मुलाकात भाग्य द्वारा निर्देशित एक विशेष जुड़ाव है। ${zodiac1} और ${zodiac2} की विशेषताएं एक अद्वितीय और शक्तिशाली सहक्रिया बनाती हैं। हालांकि शुरुआत में गलतफहमी हो सकती है, लेकिन ये अंतर वास्तव में गहरे रिश्ते के विकास की नींव बन जाते हैं। जब आप एक दूसरे को जैसे हो उसी रूप में स्वीकार करते हैं, तो आपकी संगतता समय के साथ मजबूत होती है।`,
    `${person1.name} और ${person2.name} स्वाभाविक रूप से एक दूसरे की ओर आकर्षित होते हैं। ${zodiac1} और ${zodiac2} के संयोजन से आने वाली गर्माहट और स्थिरता आपको एक दूसरे के करीब लाती है। एक दूसरे की कमजोरियों को पूरक करने की स्वाभाविक इच्छा एक साथ आराम पैदा करती है। इस रिश्ते को बनाए रखने के लिए, दैनिक सराहना व्यक्त करें और चीजों को धीरे-धीरे निर्माण करें।`,
    `${person1.name} और ${person2.name} की मुलाकात उत्साह और स्थिरता दोनों के साथ एक मूल्यवान रिश्ता है। ${zodiac1} और ${zodiac2} की अनूठी ऊर्जा एक ऐसी सामंजस्य बनाती है जो हमेशा अप्रत्याशित लेकिन आश्वस्त करने वाली है। यह संतुलित रिश्ता समय के साथ अधिक मूल्यवान बन जाता है। इस क्षण को पकड़ें और इसे सावधानीपूर्वक पोषित करें तो एक वास्तविक आजीवन जुड़ाव बन सकता है।`,
    `${person1.name} और ${person2.name} एक दूसरे की वृद्धि को बढ़ावा देते हैं। ${zodiac1} और ${zodiac2} की रचनात्मक और प्रगतिशील ऊर्जा आपको बड़ी ऊंचाइयों तक ले जाएगी। साझा सपनों और चुनौतियों के माध्यम से मजबूत होते हुए, यह रिश्ता रोमांस को पार करके जीवन साथी बन जाता है। वर्तमान विश्वास और आस्था के साथ, आप एक सच में विशेष प्रेम कहानी बनाएंगे।`
  ];
  
  const summariesVi = [
    `${person1.name} và ${person2.name} hoàn toàn bổ sung cho nhau. Sự kết hợp của ${zodiac1} và ${zodiac2} tạo ra dòng năng lượng tự nhiên và hài hòa. Cùng nhau, bạn có thể đạt được những điều đáng kể không thể thực hiện được riêng lẻ. Đây không chỉ là sự trùng hợp mà là một mối quan hệ thúc đẩy sự phát triển chung. Trân trọng kết nối này và nuôi dưỡng nó sẽ tạo nên một mối quan hệ có ý nghĩa suốt đời.`,
    `Cuộc gặp gỡ của ${person1.name} và ${person2.name} là một liên kết đặc biệt được hướng dẫn bởi vận mệnh. Những đặc điểm của ${zodiac1} và ${zodiac2} tạo ra sự synergy độc đáo và mạnh mẽ. Mặc dù những hiểu lầm ban đầu có thể xảy ra, nhưng những khác biệt này trở thành nền tảng cho các mối quan hệ sâu sắc hơn. Khi bạn chấp nhận lẫn nhau như vậy, độ tương thích của bạn sẽ tăng cường theo thời gian.`,
    `${person1.name} và ${person2.name} tự nhiên bị hút vào nhau. Sự ấm áp và ổn định từ sự kết hợp của ${zodiac1} và ${zodiac2} khiến bạn gần nhau hơn. Mong muốn tự nhiên bổ sung cho những điểm yếu của nhau tạo nên sự thoải mái khi ở bên nhau. Để duy trì mối quan hệ này, hãy thể hiện sự đánh giá hàng ngày và xây dựng mọi thứ từ từ.`,
    `Cuộc gặp gỡ của ${person1.name} và ${person2.name} là một mối quan hệ quý giá với cả sự phấn khích và ổn định. Năng lượng độc đáo của ${zodiac1} và ${zodiac2} tạo ra sự hài hòa luôn không thể dự đoán được nhưng an tâm. Mối quan hệ cân bằng này trở nên có giá trị hơn theo thời gian. Nắm lấy khoảnh khắc này và nuôi dưỡng nó cẩn thận có thể tạo ra một kết nối thực sự trọn đời.`,
    `${person1.name} và ${person2.name} thúc đẩy sự phát triển lẫn nhau. Năng lượng sáng tạo và tiến bộ từ ${zodiac1} và ${zodiac2} sẽ dẫn bạn đến những chiều cao lớn hơn. Trở nên mạnh mẽ hơn thông qua những giấc mơ và thách thức chung, mối quan hệ này vượt xa sự lãng mạn để trở thành bạn đời. Với niềm tin và đức tin hiện tại, bạn sẽ tạo ra một câu chuyện tình yêu thực sự đặc biệt.`
  ];

  const summariesTh = [
    `${person1.name} และ ${person2.name} เสริมเต็มซึ่งกันและกันได้อย่างสมบูรณ์แบบ การรวมกันของ ${zodiac1} และ ${zodiac2} สร้างการไหลของพลังงานที่เป็นธรรมชาติและกลมกลืนกัน เมื่อพวกเขาอยู่ด้วยกัน พวกเขาสามารถบรรลุสิ่งที่ยิ่งใหญ่ซึ่งเป็นไปไม่ได้เพียงลำพัง นี่ไม่ใช่เพียงเรื่องบังเอิญ แต่เป็นความสัมพันธ์ที่ส่งเสริมการเติบโตร่วมกัน โดยการเคารพความเชื่อมต่อนี้และเลี้ยงดูมันอย่างจริงใจ มันจะกลายเป็นความสัมพันธ์ที่มีความหมายตลอดชีวิต`,
    `การพบปะของ ${person1.name} และ ${person2.name} เป็นการเชื่อมต่อที่พิเศษซึ่งโชคชะตานำทาง ลักษณะเฉพาะของ ${zodiac1} และ ${zodiac2} สร้างสิ่งเสริมกำลังที่ไม่เหมือนใครและทรงพลัง แม้ว่าอาจมีการเข้าใจผิดในตอนแรก ความแตกต่างเหล่านี้จริง ๆ แล้วกลายเป็นรากฐานสำหรับการพัฒนาความสัมพันธ์ที่ลึกซึ้งยิ่งขึ้น เมื่อคุณยอมรับซึ่งกันและกันอย่างที่เป็น ความเข้ากันของคุณจะเข้มแข็งขึ้นตามเวลา`,
    `${person1.name} และ ${person2.name} ถูกดึงดูดเข้าหากันอย่างธรรมชาติ ความอบอุ่นและเสถียรภาพจากการรวมกลุ่มของ ${zodiac1} และ ${zodiac2} ทำให้คุณเข้าใจมากขึ้น ความปรารถนาตามธรรมชาติที่จะเสริมจุดอ่อนของซึ่งกันและกันสร้างความสุขเมื่ออยู่ด้วยกัน เพื่อรักษาความสัมพันธ์นี้ให้แสดงความชื่นชมทุกวันและสร้างสิ่งต่าง ๆ ค่อย ๆ`,
    `การพบปะของ ${person1.name} และ ${person2.name} เป็นความสัมพันธ์ที่มีค่าซึ่งมีทั้งความตื่นเต้นและเสถียรภาพ พลังงานเฉพาะตัวของ ${zodiac1} และ ${zodiac2} สร้างความกลมกลืนที่คาดไม่ได้ได้เสมอแต่ก็ให้ความรู้สึกปลอดภัย ความสัมพันธ์ที่สมดุลนี้มีค่ามากขึ้นเมื่อเวลาผ่านไป การคว้าช่วงเวลานี้และดูแลเอาใจใส่อย่างระมัดระวังสามารถสร้างการเชื่อมต่อที่แท้จริงตลอดชีวิตได้`,
    `${person1.name} และ ${person2.name} ส่งเสริมการเติบโตร่วมกัน พลังงานที่สร้างสรรค์และก้าวหน้าจาก ${zodiac1} และ ${zodiac2} จะนำคุณไปยังความสูงที่ยิ่งใหญ่กว่า ด้วยการเข้มแข็งผ่านความฝันและความท้าทายร่วมกัน ความสัมพันธ์นี้ก้าวไปไกลกว่าความโรแมนติกเพื่อกลายเป็นคู่ชีวิต ด้วยความเชื่อและศรัทธาในปัจจุบัน คุณจะสร้างเรื่องราวความรักที่แท้จริงพิเศษสุด`
  ];
  
  const summaries = language === 'vi' ? summariesVi : (language === 'ja' ? summariesJa : (language === 'zh' ? summariesZh : (language === 'en' ? summariesEn : (language === 'es' ? summariesEs : (language === 'fr' ? summariesFr : (language === 'de' ? summariesDe : (language === 'pt' ? summariesPt : (language === 'hi' ? summariesHi : (language === 'th' ? summariesTh : summariesKo))))))))));
  
  const labelKo = { score: "【 궁합 점수 】", analysis: "【 생년월일 분석 】", zodiac: "【 십간십지 궁합 분석 】", personality: "【 성격 궁합 분석 】", love: "【 연애 궁합 】", friendship: "【 우정 궁합 】", tips: "【 오래 가는 관계를 위한 조언 】", summary: "【 종합 평가 】" };
  const labelEn = { score: "【 Compatibility Score 】", analysis: "【 Birth Date Analysis 】", zodiac: "【 Zodiac Compatibility Analysis 】", personality: "【 Personality Compatibility Analysis 】", love: "【 Love Compatibility 】", friendship: "【 Friendship Compatibility 】", tips: "【 Tips for Long-lasting Relationships 】", summary: "【 Overall Evaluation 】" };
  const labelJa = { score: "【 相性スコア 】", analysis: "【 生年月日分析 】", zodiac: "【 十干十二支相性分析 】", personality: "【 性格相性分析 】", love: "【 恋愛相性 】", friendship: "【 友情相性 】", tips: "【 長く続く関係のためのアドバイス 】", summary: "【 総合評価 】" };
  const labelZh = { score: "【 相容度得分 】", analysis: "【 出生日期分析 】", zodiac: "【 生肖相容度分析 】", personality: "【 性格相容度分析 】", love: "【 爱情相容度 】", friendship: "【 友谊相容度 】", tips: "【 长期关系的建议 】", summary: "【 综合评价 】" };
  const labelEs = { score: "【 Puntuación de Compatibilidad 】", analysis: "【 Análisis de Fecha de Nacimiento 】", zodiac: "【 Análisis de Compatibilidad del Zodiaco 】", personality: "【 Análisis de Compatibilidad de Personalidad 】", love: "【 Compatibilidad Amorosa 】", friendship: "【 Compatibilidad de Amistad 】", tips: "【 Consejos para Relaciones Duraderas 】", summary: "【 Evaluación General 】" };
  const labelDe = { score: "【 Kompatibilitätspunktzahl 】", analysis: "【 Geburtsdatumsanalyse 】", zodiac: "【 Sternzeichenkompatibilitätsanalyse 】", personality: "【 Persönlichkeitskompatibilitätsanalyse 】", love: "【 Liebeskompatibilität 】", friendship: "【 Freundschaftskompatibilität 】", tips: "【 Tipps für langfristige Beziehungen 】", summary: "【 Gesamtbewertung 】" };
  const labelPt = { score: "【 Pontuação de Compatibilidade 】", analysis: "【 Análise de Data de Nascimento 】", zodiac: "【 Análise de Compatibilidade do Zodíaco 】", personality: "【 Análise de Compatibilidade de Personalidade 】", love: "【 Compatibilidade Amorosa 】", friendship: "【 Compatibilidade de Amizade 】", tips: "【 Dicas para Relacionamentos Duradouros 】", summary: "【 Avaliação Geral 】" };
  const labelHi = { score: "【 संगतता स्कोर 】", analysis: "【 जन्म तिथि विश्लेषण 】", zodiac: "【 राशि संगतता विश्लेषण 】", personality: "【 व्यक्तित्व संगतता विश्लेषण 】", love: "【 प्रेम संगतता 】", friendship: "【 मित्रता संगतता 】", tips: "【 लंबे रिश्ते की सलाह 】", summary: "【 कुल मूल्यांकन 】" };
  const labelFr = { score: "【 Score de Compatibilité 】", analysis: "【 Analyse de la Date de Naissance 】", zodiac: "【 Analyse de la Compatibilité du Zodiaque 】", personality: "【 Analyse de la Compatibilité de Personnalité 】", love: "【 Compatibilité Amoureuse 】", friendship: "【 Compatibilité d'Amitié 】", tips: "【 Conseils pour les Relations à Long Terme 】", summary: "【 Évaluation Finale 】" };
  const labelVi = { score: "【 Điểm Tương Thích 】", analysis: "【 Phân Tích Ngày Sinh 】", zodiac: "【 Phân Tích Tương Thích Con Giáp 】", personality: "【 Phân Tích Tương Thích Tính Cách 】", love: "【 Tương Thích Tình Yêu 】", friendship: "【 Tương Thích Bạn Bè 】", tips: "【 Lời Khuyên Cho Các Mối Quan Hệ Lâu Dài 】", summary: "【 Đánh Giá Cuối Cùng 】" };
  const labelTh = { score: "【 คะแนนความเข้ากัน 】", analysis: "【 วิเคราะห์วันเกิด 】", zodiac: "【 วิเคราะห์ความเข้ากันด้านสัญญาชาติ 】", personality: "【 วิเคราะห์ความเข้ากันด้านบุคลิกภาพ 】", love: "【 ความเข้ากันด้านความรัก 】", friendship: "【 ความเข้ากันด้านมิตรภาพ 】", tips: "【 คำแนะนำสำหรับความสัมพันธ์ที่ยาวนาน 】", summary: "【 การประเมินโดยรวม 】" };
  const labels = language === 'vi' ? labelVi : (language === 'ja' ? labelJa : (language === 'zh' ? labelZh : (language === 'pt' ? labelPt : (language === 'en' ? labelEn : (language === 'es' ? labelEs : (language === 'fr' ? labelFr : (language === 'de' ? labelDe : (language === 'hi' ? labelHi : (language === 'th' ? labelTh : labelKo))))))))));  
  const formatDate = (year: number, month: number, day: number, zodiac: string, lunar: boolean, lang: string): string => {
    if (lang === 'en') {
      const lunarLabel = lunar ? " (Lunar)" : "";
      return `${monthNames[month - 1]} ${day}, ${year}${lunarLabel}`;
    } else if (lang === 'es') {
      const lunarLabel = lunar ? " (Lunar)" : "";
      return `${day}/${month}/${year}${lunarLabel}`;
    } else if (lang === 'fr') {
      const lunarLabel = lunar ? " (Lunaire)" : "";
      return `${day} ${monthNamesFr[month - 1]} ${year}${lunarLabel}`;
    } else if (lang === 'de') {
      const lunarLabel = lunar ? " (Monddatum)" : "";
      return `${day}. ${monthNamesDe[month - 1]} ${year}${lunarLabel}`;
    } else if (lang === 'pt') {
      const lunarLabel = lunar ? " (Lunar)" : "";
      return `${day} de ${monthNamesPt[month - 1]} de ${year}${lunarLabel}`;
    } else if (lang === 'vi') {
      const lunarLabel = lunar ? " (Âm Lịch)" : "";
      return `${day} ${monthNamesVi[month - 1]} ${year} (${zodiac})${lunarLabel}`;
    } else {
      const tierLabel = lunar ? "" : "";
      return `${year}년 ${month}월 ${day}일 (${zodiac}${tierLabel ? tierLabel : '띠'})`;
    }
  };

  const formatBirthDateAnalysis = (year: number, month: number, day: number, zodiac: string, lunar: boolean, lang: string): string => {
    // 띠 매핑 (한국어 → 일본식 표기)
    const zodiacJaMap: Record<string, string> = {
      "쥐": "子", "소": "丑", "호랑이": "寅", "토끼": "卯", "용": "辰", "뱀": "巳",
      "말": "午", "양": "未", "원숭이": "申", "닭": "酉", "개": "戌", "돼지": "亥"
    };

    // 중국어 띠 매핑
    const zodiacZhMap: Record<string, string> = {
      "쥐": "鼠", "소": "牛", "호랑이": "虎", "토끼": "兔", "용": "龙", "뱀": "蛇",
      "말": "马", "양": "羊", "원숭이": "猴", "닭": "鸡", "개": "狗", "돼지": "猪"
    };

    // 스페인어 띠 매핑 (한국어 → 스페인어)
    const zodiacEsMap: Record<string, string> = {
      "쥐": "Rata", "소": "Buey", "호랑이": "Tigre", "토끼": "Conejo", "용": "Dragón", "뱀": "Serpiente",
      "말": "Caballo", "양": "Cabra", "원숭이": "Mono", "닭": "Gallo", "개": "Perro", "돼지": "Cerdo"
    };

    // 프랑스어 띠 매핑
    const zodiacFrMap: Record<string, string> = {
      "쥐": "Rat", "소": "Buffle", "호랑이": "Tigre", "토끼": "Lapin", "용": "Dragon", "뱀": "Serpent",
      "말": "Cheval", "양": "Chèvre", "원숭이": "Singe", "닭": "Coq", "개": "Chien", "돼지": "Cochon"
    };

    // 독일어 띠 매핑
    const zodiacDeMap: Record<string, string> = {
      "쥐": "Ratte", "소": "Stier", "호랑이": "Tiger", "토끼": "Hase", "용": "Drache", "뱀": "Schlange",
      "말": "Pferd", "양": "Ziege", "원숭이": "Affe", "닭": "Hahn", "개": "Hund", "돼지": "Schwein"
    };

    // 포르투갈어 띠 매핑
    const zodiacPtMap: Record<string, string> = {
      "쥐": "Rato", "소": "Boi", "호랑이": "Tigre", "토끼": "Coelho", "용": "Dragão", "뱀": "Cobra",
      "말": "Cavalo", "양": "Cabra", "원숭이": "Macaco", "닭": "Galo", "개": "Cão", "돼지": "Porco"
    };

    // 힌디어 띠 매핑
    const zodiacHiMap: Record<string, string> = {
      "쥐": "चूहा", "소": "गाय", "호랑이": "बाघ", "토끼": "खरगोश", "용": "ड्रेगन", "뱀": "सांप",
      "말": "घोड़ा", "양": "बकरी", "원숭이": "बंदर", "닭": "मुर्गा", "개": "कुत्ता", "돼지": "सुअर"
    };

    // 베트남어 띠 매핑
    const zodiacViMap: Record<string, string> = {
      "쥐": "Chuột", "소": "Trâu", "호랑이": "Hổ", "토끼": "Thỏ", "용": "Rồng", "뱀": "Rắn",
      "말": "Ngựa", "양": "Dê", "원숭이": "Khỉ", "닭": "Gà", "개": "Chó", "돼지": "Lợn"
    };

    // 힌디어 월 이름
    const monthsHi = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
    
    if (lang === 'ja') {
      const zodiacJa = zodiacJaMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (旧暦)" : "";
      return `${year}年${String(month).padStart(2, '0')}月${String(day).padStart(2, '0')}日（${zodiacJa}年）${lunarLabel}`;
    } else if (lang === 'zh') {
      const zodiacZh = zodiacZhMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (农历)" : "";
      return `${year}年 ${month}月 ${day}日 (${zodiacZh}年)${lunarLabel}`;
    } else if (lang === 'en') {
      const lunarLabel = lunar ? " (Lunar)" : "";
      return `${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}/${year}${lunarLabel}`;
    } else if (lang === 'es') {
      const zodiacEs = zodiacEsMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (Lunar)" : "";
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year} (${zodiacEs})${lunarLabel}`;
    } else if (lang === 'fr') {
      const zodiacFr = zodiacFrMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (Lunaire)" : "";
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year} (${zodiacFr})${lunarLabel}`;
    } else if (lang === 'de') {
      const zodiacDe = zodiacDeMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (Monddatum)" : "";
      return `${String(day).padStart(2, '0')}.${String(month).padStart(2, '0')}.${year} (${zodiacDe})${lunarLabel}`;
    } else if (lang === 'pt') {
      const zodiacPt = zodiacPtMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (Lunar)" : "";
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year} (${zodiacPt})${lunarLabel}`;
    } else if (lang === 'hi') {
      const zodiacHi = zodiacHiMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (चंद्र)" : "";
      const monthName = monthsHi[month - 1] || `${month}`;
      return `${String(day).padStart(2, '0')} ${monthName} ${year} (${zodiacHi} राशि)${lunarLabel}`;
    } else if (lang === 'vi') {
      const zodiacVi = zodiacViMap[zodiac] || zodiac;
      const lunarLabel = lunar ? " (Âm Lịch)" : "";
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year} (${zodiacVi})${lunarLabel}`;
    } else if (lang === 'th') {
      const zodiacThMap: Record<string, string> = {
        "쥐": "หนู", "소": "วัว", "호랑이": "เสือ", "토끼": "กระต่าย", "용": "มังกร", "뱀": "งู",
        "말": "ม้า", "양": "แพะ", "원숭이": "ลิง", "닭": "ไก่", "개": "สุนัข", "돼지": "หมู"
      };
      const zodiacTh = zodiacThMap[zodiac] || zodiac;
      const monthNamesTh = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
      const monthName = monthNamesTh[month - 1] || `${month}`;
      const lunarLabel = lunar ? " (ตรุษจีน)" : "";
      return `วันที่ ${String(day).padStart(2, '0')} ${monthName} ${year} (สัญญาชาติ${zodiacTh})${lunarLabel}`;
    } else {
      return `${year}년 ${month}월 ${day}일 (${zodiac}띠)`;
    }
  };

  const result = [
    `${labels.score}`,
    `${compatibility}${language === 'en' ? ' Points' : (language === 'es' ? ' puntos' : (language === 'fr' ? ' points' : (language === 'de' ? ' Punkte' : (language === 'pt' ? ' pontos' : (language === 'hi' ? ' अंक' : (language === 'vi' ? ' điểm' : (language === 'th' ? ' คะแนน' : '점'))))}`,
    ``,
    `${labels.analysis}`,
    `${person1.name}: ${formatBirthDateAnalysis(year1, month1, day1, zodiac1, person1.date.includes('(음력)') || person1.date.includes('(चंद्र)') || person1.date.includes('(चंद्र तिथि)'), language)}`,
    `${person2.name}: ${formatBirthDateAnalysis(year2, month2, day2, zodiac2, person2.date.includes('(음력)') || person2.date.includes('(चंद्र)') || person2.date.includes('(चंद्र तिथि)'), language)}`,
    ``,
    `${labels.zodiac}`,
    `${zodiacAnalysis}`,
    ``,
    `${labels.personality}`,
    `${personalityAnalysis[personalityHash]}`,
    ``,
    `${labels.love}`,
    `${romanticAnalysis[romanticHash]}`,
    ``,
    `${labels.friendship}`,
    `${friendshipAnalysis[friendshipHash]}`,
    ``,
    `${labels.tips}`,
    `${tips[tipHash]}`,
    ``,
    `${labels.summary}`,
    `${summaries[summaryHash]}`
  ].join("\n");

  return result;
}
