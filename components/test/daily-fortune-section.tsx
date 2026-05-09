"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { translateEnglishToThai } from "@/lib/fortune-generator";

interface FortuneCard {
  label: string;
  emoji: string;
  score: number;
  interpretation: string;
  luckyElements: { type: string; value: string }[];
}

export function DailyFortuneSection({ selectedProfile, onExecute }: { selectedProfile: { name: string; date: string; time: string; gender: string; calendarType?: string } | null, onExecute?: () => boolean }) {
  const { language } = useI18n();
  const isKo = language === "ko";
  const isEn = language === "en";
  const isJa = language === "ja";
  const isTh = language === "th";
  const [showResult, setShowResult] = useState(false);
  const [initialYear, setInitialYear] = useState("");
  const [initialMonth, setInitialMonth] = useState("");
  const [initialDay, setInitialDay] = useState("");
  const [calendarType, setCalendarType] = useState("solar");
  const [manualInput, setManualInput] = useState(false);

  useEffect(() => {
    // selectedProfile이 변경될 때만 showResult를 초기화
    // 다른 카테고리로 이동했다가 돌아왔을 때도 입력값은 유지
    if (selectedProfile && !manualInput) {
      const dateStr = selectedProfile.date;
      const isLunar = dateStr.includes("(음력)") || dateStr.includes("(旧暦)") || dateStr.includes("(农历)") || dateStr.includes("(Lunar)");
      const cleanDate = dateStr.replace(" (음력)", "").replace(" (旧暦)", "").replace(" (农历)", "").replace(" (Lunar)", "").trim();
      const [year, month, day] = cleanDate.split("-");
      
      setInitialYear(year);
      setInitialMonth(month);
      setInitialDay(day);
      setCalendarType(isLunar ? "lunar" : "solar");
    }
  }, [selectedProfile, manualInput]);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const isFormValid = initialYear && initialMonth && initialDay;

  // 카테고리별 상세 해석 생성 함수 - 명리학 기반 강화
  const getDailyInterpretation = (category: string, seed: number, lang: string = 'ko'): string => {
    const type = seed % 5;
    
    // 각 카테고리별 풍부한 2~3문장 운세 템플릿
    const interpretationsKo: Record<string, string[]> = {
      overall: [
        "오늘은 작은 기회가 예상보다 크게 이어질 수 있습니다. 주변 사람과의 대화에서 중요한 힌트를 얻을 수 있으니 열린 마음을 유지하세요. 무리한 결정만 피하면 좋은 흐름입니다.",
        "안정적인 운세 속에서 차근차근 계획을 실행하기 좋은 날입니다. 새로운 시도보다는 기존의 일을 더욱 완성도 있게 마무리하는 것이 중요합니다. 인내심 있는 태도가 좋은 결과를 만들 것입니다.",
        "변화의 바람이 불고 있습니다. 이 흐름을 현명하게 활용하면 새로운 기회를 잡을 수 있지만, 성급한 결정은 피하세요. 신중한 판단과 열린 자세의 균형이 필요한 하루입니다.",
        "새로운 기운이 들어오는 시간입니다. 오늘 받는 영감이나 직감을 소중히 여기고 작은 실행부터 시작해보세요. 준비된 마음으로 기회를 맞이하면 좋은 성과를 얻을 수 있습니다.",
        "준비와 점검의 시간이 필요합니다. 지금까지 진행한 일들을 돌아보며 개선할 점을 찾는 것이 좋습니다. 완벽함을 추구하기보다는 현실적인 조정으로 더 나은 방향을 찾으세요."
      ],
      wealth: [
        "재물운이 활발합니다. 예상치 못한 곳에서 기쁜 소식이 들어올 수 있으니 주변을 살펴보세요. 작은 기회도 무시하지 않는다면 큰 수익으로 이어질 가능성이 있습니다.",
        "재정 관리에 신중함이 필요한 날입니다. 큰 지출은 피하고 현재의 자산을 지키는 것이 중요합니다. 시간을 두고 신중하게 검토한 후 결정하면 좋은 방향으로 갈 것입니다.",
        "새로운 수익 기회가 나타날 수 있습니다. 이전에 추진하던 계획이 결실을 맺기 시작하는 시기이므로 긍정적으로 진행하세요. 작은 성과부터 시작하면 더 큰 성공으로 이어질 것입니다.",
        "부의 기운이 흐르고 있습니다. 투자나 새로운 사업 기회가 나타날 수 있으니 주의 깊게 살펴보세요. 다만 과도한 욕심은 피하고, 안정적인 수익을 우선으로 생각하는 것이 좋습니다.",
        "재정 상황을 정리할 필요가 있는 시기입니다. 불필요한 지출을 줄이고 장기적인 자산 계획을 세워보세요. 지금의 작은 절약이 미래의 큰 부를 만드는 기초가 될 것입니다."
      ],
      business: [
        "사업운이 좋습니다. 지금 추진하던 프로젝트가 진전을 보일 수 있습니다. 팀원들과의 소통을 더욱 활발히 하면 예상 이상의 성과를 얻을 수 있을 것입니다.",
        "사업에서 신중함이 필요합니다. 새로운 제안이나 변화가 들어올 수 있으나, 충분한 검토 없이는 결정하지 않는 것이 좋습니다. 현재의 안정적인 흐름을 유지하는 것이 최선입니다.",
        "새로운 사업 기회가 열리고 있습니다. 용기 있는 도전이 필요한 시기이지만, 준비 없는 실행은 피하세요. 세심한 계획과 함께 진행한다면 좋은 기회로 전환될 것입니다.",
        "사업 운세가 상승하고 있습니다. 지난 노력들이 결실을 맺기 시작하고, 새로운 거래도 들어올 가능성이 높습니다. 현재의 추진력을 유지하면 더욱 큰 성과를 기대할 수 있습니다.",
        "사업 재정비의 시간입니다. 현재의 업무 방식을 점검하고 개선할 부분을 찾아보세요. 이 시기의 작은 개선이 향후 사업 성공의 기초가 될 것입니다."
      ],
      love: [
        "애정운이 밝습니다. 새로운 만남이 기대되거나 기존 관계가 더욱 깊어질 수 있습니다. 진심 어린 태도와 표현으로 상대를 대하면 좋은 감정 교감이 이루어질 것입니다.",
        "관계에서 인내심이 필요한 시간입니다. 작은 오해나 차이가 있을 수 있으나, 서로를 이해하려는 노력이 중요합니다. 솔직한 대화를 통해 더욱 튼튼한 관계를 만들 수 있습니다.",
        "애정에 새로운 변화가 생깁니다. 기존 관계에 새로운 활력이 생기거나 예상치 못한 만남이 있을 수 있습니다. 열린 마음으로 상황을 받아들이면 좋은 결과로 이어질 것입니다.",
        "애정운이 최고조입니다. 상대방과의 깊은 감정 교감이 이루어지는 시기입니다. 중요한 결정을 할 수 있는 좋은 시점이므로 진심 있는 선택을 해보세요.",
        "애정 관계를 돌아볼 시간입니다. 상대방과의 관계에서 개선할 점이 있는지 살펴보세요. 작은 변화와 노력이 더욱 의미 있는 관계를 만드는 데 도움이 될 것입니다."
      ],
      health: [
        "건강운이 좋습니다. 신체와 정신 모두 활력이 넘치는 시기입니다. 이 에너지를 활용하여 운동이나 긍정적인 활동을 하면 더욱 건강해질 것입니다.",
        "건강 관리에 신경을 써야 할 시기입니다. 작은 피로나 불편함도 소홀히 하지 않고 미리 대응하는 것이 좋습니다. 충분한 휴식과 올바른 생활 습관이 건강을 지켜줄 것입니다.",
        "건강에 긍정적인 변화가 예상됩니다. 새로운 운동 방식이나 건강 관리법을 시도하기 좋은 시간입니다. 준비된 마음으로 시작한다면 좋은 결과를 얻을 수 있을 것입니다.",
        "신체 에너지가 가득한 시간입니다. 활동적으로 생활하고 소홀했던 건강 관리를 시작하기에 좋은 때입니다. 규칙적인 생활과 함께라면 더욱 건강하고 활력 찬 하루를 보낼 것입니다.",
        "건강 점검이 필요한 시기입니다. 정기적인 검진을 통해 현재의 건강 상태를 확인해보세요. 예방이 최선의 치료라는 마음가짐으로 건강 관리에 더욱 신경을 쓰면 좋습니다."
      ],
      interpersonal: [
        "대인운이 좋습니다. 새로운 사람을 만날 기회가 많고 기존 인간관계도 더욱 깊어질 것입니다. 성실하고 열린 태도로 사람들을 대하면 소중한 인연들이 모일 것입니다.",
        "인간관계에서 신중함이 필요합니다. 불필요한 오해를 피하기 위해 명확한 의사소통을 하세요. 서로를 존중하는 자세가 현재의 관계를 더욱 튼튼하게 할 것입니다.",
        "인간관계에 긍정적인 변화가 생깁니다. 새로운 인맥이 형성되거나 기존 관계가 한 단계 발전할 수 있습니다. 이 시기의 좋은 만남을 소중히 여기면 평생의 인연이 될 수 있습니다.",
        "대인운이 최고조입니다. 당신의 매력이 가장 빛나는 시간입니다. 많은 사람들로부터 신뢰와 호감을 받을 수 있으니 현재의 좋은 흐름을 활용해보세요.",
        "인간관계를 정리할 필요가 있는 시기입니다. 의미 있는 관계와 표면적인 관계를 구분하고 중요한 사람들과의 유대를 강화하세요. 질 높은 관계 형성이 더욱 풍요로운 삶을 만들 것입니다."
      ]
    };

    const interpretationsEn: Record<string, string[]> = {
      overall: [
        "Small opportunities may lead to bigger things today. Listen carefully to conversations around you for valuable insights. Keep an open mind and avoid hasty decisions.",
        "It's a good day to execute your plans steadily. Focus on perfecting existing tasks rather than starting new ones. Patience and persistence will bring excellent results.",
        "Change is in the air. You can seize new opportunities by handling this wisely, but avoid rushing. Balance careful judgment with openness.",
        "Fresh energy is entering your day. Cherish the inspiration and intuition you receive today and take small actions. Being prepared helps you capitalize on opportunities.",
        "This is a time for preparation and review. Look back at what you've accomplished and identify improvements. Embrace realistic adjustments rather than perfection."
      ],
      wealth: [
        "Your wealth fortune is active today. Good news may come from unexpected places. Small opportunities can lead to substantial gains.",
        "Careful financial management is essential today. Avoid major expenses and protect your current assets. Take time to review before making decisions.",
        "New income opportunities may appear. Previous plans are starting to bear fruit. Progress positively from small successes to bigger achievements.",
        "Prosperity flows around you. Investment and business opportunities may emerge. Avoid excessive greed and prioritize stable income.",
        "It's time to organize your finances. Reduce unnecessary spending and create a long-term financial plan. Small savings today build great wealth tomorrow."
      ],
      business: [
        "Your business fortune is favorable. Current projects may make progress. Active team communication will deliver outstanding results.",
        "Caution is needed in business today. New proposals may arrive but avoid deciding without thorough review. Maintain your current stable momentum.",
        "New business opportunities are opening. Courage is needed, but avoid action without preparation. Careful planning turns opportunities into success.",
        "Business fortune is rising. Your past efforts are beginning to pay off and new deals may arrive. Maintain current momentum for greater achievements.",
        "This is a time to reorganize your business. Review your work methods and identify improvements. Small changes now become the foundation for future success."
      ],
      love: [
        "Your love fortune is bright. New meetings are possible or existing relationships may deepen. Sincere expression creates emotional harmony.",
        "Patience is needed in relationships today. Small misunderstandings may occur but mutual understanding matters most. Honest dialogue strengthens your bond.",
        "New changes are coming in your love life. Existing relationships gain fresh energy or unexpected meetings happen. Accept situations with an open heart.",
        "Your love fortune peaks today. Deep emotional connection with your partner is possible. This is a good time for important relationship decisions.",
        "Review your relationship today. Look for areas to improve with your partner. Small efforts create more meaningful connections."
      ],
      health: [
        "Your health fortune is good. Body and mind overflow with vitality. Use this energy for exercise and positive activities.",
        "Pay attention to health today. Don't ignore small fatigue or discomfort. Sufficient rest and good habits protect your health.",
        "Positive health changes are coming. It's a good time to try new exercise methods or health routines. Start with preparation and see great results.",
        "Your body is full of energy. Start healthy habits now and give attention to neglected health care. Regular living brings vibrant health.",
        "Health check-up time has arrived. Regular checkups confirm your current health status. Prevention is the best medicine."
      ],
      interpersonal: [
        "Your social fortune is good. Many new meetings await and existing relationships deepen. Sincerity and openness attract precious connections.",
        "Social relationships need careful handling today. Clear communication prevents misunderstandings. Respect strengthens current relationships.",
        "Positive changes in relationships are coming. New connections form or existing bonds advance to new levels. Cherish good meetings as they may become lifelong bonds.",
        "Your social fortune peaks today. Your charm shines brightest now. Many gain your trust and affection. Use this positive momentum.",
        "It's time to organize your relationships. Distinguish meaningful connections from surface ones. Strengthen important relationships for a richer life."
      ]
    };

    const interpretationsJa: Record<string, string[]> = {
      overall: [
        "今日は小さなチャンスが予想外に大きく広がる可能性があります。周囲との会話に耳を傾け、重要なヒントを得てください。心を開き、性急な決定は避けましょう。",
        "計画を着実に実行するのに良い日です。新しいことより既存の業務をより完成度高く進めることが重要です。辛抱強い態度が良い結果をもたらすでしょう。",
        "変化の風が吹いています。この流れを賢く活かせば新しいチャンスを掴めますが、急いではいけません。慎重な判断と開かれた心のバランスが必要な一日です。",
        "新しいエネルギーが入ってくる時間です。今日受け取る感覚や直感を大切にし、小さなアクションから始めましょう。準備された心でチャンスを迎えれば良い成果が得られます。",
        "準備と見直しの時間が必要です。これまでの成果を振り返り、改善点を見つけることが大切です。完璧さより現実的な調整で、より良い方向を見つけてください。"
      ],
      wealth: [
        "財運が活発です。予想外の場所から嬉しいニュースが入るかもしれません。小さなチャンスも見逃さなければ、大きな利益につながる可能性があります。",
        "財政管理に慎重さが必要な日です。大きな支出は避け、現在の資産を守ることが大切です。十分に検討してから決定すればうまくいくでしょう。",
        "新しい収入機会が現れるかもしれません。これまでの計画が結実し始める時期ですので、ポジティブに進めてください。小さな成果から大きな成功へつながるでしょう。",
        "富の気が流れています。投資や新しいビジネス機会が現れるかもしれませんので注意深く見てください。ただし過度な欲望は避け、安定した収入を優先に考えることが良いでしょう。",
        "財務整理の必要な時期です。不要な支出を減らし、長期的な資産計画を立ててみてください。今の小さな節約が、未来の大きな富を作る基礎となるでしょう。"
      ],
      business: [
        "事業運が良好です。現在進めているプロジェクトが進展する可能性があります。チーム内のコミュニケーションをより活発にすれば、予想以上の成果が期待できるでしょう。",
        "事業では慎重さが必要です。新しい提案や変化が訪れるかもしれませんが、十分な検討なしに決定しないことが大切です。現在の安定した流れを保つことが最善です。",
        "新しいビジネス機会が開かれています。勇気ある挑戦が必要ですが、準備のない行動は避けてください。細心の計画とともに進めば、良いチャンスに変わるでしょう。",
        "事業運が上昇しています。これまでの努力が結実し始め、新しい取引も入る可能性が高いです。現在の推進力を保てば、さらに大きな成果が期待できます。",
        "事業の再編成の時間です。現在のやり方を点検し、改善すべき点を見つけてみてください。この時期の小さな改善が、その後の事業成功の基礎となるでしょう。"
      ],
      love: [
        "愛情運が明るいです。新しい出会いが期待できるか、既存の関係がより深まるかもしれません。心からの態度と表現で相手に接すれば、良い感情交流が生まれるでしょう。",
        "関係では辛抱強さが必要な時間です。小さな誤解や違いがあるかもしれませんが、互いに理解しようとする努力が大切です。正直な対話でより強い関係を築けます。",
        "愛情に新しい変化が生じます。既存の関係に新しい活力が生まれるか、予想外の出会いがあるかもしれません。心を開いて状況を受け入れれば良い結果につながるでしょう。",
        "愛情運が最高潮です。相手との深い感情的な交感が起こる時期です。重要な決定ができる良い時点ですので、心からの選択をしてみてください。",
        "今日は関係を振り返る時間です。相手との関係で改善すべき点がないか見てみてください。小さな変化と努力でより意味のある関係を作るのに役立つでしょう。"
      ],
      health: [
        "健康運が良好です。心身ともに活力に満ちた時期です。このエネルギーを活かして運動やポジティブな活動をすれば、さらに健康になるでしょう。",
        "今日は健康に気を付けるべき時期です。小さな疲れや不快感も無視せず、早めに対応することが大切です。十分な休息と正しい生活習慣が健康を守ってくれるでしょう。",
        "健康にポジティブな変化が予想されます。新しい運動方法や健康管理法を試すのに良い時間です。準備された心で始めれば良い結果が得られるでしょう。",
        "体のエネルギーに満ちています。今から健康的な生活習慣を始め、怠った健康管理に目を向けてください。規則正しい生活とともに、より健康で活力ある一日を過ごすでしょう。",
        "健康診断の時間が来ました。定期的な検診で現在の健康状態を確認してみてください。予防が最良の治療という気持ちで、健康管理にもっと気を配ってください。"
      ],
      interpersonal: [
        "対人運が良好です。新しい出会いの機会が多く、既存の人間関係もより深まるでしょう。誠実で開かれた態度で人付き合いをすれば、大切な人間関係が集まるでしょう。",
        "人間関係では慎重さが必要です。不要な誤解を避けるために明確なコミュニケーションをしてください。互いを尊重する態度が現在の関係をより堅牢にするでしょう。",
        "人間関係にポジティブな変化が生じます。新しい人脈が形成されるか、既存の関係が一段階発展するかもしれません。この時期の良い出会いを大切にすれば、一生のご縁になるかもしれません。",
        "対人運が最高潮です。あなたの魅力が最も輝く時間です。多くの人から信頼と好感を受けることができますので、現在の良い流れを活かしてみてください。",
        "人間関係を整理する必要がある時期です。意味のある関係と表面的な関係を区別し、重要な人との絆を強化してください。質の高い人間関係形成がより豊かな人生を作るでしょう。"
      ]
    };

    const interpretationsZh: Record<string, string[]> = {
      overall: [
        "今天小机遇可能会发展成大机会。要仔细倾听周围的对话，获取重要线索。保持开放的心态，避免仓促的决定。",
        "这是稳定执行计划的好日子。比起开始新事物，将现有工作完成得更完美更为重要。耐心的态度会带来良好的结果。",
        "变化的风在吹动。如果能聪明地利用这个势头就能抓住新机会，但不要急躁。这一天需要谨慎判断和开放心态的平衡。",
        "新的能量正在进入这一时刻。要珍惜今天获得的灵感和直觉，从小的行动开始。以准备好的心态迎接机会，就能获得良好的成果。",
        "这是需要准备和回顾的时间。回顾到目前为止的成果，找出需要改进的地方。比起追求完美，要通过现实的调整找到更好的方向。"
      ],
      wealth: [
        "财运活跃。意想不到的地方可能会传来好消息。如果不忽视小机会，就有可能转化为大利润。",
        "今天需要在财务管理上保持谨慎。要避免大额支出，保护现有的资产。充分检讨后再做决定会有好结果。",
        "可能出现新的收入机会。之前的计划开始结出果实的时期，要积极推进。从小的成果开始，会逐步发展成大的成功。",
        "财富之气在流动。可能出现投资或新的商业机会，要认真观察。但要避免过度的贪心，优先考虑稳定的收入。",
        "这是需要整理财务的时期。要减少不必要的支出，制定长期的资产计划。现在的小节约会成为未来大财富的基础。"
      ],
      business: [
        "事业运良好。目前进行的项目可能会有进展。如果加强团队内的沟通，就能获得预期以上的成果。",
        "事业上需要保持谨慎。可能会有新的提议或变化出现，但在充分检讨之前不要做决定。保持现在的稳定流势是最佳选择。",
        "新的商业机会正在打开。需要勇敢的挑战，但要避免没有准备的行动。如果能细致周密地计划推进，就能转化成好机会。",
        "事业运在上升。之前的努力开始结出果实，新的交易很可能会进来。如果能保持现在的推进力，就能期待更大的成果。",
        "这是事业需要整顿的时间。要检查现在的做事方式，找出需要改进的地方。这个时期的小改善会成为今后事业成功的基础。"
      ],
      love: [
        "爱情运明亮。可能期待新的相遇，或者现有的关系会更加深化。用真挚的态度和表达对待对方，就会产生良好的感情交流。",
        "在关系中需要耐心。可能会有小的误会或差异，但互相理解的努力很重要。通过坦诚的对话可以建立更牢固的关系。",
        "爱情出现新的变化。现有关系中可能产生新的活力，或者出现意想不到的相遇。以开放的心态接受情况，就会有好的结果。",
        "爱情运达到最高潮。与对方产生深层的感情交流的时期。这是可以做出重要决定的好时机，要做真心的选择。",
        "今天是回顾关系的时间。要看看与对方的关系中是否有需要改进的地方。小的变化和努力会帮助建立更有意义的关系。"
      ],
      health: [
        "健康运良好。身心都充满了活力的时期。如果利用这个能量进行运动或积极的活动，就会变得更健康。",
        "今天是应该注意健康的时期。即使是小的疲劳或不适也不要忽视，要及时应对。充分的休息和正确的生活习惯会保护你的健康。",
        "预期会有健康的积极变化。现在是尝试新的运动方式或健康管理方法的好时间。以准备好的心态开始就能获得良好的结果。",
        "身体充满了能量。现在开始健康的生活习惯，关注被忽视的健康管理。规律的生活会让你度过更健康、更有活力的一天。",
        "是做健康检查的时间了。通过定期检查了解你现在的健康状况。以预防胜于治疗的心态，在健康管理上投入更多的关注。"
      ],
      interpersonal: [
        "人际运良好。有很多结识新人的机会，现有的人际关系也会更加深化。用真诚和开放的态度对待人，就能吸引珍贵的人缘。",
        "人际关系上需要保持谨慎。为了避免不必要的误会，要进行明确的沟通。相互尊重的态度会使现有的关系更加牢固。",
        "人际关系出现积极的变化。可能形成新的人脉，或者现有的关系向前发展一步。要珍惜这个时期的好相遇，可能会成为终身的缘分。",
        "人际运达到最高潮。你的魅力在最闪耀的时刻。你会得到很多人的信任和好感，要好好利用现在的好势头。",
        "这是需要整理人际关系的时期。要区别有意义的关系和表面的关系，加强与重要人物的联系。建立高质量的人际关系会创造更富裕的人生。"
      ]
    };

    const interpretationsVi: Record<string, string[]> = {
      overall: [
        "Hôm nay những cơ hội nhỏ có thể phát triển thành những điều lớn hơn. Lắng nghe cẩn thận những cuộc trò chuyện xung quanh bạn để tìm kiếm những manh mối quý báu. Hãy giữ một tâm trí cởi mở và tránh đưa ra những quyết định vội vàng.",
        "Đây là một ngày tốt để thực hiện các kế hoạch của bạn một cách ổn định. Thay vì bắt đầu những điều mới, điều quan trọng hơn là hoàn thiện các nhiệm vụ hiện có. Một thái độ kiên nhẫn sẽ mang lại những kết quả xuất sắc.",
        "Gió thay đổi đang thổi. Nếu bạn xử lý một cách khôn ngoan xu hướng này, bạn có thể tận dụng những cơ hội mới, nhưng đừng vội vàng. Ngày hôm nay cần sự cân bằng giữa phán đoán cẩn thận và tư duy cởi mở.",
        "Năng lượng tươi sáng đang bước vào lúc này. Hãy trân trọng cảm hứng và trực giác mà bạn nhận được hôm nay và bắt đầu bằng những hành động nhỏ. Với một tâm trí chuẩn bị, bạn có thể tận dụng các cơ hội.",
        "Đây là thời điểm để chuẩn bị và xem xét. Suy ngẫm lại những gì bạn đã đạt được cho đến bây giờ và xác định các lĩnh vực cần cải thiện. Thay vì tìm kiếm sự hoàn hảo, hãy điều chỉnh một cách thực tế để tìm ra một con đường tốt hơn."
      ],
      wealth: [
        "Vận may tài lộc của bạn rất năng động hôm nay. Có thể có những tin tức tốt đến từ những nơi không ngờ. Nếu bạn không bỏ qua những cơ hội nhỏ, chúng có thể trở thành lợi nhuận đáng kể.",
        "Quản lý tài chính cẩn thận là rất cần thiết hôm nay. Tránh những chi phí lớn và bảo vệ tài sản hiện tại của bạn. Hãy dành thời gian để xem xét trước khi đưa ra quyết định.",
        "Có thể xuất hiện những cơ hội thu nhập mới. Những kế hoạch trước đây bắt đầu có kết quả. Tiến bộ tích cực từ những thành công nhỏ sang những thành tựu lớn hơn.",
        "Sự thịnh vượng chảy quanh bạn. Có thể xuất hiện những cơ hội đầu tư và kinh doanh. Tránh sự tham lam quá mức và ưu tiên thu nhập ổn định.",
        "Đã đến lúc sắp xếp tài chính của bạn. Giảm bớt những chi phí không cần thiết và lập kế hoạch tài sản dài hạn. Những khoản tiết kiệm nhỏ ngày hôm nay trở thành sự giàu có lớn ngày mai."
      ],
      business: [
        "Vận may kinh doanh của bạn rất thuận lợi hôm nay. Các dự án hiện tại có thể đạt được tiến bộ. Giao tiếp tích cực của nhóm sẽ mang lại những kết quả nổi bật.",
        "Cần cảnh báo trong kinh doanh hôm nay. Có thể có những đề xuất mới, nhưng tránh quyết định mà không xem xét kỹ lưỡng. Duy trì đà hiện tại là lựa chọn tốt nhất.",
        "Những cơ hội kinh doanh mới đang mở ra. Cần có dũng cảm, nhưng tránh hành động mà không chuẩn bị. Với kế hoạch cẩn thận, bạn có thể biến những cơ hội thành thành công.",
        "Vận may kinh doanh của bạn đang tăng. Những nỗ lực quá khứ của bạn bắt đầu có kết quả và có khả năng các thỏa thuận mới sẽ đến. Duy trì đà hiện tại của bạn để đạt được những thành tựu lớn hơn.",
        "Đã đến lúc tổ chức lại kinh doanh của bạn. Xem xét các phương pháp làm việc hiện tại của bạn và xác định những cải tiến. Những thay đổi nhỏ bây giờ trở thành nền tảng cho thành công kinh doanh trong tương lai."
      ],
      love: [
        "Vận may tình yêu của bạn rất tươi sáng hôm nay. Những cuộc gặp gỡ mới là có thể hoặc những mối quan hệ hiện có có thể sâu sắc hơn. Sự bộc lộ chân thành tạo ra sự hài hòa cảm xúc tuyệt đẹp.",
        "Cần có sự kiên nhẫn trong các mối quan hệ hôm nay. Có thể xảy ra những sự hiểu lầm nhỏ, nhưng sự hiểu biết lẫn nhau quan trọng nhất. Đối thoại trung thực giúp tăng cường mối liên kết của bạn.",
        "Những thay đổi mới đang đến trong cuộc sống tình yêu của bạn. Những mối quan hệ hiện có có năng lượng mới hoặc những cuộc gặp gỡ bất ngờ xảy ra. Chấp nhận tình huống với một tâm trí cởi mở.",
        "Vận may tình yêu của bạn đạt đỉnh cao hôm nay. Kết nối cảm xúc sâu sắc với bạn đôi là có thể. Đây là thời điểm tốt để đưa ra những quyết định quan trọng về mối quan hệ.",
        "Hôm nay là lúc để suy ngẫm lại mối quan hệ của bạn. Tìm kiếm những lĩnh vực cần cải thiện với bạn đôi. Những nỗ lực nhỏ tạo nên những kết nối ý nghĩa hơn."
      ],
      health: [
        "Vận may sức khỏe của bạn rất tốt hôm nay. Cơ thể và tâm trí tràn đầy sinh lực. Sử dụng năng lượng này để tập thể dục và các hoạt động tích cực.",
        "Hãy chú ý đến sức khỏe của bạn hôm nay. Đừng bỏ qua ngay cả những mệt mỏi nhỏ hoặc khó chịu. Sự nghỉ ngơi đầy đủ và các thói quen tốt bảo vệ sức khỏe của bạn.",
        "Những thay đổi sức khỏe tích cực đang đến. Đây là thời điểm tốt để thử những phương pháp tập thể dục mới hoặc thói quen sức khỏe. Bắt đầu với sự chuẩn bị và xem những kết quả tuyệt vời.",
        "Cơ thể của bạn đầy năng lượng. Bắt đầu những thói quen sức khỏe từ bây giờ và chú ý đến việc chăm sóc sức khỏe bị bỏ qua. Cuộc sống thường xuyên mang lại sức khỏe sôi nổi.",
        "Thời gian kiểm tra sức khỏe đã đến. Các kiểm tra định kỳ xác nhận tình trạng sức khỏe hiện tại của bạn. Phòng ngừa là cách tốt nhất để điều trị."
      ],
      interpersonal: [
        "Vận may xã hội của bạn rất tốt. Rất nhiều cuộc gặp gỡ mới đang chờ đợi và những mối quan hệ hiện có sâu sắc hơn. Sự chân thành và cảm giác cởi mở thu hút những kết nối quý báu.",
        "Mối quan hệ xã hội cần xử lý cẩn thận hôm nay. Giao tiếp rõ ràng ngăn chặn sự hiểu lầm. Tôn trọng nhau tăng cường các mối quan hệ hiện tại.",
        "Những thay đổi tích cực trong các mối quan hệ đang đến. Những kết nối mới được hình thành hoặc những mối liên kết hiện có tồn tại ở những mức độ mới. Trân trọng những cuộc gặp gỡ tốt trong thời kỳ này vì chúng có thể trở thành những mối liên kết suốt đời.",
        "Vận may xã hội của bạn đạt đỉnh cao hôm nay. Sức hấp dẫn của bạn sáng sủa nhất bây giờ. Nhiều người sẽ nhận được sự tin tưởng và cảm tình của bạn. Sử dụng đà tích cực này.",
        "Đã đến lúc tổ chức lại các mối quan hệ của bạn. Phân biệt những kết nối ý nghĩa từ những kết nối bề ngoài. Tăng cường các mối quan hệ quan trọng cho một cuộc sống giàu có hơn."
      ]
    };

    const interpretationsEs: Record<string, string[]> = {
      overall: [
        "Las pequeñas oportunidades hoy pueden crecer en algo más grande. Escucha atentamente las conversaciones a tu alrededor en busca de pistas valiosas. Mantén una mente abierta y evita tomar decisiones apresuradas.",
        "Es un buen día para ejecutar tus planes de manera estable. En lugar de comenzar cosas nuevas, es más importante perfeccionar las tareas existentes. Una actitud paciente traerá excelentes resultados.",
        "El viento del cambio está soplando. Si manejas sabiamente esta tendencia, puedes aprovechar nuevas oportunidades, pero no te apresures. Este día necesita un equilibrio entre el juicio cuidadoso y la apertura mental.",
        "Una energía fresca está entrando en este momento. Valora la inspiración e intuición que recibes hoy y comienza con acciones pequeñas. Con una mente preparada, puedes capitalizar las oportunidades.",
        "Este es un momento para la preparación y revisión. Reflexiona sobre lo que has logrado hasta ahora e identifica áreas de mejora. En lugar de buscar la perfección, ajusta de manera realista para encontrar un mejor camino."
      ],
      wealth: [
        "Tu fortuna de riqueza está activa hoy. Pueden llegar buenas noticias de lugares inesperados. Si no ignoras las pequeñas oportunidades, pueden convertirse en ganancias sustanciales.",
        "La gestión financiera cuidadosa es esencial hoy. Evita gastos mayores y protege tus activos actuales. Tómate tiempo para revisar antes de tomar decisiones.",
        "Pueden aparecer nuevas oportunidades de ingresos. Los planes anteriores comienzan a dar frutos. Avanza positivamente desde los pequeños éxitos hacia logros más grandes.",
        "La prosperidad fluye a tu alrededor. Pueden surgir oportunidades de inversión y negocios. Evita la avaricia excesiva y prioriza los ingresos estables.",
        "Es hora de organizar tus finanzas. Reduce los gastos innecesarios y crea un plan de activos a largo plazo. Los pequeños ahorros de hoy se convierten en gran riqueza mañana."
      ],
      business: [
        "Tu fortuna empresarial es favorable hoy. Los proyectos actuales pueden progresar. La comunicación activa del equipo entregará resultados sobresalientes.",
        "Se necesita cautela en los negocios hoy. Pueden llegar nuevas propuestas, pero evita decidir sin una revisión exhaustiva. Mantener el impulso actual es la mejor opción.",
        "Se están abriendo nuevas oportunidades comerciales. Se necesita coraje, pero evita actuar sin preparación. Con una planificación cuidadosa, puedes convertir las oportunidades en éxito.",
        "Tu fortuna empresarial está en aumento. Tus esfuerzos pasados comienzan a dar frutos y probablemente lleguen nuevos acuerdos. Mantén tu impulso actual para logros mayores.",
        "Es hora de reorganizar tu negocio. Revisa tus métodos de trabajo actuales e identifica mejoras. Los pequeños cambios ahora se convierten en la base del éxito empresarial futuro."
      ],
      love: [
        "Tu fortuna amorosa es brillante hoy. Son posibles nuevos encuentros o las relaciones existentes pueden profundizarse. La expresión sincera crea una armonía emocional hermosa.",
        "Se necesita paciencia en las relaciones hoy. Pueden ocurrir pequeños malentendidos, pero la comprensión mutua es lo más importante. El diálogo honesto fortalece tu vínculo.",
        "Cambios nuevos están llegando a tu vida amorosa. Las relaciones existentes ganan energía fresca o suceden encuentros inesperados. Acepta las situaciones con una mente abierta.",
        "Tu fortuna amorosa alcanza su punto máximo hoy. Una conexión emocional profunda con tu pareja es posible. Este es un buen momento para tomar decisiones importantes sobre la relación.",
        "Hoy es el momento para reflexionar sobre tu relación. Busca áreas de mejora con tu pareja. Los pequeños esfuerzos crean conexiones más significativas."
      ],
      health: [
        "Tu fortuna de salud es buena hoy. El cuerpo y la mente rebozan de vitalidad. Usa esta energía para hacer ejercicio y actividades positivas.",
        "Presta atención a tu salud hoy. No ignores incluso la pequeña fatiga o incomodidad. El descanso suficiente y los buenos hábitos protegen tu salud.",
        "Cambios positivos de salud están llegando. Es un buen momento para probar nuevos métodos de ejercicio o rutinas de salud. Comienza con preparación y ve grandes resultados.",
        "Tu cuerpo está lleno de energía. Comienza hábitos saludables ahora y presta atención al cuidado de la salud descuidado. La vida regular trae una salud vibrantemente viva.",
        "Ha llegado el momento de un chequeo de salud. Los chequeos regulares confirman tu estado de salud actual. Con la actitud de que la prevención es la mejor medicina."
      ],
      interpersonal: [
        "Tu fortuna social es buena hoy. Te esperan muchos encuentros nuevos y las relaciones existentes se profundizan. La sinceridad y apertura atraen conexiones preciosas.",
        "Las relaciones sociales necesitan un manejo cuidadoso hoy. La comunicación clara previene malentendidos. El respeto mutuo fortalece las relaciones actuales.",
        "Cambios positivos en las relaciones están llegando. Se forman nuevas conexiones o los bonos existentes avanzan a nuevos niveles. Valora los buenos encuentros de este período.",
        "Tu fortuna social alcanza su punto máximo hoy. Tu encanto brilla más ahora. Muchas personas ganan tu confianza y afecto. Usa este impulso positivo.",
        "Es hora de organizar tus relaciones. Distingue las conexiones significativas de las superficiales. Fortalece las relaciones importantes para una vida más rica."
      ]
    };

    const interpretationsFr: Record<string, string[]> = {
      overall: [
        "Les petites opportunités d'aujourd'hui peuvent se transformer en quelque chose de plus grand. Écoutez attentivement les conversations autour de vous pour trouver des indices précieux. Gardez l'esprit ouvert et évitez les décisions hâtives.",
        "C'est une bonne journée pour exécuter vos plans de manière stable. Il est plus important de perfectionner les tâches existantes que de commencer des choses nouvelles. Une attitude patiente apportera d'excellents résultats.",
        "Le vent du changement souffle. Si vous gérez cette tendance avec sagesse, vous pouvez saisir de nouvelles opportunités, mais ne vous précipitez pas. Cette journée a besoin d'un équilibre entre un jugement prudent et une ouverture d'esprit.",
        "Une énergie nouvelle entre en ce moment. Chérissez l'inspiration et l'intuition que vous recevez aujourd'hui et commencez par de petites actions. Avec un esprit préparé, vous pouvez capitaliser sur les opportunités.",
        "C'est un moment pour la préparation et l'examen. Réfléchissez à ce que vous avez réalisé jusqu'à présent et identifiez les domaines d'amélioration. Plutôt que de rechercher la perfection, ajustez-vous de manière réaliste pour trouver une meilleure voie."
      ],
      wealth: [
        "Votre fortune financière est active aujourd'hui. De bonnes nouvelles peuvent venir de places inattendues. Si vous n'ignorez pas les petites opportunités, elles peuvent se transformer en gains substantiels.",
        "La gestion financière prudente est essentielle aujourd'hui. Évitez les dépenses importantes et protégez vos actifs actuels. Prenez le temps d'examiner avant de prendre des décisions.",
        "De nouvelles opportunités de revenus peuvent apparaître. Les plans antérieurs commencent à porter leurs fruits. Progressez positivement à partir des petits succès vers de plus grands accomplissements.",
        "La prospérité circule autour de vous. Des opportunités d'investissement et d'affaires peuvent émerger. Évitez l'avidité excessive et donnez la priorité aux revenus stables.",
        "Il est temps d'organiser vos finances. Réduisez les dépenses inutiles et créez un plan d'actifs à long terme. Les petites économies d'aujourd'hui se transforment en grande richesse demain."
      ],
      business: [
        "Votre fortune commerciale est favorable aujourd'hui. Les projets actuels peuvent progresser. Une communication active de l'équipe produira des résultats exceptionnels.",
        "La prudence est nécessaire dans les affaires aujourd'hui. De nouvelles propositions peuvent arriver, mais évitez de décider sans un examen approfondi. Maintenir l'élan actuel est la meilleure option.",
        "De nouvelles opportunités commerciales s'ouvrent. Le courage est nécessaire, mais évitez d'agir sans préparation. Avec une planification minutieuse, vous pouvez transformer les opportunités en succès.",
        "Votre fortune commerciale est en hausse. Vos efforts passés commencent à porter leurs fruits et de nouvelles affaires arriveront probablement. Maintenez votre élan actuel pour de plus grands accomplissements.",
        "Il est temps de réorganiser votre entreprise. Examinez vos méthodes de travail actuelles et identifiez des améliorations. Les petits changements maintenant deviennent la base du succès commercial futur."
      ],
      love: [
        "Votre fortune amoureuse est brillante aujourd'hui. De nouvelles rencontres sont possibles ou les relations existantes peuvent s'approfondir. L'expression sincère crée une belle harmonie émotionnelle.",
        "La patience est nécessaire dans les relations aujourd'hui. De petits malentendus peuvent survenir, mais la compréhension mutuelle est ce qui importe le plus. Le dialogue honnête renforce votre lien.",
        "De nouveaux changements arrivent dans votre vie amoureuse. Les relations existantes gagnent en énergie nouvelle ou des rencontres inattendues se produisent. Acceptez les situations avec un esprit ouvert.",
        "Votre fortune amoureuse atteint son apogée aujourd'hui. Une connexion émotionnelle profonde avec votre partenaire est possible. C'est un bon moment pour prendre des décisions importantes concernant la relation.",
        "Aujourd'hui est le moment de réfléchir à votre relation. Cherchez des domaines d'amélioration avec votre partenaire. Les petits efforts créent des connexions plus significatives."
      ],
      health: [
        "Votre fortune de santé est bonne aujourd'hui. Le corps et l'esprit débordent de vitalité. Utilisez cette énergie pour faire de l'exercice et des activités positives.",
        "Prêtez attention à votre santé aujourd'hui. N'ignorez pas même la petite fatigue ou l'inconfort. Le repos suffisant et les bonnes habitudes protègent votre santé.",
        "Des changements de santé positifs arrivent. C'est un bon moment pour essayer de nouvelles méthodes d'exercice ou des routines de santé. Commencez avec préparation et voyez d'excellents résultats.",
        "Votre corps est plein d'énergie. Commencez maintenant à adopter des habitudes saines et prêtez attention aux soins de santé négligés. La vie régulière apporte une santé vibrante.",
        "Le moment d'un bilan de santé est arrivé. Les examens réguliers confirment votre état de santé actuel. Avec l'attitude que la prévention est le meilleur traitement."
      ],
      interpersonal: [
        "Votre fortune sociale est bonne aujourd'hui. Beaucoup de nouvelles rencontres vous attendent et les relations existantes s'approfondissent. La sincérité et l'ouverture d'esprit attirent des connexions précieuses.",
        "Les relations sociales nécessitent une gestion prudente aujourd'hui. Une communication claire prévient les malentendus. Le respect mutuel renforce les relations actuelles.",
        "Des changements positifs dans les relations arrivent. De nouvelles connexions se forment ou les liens existants progressent à de nouveaux niveaux. Chérissez les bonnes rencontres de cette période.",
        "Votre fortune sociale atteint son apogée aujourd'hui. Votre charme brille le plus maintenant. Beaucoup de gens gagnent votre confiance et votre affection. Utilisez cet élan positif.",
        "Il est temps d'organiser vos relations. Distinguez les connexions significatives des connexions superficielles. Renforcez les relations importantes pour une vie plus riche."
      ]
    };

    const interpretationsDe: Record<string, string[]> = {
      overall: [
        "Kleine Gelegenheiten können heute zu etwas Größerem führen. Höre aufmerksam auf die Gespräche um dich herum, um wertvolle Hinweise zu erhalten. Bewahre eine offene Geisteshaltung und vermeide vorschnelle Entscheidungen.",
        "Es ist ein guter Tag, um deine Pläne stabil umzusetzen. Anstatt neue Dinge zu beginnen, ist es wichtiger, vorhandene Aufgaben besser zu vollenden. Eine geduldige Einstellung wird ausgezeichnete Ergebnisse bringen.",
        "Der Wind der Veränderung weht. Wenn du diesen Trend weise nutzt, kannst du neue Chancen ergreifen, aber nicht vorschnell handeln. Dieser Tag braucht ein Gleichgewicht zwischen sorgfältigem Urteil und Offenheit.",
        "Frische Energie tritt in diesem Moment ein. Schätze die Inspiration und Intuition, die du heute erhältst, und beginne mit kleinen Handlungen. Mit einer vorbereiteten Geisteshaltung kannst du Chancen nutzen.",
        "Dies ist eine Zeit der Vorbereitung und Überprüfung. Denke über das nach, was du bisher erreicht hast, und identifiziere Verbesserungsbereiche. Suche nicht nach Perfektion, sondern passe dich realistisch an."
      ],
      wealth: [
        "Dein Vermögensglück ist heute aktiv. Gute Nachrichten können von unerwarteten Orten kommen. Wenn du kleine Chancen nicht ignorierst, können sie sich in erhebliche Gewinne verwandeln.",
        "Vorsichtige Finanzverwaltung ist heute essentiell. Vermeide große Ausgaben und schütze dein aktuelles Vermögen. Nimm dir Zeit, um vor Entscheidungen zu überprüfen.",
        "Neue Einkommensmöglichkeiten können erscheinen. Frühere Pläne beginnen, Früchte zu tragen. Schreite positiv von kleinen Erfolgen zu größeren Leistungen voran.",
        "Wohlstand fließt um dich herum. Investitions- und Geschäftschancen können auftauchen. Vermeide übermäßige Gier und priorisiere stabile Einnahmen.",
        "Es ist Zeit, deine Finanzen zu organisieren. Reduziere unnötige Ausgaben und erstelle einen langfristigen Vermögensplan. Die kleinen Ersparnisse von heute werden zu großem Reichtum morgen."
      ],
      business: [
        "Dein Geschäftsglück ist heute günstig. Aktuelle Projekte können Fortschritte machen. Aktive Teamkommunikation wird außergewöhnliche Ergebnisse liefern.",
        "Vorsicht ist im Geschäft heute erforderlich. Neue Vorschläge können kommen, aber vermeide Entscheidungen ohne gründliche Überprüfung. Das Aufrechterhalten des aktuellen Schwungs ist die beste Option.",
        "Neue Geschäftsgelegenheiten öffnen sich. Mut ist erforderlich, aber vermeide Handeln ohne Vorbereitung. Mit sorgfältiger Planung kannst du Chancen in Erfolg umwandeln.",
        "Dein Geschäftsglück steigt. Deine bisherigen Bemühungen beginnen, Früchte zu tragen, und neue Geschäfte werden wahrscheinlich ankommen. Halte deinen aktuellen Schwung für größere Erfolge.",
        "Es ist Zeit, dein Geschäft zu reorganisieren. Überprüfe deine aktuellen Arbeitsmethoden und identifiziere Verbesserungen. Kleine Änderungen jetzt werden zur Grundlage für zukünftigen Geschäftserfolg."
      ],
      love: [
        "Dein Liebesglück ist heute strahlend. Neue Treffen sind möglich oder bestehende Beziehungen können sich vertiefen. Aufrichtige Ausdrücke schaffen wunderbare emotionale Harmonie.",
        "Geduld ist in Beziehungen heute erforderlich. Kleine Missverständnisse können auftreten, aber gegenseitiges Verständnis ist am wichtigsten. Ehrlicher Dialog stärkt deine Bindung.",
        "Neue Veränderungen kommen in dein Liebesleben. Bestehende Beziehungen gewinnen neue Energie oder unerw artete Treffen finden statt. Akzeptiere Situationen mit offener Geisteshaltung.",
        "Dein Liebesglück erreicht heute seinen Höhepunkt. Eine tiefe emotionale Verbindung mit deinem Partner ist möglich. Dies ist ein guter Zeitpunkt für wichtige Beziehungsentscheidungen.",
        "Heute ist die Zeit, deine Beziehung zu überdenken. Suche nach Verbesserungsbereichen mit deinem Partner. Kleine Anstrengungen schaffen bedeutungsvollere Verbindungen."
      ],
      health: [
        "Dein Gesundheitsglück ist heute gut. Körper und Geist sind voller Vitalität. Nutze diese Energie für Bewegung und positive Aktivitäten.",
        "Achte heute auf deine Gesundheit. Ignoriere nicht einmal kleine Müdigkeit oder Unbehagen. Ausreichende Ruhe und gute Gewohnheiten schützen deine Gesundheit.",
        "Positive Gesundheitsveränderungen kommen. Dies ist ein guter Zeitpunkt, um neue Trainingsmethoden oder Gesundheitsroutinen auszuprobieren. Beginne mit Vorbereitung und sieh großartige Ergebnisse.",
        "Dein Körper ist voller Energie. Beginne jetzt, gesunde Gewohnheiten anzunehmen, und achte auf vernachlässigte Gesundheitspflege. Ein regelmäßiges Leben bringt lebendige Gesundheit.",
        "Die Zeit für eine Gesundheitskontrolle ist gekommen. Regelmäßige Untersuchungen bestätigen deinen aktuellen Gesundheitszustand. Mit der Einstellung, dass Vorbeugung die beste Behandlung ist."
      ],
      interpersonal: [
        "Dein Sozialglück ist heute gut. Viele neue Treffen warten auf dich und bestehende Beziehungen vertiefen sich. Aufrichtigkeit und Offenheit ziehen wertvolle Verbindungen an.",
        "Soziale Beziehungen erfordern heute vorsichtige Behandlung. Klare Kommunikation verhindert Missverständnisse. Gegenseitiger Respekt stärkt die aktuellen Beziehungen.",
        "Positive Veränderungen in Beziehungen kommen. Neue Verbindungen entstehen oder bestehende Bindungen schreiten zu neuen Ebenen fort. Schätze die guten Treffen dieser Zeit.",
        "Dein Sozialglück erreicht heute seinen Höhepunkt. Dein Charme strahlt am hellsten jetzt. Viele Menschen gewinnen dein Vertrauen und deine Zuneigung. Nutze diese positive Dynamik.",
        "Es ist Zeit, deine Beziehungen zu organisieren. Unterscheide bedeutungsvolle Verbindungen von oberflächlichen. Stärke wichtige Beziehungen für ein reicheres Leben."
      ]
    };
    
    const interpretationsHi: Record<string, string[]> = {
      overall: [
        "आज के छोटे अवसर कुछ बड़ा बन सकते हैं। अपने चारों ओर की बातचीत को ध्यान से सुनें और मूल्यवान संकेत पाएं। अपना मन खुला रखें और जल्दबाजी में निर्णय न लें।",
        "आज अपनी योजनाओं को स्थिर तरीके से क्रियान्वित करने का अच्छा दिन है। नई चीजें शुरू करने की बजाय मौजूदा कार्यों को सुधारना अधिक महत्वपूर्ण है। धैर्यवान रवैया उत्कृष्ट परिणाम लाएगा।",
        "परिवर्तन की हवा बह रही है। यदि आप इस प्रवृत्ति को बुद्धिमानी से संभालें तो नए अवसरों का लाभ उठा सकते हैं, लेकिन जल्दबाजी न करें। इस दिन को सावधान विचार और खुले मन का संतुलन चाहिए।",
        "ताजी ऊर्जा इस क्षण में प्रवेश कर रही है। आज मिलने वाली प्रेरणा और अंतर्ज्ञान को महत्व दें और छोटे कदमों से शुरुआत करें। तैयार मन के साथ आप अवसरों का लाभ उठा सकते हैं।",
        "यह तैयारी और समीक्षा का समय है। अब तक आपने जो हासिल किया है उस पर विचार करें और सुधार के क्षेत्रों की पहचान करें। पूर्णता की तलाश करने की बजाय यथार्थवादी रूप से समायोजन करके बेहतर रास्ता खोजें।"
      ],
      wealth: [
        "आपका वित्तीय भाग्य आज सक्रिय है। अच्छी खबर अप्रत्याशित जगहों से आ सकती है। छोटे अवसरों को नजरअंदाज न करें, वे महत्वपूर्ण लाभ में बदल सकते हैं।",
        "आज सावधानीपूर्वक वित्तीय प्रबंधन आवश्यक है। बड़े खर्चों से बचें और अपनी मौजूदा संपत्ति की रक्षा करें। निर्णय लेने से पहले समीक्षा के लिए समय निकालें।",
        "नई आय के अवसर सामने आ सकते हैं। पिछली योजनाएं फल देने लगी हैं। छोटी सफलताओं से शुरू करके बड़ी उपलब्धियों की ओर बढ़ें।",
        "आपके चारों ओर समृद्धि की धारा बह रही है। निवेश और व्यावसायिक अवसर उभर सकते हैं। अत्यधिक लालच से बचें और स्थिर आय को प्राथमिकता दें।",
        "अपने वित्त को व्यवस्थित करने का समय आ गया है। अनावश्यक खर्चों को कम करें और दीर्घकालिक संपत्ति योजना बनाएं। आज की छोटी बचत कल बड़ी संपत्ति बन जाएगी।"
      ],
      business: [
        "आपका व्यावसायिक भाग्य आज अनुकूल है। मौजूदा परियोजनाएं प्रगति कर सकती हैं। सक्रिय टीम संचार असाधारण परिणाम देगा।",
        "आज व्यवसाय में सावधानी आवश्यक है। नई प्रस्तावें आ सकती हैं लेकिन गहन समीक्षा के बिना निर्णय लेने से बचें। मौजूदा गति को बनाए रखना सबसे अच्छा विकल्प है।",
        "नए व्यावसायिक अवसर खुल रहे हैं। साहस की जरूरत है लेकिन तैयारी के बिना कार्य न करें। सावधानीपूर्वक योजना से अवसरों को सफलता में परिवर्तित कर सकते हैं।",
        "आपका व्यावसायिक भाग्य बढ़ रहा है। आपके पिछले प्रयास फल देने लगे हैं और नए सौदे आ सकते हैं। मौजूदा गति बनाए रखें और बड़ी सफलता की अपेक्षा करें।",
        "अपने व्यवसाय को पुनर्गठित करने का समय है। अपनी मौजूदा कार्य पद्धतियों की समीक्षा करें और सुधार के क्षेत्र खोजें। अभी की छोटी सुधार भविष्य की व्यावसायिक सफलता की नींव बनेंगी।"
      ],
      love: [
        "आपका प्रेम भाग्य आज चमकदार है। नई मुलाकातें संभव हैं या मौजूदा संबंध गहरे हो सकते हैं। ईमानदार अभिव्यक्ति सुंदर भावनात्मक सामंजस्य बनाता है।",
        "आज संबंधों में धैर्य आवश्यक है। छोटी गलतफहमियां हो सकती हैं लेकिन परस्पर समझ सबसे महत्वपूर्ण है। ईमानदार संवाद आपके रिश्ते को मजबूत करता है।",
        "आपके प्रेम जीवन में नए परिवर्तन आ रहे हैं। मौजूदा संबंध नई ऊर्जा पाते हैं या अप्रत्याशित मुलाकातें होती हैं। खुले मन से स्थितियों को स्वीकार करें।",
        "आपका प्रेम भाग्य आज शिखर पर है। अपने साथी के साथ गहरा भावनात्मक जुड़ाव संभव है। यह रिश्ते के महत्वपूर्ण निर्णय लेने का अच्छा समय है।",
        "आज अपने रिश्ते पर विचार करने का समय है। अपने साथी के साथ सुधार के क्षेत्र खोजें। छोटे प्रयास अधिक गहरे संबंध बनाते हैं।"
      ],
      health: [
        "आपका स्वास्थ्य भाग्य आज अच्छा है। शरीर और मन जीवन से भरपूर हैं। इस ऊर्जा को व्यायाम और सकारात्मक गतिविधियों के लिए उपयोग करें।",
        "आज अपने स्वास्थ्य पर ध्यान दें। छोटी थकान या असुविधा को भी नजरअंदाज न करें। पर्याप्त आराम और अच्छी आदतें आपके स्वास्थ्य की रक्षा करती हैं।",
        "सकारात्मक स्वास्थ्य परिवर्तन आ रहे हैं। नई व्यायाम विधियां या स्वास्थ्य दिनचर्या आजमाने का अच्छा समय है। तैयारी के साथ शुरू करें और बेहतरीन परिणाम देखें।",
        "आपका शरीर ऊर्जा से भरपूर है। अब स्वास्थ्यकर आदतें शुरू करें और उपेक्षित स्वास्थ्य देखभाल पर ध्यान दें। नियमित जीवन जीवंत स्वास्थ्य लाता है।",
        "स्वास्थ्य जांच का समय आ गया है। नियमित परीक्षा से अपनी वर्तमान स्वास्थ्य स्थिति जानें। रोकथाम सर्वश्रेष्ठ इलाज है, इस दृष्टिकोण से स्वास्थ्य प्रबंधन में अधिक ध्यान दें।"
      ],
      interpersonal: [
        "आपका सामाजिक भाग्य आज अच्छा है। कई नई मुलाकातें आपकी प्रतीक्षा कर रही हैं और मौजूदा रिश्ते गहरे होते हैं। ईमानदारी और खुलापन कीमती संबंध आकर्षित करता है।",
        "आज सामाजिक संबंधों को सावधानीपूर्वक संभालना आवश्यक है। स्पष्ट संचार गलतफहमियों से बचाता है। परस्पर सम्मान मौजूदा संबंधों को मजबूत करता है।",
        "संबंधों में सकारात्मक परिवर्तन आ रहे हैं। नए संबंध बनते हैं या मौजूदा बंधन नए स्तर पर आगे बढ़ते हैं। इस अवधि की अच्छी मुलाकातों को महत्व दें।",
        "आपका सामाजिक भाग्य आज शिखर पर है। आपका आकर्षण अब सबसे अधिक चमकता है। कई लोग आपका विश्वास और स्नेह पाते हैं। इस सकारात्मक गति को उपयोग करें।",
        "अपने संबंधों को व्यवस्थित करने का समय है। अर्थपूर्ण संबंधों को सतही लोगों से अलग करें। महत्वपूर्ण संबंधों को मजबूत करें और जीवन को अधिक समृद्ध बनाएं।"
      ]
    };

    const interpretationsPt: Record<string, string[]> = {
      overall: [
        "Pequenas oportunidades hoje podem se transformar em algo maior. Ouça atentamente as conversas ao seu redor em busca de pistas valiosas. Mantenha uma mente aberta e evite decisões precipitadas.",
        "É um bom dia para executar seus planos de maneira estável. Em vez de começar coisas novas, é mais importante aperfeiçoar as tarefas existentes. Uma atitude paciente trará resultados excelentes.",
        "O vento da mudança está soprando. Se você gerenciar essa tendência com sabedoria, poderá aproveitar novas oportunidades, mas não se apresse. Este dia precisa de um equilíbrio entre julgamento cuidadoso e abertura mental.",
        "Energia fresca está entrando neste momento. Valorize a inspiração e intuição que você recebe hoje e comece com pequenas ações. Com uma mente preparada, você pode capitalizar as oportunidades.",
        "Este é um momento para preparação e revisão. Reflita sobre o que você realizou até agora e identifique áreas de melhoria. Em vez de buscar perfeição, ajuste-se de forma realista para encontrar um caminho melhor."
      ],
      wealth: [
        "Sua fortuna financeira está ativa hoje. Boas notícias podem vir de lugares inesperados. Se você não ignorar as pequenas oportunidades, elas podem se transformar em ganhos substanciais.",
        "A gestão financeira cuidadosa é essencial hoje. Evite grandes despesas e proteja seus ativos atuais. Reserve tempo para revisar antes de tomar decisões.",
        "Novas oportunidades de renda podem aparecer. Os planos anteriores estão começando a dar frutos. Avance positivamente de pequenos sucessos para maiores realizações.",
        "A prosperidade flui ao seu redor. Oportunidades de investimento e negócios podem surgir. Evite ganância excessiva e priorize renda estável.",
        "É hora de organizar suas finanças. Reduza despesas desnecessárias e crie um plano de ativos de longo prazo. As pequenas economias de hoje se transformam em grande riqueza amanhã."
      ],
      business: [
        "Sua fortuna empresarial é favorável hoje. Os projetos atuais podem progredir. A comunicação ativa da equipe entregará resultados excepcionais.",
        "Cautela é necessária nos negócios hoje. Novas propostas podem chegar, mas evite decidir sem uma análise completa. Manter o impulso atual é a melhor opção.",
        "Novas oportunidades comerciais estão se abrindo. A coragem é necessária, mas evite agir sem preparação. Com planejamento cuidadoso, você pode transformar oportunidades em sucesso.",
        "Sua fortuna empresarial está aumentando. Seus esforços anteriores estão começando a dar frutos e novos negócios provavelmente chegarão. Mantenha seu impulso atual para maiores realizações.",
        "É hora de reorganizar seu negócio. Analise seus métodos de trabalho atuais e identifique melhorias. As pequenas mudanças agora se tornam a base do sucesso empresarial futuro."
      ],
      love: [
        "Sua fortuna amorosa é brilhante hoje. Novos encontros são possíveis ou as relações existentes podem se aprofundar. A expressão sincera cria uma bela harmonia emocional.",
        "Paciência é necessária nos relacionamentos hoje. Pequenos desentendimentos podem ocorrer, mas a compreensão mútua é o que mais importa. O diálogo honesto fortalece seu vínculo.",
        "Novas mudanças estão chegando em sua vida amorosa. As relações existentes ganham nova energia ou encontros inesperados acontecem. Aceite as situações com uma mente aberta.",
        "Sua fortuna amorosa atinge seu pico hoje. Uma conexão emocional profunda com seu parceiro é possível. Este é um bom momento para tomar decisões importantes sobre o relacionamento.",
        "Hoje é a hora de refletir sobre seu relacionamento. Procure por áreas de melhoria com seu parceiro. Pequenos esforços criam conexões mais significativas."
      ],
      health: [
        "Sua fortuna de saúde é boa hoje. Corpo e mente transbor dam de vitalidade. Use essa energia para exercício e atividades positivas.",
        "Preste atenção à sua saúde hoje. Não ignore nem mesmo pequeno cansaço ou incômodo. Descanso suficiente e bons hábitos protegem sua saúde.",
        "Mudanças positivas de saúde estão chegando. É um bom momento para tentar novos métodos de exercício ou rotinas de saúde. Comece com preparação e veja resultados excelentes.",
        "Seu corpo está cheio de energia. Comece agora a adotar hábitos saudáveis e preste atenção aos cuidados de saúde negligenciados. A vida regular traz saúde vibrante.",
        "O momento do check-up de saúde chegou. Exames regulares confirmam seu estado atual de saúde. Com a atitude de que a prevenção é o melhor tratamento."
      ],
      interpersonal: [
        "Sua fortuna social é boa hoje. Muitos novos encontros o aguardam e os relacionamentos existentes se aprofundam. Sinceridade e abertura atraem conexões preciosas.",
        "Relacionamentos sociais precisam de um tratamento cuidadoso hoje. Comunicação clara previne mal-entendidos. O respeito mútuo fortalece os relacionamentos atuais.",
        "Mudanças positivas nos relacionamentos estão chegando. Novas conexões se formam ou os vínculos existentes avançam para novos níveis. Valorize os bons encontros deste período.",
        "Sua fortuna social atinge seu pico hoje. Seu charme brilha mais agora. Muitas pessoas ganham sua confiança e afeto. Use este impulso positivo.",
        "É hora de organizar seus relacionamentos. Diferencie conexões significativas de superficiais. Fortaleça relacionamentos importantes para uma vida mais rica."
      ]
    };
    
    const interpretationsTh: Record<string, string[]> = {
      overall: [
        "วันนี้โอกาสเล็กน้อยอาจกลายเป็นโอกาสที่ใหญ่ขึ้น ฟังให้ใจเย็นสำหรับการสนทนารอบตัวเพื่อรับคำแนะนำที่มีค่า ให้ใจเปิดกว้างและหลีกเลี่ยงการตัดสินใจอย่างรีบเร่ง",
        "วันนี้เป็นวันที่ดีสำหรับการบริหารจัดการแผนการของคุณอย่างมั่นคง เน้นถึงการปรับปรุงงานที่มีอยู่แทนการเริ่มต้นสิ่งใหม่ ความอดทนจะนำมาซึ่งผลลัพธ์ที่ยอดเยี่ยม",
        "ลมแห่งการเปลี่ยนแปลงกำลังพัดหวะ หากคุณจัดการแนวโน้มนี้ได้อย่างชาญฉลาด คุณจะสามารถจับโอกาสใหม่ได้ แต่ต้องหลีกเลี่ยงการรีบเร่ง วันนี้ต้องการความสมดุลระหว่างการตัดสินใจอย่างรอบคอบและจิตใจที่เปิดกว้าง",
        "พลังงานใหม่กำลังไหลเข้ามาในขณะนี้ ให้ความสำคัญกับแรงบันดาลใจและสัญชาตญาณที่คุณได้รับวันนี้ เริ่มต้นด้วยการกระทำเล็กน้อย ด้วยใจที่พร้อม คุณสามารถใช้ประโยชน์จากโอกาสได้",
        "นี่คือเวลาสำหรับการเตรียมการและการทบทวน สะท้อนกลับว่าคุณได้บรรลุผลอะไรมาจนถึงตอนนี้ และระบุพื้นที่ที่ต้องปรับปรุง แทนที่จะค้นหาความสมบูรณ์แบบ ให้ปรับปรุงตนเองอย่างสมเหตุสมผลเพื่อหาเส้นทางที่ดีกว่า"
      ],
      wealth: [
        "โชคชะตาด้านการเงินของคุณมีความสক่อมแสกมวลมืน วันนี้ข่าวดีอาจมาจากแหล่งที่ไม่คาดคิด หากคุณไม่มองข้ามโอกาสเล็กน้อย พวกเขาอาจกลายเป็นกำไรที่มีนัยสำคัญ",
        "การจัดการทางการเงินอย่างรอบคอบจำเป็นวันนี้ หลีกเลี่ยงการใช้จ่ายขนาดใหญ่และปกป้องทรัพย์สินปัจจุบันของคุณ ใช้เวลาพิจารณาแก่คำตัดสินใจ",
        "โอกาสในการเพิ่มรายได้อาจเกิดขึ้น แผนการก่อนหน้านี้เริ่มออกผล ก้าวหน้าด้วยความเชื่อมั่นจากความสำเร็จเล็กน้อยไปยังความสำเร็จที่ใหญ่ขึ้น",
        "ความเจริญรุ่งเรืองไหลเวียนไปทั่วไป โอกาสการลงทุนและธุรกิจอาจเกิดขึ้น หลีกเลี่ยงความโลภมากเกินไปและให้ความสำคัญกับรายได้ที่มั่นคง",
        "ถึงเวลาจัดการแบบบัญชีการเงินของคุณ ลดการใช้จ่ายที่ไม่จำเป็นและสร้างแผนทรัพย์สินระยะยาว การออมเล็กน้อยในวันนี้กลายเป็นความมั่งคั่งจำนวนมากในวันพรุ่งนี้"
      ],
      business: [
        "โชคชะตาทางธุรกิจของคุณเอื้ออำนวยวันนี้ โครงการปัจจุบันอาจมีความก้าวหน้า การสื่อสารทีมที่ใช้งานจะให้ผลลัพธ์ที่ยอดเยี่ยม",
        "ความระมัดระวังจำเป็นในธุรกิจวันนี้ ข้อเสนอใหม่อาจมาถึง แต่หลีกเลี่ยงการตัดสินใจโดยไม่มีการตรวจสอบโดยสิ้นเชิง การรักษาโมเมนตัมปัจจุบันเป็นตัวเลือกที่ดีที่สุด",
        "โอกาสทางธุรกิจใหม่กำลังเปิดออก ต้องใช้ความกล้า แต่หลีกเลี่ยงการกระทำโดยไม่มีการเตรียมการ การวางแผนอย่างระมัดระวังสามารถเปลี่ยนโอกาสเป็นความสำเร็จได้",
        "โชคชะตาทางธุรกิจของคุณกำลังเพิ่มขึ้น ความพยายามในอดีตของคุณเริ่มได้ผล และธุรกิจใหม่ก็น่าจะมาถึง รักษาโมเมนตัมปัจจุบันเพื่อให้ได้ผลลัพธ์ที่ใหญ่ขึ้น",
        "ถึงเวลาปรับปรุงธุรกิจของคุณ ตรวจสอบวิธีการทำงานปัจจุบันและระบุการปรับปรุง การเปลี่ยนแปลงเล็กน้อยตอนนี้จะเป็นพื้นฐานของความสำเร็จทางธุรกิจในอนาคต"
      ],
      love: [
        "โชคชะตาด้านความรักของคุณส่องแสงวันนี้ การพบปะใหม่เป็นไปได้หรือความสัมพันธ์ที่มีอยู่อาจเจริญลึกขึ้น การแสดงออกอย่างจริงใจสร้างสัมพันธ์อารมณ์ที่วิเศษ",
        "ความอดทนจำเป็นในความสัมพันธ์วันนี้ ความเข้าใจผิดเล็กน้อยอาจเกิดขึ้น แต่ความเข้าใจซึ่งกันและกันสำคัญที่สุด การสนทนาที่ตรงไปตรงมาเสริมสร้างสัมพันธ์ของคุณ",
        "การเปลี่ยนแปลงใหม่กำลังมาถึงในชีวิตความรักของคุณ ความสัมพันธ์ที่มีอยู่ได้พลังงานใหม่หรือการพบปะที่ไม่คาดคิดเกิดขึ้น ยอมรับสถานการณ์ด้วยจิตใจที่เปิดกว้าง",
        "โชคชะตาด้านความรักของคุณถึงจุดสูงสุดวันนี้ ความเชื่อมต่ออารมณ์ที่ลึกซึ้งกับคู่ของคุณเป็นไปได้ นี่คือเวลาที่เหมาะสมในการตัดสินใจสำคัญเกี่ยวกับความสัมพันธ์",
        "วันนี้คือเวลาที่จะสะท้อนถึงความสัมพันธ์ของคุณ มองหาพื้นที่ที่ต้องปรับปรุงกับคู่ของคุณ ความพยายามเล็กน้อยสร้างการเชื่อมต่อที่มีความหมายขึ้น"
      ],
      health: [
        "โชคชะตาด้านสุขภาพของคุณดีวันนี้ ร่างกายและจิตใจเต็มไปด้วยพลังชีวิต ใช้พลังงานนี้สำหรับการออกกำลังกายและกิจกรรมเชิงบวก",
        "ให้ความสนใจต่อสุขภาพของคุณวันนี้ อย่ามองข้ามแม้แต่ความเหนื่อยเล็กน้อยหรือความไม่สบาย การพักผ่อนเพียงพอและนิสัยที่ดีปกป้องสุขภาพของคุณ",
        "การเปลี่ยนแปลงสุขภาพที่เป็นบวกกำลังมา นี่คือเวลาที่เหมาะสมในการลองวิธีการออกกำลังกายใหม่หรือประจำวันสุขภาพ เริ่มต้นด้วยการเตรียมการและเห็นผลลัพธ์ที่ยอดเยี่ยม",
        "ร่างกายของคุณเต็มไปด้วยพลังงาน เริ่มนิสัยสุขภาพจากตอนนี้และให้ความสนใจต่อการดูแลสุขภาพที่ถูกละเลย การใช้ชีวิตอย่างสม่ำเสมอนำมาซึ่งสุขภาพที่เข้มแข็ง",
        "ถึงเวลาตรวจสุขภาพแล้ว การตรวจสุขภาพเป็นประจำยืนยันสถานะสุขภาพปัจจุบันของคุณ ด้วยทัศนคติว่าการป้องกันเป็นการรักษาที่ดีที่สุด"
      ],
      interpersonal: [
        "โชคชะตาทางสังคมของคุณดีวันนี้ การพบปะใหม่มากมายรอคอยและความสัมพันธ์ที่มีอยู่เจริญลึกขึ้น ความจริงใจและการเปิดกว้างดึงดูดการเชื่อมต่อที่มีคุณค่า",
        "ความสัมพันธ์ทางสังคมต้องการการจัดการอย่างรอบคอบวันนี้ การสื่อสารที่ชัดเจนป้องกันความเข้าใจผิด ความเคารพซึ่งกันและกันเสริมสร้างความสัมพันธ์ปัจจุบัน",
        "การเปลี่ยนแปลงเชิงบวกในความสัมพันธ์กำลังมา การเชื่อมต่อใหม่เกิดขึ้นหรือสัมพันธ์ที่มีอยู่ก้าวไปยังระดับใหม่ ให้ความสำคัญกับการพบปะที่ดีในช่วงเวลานี้",
        "โชคชะตาทางสังคมของคุณถึงจุดสูงสุดวันนี้ เสน่ห์ของคุณส่องแสงสว่างที่สุด คนหลายคนได้รับความไว้วางใจและความชื่นชอบของคุณ ใช้โมเมนตัมเชิงบวกนี้",
        "ถึงเวลาจัดระเบียบความสัมพันธ์ของคุณ แยกความแตกต่างระหว่างการเชื่อมต่อที่มีความหมายและการเชื่อมต่อที่ผิวเผิน เสริมสร้างความสัมพันธ์ที่สำคัญเพื่อชีวิตที่อุดมสมบูรณ์ยิ่งขึ้น"
      ]
    };
    
    const interpretations = lang === 'ja' ? interpretationsJa : (lang === 'en' ? interpretationsEn : (lang === 'zh' ? interpretationsZh : (lang === 'es' ? interpretationsEs : (lang === 'fr' ? interpretationsFr : (lang === 'de' ? interpretationsDe : (lang === 'pt' ? interpretationsPt : (lang === 'hi' ? interpretationsHi : (lang === 'vi' ? interpretationsVi : (lang === 'th' ? interpretationsTh : interpretationsKo)))))))));
    const categoryTexts = interpretations[category] || interpretations["overall"];
    return categoryTexts[type];
  };

  // Generate fortune cards based on birth date and today's date
  const generateFortuneCards = (): FortuneCard[] => {
    const monthNum = parseInt(initialMonth);
    const yearNum = parseInt(initialYear);
    const dayNum = parseInt(initialDay);
    
    // Get today's date for variability
    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth() + 1;
    const todayYear = today.getFullYear();
    
    // 향상된 seed 생성 알고리즘: name + birth + category를 기반으로 고유 seed 계산
    const createSeed = (name: string, birth: string, category: string): number => {
      const baseString = (name + birth + category) || "";
      if (!baseString) return 0;
      
      let seed = 0;
      for (let i = 0; i < baseString.length; i++) {
        seed += baseString.charCodeAt(i) * (i + 1);
      }
      return seed;
    };
    
    const birthString = `${yearNum}${monthNum}${dayNum}`;
    const profileName = (selectedProfile?.name) || "Unknown";
    const todayString = `${todayYear}${todayMonth}${todayDate}`;
    
    // 카테고리별 seed 생성 (일본어 카테고리명도 포함)
    const categoryNameKo = { overall: "총운", wealth: "재물", love: "애정", health: "건강", business: "사업", interpersonal: "대인" };
    const categoryNameJa = { overall: "総合運", wealth: "財運", love: "愛情運", health: "健康運", business: "事業運", interpersonal: "対人運" };
    const categoryNameZh = { overall: "总运", wealth: "财运", love: "爱情运", health: "健康运", business: "事业运", interpersonal: "人际运" };
    const categoryNameEn = { overall: "overall", wealth: "wealth", love: "love", health: "health", business: "business", interpersonal: "interpersonal" };
    const categoryNameEs = { overall: "destino", wealth: "riqueza", love: "amor", health: "salud", business: "negocio", interpersonal: "interpersonal" };
    const categoryNameFr = { overall: "destin", wealth: "richesse", love: "amour", health: "santé", business: "affaires", interpersonal: "social" };
    const categoryNameDe = { overall: "gesamtglück", wealth: "vermögensglück", love: "liebesglück", health: "gesundheitsglück", business: "geschäftsglück", interpersonal: "beziehungsglück" };
    const categoryNamePt = { overall: "fortuna geral", wealth: "riqueza", love: "amor", health: "saúde", business: "negócio", interpersonal: "relacionamentos" };
    const categoryNameHi = { overall: "समग्र", wealth: "धन", love: "प्रेम", health: "स्वास्थ्य", business: "व्यापार", interpersonal: "सामाजिक" };
    const categoryNameVi = { overall: "tổng thể", wealth: "tài lộc", love: "tình yêu", health: "sức khỏe", business: "kinh doanh", interpersonal: "giao tiếp" };
    const categoryNameTh = { overall: "โชคชะตารวม", wealth: "การเงิน", love: "ความรัก", health: "สุขภาพ", business: "ธุรกิจ", interpersonal: "ความสัมพันธ์" };
    const categoryName = language === 'ja' ? categoryNameJa : (language === 'en' ? categoryNameEn : (language === 'zh' ? categoryNameZh : (language === 'es' ? categoryNameEs : (language === 'fr' ? categoryNameFr : (language === 'de' ? categoryNameDe : (language === 'pt' ? categoryNamePt : (language === 'hi' ? categoryNameHi : (language === 'vi' ? categoryNameVi : (language === 'th' ? categoryNameTh : categoryNameKo)))))))));
    
    const overallSeed = createSeed(profileName, birthString + todayString, categoryName.overall);
    const wealthSeed = createSeed(profileName, birthString + todayString, categoryName.wealth);
    const loveSeed = createSeed(profileName, birthString + todayString, categoryName.love);
    const healthSeed = createSeed(profileName, birthString + todayString, categoryName.health);
    const businessSeed = createSeed(profileName, birthString + todayString, categoryName.business);
    const interpersonalSeed = createSeed(profileName, birthString + todayString, categoryName.interpersonal);
    
    const overallLabel = language === 'ja' ? "總合運" : (language === 'zh' ? "总运" : (language === 'es' ? "Suerte general" : (language === 'fr' ? "Destin global" : (language === 'de' ? "Gesamtglück" : (language === 'pt' ? "Fortuna Geral" : (language === 'hi' ? "समग्र भाग्य" : (language === 'vi' ? "Vận mệnh tổng thể" : (language === 'th' ? "โชคชะตารวม" : (isKo ? "총운" : "Overall Luck")))))))));
    const wealthLabel = language === 'ja' ? "財運" : (language === 'zh' ? "财运" : (language === 'es' ? "Suerte de riqueza" : (language === 'fr' ? "Richesse" : (language === 'de' ? "Vermögensglück" : (language === 'pt' ? "Fortuna Financeira" : (language === 'hi' ? "धन भाग्य" : (language === 'vi' ? "Vận may tài lộc" : (language === 'th' ? "การเงิน" : (isKo ? "재물운" : "Wealth Luck")))))))));
    const loveLabel = language === 'ja' ? "愛情運" : (language === 'zh' ? "爱情运" : (language === 'es' ? "Suerte amorosa" : (language === 'fr' ? "Amour" : (language === 'de' ? "Liebesglück" : (language === 'pt' ? "Amor" : (language === 'hi' ? "प्रेम भाग्य" : (language === 'vi' ? "Vận may tình yêu" : (language === 'th' ? "ความรัก" : (isKo ? "애정운" : "Love Luck")))))))));
    const healthLabel = language === 'ja' ? "健康運" : (language === 'zh' ? "健康运" : (language === 'es' ? "Suerte de salud" : (language === 'fr' ? "Santé" : (language === 'de' ? "Gesundheitsglück" : (language === 'pt' ? "Saúde" : (language === 'hi' ? "स्वास्थ्य भाग्य" : (language === 'vi' ? "Vận may sức khỏe" : (language === 'th' ? "สุขภาพ" : (isKo ? "건강운" : "Health Luck")))))))));
    const businessLabel = language === 'ja' ? "事業運" : (language === 'zh' ? "事业运" : (language === 'es' ? "Suerte empresarial" : (language === 'fr' ? "Affaires" : (language === 'de' ? "Geschäftsglück" : (language === 'pt' ? "Negócio" : (language === 'hi' ? "व्यापार भाग्य" : (language === 'vi' ? "Vận may kinh doanh" : (language === 'th' ? "ธุรกิจ" : (isKo ? "사업운" : "Business Luck")))))))));
    const interpersonalLabel = language === 'ja' ? "對人運" : (language === 'zh' ? "人际运" : (language === 'es' ? "Suerte interpersonal" : (language === 'fr' ? "Social" : (language === 'de' ? "Beziehungsglück" : (language === 'pt' ? "Relacionamentos" : (language === 'hi' ? "सामाजिक भाग्य" : (language === 'vi' ? "Vận may giao tiếp" : (language === 'th' ? "ความสัมพันธ์" : (isKo ? "대인운" : "Social Luck"))))))))));
    return [
      {
        label: overallLabel,
        emoji: "🌟",
        score: 5 + ((overallSeed + todayDate) % 6),
        interpretation: getDailyInterpretation("overall", overallSeed, language),
        luckyElements: [
          { type: language === 'ja' ? "ラッキーカラー" : (language === 'zh' ? "幸运色" : (language === 'es' ? "Color de suerte" : (language === 'fr' ? "Couleur chanceuse" : (language === 'de' ? "Glücksfarbe" : (language === 'pt' ? "Cor da Sorte" : (language === 'hi' ? "भाग्यशाली रंग" : (language === 'vi' ? "Màu Sắc" : (language === 'th' ? "สีโชค" : (isKo ? "색상" : "Color"))))))))), value: language === 'ja' ? ["金色", "銀色", "赤", "白"][(overallSeed) % 4] : (language === 'zh' ? ["金色", "银色", "红色", "白色"][(overallSeed) % 4] : (language === 'es' ? ["Oro", "Plata", "Rojo", "Blanco"][(overallSeed) % 4] : (language === 'fr' ? ["Or", "Argent", "Rouge", "Blanc"][(overallSeed) % 4] : (language === 'de' ? ["Gold", "Silber", "Rot", "Weiß"][(overallSeed) % 4] : (language === 'pt' ? ["Ouro", "Prata", "Vermelho", "Branco"][(overallSeed) % 4] : (language === 'hi' ? ["सोना", "चाँदी", "लाल", "सफ़ेद"][(overallSeed) % 4] : (language === 'vi' ? ["Vàng", "Bạc", "Đỏ", "Trắng"][(overallSeed) % 4] : (language === 'th' ? ["ทอง", "เงิน", "แดง", "ขาว"][(overallSeed) % 4] : (isKo ? ["금색", "은색", "빨강", "하양"][(overallSeed) % 4] : ["Gold", "Silver", "Red", "White"][(overallSeed) % 4]))))))))) },
          { type: language === 'ja' ? "ラッキータイム" : (language === 'zh' ? "幸运时间" : (language === 'es' ? "Tiempo de suerte" : (language === 'fr' ? "Heure chanceuse" : (language === 'de' ? "Glückszeit" : (language === 'pt' ? "Hora da Sorte" : (language === 'hi' ? "भाग्यशाली समय" : (language === 'th' ? "เวลาโชค" : (isKo ? "시간" : "Time")))))))), value: language === 'ja' ? ["早朝", "午後"][(overallSeed) % 2] : (language === 'zh' ? ["早上", "下午"][(overallSeed) % 2] : (language === 'es' ? ["Mañana", "Tarde"][(overallSeed) % 2] : (language === 'fr' ? ["Matin", "Après-midi"][(overallSeed) % 2] : (language === 'de' ? ["Morgen", "Nachmittag"][(overallSeed) % 2] : (language === 'pt' ? ["Manhã", "Tarde"][(overallSeed) % 2] : (language === 'hi' ? ["सुबह", "दोपहर"][(overallSeed) % 2] : (language === 'vi' ? ["Sáng", "Chiều"][(overallSeed) % 2] : (language === 'th' ? ["เช้า", "บ่าย"][(overallSeed) % 2] : (isKo ? ["아침", "오후"][(overallSeed) % 2] : ["Morning", "Afternoon"][(overallSeed) % 2])))))))) }
        ]
      },
      {
        label: wealthLabel,
        emoji: "💰",
        score: 5 + ((wealthSeed + todayDate) % 6),
        interpretation: getDailyInterpretation("wealth", wealthSeed, language),
        luckyElements: [
          { type: language === 'ja' ? "ラッキーカラー" : (language === 'zh' ? "幸运色" : (language === 'es' ? "Color de suerte" : (language === 'fr' ? "Couleur chanceuse" : (language === 'de' ? "Glücksfarbe" : (language === 'pt' ? "Cor da Sorte" : (language === 'hi' ? "भाग्यशाली रंग" : (language === 'vi' ? "Màu Sắc" : (isKo ? "색상" : "Color")))))))), value: language === 'ja' ? ["緑", "黄色", "紫"][(wealthSeed) % 3] : (language === 'zh' ? ["绿色", "黄色", "紫色"][(wealthSeed) % 3] : (language === 'es' ? ["Verde", "Amarillo", "Púrpura"][(wealthSeed) % 3] : (language === 'fr' ? ["Vert", "Jaune", "Violet"][(wealthSeed) % 3] : (language === 'de' ? ["Grün", "Gelb", "Violett"][(wealthSeed) % 3] : (language === 'pt' ? ["Verde", "Amarelo", "Roxo"][(wealthSeed) % 3] : (language === 'hi' ? ["हरा", "पीला", "बैंगनी"][(wealthSeed) % 3] : (language === 'vi' ? ["Xanh lá", "Vàng", "Tím"][(wealthSeed) % 3] : (isKo ? ["초록", "노랑", "보라"][(wealthSeed) % 3] : ["Green", "Yellow", "Purple"][(wealthSeed) % 3])))))))) },
          { type: language === 'ja' ? "ラッキー方向" : (language === 'zh' ? "幸运方向" : (language === 'es' ? "Dirección de suerte" : (language === 'fr' ? "Direction chanceuse" : (language === 'de' ? "Glücksrichtung" : (language === 'pt' ? "Direção da Sorte" : (language === 'hi' ? "भाग्यशाली दिशा" : (language === 'vi' ? "Hướng" : (language === 'th' ? "ทิศโชค" : (isKo ? "방향" : "Direction"))))))))), value: language === 'ja' ? ["東", "西", "南", "北"][(wealthSeed) % 4] : (language === 'zh' ? ["东方", "西方", "南方", "北方"][(wealthSeed) % 4] : (language === 'es' ? ["Este", "Oeste", "Sur", "Norte"][(wealthSeed) % 4] : (language === 'fr' ? ["Est", "Ouest", "Sud", "Nord"][(wealthSeed) % 4] : (language === 'de' ? ["Osten", "Westen", "Süden", "Norden"][(wealthSeed) % 4] : (language === 'pt' ? ["Leste", "Oeste", "Sul", "Norte"][(wealthSeed) % 4] : (language === 'hi' ? ["पूर्व", "पश्चिम", "दक्षिण", "उत्तर"][(wealthSeed) % 4] : (language === 'vi' ? ["Đông", "Tây", "Nam", "Bắc"][(wealthSeed) % 4] : (language === 'th' ? ["ทิศตะวันออก", "ทิศตะวันตก", "ทิศใต้", "ทิศเหนือ"][(wealthSeed) % 4] : (isKo ? ["동쪽", "서쪽", "남쪽", "북쪽"][(wealthSeed) % 4] : ["East", "West", "South", "North"][(wealthSeed) % 4])))))))) }
        ]
      },
      {
        label: loveLabel,
        emoji: "💕",
        score: 5 + ((loveSeed + todayDate) % 6),
        interpretation: getDailyInterpretation("love", loveSeed, language),
        luckyElements: [
          { type: language === 'ja' ? "ラッキーカラー" : (language === 'zh' ? "幸运色" : (language === 'es' ? "Color de suerte" : (language === 'fr' ? "Couleur chanceuse" : (language === 'de' ? "Glücksfarbe" : (language === 'pt' ? "Cor da Sorte" : (language === 'hi' ? "भाग्यशाली रंग" : (isKo ? "색상" : "Color"))))))), value: language === 'ja' ? ["ピンク", "赤", "オレンジ"][(loveSeed) % 3] : (language === 'zh' ? ["粉红色", "红色", "橙色"][(loveSeed) % 3] : (language === 'es' ? ["Rosa", "Rojo", "Naranja"][(loveSeed) % 3] : (language === 'fr' ? ["Rose", "Rouge", "Orange"][(loveSeed) % 3] : (language === 'de' ? ["Rosa", "Rot", "Orange"][(loveSeed) % 3] : (language === 'pt' ? ["Rosa", "Vermelho", "Laranja"][(loveSeed) % 3] : (language === 'hi' ? ["गुलाबी", "लाल", "नारंगी"][(loveSeed) % 3] : (isKo ? ["분홍", "빨강", "주황"][(loveSeed) % 3] : ["Pink", "Red", "Orange"][(loveSeed) % 3]))))))) },
          { type: language === 'ja' ? "ラッキー活動" : (language === 'zh' ? "幸运活动" : (language === 'es' ? "Actividad de suerte" : (language === 'fr' ? "Activité chanceuse" : (language === 'de' ? "Glückstätigkeit" : (language === 'pt' ? "Atividade da Sorte" : (language === 'hi' ? "भाग्यशाली गतिविधि" : (language === 'vi' ? "Hoạt Động" : (isKo ? "활동" : "Activity")))))))), value: language === 'ja' ? ["散歩", "会話", "夜食", "集まり"][(loveSeed) % 4] : (language === 'zh' ? ["散步", "谈话", "晚餐", "聚会"][(loveSeed) % 4] : (language === 'es' ? ["Paseo", "Conversación", "Cena", "Reunión"][(loveSeed) % 4] : (language === 'fr' ? ["Promenade", "Conversation", "Dîner", "Réunion"][(loveSeed) % 4] : (language === 'de' ? ["Spaziergang", "Gespräch", "Abendessen", "Treffen"][(loveSeed) % 4] : (language === 'pt' ? ["Passeio", "Conversa", "Jantar", "Encontro"][(loveSeed) % 4] : (language === 'hi' ? ["टहलना", "बातचीत", "रात का भोजन", "इकट्ठा होना"][(loveSeed) % 4] : (language === 'vi' ? ["Đi Bộ", "Hội Thoại", "Ăn Tối", "Tụ Họp"][(loveSeed) % 4] : (isKo ? ["산책", "대화", "야식", "모임"][(loveSeed) % 4] : ["Walk", "Talk", "Dinner", "Gathering"][(loveSeed) % 4])))))))) }
        ]
      },
      {
        label: healthLabel,
        emoji: "❤️",
        score: 5 + ((healthSeed + todayDate) % 6),
        interpretation: getDailyInterpretation("health", healthSeed, language),
        luckyElements: [
          { type: language === 'ja' ? "ラッキーカラー" : (language === 'zh' ? "幸运色" : (language === 'es' ? "Color de suerte" : (language === 'fr' ? "Couleur chanceuse" : (language === 'de' ? "Glücksfarbe" : (language === 'pt' ? "Cor da Sorte" : (language === 'hi' ? "भाग्यशाली रंग" : (language === 'vi' ? "Màu Sắc" : (isKo ? "色상" : "Color")))))))), value: language === 'ja' ? ["青", "ターコイズ", "緑"][(healthSeed) % 3] : (language === 'zh' ? ["蓝色", "青绿色", "绿色"][(healthSeed) % 3] : (language === 'es' ? ["Azul", "Turquesa", "Verde"][(healthSeed) % 3] : (language === 'fr' ? ["Bleu", "Turquoise", "Vert"][(healthSeed) % 3] : (language === 'de' ? ["Blau", "Türkis", "Grün"][(healthSeed) % 3] : (language === 'pt' ? ["Azul", "Turquesa", "Verde"][(healthSeed) % 3] : (language === 'hi' ? ["नीला", "फ़िरोज़ी", "हरा"][(healthSeed) % 3] : (language === 'vi' ? ["Xanh dương", "Lam", "Xanh lá"][(healthSeed) % 3] : (isKo ? ["파랑", "청록", "초록"][(healthSeed) % 3] : ["Blue", "Turquoise", "Green"][(healthSeed) % 3])))))))) },
          { type: language === 'ja' ? "ラッキータイム" : (language === 'zh' ? "幸运时间" : (language === 'es' ? "Tiempo de suerte" : (language === 'fr' ? "Heure chanceuse" : (language === 'de' ? "Glückszeit" : (language === 'pt' ? "Hora da Sorte" : (language === 'hi' ? "भाग्यशाली समय" : (isKo ? "시간" : "Time"))))))), value: language === 'ja' ? ["早朝", "午後", "夕方", "夜"][(healthSeed) % 4] : (language === 'zh' ? ["早上", "下午", "傍晚", "夜间"][(healthSeed) % 4] : (language === 'es' ? ["Mañana", "Tarde", "Atardecer", "Noche"][(healthSeed) % 4] : (language === 'fr' ? ["Matin", "Après-midi", "Soirée", "Nuit"][(healthSeed) % 4] : (language === 'de' ? ["Morgen", "Nachmittag", "Abend", "Nacht"][(healthSeed) % 4] : (language === 'pt' ? ["Manhã", "Tarde", "Noite", "Madrugada"][(healthSeed) % 4] : (language === 'hi' ? ["सुबह", "दोपहर", "शाम", "रात"][(healthSeed) % 4] : (isKo ? ["아침", "오후", "저녁", "밤"][(healthSeed) % 4] : ["Morning", "Afternoon", "Evening", "Night"][(healthSeed) % 4]))))))) }
        ]
      },
      {
        label: businessLabel,
        emoji: "💼",
        score: 5 + ((businessSeed + todayDate) % 6),
        interpretation: getDailyInterpretation("business", businessSeed, language),
        luckyElements: [
          { type: language === 'ja' ? "ラッキーカラー" : (language === 'zh' ? "幸运色" : (language === 'es' ? "Color de suerte" : (language === 'fr' ? "Couleur chanceuse" : (language === 'de' ? "Glücksfarbe" : (language === 'pt' ? "Cor da Sorte" : (language === 'hi' ? "भाग्यशाली रंग" : (language === 'vi' ? "Màu Sắc" : (isKo ? "색상" : "Color")))))))), value: language === 'ja' ? ["紺", "黒", "灰色"][(businessSeed) % 3] : (language === 'zh' ? ["深蓝色", "黑色", "灰色"][(businessSeed) % 3] : (language === 'es' ? ["Azul oscuro", "Negro", "Gris"][(businessSeed) % 3] : (language === 'fr' ? ["Bleu marine", "Noir", "Gris"][(businessSeed) % 3] : (language === 'de' ? ["Marineblau", "Schwarz", "Grau"][(businessSeed) % 3] : (language === 'pt' ? ["Azul Marinho", "Preto", "Cinza"][(businessSeed) % 3] : (language === 'hi' ? ["नेवी नीला", "काला", "ग्रे"][(businessSeed) % 3] : (language === 'vi' ? ["Xanh tím", "Đen", "Xám"][(businessSeed) % 3] : (isKo ? ["남색", "검정", "회색"][(businessSeed) % 3] : ["Navy", "Black", "Gray"][(businessSeed) % 3])))))))) },
          { type: language === 'ja' ? "ラッキー方向" : (language === 'zh' ? "幸运方向" : (language === 'es' ? "Dirección de suerte" : (language === 'fr' ? "Direction chanceuse" : (language === 'de' ? "Glücksrichtung" : (language === 'pt' ? "Direção da Sorte" : (language === 'hi' ? "भाग्यशाली दिशा" : (language === 'th' ? "ทิศโชค" : (isKo ? "방향" : "Direction")))))))), value: language === 'ja' ? ["東", "西", "南"][(businessSeed) % 3] : (language === 'zh' ? ["东方", "西方", "南方"][(businessSeed) % 3] : (language === 'es' ? ["Este", "Oeste", "Sur"][(businessSeed) % 3] : (language === 'fr' ? ["Est", "Ouest", "Sud"][(businessSeed) % 3] : (language === 'de' ? ["Osten", "Westen", "Süden"][(businessSeed) % 3] : (language === 'pt' ? ["Leste", "Oeste", "Sul"][(businessSeed) % 3] : (language === 'hi' ? ["पूर्व", "पश्चिम", "दक्षिण"][(businessSeed) % 3] : (language === 'vi' ? ["Đông", "Tây", "Nam"][(businessSeed) % 3] : (language === 'th' ? ["ทิศตะวันออก", "ทิศตะวันตก", "ทิศใต้"][(businessSeed) % 3] : (isKo ? ["동쪽", "서쪽", "남쪽"][(businessSeed) % 3] : ["East", "West", "South"][(businessSeed) % 3]))))))) }
        ]
      },
      {
        label: interpersonalLabel,
        emoji: "👥",
        score: 5 + ((interpersonalSeed + todayDate) % 6),
        interpretation: getDailyInterpretation("interpersonal", interpersonalSeed, language),
        luckyElements: [
          { type: language === 'ja' ? "ラッキーカラー" : (language === 'zh' ? "幸运色" : (language === 'es' ? "Color de suerte" : (language === 'fr' ? "Couleur chanceuse" : (language === 'de' ? "Glücksfarbe" : (language === 'pt' ? "Cor da Sorte" : (language === 'hi' ? "भाग्यशाली रंग" : (language === 'vi' ? "Màu Sắc" : (isKo ? "색상" : "Color")))))))), value: language === 'ja' ? ["緑", "白", "ピンク"][(interpersonalSeed) % 3] : (language === 'zh' ? ["绿色", "白色", "粉红色"][(interpersonalSeed) % 3] : (language === 'es' ? ["Verde", "Blanco", "Rosa"][(interpersonalSeed) % 3] : (language === 'fr' ? ["Vert", "Blanc", "Rose"][(interpersonalSeed) % 3] : (language === 'de' ? ["Grün", "Weiß", "Rosa"][(interpersonalSeed) % 3] : (language === 'pt' ? ["Verde", "Branco", "Rosa"][(interpersonalSeed) % 3] : (language === 'hi' ? ["हरा", "सफ़ेद", "गुलाबी"][(interpersonalSeed) % 3] : (language === 'vi' ? ["Xanh lá", "Trắng", "Hồng"][(interpersonalSeed) % 3] : (isKo ? ["초록", "흰색", "분홍"][(interpersonalSeed) % 3] : ["Green", "White", "Pink"][(interpersonalSeed) % 3])))))))) },
          { type: language === 'ja' ? "ラッキー活動" : (language === 'zh' ? "幸运活动" : (language === 'es' ? "Actividad de suerte" : (language === 'fr' ? "Activité chanceuse" : (language === 'de' ? "Glückstätigkeit" : (language === 'pt' ? "Atividade da Sorte" : (language === 'hi' ? "भाग्यशाली गतिविधि" : (isKo ? "활동" : "Activity"))))))), value: language === 'ja' ? ["会議", "会話", "集まり", "協力"][(interpersonalSeed) % 4] : (language === 'zh' ? ["会议", "谈话", "聚会", "合作"][(interpersonalSeed) % 4] : (language === 'es' ? ["Reunión", "Conversación", "Reunión", "Cooperación"][(interpersonalSeed) % 4] : (language === 'fr' ? ["Réunion", "Conversation", "Rassemblement", "Coopération"][(interpersonalSeed) % 4] : (language === 'de' ? ["Besprechung", "Gespräch", "Versammlung", "Zusammenarbeit"][(interpersonalSeed) % 4] : (language === 'pt' ? ["Reunião", "Conversa", "Encontro", "Cooperação"][(interpersonalSeed) % 4] : (language === 'hi' ? ["बैठक", "बातचीत", "इकट्ठा होना", "सहयोग"][(interpersonalSeed) % 4] : (isKo ? ["회의", "대화", "모임", "협력"][(interpersonalSeed) % 4] : ["Meeting", "Talk", "Gathering", "Cooperation"][(interpersonalSeed) % 4]))))))) }
        ]
      }
    ];
  };

  const fortuneCards = showResult && isFormValid ? generateFortuneCards() : [];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-orange-100 p-6 mb-8 card-hover">
      <h3 className="text-lg font-bold text-orange-900 mb-1 truncate whitespace-nowrap">
        📅 {getTranslation(language, "tabs.daily")}
      </h3>
      <p className="text-gray-600 text-xs line-clamp-2 mb-6">
        {getTranslation(language, "daily.description")}
      </p>

      {!showResult ? (
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-4 space-y-4 border border-orange-100">
          {/* Profile Display or Manual Input Toggle */}
          {selectedProfile && !manualInput ? (
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-3 border border-orange-100">
                <p className="text-xs text-gray-600 mb-2">{isKo ? "선택된 프로필" : isJa ? "選択したプロフィール" : (language === 'zh' ? "选择的档案" : (language === 'es' ? "Perfil Seleccionado" : (language === 'fr' ? "Profil Sélectionné" : (language === 'de' ? "Ausgewähltes Profil" : (language === 'pt' ? "Perfil Selecionado" : (language === 'hi' ? "चयनित प्रोफ़ाइल" : (language === 'vi' ? "Hồ Sơ Được Chọn" : (language === 'th' ? "โปรไฟล์ที่เลือก" : "Selected Profile"))))))))}</p>
                <p className="text-xs font-semibold text-orange-700">{selectedProfile.name}</p>
                <p className="text-xs text-gray-600 mt-1">
                  {(() => {
                    const dateStr = selectedProfile.date;
                    const isLunar = dateStr.includes("(음력)") || dateStr.includes("(旧暦)") || dateStr.includes("(农历)") || dateStr.includes("(Lunar)");
                    const cleanDate = dateStr.replace(" (음력)", "").replace(" (旧暦)", "").replace(" (农历)", "").replace(" (Lunar)", "").trim();
                    const lunarLabel = isLunar ? (
                      isKo ? " (음력)" : isJa ? " (旧暦)" : (language === 'zh' ? " (农历)" : (language === 'es' ? " (Lunar)" : (language === 'fr' ? " (Lunaire)" : (language === 'de' ? " (Lunar)" : (language === 'pt' ? " (Lunar)" : (language === 'hi' ? " (चांद्र)" : " (Lunar)"))))))
                    ) : "";
                    return `${cleanDate}${lunarLabel}`;
                  })()}
                </p>
              </div>
              <Button
                onClick={() => setManualInput(true)}
                variant="outline"
                size="sm"
                className="w-full text-xs h-8 rounded-lg border-orange-200 text-orange-700 hover:bg-orange-50"
              >
                {isKo ? "직접 입력으로 변경" : isJa ? "手動入力" : (language === 'zh' ? "手动输入" : (language === 'es' ? "Ingresar manualmente" : (language === 'fr' ? "Saisir manuellement" : (language === 'de' ? "Manuell eingeben" : (language === 'pt' ? "Digite Manualmente" : (language === 'hi' ? "मैनुअली दर्ज करें" : (language === 'vi' ? "Nhập Thủ Công" : (language === 'th' ? "กรอกข้อมูลเอง" : "Enter Manually")))))))}              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {selectedProfile && (
                <Button
                  onClick={() => setManualInput(false)}
                  variant="outline"
                  size="sm"
                  className="w-full text-xs h-8 rounded-lg border-orange-200 text-orange-700 hover:bg-orange-50"
                >
                  {isKo ? "프로필 선택으로 변경" : isJa ? "プロフィール選択" : (language === 'zh' ? "选择档案" : (language === 'es' ? "Elegir perfil" : (language === 'fr' ? "Choisir un profil" : (language === 'de' ? "Profil wählen" : (language === 'pt' ? "Escolher Perfil" : (language === 'hi' ? "प्रोफ़ाइल चुनें" : (language === 'vi' ? "Chọn Hồ Sơ" : "Choose Profile")))))))}                </Button>
              )}

              {/* Calendar Type */}
              <div className="flex gap-2">
                <Button
                  variant={calendarType === "solar" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCalendarType("solar")}
                  className={`flex-1 rounded-lg text-xs h-8 transition-smooth font-medium ${
                    calendarType === "solar"
                      ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white"
                      : "bg-white/70 hover:bg-white"
                  }`}
                >
                  {isKo ? "양력" : isJa ? "太陽暦" : (language === 'zh' ? "阳历" : (language === 'es' ? "Solar" : (language === 'fr' ? "Solaire" : (language === 'de' ? "Solar" : (language === 'pt' ? "Solar" : (language === 'hi' ? "सौर" : "Solar"))))))}                </Button>
                <Button
                  variant={calendarType === "lunar" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCalendarType("lunar")}
                  className={`flex-1 rounded-lg text-xs h-8 transition-smooth font-medium ${
                    calendarType === "lunar"
                      ? "bg-gradient-to-r from-orange-500 to-yellow-500 text-white"
                      : "bg-white/70 hover:bg-white"
                  }`}
                >
                  {isKo ? "음력" : isJa ? "旧暦" : (language === 'zh' ? "阴历" : (language === 'es' ? "Lunar" : (language === 'fr' ? "Lunaire" : (language === 'de' ? "Mondkalender" : (language === 'pt' ? "Lunar" : (language === 'hi' ? "चंद्र तिथि" : "Lunar"))))))}                </Button>
              </div>

              {/* Date Selection */}
              <div>
                <label className="text-xs font-semibold text-orange-800 block mb-2">
                  {isKo ? "생년월일" : isJa ? "生年月日" : (language === 'zh' ? "出生日期" : (language === 'es' ? "Fecha de nacimiento" : (language === 'fr' ? "Date de naissance" : (language === 'de' ? "Geburtsdatum" : (language === 'pt' ? "Data de Nascimento" : (language === 'hi' ? "जन्म तिथि" : "Birth Date"))))))}
                <div className="grid grid-cols-3 gap-2">
                  <Select value={initialYear} onValueChange={setInitialYear}>
                    <SelectTrigger className="text-xs h-8">
                                            <SelectValue placeholder={isKo ? "년" : isJa ? "年" : (language === 'zh' ? "年" : (language === 'es' ? "Año" : (language === 'fr' ? "Année" : (language === 'de' ? "Jahr" : (language === 'pt' ? "Ano" : (language === 'hi' ? "वर्ष" : "Year"))))))} />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((y) => (
                        <SelectItem key={y} value={String(y)}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={initialMonth} onValueChange={setInitialMonth}>
                    <SelectTrigger className="text-xs h-8">
                                            <SelectValue placeholder={isKo ? "월" : isJa ? "月" : (language === 'zh' ? "月" : (language === 'es' ? "Mes" : (language === 'fr' ? "Mois" : (language === 'de' ? "Monat" : (language === 'pt' ? "Mês" : (language === 'hi' ? "महीना" : "Month"))))))} />
                    </SelectTrigger>
                    <SelectContent>
                      {months.map((m) => (
                        <SelectItem key={m} value={String(m).padStart(2, "0")}>
                          {String(m).padStart(2, "0")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={initialDay} onValueChange={setInitialDay}>
                    <SelectTrigger className="text-xs h-8">
                                            <SelectValue placeholder={isKo ? "일" : isJa ? "日" : (language === 'zh' ? "日" : (language === 'es' ? "Día" : (language === 'fr' ? "Jour" : (language === 'de' ? "Tag" : (language === 'pt' ? "Dia" : (language === 'hi' ? "दिन" : "Day"))))))}
 />
                    </SelectTrigger>
                    <SelectContent>
                      {days.map((d) => (
                        <SelectItem key={d} value={String(d).padStart(2, "0")}>
                          {String(d).padStart(2, "0")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* Result Button */}
          <Button
            onClick={() => {
              if (onExecute && !onExecute()) {
                return; // 포인트 부족시 진행 안함
              }
              setShowResult(true);
            }}
            className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-xl hover:from-orange-600 hover:to-yellow-600 text-sm h-10 transition-smooth active:scale-97 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!isFormValid}
            size="lg"
          >
                {isKo ? "운세 보기" : isJa ? "運勢を見る" : (language === 'zh' ? "查看运势" : (language === 'es' ? "Ver Fortuna" : (language === 'fr' ? "Voir la fortune" : (language === 'de' ? "Schicksal ansehen" : (language === 'pt' ? "Ver Fortuna" : (language === 'hi' ? "भाग्य देखें" : (language === 'vi' ? "Xem Vận Mệnh" : (language === 'th' ? "ดูดวง" : "View Fortune")))))))}          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Header with Date */}
          <div className="bg-gradient-to-r from-orange-500 to-yellow-500 rounded-xl p-4 text-white">
            <p className="text-sm font-semibold mb-1">{isKo ? "오늘의 운세" : isJa ? "今日の運勢" : (language === 'zh' ? "今日运势" : (language === 'es' ? "Fortuna de hoy" : (language === 'fr' ? "Fortune d'aujourd'hui" : (language === 'de' ? "Heutiges Schicksal" : (language === 'pt' ? "Fortuna de Hoje" : (language === 'hi' ? "आज का भाग्य" : (language === 'vi' ? "Vận Mệnh Hôm Nay" : (language === 'th' ? "ดวงรายวัน" : "Daily Fortune"))))))))}</p>
            <p className="text-xs opacity-90">
              {isEn
                ? (() => {
                    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                    const monthIdx = parseInt(initialMonth) - 1;
                    const calendarLabel = calendarType === "lunar" ? "Lunar" : "Solar";
                    return `${monthNames[monthIdx]} ${String(initialDay).padStart(2, "0")}, ${initialYear} (${calendarLabel})`;
                  })()
                : isJa
                  ? (() => {
                      const calendarLabel = calendarType === "lunar" ? "旧暦" : "新暦";
                      return `${initialYear}年 ${initialMonth}月 ${initialDay}日 (${calendarLabel})`;
                    })()
                : isKo
                  ? `${initialYear}년 ${initialMonth}월 ${initialDay}일 (${calendarType === "lunar" ? "음력" : "양력"})`
                  : language === 'zh'
                  ? (() => {
                      const calendarLabel = calendarType === "lunar" ? "农历" : "公历";
                      return `${initialYear}-${initialMonth}-${initialDay} (${calendarLabel})`;
                    })()
                  : language === 'es'
                  ? (() => {
                      const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
                      const monthIdx = parseInt(initialMonth) - 1;
                      const calendarLabel = calendarType === "lunar" ? "Lunar" : "Solar";
                      return `${monthNames[monthIdx]} ${String(initialDay).padStart(2, "0")}, ${initialYear} (${calendarLabel})`;
                    })()
                  : language === 'fr'
                  ? (() => {
                      const monthNames = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
                      const monthIdx = parseInt(initialMonth) - 1;
                      const calendarLabel = calendarType === "lunar" ? "Lunaire" : "Solaire";
                      return `${String(initialDay).padStart(2, "0")} ${monthNames[monthIdx]} ${initialYear} (${calendarLabel})`;
                    })()
                  : language === 'de'
                  ? (() => {
                      const monthNames = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
                      const monthIdx = parseInt(initialMonth) - 1;
                      const calendarLabel = calendarType === "lunar" ? "Monddatum" : "Sonnendatum";
                      return `${String(initialDay).padStart(2, "0")}. ${monthNames[monthIdx]} ${initialYear} (${calendarLabel})`;
                    })()
                  : language === 'pt'
                  ? (() => {
                      const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
                      const monthIdx = parseInt(initialMonth) - 1;
                      const calendarLabel = calendarType === "lunar" ? "Lunar" : "Solar";
                      return `${String(initialDay).padStart(2, "0")} de ${monthNames[monthIdx]} de ${initialYear} (${calendarLabel})`;
                    })()
                  : language === 'hi'
                  ? (() => {
                      const monthNames = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
                      const monthIdx = parseInt(initialMonth) - 1;
                      const calendarLabel = calendarType === "lunar" ? "चंद्र तिथि" : "सौर तिथि";
                      return `${String(initialDay).padStart(2, "0")} ${monthNames[monthIdx]} ${initialYear} (${calendarLabel})`;
                    })()
                  : `${initialYear}-${initialMonth}-${initialDay} (${calendarType === "lunar" ? "Lunar" : "Solar"})`
              }
            </p>
            {selectedProfile && (
              <p className="text-xs opacity-90 mt-1">{selectedProfile.name}</p>
            )}
          </div>

          {/* Fortune Cards List */}
          <div className="space-y-3">
            {fortuneCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-orange-50 rounded-lg p-3 hover:shadow-md transition-shadow"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                    <span className="text-lg">{card.emoji}</span>
                    <p className="text-xs font-semibold text-orange-900">{card.label}</p>
                  </div>
                </div>

                {/* Score */}
                <div className="mb-2">
                  <p className="text-2xl font-bold text-orange-600">
                    {card.score}/10
                  </p>
                </div>

                {/* Interpretation */}
                <p className="text-xs text-gray-700 leading-relaxed mb-3">
                  {isTh ? translateEnglishToThai(card.interpretation) : card.interpretation}
                </p>

                {/* Lucky Elements */}
                <div className="space-y-1 pt-2">
                  {card.luckyElements.map((elem, elemIdx) => (
                    <p key={elemIdx} className="text-xs text-orange-600">
                      <span className="font-semibold">{isTh ? translateEnglishToThai(elem.type) : elem.type}:</span> {isTh ? translateEnglishToThai(elem.value) : elem.value}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
