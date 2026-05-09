"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";

type TarotCard = {
  id: string;
  meaningKey: string;
  image?: string;
};

const getCardMeaningByLanguage = (
  meaningKey: string,
  language: "ko" | "en" | "ja" | "zh" | "es" | "fr" | "de" | "pt" | "ru" | "ar" | "hi" | "vi" | "th" | "id"
): string => {
  const meanings: Record<string, Record<string, string>> = {
    ko: {
      fool: "새로운 시작의 기운이 강합니다. 현재 당신은 변화에 대한 기대와 불안을 동시에 느끼고 있습니다. 앞으로 새로운 기회가 나타날 가능성이 높습니다. 두려움보다 도전을 선택하는 것이 중요합니다.",
      magician: "당신의 숨겨진 능력이 깨어나고 있습니다. 지금은 자신의 재능과 기술을 충분히 발휘할 수 있는 시기입니다. 주변에 새로운 기회와 가능성들이 열려 있습니다. 자신감을 가지고 적극적으로 행동하면 성공을 거두게 될 것입니다.",
      highPriestess: "직관의 목소리에 귀 기울이는 것이 필요합니다. 현재 당신의 내면에는 많은 지혜와 통찰력이 있습니다. 표면적인 것보다 더 깊은 의미를 찾아야 합니다. 명상과 자기성찰을 통해 답을 찾을 수 있을 것입니다.",
      empress: "창의성과 풍요로움의 에너지가 가득합니다. 현재 당신의 아이디어와 프로젝트가 열매를 맺기 시작합니다. 주변 사람들과의 관계가 더욱 깊어지고 긍정적인 결과가 나타날 시기입니다. 이 기회를 소중히 여기고 자신을 표현하는 것이 좋습니다.",
      emperor: "리더십과 자신감이 요구되는 시기입니다. 현재 당신은 상황을 통제할 수 있는 위치에 있습니다. 결정력 있는 행동과 책임감 있는 태도가 필요합니다. 주도적으로 나아가면 큰 성과를 이룰 수 있을 것입니다.",
      sun: "밝은 에너지와 행복이 찾아오고 있습니다. 현재 당신의 삶에는 명확한 방향이 나타나고 있습니다. 어두웠던 부분들이 해결되고 새로운 희망이 솟아오릅니다. 이 긍정적인 시기를 즐기고 감사하며 나아가세요.",
      moon: "감정과 직관의 영역이 중요해지는 시기입니다. 현재 당신의 마음 속에는 많은 일들이 일어나고 있습니다. 겉으로 보이는 것 이상의 깊은 무언가가 작동 중입니다. 자신의 감정을 존중하고 명확한 인식을 가지려는 노력이 필요합니다.",
      star: "희망과 영감이 당신을 비추고 있습니다. 현재 당신의 꿈은 현실에 가까워지고 있습니다. 앞으로 나아갈 방향이 명확하게 보입니다. 믿음을 가지고 꾸준히 진행하면 당신의 바람이 이루어질 것입니다.",
      death: "변화와 재생의 시간이 도래했습니다. 현재 당신의 삶에서 낡은 것들이 떠나가고 있습니다. 이것은 끝이 아니라 새로운 시작의 신호입니다. 변화를 받아들이고 새로운 가능성을 향해 나아가세요.",
      tower: "급격한 변화와 전환이 일어나고 있습니다. 현재 당신이 알고 있던 기초가 흔들리고 있을 수 있습니다. 이 혼란 속에서 새로운 진실과 자각이 나타날 것입니다. 변화를 두려워하지 말고 그 속에서 배우고 성장하세요.",
    },
    en: {
      fool: "Strong energy of new beginnings. You are currently feeling both anticipation and anxiety about change. There is a high possibility of new opportunities appearing. It is important to choose challenge over fear.",
      magician: "Your hidden abilities are awakening. This is a time when you can fully utilize your talents and skills. New opportunities and possibilities surround you. With confidence and active action, you will achieve success.",
      highPriestess: "It is necessary to listen to the voice of intuition. Your inner self possesses great wisdom and insight. You need to seek deeper meaning beyond the surface. Through meditation and self-reflection, you will find answers.",
      empress: "Creative and abundant energy fills you. Your ideas and projects are beginning to bear fruit. Relationships with others will deepen and positive results will appear. Cherish this opportunity and express yourself.",
      emperor: "Leadership and confidence are required now. You are in a position to control the situation. Decisive action and responsible attitude are necessary. With proactive movement, you will achieve great results.",
      sun: "Bright energy and happiness are approaching. Your life now has a clear direction. The dark parts are being resolved and new hope is emerging. Enjoy this positive time with gratitude and move forward.",
      moon: "The realm of emotion and intuition becomes important. Much is happening in your heart. Something deeper than what appears is operating. Respect your emotions and make efforts to gain clear awareness.",
      star: "Hope and inspiration are shining upon you. Your dreams are now closer to reality. The direction to move forward is becoming clear. With faith and consistent effort, your wishes will come true.",
      death: "A time of change and rebirth has arrived. Old things in your life are fading away. This is not an end but a signal of new beginning. Accept the change and move toward new possibilities.",
      tower: "Sudden change and transition are occurring. The foundation you knew may be shaking. New truth and awareness will emerge from this chaos. Do not fear change but learn and grow from it.",
    },
    hi: {
      fool: "नई शुरुआत का समय आ गया है। आप परिवर्तन के लिए तैयार हैं और नई संभावनाओं का स्वागत करने वाले हैं। थोड़ी चिंता और उत्साह दोनों हो सकते हैं, लेकिन यह स्वाभाविक है। अपने साहस पर विश्वास रखें और आगे बढ़ें।",
      magician: "आपकी प्रतिभा और क्षमता जाग रही है। यह आपकी पूरी शक्ति को दिखाने का समय है। आपके पास नई संभावनाएं और अवसर हैं। अपने आत्मविश्वास पर भरोसा करें।",
      highPriestess: "अपने अंतर्ज्ञान को सुनें। आपके भीतर गहरी समझ और ज्ञान है। सतह से परे देखने की कोशिश करें। शांति से सुनें, उत्तर स्वयं आएगा।",
      empress: "रचनात्मकता और समृद्धि का समय। आपके विचार और योजनाएं फल दे रही हैं। रिश्ते गहरे हो रहे हैं। अपनी ऊर्जा को जीवन में बहने दें।",
      emperor: "नेतृत्व और शक्ति का समय। आप परिस्थिति को नियंत्रित कर सकते हैं। दृढ़ निर्णय लें और जिम्मेदारी से आगे बढ़ें। सफलता आपके हाथों में है।",
      sun: "उजाला और खुशी आपको घेर रहे हैं। आपके जीवन का रास्ता स्पष्ट हो गया है। अंधकार दूर हो रहा है, नई आशा आ रही है। इस सकारात्मक समय का आनंद लें।",
      moon: "भावनाएं और अंतर्ज्ञान महत्वपूर्ण हैं। आपके मन में बहुत कुछ हो रहा है। सतह के नीचे गहरे सच हैं। अपनी भावनाओं को समझने की कोशिश करें।",
      star: "आशा और प्रेरणा आपका मार्ग दिखा रहे हैं। आपका सपना पास है। भविष्य उज्ज्वल दिख रहा है। विश्वास रखें और आगे बढ़ते रहें।",
      death: "एक चक्र समाप्त हो रहा है, नया शुरू होने वाला है। पुरानी चीजें जा रही हैं, लेकिन यह अंत नहीं है। यह नई शुरुआत है। परिवर्तन को अपनाएं।",
      tower: "तेजी से परिवर्तन हो रहा है। पुरानी नींव हिल सकती है, लेकिन नई सच्चाई सामने आएगी। डर न मानकर सीखें और बढ़ें।",
    },
    es: {
      fool: "Fuerte energía de nuevos comienzos. Actualmente sientes tanto anticipación como ansiedad por el cambio. Hay una alta probabilidad de que aparezcan nuevas oportunidades y encuentros. Es importante elegir el desafío sobre el miedo. La época actual no debe dejarse atrapar por la situación actual, sino que se requiere el coraje para dar un paso hacia lo desconocido.",
      magician: "Tus habilidades y talentos ocultos están despertando. Ahora es un momento muy bueno para desarrollar plenamente tu potencial, y tu alrededor está lleno de nuevas oportunidades y posibilidades. Con confianza y acción activa, lograrás un éxito mayor del esperado. Durante este período, es importante tomar el control de la iniciativa y crear la situación directamente.",
      highPriestess: "Necesitas escuchar la voz de la intuición. Actualmente tu interior tiene mucha sabiduría e intuición, pero es posible que no las estés expresando. Debes buscar significado más profundo que lo que parece en la superficie, y a través de la meditación y la autorreflexión, podrás encontrar respuestas verdaderas. En la situación actual, el silencio puede ser más importante que las palabras, y la espera puede ser más importante que la acción.",
      empress: "Una época llena de energía creativa y abundante. Tus ideas y proyectos comienzan a dar fruto, y tus relaciones con las personas que te rodean se profundizan, con una alta probabilidad de que aparezcan resultados positivos. Es bueno apreciar esta oportunidad y expresar libremente tus emociones y creatividad. Ahora es una época de inversión, y dar y compartir voluntariamente traerá una mayor abundancia.",
      emperor: "Es un período importante que requiere liderazgo y confianza. Actualmente estás en una posición para controlar la situación, necesitando acción decidida y actitud responsable. Si avanzas de manera proactiva, lograrás un gran éxito. Sin embargo, debes tener cuidado de no caer en la terquedad y el egocentrismo, y es necesario una actitud que respete las opiniones de otros.",
      sun: "Energía brillante y felicidad vienen hacia ti. Actualmente tu vida está mostrando una dirección clara, y todas las partes oscuras comienzan a resolverse. Es una época en la que emergen nuevas esperanzas y posibilidades, así que disfruta plenamente de esta energía positiva con gratitud y sigue adelante. El éxito y la alegría de este período serán la fuerza para todos los desafíos futuros.",
      moon: "Es una época en la que el reino de las emociones e intuición se vuelve importante. Actualmente muchas cosas están sucediendo en tu corazón, y algo profundo más allá de lo que parece está operando silenciosamente. Es necesario respetar tus emociones y esforzarte por tener una percepción clara, y es importante confiar en la intuición. Si hay una situación poco clara, primero escucha la voz de tu interior.",
      star: "Esperanza e inspiración te brillan intensamente. Actualmente tu sueño está muy cerca de la realidad, y la dirección en la que debes avanzar se ve muy claramente. Si avanzas con fe y consistencia, tu verdadero deseo se realizará. Durante este período, es importante enfocarse en tu visión y objetivos, y no dejarse sacudir por el ruido que te rodea.",
      death: "Ha llegado el momento del cambio y el renacimiento. Actualmente cosas viejas en tu vida se están desvaneciendo, pero esto no es un fin sino una señal de un nuevo comienzo. El proceso de cambio a veces es doloroso, pero algo mejor te espera al otro lado. No rechaces el cambio sino acéptalo, y avanza valientemente hacia nuevas posibilidades.",
      tower: "Cambio abrupto y transformación están ocurriendo. Actualmente la base y la certeza que conocías pueden estar temblando, y este es un proceso inevitable. Dentro de este caos y choque, surgirán nuevas verdades y autoconciencia. No temas el cambio sino aprende y crece dentro de él, y eventualmente te hará más fuerte.",
    },
    ja: {
      fool: "新しい始まりの強いエネルギーがあります。現在、あなたは変化への期待と不安を同時に感じています。今後、新しい機会が現れる可能性が高いです。恐れより挑戦を選ぶことが重要です。",
      magician: "あなたの隠された才能が目覚めています。今は自分の才能とスキルを十分に発揮できる時期です。周りには新しい機会と可能性が満ちています。自信を持ち、積極的に行動すれば成功を収められるでしょう。",
      highPriestess: "直感の声に耳を傾けることが必要です。現在、あなたの内側には多くの知恵と洞察があります。表面的なものより深い意味を求める必要があります。瞑想と自己反省を通じて答えが見つかるでしょう。",
      empress: "創造性と豊かさのエネルギーに満ちています。現在、あなたのアイデアとプロジェクトが実を結び始めています。他の人との関係がより深まり、ポジティブな結果が現れる時期です。この機会を大切にし、自分を表現することが良いでしょう。",
      emperor: "指導力と自信が求められる時期です。現在、あなたは状況をコントロールできる立場にいます。決断力のある行動と責任ある態度が必要です。主体的に進めば、大きな成果を上げられるでしょう。",
      sun: "明るいエネルギーと幸せが近づいています。現在、あなたの人生には明確な方向が現れています。暗かった部分が解決し、新しい希望が湧き出ています。このポジティブな時期を感謝と共に楽しみ、前に進みましょう。",
      moon: "感情と直感の領域が重要になる時期です。現在、あなたの心の中では多くのことが起こっています。見かけ以上の深い何かが働いています。自分の感情を尊重し、明確な認識を持つ努力が必要です。",
      star: "希望と霊感があなたを照らしています。現在、あなたの夢は現実に近づいています。進む方向が明確に見えています。信念を持ち、着実に進めば、あなたの願いが叶うでしょう。",
      death: "変化と再生の時が訪れました。現在、あなたの人生から古いものが消えていっています。これは終わりではなく、新しい始まりの信号です。変化を受け入れ、新しい可能性に向かって進みましょう。",
      tower: "急激な変化と転換が起こっています。現在、あなたが知っていた基盤が揺らいでいる可能性があります。このカオスの中から新しい真実と自覚が現れるでしょう。変化を恐れず、そこから学び、成長しましょう。",
    },
    zh: {
      fool: "新开始的强大能量。你目前同时感受到对变化的期待和焦虑。新机会出现的可能性很高。重要的是选择挑战而不是恐惧。",
      magician: "你隐藏的能力正在觉醒。这是你可以充分发挥自己才能和技能的时期。新的机会和可能性环绕着你。以自信和积极行动,你将取得成功。",
      highPriestess: "需要倾听直觉的声音。你的内在拥有大量的智慧和洞察力。你需要寻求表面之下的更深层含义。通过冥想和自我反省,你会找到答案。",
      empress: "创意和丰富的能量充满了你。你的想法和项目正在开始结果。与他人的关系将加深,积极的结果将出现。珍惜这个机会并表达自己。",
      emperor: "现在需要领导力和自信。你处于可以控制局面的位置。需要果断的行动和负责的态度。主动出击,你将取得重大成果。",
      sun: "明亮的能量和幸福正在靠近。你的生活现在有了清晰的方向。黑暗的部分正在解决,新的希望正在浮现。享受这个积极的时期,心存感恩地前行。",
      moon: "情感和直觉的领域变得重要。你的心中正在发生很多事情。有比表面更深的东西在运作。尊重你的情感,努力获得清晰的认识。",
      star: "希望和灵感照耀着你。你的梦想现在离现实更近了。前进的方向变得清晰。以信念和持续的努力,你的愿望将实现。",
      death: "变化和重生的时刻已经到来。你生活中的旧事物正在消退。这不是结束,而是新开始的信号。接受变化,向新的可能性前进。",
      tower: "突然的变化和转变正在发生。你曾经知道的基础可能在动摇。新的真理和意识将从这种混乱中显现。不要害怕变化,从中学习和成长。",
    },
    es: {
      fool: "Fuerte energía de nuevos comienzos. Actualmente sientes tanto anticipación como ansiedad por el cambio. Hay una alta probabilidad de que aparezcan nuevas oportunidades. Es importante elegir el desafío sobre el miedo.",
      magician: "Tus habilidades ocultas están despertando. Este es un momento en el que puedes utilizar plenamente tus talentos y habilidades. Nuevas oportunidades y posibilidades te rodean. Con confianza y acción activa, lograrás el éxito.",
      highPriestess: "Es necesario escuchar la voz de la intuición. Tu ser interior posee gran sabiduría e intuición. Necesitas buscar un significado más profundo que la superficie. A través de la meditación y la auto-reflexión, encontrarás respuestas.",
      empress: "Energía creativa y abundante te llena. Tus ideas y proyectos están comenzando a dar fruto. Las relaciones con otros se profundizarán y aparecerán resultados positivos. Aprecia esta oportunidad y exprésate.",
      emperor: "Se requiere liderazgo y confianza ahora. Estás en una posición para controlar la situación. Se necesita acción decisiva y actitud responsable. Con movimiento proactivo, lograrás grandes resultados.",
      sun: "Energía brillante y felicidad se acercan. Tu vida ahora tiene una dirección clara. Las partes oscuras se están resolviendo y emerge nueva esperanza. Disfruta este tiempo positivo con gratitud y sigue adelante.",
      moon: "El reino de la emoción e intuición se vuelve importante. Mucho está sucediendo en tu corazón. Algo más profundo de lo que aparece está operando. Respeta tus emociones y esfuérzate por obtener claridad.",
      star: "La esperanza y la inspiración brillan sobre ti. Tus sueños ahora están más cerca de la realidad. La dirección a seguir se está aclarando. Con fe y esfuerzo constante, tus deseos se harán realidad.",
      death: "Ha llegado el momento del cambio y el renacimiento. Las cosas viejas en tu vida se están desvaneciendo. Este no es un final sino una señal de nuevo comienzo. Acepta el cambio y avanza hacia nuevas posibilidades.",
      tower: "Está ocurriendo un cambio y una transición repentinos. Los cimientos que conocías pueden estar temblando. Nuevas verdades y conciencia emergerán de este caos. No temas el cambio sino aprende y crece con él.",
    },
    fr: {
      fool: "Énergie forte de nouveaux commencements. Vous ressentez actuellement à la fois l'anticipation et l'anxiété face au changement. Il y a une forte probabilité que de nouvelles opportunités apparaissent. Il est important de choisir le défi plutôt que la peur.",
      magician: "Vos talents cachés s'éveillent. C'est une période où vous pouvez pleinement utiliser vos talents et compétences. De nouvelles opportunités et possibilités vous entourent. Avec confiance et action active, vous réussirez.",
      highPriestess: "Il est nécessaire d'écouter la voix de l'intuition. Votre moi intérieur possède une grande sagesse et perspicacité. Vous devez chercher un sens plus profond au-delà de la surface. Par la méditation et l'auto-réflexion, vous trouverez des réponses.",
      empress: "L'énergie créative et abondante vous remplit. Vos idées et projets commencent à porter leurs fruits. Les relations avec les autres s'approfondiront et des résultats positifs apparaîtront. Chérissez cette opportunité et exprimez-vous.",
      emperor: "Le leadership et la confiance sont requis maintenant. Vous êtes en position de contrôler la situation. Une action décisive et une attitude responsable sont nécessaires. Avec le mouvement proactif, vous réaliserez de grands résultats.",
      sun: "L'énergie brillante et le bonheur s'approchent. Votre vie a maintenant une direction claire. Les parties obscures se résolvent et un nouvel espoir émerge. Profitez de ce moment positif avec gratitude et avancez.",
      moon: "Le domaine de l'émotion et de l'intuition devient important. Beaucoup de choses se passent dans votre cœur. Quelque chose de plus profond que ce qui apparaît fonctionne. Respectez vos émotions et efforcez-vous d'obtenir une clarté.",
      star: "L'espoir et l'inspiration brillent sur vous. Vos rêves sont maintenant plus proches de la réalité. La direction à suivre devient claire. Avec la foi et l'effort constant, vos souhaits se réaliseront.",
      death: "Le moment du changement et de la renaissance est arrivé. Les vieilles choses de votre vie s'effacent. Ce n'est pas une fin mais un signal d'un nouveau commencement. Acceptez le changement et avancez vers de nouvelles possibilités.",
      tower: "Un changement et une transition soudains se produisent. Les fondations que vous connaissiez peuvent s'ébranler. De nouvelles vérités et une nouvelle conscience émergeront de ce chaos. Ne craignez pas le changement mais apprenez et grandissez avec lui.",
    },
    de: {
      fool: "Starke Energie neuer Anfänge. Sie spüren derzeit sowohl Vorfreude als auch Angst vor Veränderungen. Es besteht eine hohe Wahrscheinlichkeit, dass neue Möglichkeiten entstehen. Es ist wichtig, die Herausforderung der Angst vorzuziehen.",
      magician: "Ihre verborgenen Fähigkeiten erwachen. Dies ist eine Zeit, in der Sie Ihre Talente und Fähigkeiten vollständig nutzen können. Neue Möglichkeiten und Chancen umgeben Sie. Mit Vertrauen und aktivem Handeln werden Sie Erfolg haben.",
      highPriestess: "Es ist notwendig, der Stimme der Intuition zu lauschen. Ihr innerselbst besitzt große Weisheit und Einsicht. Sie müssen eine tiefere Bedeutung jenseits der Oberfläche suchen. Durch Meditation und Selbstreflexion werden Sie Antworten finden.",
      empress: "Kreative und reichliche Energie erfüllt Sie. Ihre Ideen und Projekte tragen Früchte. Beziehungen zu anderen werden sich vertiefen und positive Ergebnisse erscheinen. Schätzen Sie diese Gelegenheit und drücken Sie sich aus.",
      emperor: "Führung und Selbstvertrauen sind jetzt erforderlich. Sie befinden sich in einer Position, die Situation zu kontrollieren. Entschiedenes Handeln und verantwortungsvolle Haltung sind notwendig. Mit proaktiver Bewegung werden Sie große Ergebnisse erzielen.",
      sun: "Helle Energie und Glück nähern sich. Ihr Leben hat nun eine klare Richtung. Die dunklen Teile werden gelöst und neue Hoffnung entsteht. Genießen Sie diese positive Zeit dankbar und gehen Sie voran.",
      moon: "Der Bereich von Emotion und Intuition wird wichtig. Vieles geschieht in Ihrem Herzen. Etwas Tieferes als das Erscheinende funktioniert. Respektieren Sie Ihre Emotionen und bemühen Sie sich um klare Wahrnehmung.",
      star: "Hoffnung und Inspiration scheinen auf Sie herab. Ihre Träume sind der Realität näher gekommen. Die Richtung des Vorgehens wird klar. Mit Glauben und kontinuierlicher Anstrengung werden Ihre Wünsche wahr.",
      death: "Die Zeit der Veränderung und Wiedergeburt ist gekommen. Alte Dinge in Ihrem Leben verblassen. Dies ist kein Ende, sondern ein Signal eines Neuanfangs. Akzeptieren Sie die Veränderung und schreiten Sie zu neuen Möglichkeiten voran.",
      tower: "Plötzliche Veränderung und Umwandlung finden statt. Das Fundament, das Sie kannten, könnte wackeln. Neue Wahrheit und Bewusstsein werden aus diesem Chaos hervorgehen. Fürchten Sie sich nicht vor Veränderungen, sondern lernen und wachsen Sie mit ihnen.",
    },
    pt: {
      fool: "Forte energia de novos começos. Você está atualmente sentindo antecipação e ansiedade sobre mudanças. Há uma alta probabilidade de novas oportunidades aparecerem. É importante escolher o desafio sobre o medo.",
      magician: "Suas habilidades ocultas estão acordando. Este é um tempo em que você pode utilizar plenamente seus talentos e habilidades. Novas oportunidades e possibilidades o cercam. Com confiança e ação ativa, você terá sucesso.",
      highPriestess: "É necessário escutar a voz da intuição. Seu ser interior possui grande sabedoria e discernimento. Você precisa buscar um significado mais profundo além da superfície. Através da meditação e autorreflexão, você encontrará respostas.",
      empress: "Energia criativa e abundante o preenche. Suas ideias e projetos estão começando a dar frutos. Os relacionamentos com outras pessoas se aprofundarão e resultados positivos aparecerão. Aprecie esta oportunidade e expresse-se.",
      emperor: "Liderança e confiança são necessárias agora. Você está em uma posição para controlar a situação. Ação decisiva e atitude responsável são necessárias. Com movimento proativo, você alcançará grandes resultados.",
      sun: "Energia brilhante e felicidade estão se aproximando. Sua vida agora tem uma direção clara. As partes escuras estão se resolvendo e novas esperanças emergem. Desfrute este tempo positivo com gratidão e siga em frente.",
      moon: "O reino das emoções e intuição se torna importante. Muita coisa está acontecendo em seu coração. Algo mais profundo do que o aparente está operando. Respeite suas emoções e se esforce para obter clareza.",
      star: "Esperança e inspiração brilham sobre você. Seus sonhos agora estão mais próximos da realidade. A direção a seguir se torna clara. Com fé e esforço constante, seus desejos se tornarão realidade.",
      death: "O tempo de mudança e renascimento chegou. As coisas velhas em sua vida estão desaparecendo. Isto não é um fim, mas um sinal de um novo começo. Aceite a mudança e avance para novas possibilidades.",
      tower: "Mudança e transição súbitas estão ocorrendo. O fundamento que você conhecia pode estar tremendo. Novas verdades e consciência emergirão deste caos. Não tenha medo da mudança mas aprenda e cresça com ela.",
    },
    hi: {
      fool: "नई शुरुआत की एक शक्तिशाली ऊर्जा आपको घेर रही है। यह वह समय है जब पुरानी परिभाषाएं टूट रही हैं और नई संभावनाएं आपके दरवाजे पर दस्तक दे रही हैं। आप परिवर्तन के प्रति उत्साह और चिंता दोनों महसूस कर सकते हैं, और यह बिल्कुल स्वाभाविक है। जीवन आपको साहसिक कदम उठाने के लिए आमंत्रित कर रहा है। अपने भीतर की आवाज पर विश्वास करें - यह आपका सबसे बड़ा मार्गदर्शक है।",
      magician: "आपकी छिपी हुई शक्तियां और प्रतिभाएं अब जाग रही हैं और अपनी पूरी महिमा से प्रकट होने के लिए तैयार हैं। यह वह समय है जब आपके सभी कौशल, आत्मविश्वास और रचनात्मकता एक साथ आकर असाधारण परिणाम दे सकते हैं। नई संभावनाएं और अवसर आपके चारों ओर उपस्थित हैं, बस उन्हें पहचानने और कार्य करने की आवश्यकता है। आत्मविश्वास के साथ आगे बढ़ें - सफलता निश्चित है। अपनी क्षमताओं को सीमित न करें, बल्कि उन्हें पूरे आत्मविश्वास के साथ प्रदर्शित करें।",
      highPriestess: "अपने अंतर्ज्ञान की आवाज सुनना आपके लिए अत्यंत महत्वपूर्ण है। आपके भीतर एक गहरी और प्राचीन बुद्धिमत्ता है जो आपको सही मार्ग दिखा सकती है। बाहरी दुनिया के शोर से परे, अपने आंतरिक ज्ञान की ओर मुड़ें। सतह पर जो दिखता है वह सच नहीं हो सकता - गहरी सच्चाई को खोजने की कोशिश करें। ध्यान और आत्मचिंतन के माध्यम से, आप वह उत्तर पाएंगे जिसे आप खोज रहे हैं।",
      empress: "रचनात्मकता, प्रेम और समृद्धि की एक अद्भुत ऊर्जा आपको घेर रही है। आपके विचार अब बीज से पौधे बनने लगे हैं और आपकी योजनाएं फलीभूत होने के लिए तैयार हैं। आपके रिश्ते गहरे हो रहे हैं, आपके प्रयासों को स्वीकृति मिल रही है। यह समृद्धि का वह समय है जब आप अपनी आंतरिक सौंदर्य और शक्ति को पूरी दुनिया के सामने प्रकट कर सकते हैं। अपनी ऊर्जा को जीवन में बहने दें और देखें कि चमत्कार कैसे घटित होते हैं।",
      emperor: "नेतृत्व, शक्ति और दायित्व का समय आपके जीवन में प्रवेश कर रहा है। आप अब उस स्थिति में हैं जहां आप परिस्थितियों को नियंत्रित कर सकते हैं और सही निर्णय ले सकते हैं। आपकी कार्यक्षमता को स्पष्ट दृष्टि और दृढ़ निर्णय की आवश्यकता है। यह महत्वपूर्ण है कि आप जिम्मेदारी के साथ आगे बढ़ें और दूसरों का मार्गदर्शन करें। आपके कंधों पर जो भार है वह आपको शक्तिशाली बना रहा है - इसे स्वीकार करें।",
      sun: "उजाला, खुशी और विजय का एक उज्ज्वल समय आपके जीवन में आ रहा है। यह वह अवधि है जब सभी अंधकार दूर हो जाता है और नई आशा और स्पष्टता आपके पथ को रोशन करती है। आपके जीवन की दिशा स्पष्ट हो गई है और आपकी सभी परियोजनाएं सफलता की ओर बढ़ रही हैं। यह सकारात्मकता का समय है - इसे पूरे हृदय से आनंद लें। कृतज्ञता के साथ आगे बढ़ें क्योंकि सफलता आपके निकट है।",
      moon: "भावनाओं, रहस्य और अंतर्ज्ञान का एक गहरा समय आपके सामने है। आपके मन में बहुत कुछ हो रहा है जो बाहर से दिखाई नहीं दे रहा। सतह के नीचे गहरी सच्चाइयां छिपी हैं जिन्हें समझने के लिए धैर्य और ध्यान की आवश्यकता है। यह भ्रम का समय हो सकता है, लेकिन यह आपको अपनी आंतरिक शक्ति की ओर ले जाएगा। अपनी भावनाओं को समझने की कोशिश करें - वे आपका मार्गदर्शन कर रहे हैं।",
      star: "आशा, प्रेरणा और दिव्य मार्गदर्शन की एक चमकदार रोशनी आपको प्रकाशित कर रही है। आपका सपना अब वास्तविकता से बहुत निकट आ गया है - बस थोड़ा और प्रयास की आवश्यकता है। आपकी पथ स्पष्ट हो गया है और आप जानते हैं कि आपको कहां जाना है। विश्वास रखें कि ब्रह्मांड आपके साथ है। निरंतर प्रयास करते रहें - आपकी मेहनत जरूर रंग लाएगी।",
      death: "एक महत्वपूर्ण जीवन चक्र समाप्त हो रहा है और एक नया, अधिक शक्तिशाली चक्र शुरू होने वाला है। पुरानी चीजें, पुरानी आदतें और पुरानी परिभाषाएं दूर जा रही हैं, लेकिन यह अंत नहीं है - यह एक नई शुरुआत है। यह रूपांतरण कठोर हो सकता है, पर इससे ही आप नए जीवन की ओर कदम बढ़ाएंगे। परिवर्तन को स्वीकार करें, क्योंकि यह आपको मजबूत और अधिक सत्य बना रहा है। आप जो पीछे छोड़ रहे हैं वह आपको अब प्रभावी नहीं करेगा।",
      tower: "अचानक परिवर्तन, संकट और परीक्षा का एक तीव्र समय आ रहा है। जिस नींव पर आप खड़े थे वह हिल सकती है, पर यह विनाश नहीं है - यह पुनर्निर्माण है। इस अराजकता के बीच, सच्ची सच्चाई और वास्तविकता सामने आएगी। यह कठिन समय है, लेकिन इसी से ही आप अपनी वास्तविक शक्ति को समझेंगे। हार न मानें - यह परीक्षा आपको अमूल्य सीख देगी। दूसरी ओर एक नई और अधिक दृढ़ वास्तविकता इंतजार कर रही है।",
    },
    ru: {
      fool: "Сильная энергия новых начал. Вы одновременно чувствуете предчувствие и беспокойство по поводу перемен. Высока вероятность появления новых возможностей. Важно выбрать вызов вместо страха.",
      magician: "Ваши скрытые способности пробуждаются. Это время, когда вы можете полностью использовать свои таланты и навыки. Новые возможности и возможности окружают вас. С уверенностью и активными действиями вы добьетесь успеха.",
      highPriestess: "Необходимо прислушиваться к голосу интуиции. Ваше внутреннее я обладает великой мудростью и проницательностью. Вам нужно искать более глубокий смысл под поверхностью. Через медитацию и самоанализ вы найдете ответы.",
      empress: "Творческая и богатая энергия наполняет вас. Ваши идеи и проекты начинают приносить плоды. Отношения с другими углубятся, и появятся положительные результаты. Цените эту возможность и выражайте себя.",
      emperor: "Лидерство и уверенность требуются сейчас. Вы находитесь в положении, чтобы контролировать ситуацию. Необходимы решительные действия и ответственное отношение. При проактивном движении вы достигнете больших результатов.",
      sun: "Яркая энергия и счастье приближаются. Ваша жизнь теперь имеет четкое направление. Темные части разрешаются и возникает новая надежда. Наслаждайтесь этим позитивным временем с благодарностью и двигайтесь вперед.",
      moon: "Область эмоций и интуиции становится важной. Многое происходит в вашем сердце. Что-то более глубокое, чем кажется, работает. Уважайте свои эмоции и старайтесь получить ясность.",
      star: "Надежда и вдохновение светят на вас. Ваши мечты теперь ближе к реальности. Направление движения вперед становится ясным. С верой и постоянным усилием ваши желания сбудутся.",
      death: "Пришло время изменений и возрождения. Старые вещи в вашей жизни исчезают. Это не конец, а сигнал нового начала. Примите изменение и двигайтесь к новым возможностям.",
      tower: "Происходят резкие изменения и переходы. Основание, которое вы знали, может колебаться. Из этого хаоса возникнут новые истины и осознание. Не бойтесь изменений, но учитесь и растите вместе с ними.",
    },
    ar: {
      fool: "طاقة قوية من البدايات الجديدة. تشعر حاليًا بكل من التوقع والقلق من التغيير. هناك احتمالية عالية لظهور فرص جديدة. من المهم اختيار التحدي على الخوف.",
      magician: "قدراتك المخفية توقظ. هذا وقت يمكنك فيه استخدام مواهبك ومهاراتك بالكامل. تحيطك بك فرص وإمكانيات جديدة. مع الثقة والعمل النشط ستحقق النجاح.",
      highPriestess: "من الضروري الاستماع إلى صوت الحدس. ذاتك الداخلية تمتلك حكمة وبصيرة عظيمة. تحتاج إلى البحث عن معنى أعمق وراء السطح. من خلال التأمل والتأمل الذاتي ستجد الإجابات.",
      empress: "الطاقة الإبداعية والوفيرة تملأك. أفكارك ومشاريعك تبدأ تؤتي ثمارها. ستتعمق العلاقات مع الآخرين وستظهر نتائج إيجابية. قدّر هذه الفرصة وعبّر عن نفسك.",
      emperor: "القيادة والثقة مطلوبة الآن. أنت في موضع للسيطرة على الوضع. العمل الحاسم والموقف المسؤول ضروريان. مع الحركة الاستباقية ستحقق نتائج كبيرة.",
      sun: "الطاقة الساطعة والسعادة تقتربان. حياتك الآن لها اتجاه واضح. الأجزاء المظلمة تتحل وتظهر آمال جديدة. استمتع بهذا الوقت الإيجابي بامتنان وتقدم للأمام.",
      moon: "مجال العاطفة والحدس يصبح مهمًا. الكثير يحدث في قلبك. شيء أعمق مما يبدو يعمل. احترم مشاعرك واسعَ لكسب الوضوح.",
      star: "الأمل والإلهام يلمعان عليك. أحلامك الآن أقرب إلى الواقع. اتجاه المضي قدمًا يصبح واضحًا. مع الإيمان والجهد المستمر ستتحقق رغباتك.",
      death: "جاء وقت التغيير والولادة الجديدة. الأشياء القديمة في حياتك تتلاشى. هذا ليس نهاية بل إشارة ببداية جديدة. قبل التغيير وانتقل إلى إمكانيات جديدة.",
      tower: "يحدث تغيير وانتقال مفاجئ. قد يكون الأساس الذي تعرفه يهتز. ستظهر حقائق وعي جديدة من هذا الفوضى. لا تخافي من التغيير بل تعلم وتنمو معه.",
    },
    vi: {
      fool: "Năng lượng mạnh mẽ của những khởi đầu mới. Bạn hiện đang cảm thấy cả sự trông đợi và lo lắng về những thay đổi. Có khả năng cao những cơ hội mới sẽ xuất hiện. Điều quan trọng là chọn thách thức hơn là sợ hãi.",
      magician: "Các khả năng ẩn của bạn đang thức tỉnh. Đây là thời gian khi bạn có thể sử dụng đầy đủ tài năng và kỹ năng của mình. Những cơ hội và khả năng mới bao quanh bạn. Với sự tự tin và hành động tích cực, bạn sẽ đạt được thành công.",
      highPriestess: "Cần thiết phải lắng nghe tiếng nói của trực giác. Bản thân bên trong của bạn sở hữu sự khôn ngoan và hiểu biết vô cùng. Bạn cần tìm kiếm một ý nghĩa sâu hơn so với bề mặt. Thông qua thiền định và tự suy ngẫm, bạn sẽ tìm thấy câu trả lời.",
      empress: "Năng lượng sáng tạo và phong phú lấp đầy bạn. Những ý tưởng và dự án của bạn bắt đầu mang lại kết quả. Những mối quan hệ với những người khác sẽ sâu sắc hơn và những kết quả tích cực sẽ xuất hiện. Trân trọng cơ hội này và thể hiện bản thân.",
      emperor: "Sự lãnh đạo và tự tin được yêu cầu ngay bây giờ. Bạn đang ở trong tình thế để kiểm soát tình huống. Những hành động quyết đoán và thái độ chịu trách nhiệm là cần thiết. Với sự chuyển động chủ động, bạn sẽ đạt được những kết quả lớn.",
      sun: "Năng lượng sáng và hạnh phúc đang đến gần. Cuộc sống của bạn bây giờ có một hướng rõ ràng. Những phần tối đang được giải quyết và hy vọng mới đang xuất hiện. Tận hưởng thời gian tích cực này với sự cảm ơn và tiến lên phía trước.",
      moon: "Lĩnh vực cảm xúc và trực giác trở nên quan trọng. Rất nhiều điều đang xảy ra trong trái tim bạn. Có cái gì đó sâu hơn so với những gì xuất hiện đang hoạt động. Tôn trọng cảm xúc của bạn và cố gắng có được sự rõ ràng.",
      star: "Hy vọng và cảm hứng đang chiếu sáng bạn. Những ước mơ của bạn bây giờ gần với thực tế hơn. Hướng để tiến lên phía trước trở nên rõ ràng. Với đức tin và nỗ lực không ngừng, những mong muốn của bạn sẽ thành hiện thực.",
      death: "Thời gian thay đổi và tái sinh đã đến. Những thứ cũ trong cuộc sống của bạn đang biến mất. Đây không phải là kết thúc mà là dấu hiệu của một khởi đầu mới. Chấp nhận sự thay đổi và tiến tới những khả năng mới.",
      tower: "Sự thay đổi và quá cảnh đột ngột đang xảy ra. Nền tảng mà bạn biết có thể bị rung chuyển. Những sự thật mới và ý thức sẽ xuất hiện từ sự hỗn loạn này. Đừng sợ hãi thay đổi mà hãy học hỏi và phát triển cùng nó.",
    },
    th: {
      fool: "พลังงานที่แข็งแกร่งของการเริ่มต้นใหม่ คุณกำลังรู้สึกทั้งความคาดหวังและความกังวลต่อการเปลี่ยนแปลง มีความเป็นไปได้สูงที่โอกาสใหม่จะปรากฏขึ้น สิ่งสำคัญคือการเลือกความท้าทายมากกว่าความกลัว",
      magician: "ความสามารถที่ซ่อนไว้ของคุณกำลังตื่นขึ้น นี่คือช่วงเวลาที่คุณสามารถใช้ประโยชน์จากพรสวรรค์และทักษะของคุณอย่างเต็มที่ โอกาสและความเป็นไปได้ใหม่ล้อมรอบคุณ ด้วยความมั่นใจและการกระทำเชิงรุก คุณจะบรรลุความสำเร็จ",
      highPriestess: "จำเป็นต้องฟังเสียงของสัญชาตญาณ ตัวตนภายในของคุณมีสติปัญญาและการมองเห็นแง่มุมที่ยิ่งใหญ่ คุณต้องค้นหาความหมายที่ลึกกว่าพื้นผิว ผ่านการสมาธิและการไตร่ตรองตนเอง คุณจะพบคำตอบ",
      empress: "พลังงานสร้างสรรค์และอุดมสมบูรณ์เต็มไปด้วยคุณ แนวคิดและโครงการของคุณเริ่มออกผล ความสัมพันธ์กับผู้อื่นจะเจาะลึกและผลลัพธ์ที่เป็นบวกจะปรากฏขึ้น ซาบซึ้งโอกาสนี้และแสดงออกถึงตัวเอง",
      emperor: "ความเป็นผู้นำและความมั่นใจเป็นสิ่งจำเป็นในขณะนี้ คุณอยู่ในตำแหน่งที่จะควบคุมสถานการณ์ การกระทำที่หาญกล้าและทัศนคติที่รับผิดชอบเป็นสิ่งจำเป็น ด้วยการเคลื่อนไหวเชิงรุก คุณจะได้ผลลัพธ์ที่ยิ่งใหญ่",
      sun: "พลังงานที่สดใสและความสุขกำลังเข้ามาใกล้ ชีวิตของคุณตอนนี้มีทิศทางที่ชัดเจน ส่วนที่มืดได้รับการแก้ไขและความหวังใหม่เกิดขึ้น สนุกสนานกับช่วงเวลาที่เป็นบวกนี้ด้วยความสำนึกขอบคุณและเดินหน้าไป",
      moon: "ขอบเขตของอารมณ์และสัญชาตญาณกลายเป็นสิ่งสำคัญ สิ่งมากมายเกิดขึ้นในหัวใจของคุณ มีบางสิ่งที่ลึกกว่าสิ่งที่ปรากฏอยู่ เคารพอารมณ์ของคุณและพยายามที่จะได้รับความชัดเจน",
      star: "ความหวังและแรงบันดาลใจส่องสว่างต่อคุณ ความฝันของคุณเดี๋ยวนี้เข้าใกล้ความเป็นจริงมากขึ้น ทิศทางที่จะเดินหน้าไปกลายเป็นที่ชัดเจน ด้วยความเชื่อและความพยายามอย่างต่อเนื่องความปรารถนาของคุณจะเป็นจริง",
      death: "เวลาแห่งการเปลี่ยนแปลงและการเกิดใหม่ได้มาถึง สิ่งเก่า ๆ ในชีวิตของคุณกำลังลดไป นี่ไม่ใช่จุดจบ แต่เป็นสัญญาณของการเริ่มต้นใหม่ ยอมรับการเปลี่ยนแปลงและเดินหน้าไปสู่ความเป็นไปได้ใหม่",
      tower: "การเปลี่ยนแปลงและการเปลี่ยนที่กะทันหันเกิดขึ้น พื้นฐานที่คุณรู้จักอาจสั่น ความจริงและการตระหนักรู้ใหม่จะเกิดขึ้นจากความสับสนนี้ อย่ากลัวการเปลี่ยนแปลง แต่เรียนรู้และเติบโตไปกับมัน",
    },
    id: {
      fool: "Energi kuat dari awal yang baru. Anda saat ini merasakan antisipasi dan kecemasan tentang perubahan. Ada kemungkinan tinggi peluang baru akan muncul. Penting untuk memilih tantangan daripada ketakutan.",
      magician: "Kemampuan tersembunyi Anda sedang terbangun. Ini adalah waktu ketika Anda dapat sepenuhnya memanfaatkan bakat dan keterampilan Anda. Peluang dan kemungkinan baru mengelilingi Anda. Dengan percaya diri dan tindakan aktif, Anda akan mencapai kesuksesan.",
      highPriestess: "Perlu untuk mendengarkan suara intuisi. Diri sejati Anda memiliki kebijaksanaan dan wawasan yang hebat. Anda perlu mencari makna yang lebih dalam di balik permukaan. Melalui meditasi dan refleksi diri, Anda akan menemukan jawaban.",
      empress: "Energi kreatif dan berlimpah memenuhi Anda. Ide dan proyek Anda mulai membuahkan hasil. Hubungan dengan orang lain akan semakin mendalam dan hasil positif akan muncul. Hargai kesempatan ini dan ekspresikan diri Anda.",
      emperor: "Kepemimpinan dan kepercayaan diri diperlukan sekarang. Anda dalam posisi untuk mengendalikan situasi. Tindakan yang tegas dan sikap bertanggung jawab diperlukan. Dengan gerakan proaktif, Anda akan mencapai hasil yang besar.",
      sun: "Energi cerah dan kebahagiaan sedang mendekat. Hidup Anda sekarang memiliki arah yang jelas. Bagian-bagian gelap sedang diselesaikan dan harapan baru muncul. Nikmati waktu positif ini dengan rasa syukur dan maju terus.",
      moon: "Ranah emosi dan intuisi menjadi penting. Banyak hal terjadi di hati Anda. Ada sesuatu yang lebih dalam daripada yang terlihat sedang beroperasi. Hormati emosi Anda dan usahakan untuk mendapatkan kejelasan.",
      star: "Harapan dan inspirasi bersinar atas Anda. Impian Anda sekarang lebih dekat dengan kenyataan. Arah untuk maju menjadi jelas. Dengan iman dan usaha yang konsisten, keinginan Anda akan menjadi kenyataan.",
      death: "Waktu perubahan dan kelahiran kembali telah tiba. Hal-hal lama dalam hidup Anda sedang memudar. Ini bukan akhir tetapi sinyal awal yang baru. Terima perubahan dan maju menuju kemungkinan baru.",
      tower: "Perubahan dan transisi mendadak sedang terjadi. Fondasi yang Anda kenal mungkin goyah. Kebenaran baru dan kesadaran akan muncul dari kekacauan ini. Jangan takut perubahan tetapi belajar dan tumbuh bersama dengan itu.",
    },
    th: {
      fool: "พลังงานของการเริ่มต้นใหม่นั้นแข็งแกร่ง คุณกำลังรู้สึกความคาดหวังและความกังวลต่อการเปลี่ยนแปลงไปพร้อมกัน มีความเป็นไปได้สูงที่โอกาสใหม่จะปรากฏขึ้น การเลือกความท้าทายมากกว่าความกลัวเป็นสิ่งสำคัญ",
      magician: "ความสามารถที่ซ่อนอยู่ของคุณกำลังตื่น นี่คือเวลาที่คุณสามารถใช้ประโยชน์จากพรสวรรค์และทักษะของคุณได้อย่างเต็มที่ โอกาสและความเป็นไปได้ใหม่ล้อมรอบคุณ ด้วยความมั่นใจและการกระทำที่กระตือรือร้น คุณจะประสบความสำเร็จ",
      highPriestess: "มีความจำเป็นที่จะต้องฟังเสียงของสัญชาตญาณ ตัวตนที่แท้จริงของคุณมีปัญญาและความเข้าใจที่ยิ่งใหญ่ คุณต้องแสวงหาความหมายที่ลึกซึ้งกว่าพื้นผิว ผ่านการทำสมาธิและการไตร่ตรองตนเอง คุณจะพบคำตอบ",
      empress: "พลังงานที่สร้างสรรค์และอุดมสมบูรณ์เต็มไปด้วยคุณ แนวคิดและโครงการของคุณเริ่มให้ผล ความสัมพันธ์กับผู้อื่นจะลึกขึ้นและผลลัพธ์เชิงบวกจะปรากฏขึ้น ให้คุณค่ากับโอกาสนี้และแสดงตัวตนของคุณ",
      emperor: "ความเป็นผู้นำและความมั่นใจจำเป็นในตอนนี้ คุณอยู่ในตำแหน่งที่สามารถควบคุมสถานการณ์ได้ การกระทำที่มีสติและทัศนคติที่รับผิดชอบจำเป็นต้องมี ด้วยการเคลื่อนไหวเชิงรุก คุณจะบรรลุผลลัพธ์ที่ยิ่งใหญ่",
      sun: "พลังงานที่สว่างและความสุขกำลังเข้ามา ชีวิตของคุณมีทิศทางที่ชัดเจน ส่วนที่มืดกำลังได้รับการแก้ไขและความหวังใหม่กำลังเกิดขึ้น เพลิดเพลินกับเวลาที่เป็นบวกนี้ด้วยความสำนึกคุณและไปข้างหน้า",
      moon: "ขอบเขตของอารมณ์และสัญชาตญาณกลายเป็นสิ่งสำคัญ หลายสิ่งเกิดขึ้นในหัวใจของคุณ มีบางสิ่งที่ลึกกว่าสิ่งที่ปรากฏว่ากำลังทำงาน ให้ความเคารพต่ออารมณ์ของคุณและพยายามหาความชัดเจน",
      star: "ความหวังและการดลใจส่องสว่างให้คุณ ความฝันของคุณใกล้เข้ากับความเป็นจริงแล้ว ทิศทางในการไปข้างหน้าเป็นที่ชัดเจน ด้วยศรัทธาและความพยายามอย่างต่อเนื่อง ความปรารถนาของคุณจะเป็นจริง",
      death: "เวลาของการเปลี่ยนแปลงและการเกิดใหม่มาถึงแล้ว สิ่งเก่าในชีวิตของคุณกำลังหายไป นี่ไม่ใช่ส่วนสิ้นสุด แต่เป็นสัญญาณของการเริ่มต้นใหม่ ยอมรับการเปลี่ยนแปลงและเดินไปสู่ความเป็นไปได้ใหม่",
      tower: "การเปลี่ยนแปลงและการเปลี่ยนผ่านอย่างฉับพลันกำลังเกิดขึ้น รากฐานที่คุณรู้จักอาจสั่นคลอน ความจริงใหม่และการตระหนักตนจะเกิดขึ้นจากความสับสนวุ่นวายนี้ อย่ากลัวการเปลี่ยนแปลง แต่เรียนรู้และเติบโตไปด้วย",
    },
  };

  // Get meaning with fallback: current language -> English -> Korean
  const currentMeaning = meanings[language]?.[meaningKey];
  if (currentMeaning) return currentMeaning;

  const enMeaning = meanings.en?.[meaningKey];
  if (enMeaning) return enMeaning;

  const koMeaning = meanings.ko?.[meaningKey];
  return koMeaning || "";
};

// 카테고리별 타로 해석 함수
const getCardInterpretationByCategory = (
  cardId: string,
  category: string,
  language: "ko" | "en" | "ja" | "zh" | "es" | "fr" | "de" | "pt" | "ru" | "ar" | "hi" | "vi" | "th" | "id"
): string => {
  const categoryInterpretations: Record<string, Record<string, Record<string, string>>> = {
    ko: {
      fool: {
        love: "감정의 새로운 시작이 시작되고 있습니다. 현재 연애에 있어 설렘과 긴장을 동시에 느끼고 계신 상태입니다. 이전의 연애 패턴을 벗어나 새로운 관계 경험을 하게 될 가능성이 높습니다. 두려움을 극복하고 솔직한 감정을 표현하는 것이 중요하며, 이러한 용기 있는 행동이 감정의 흐름을 긍정적으로 변화시킬 것입니다.",
        wealth: "금전에 있어 새로운 기회의 시작을 나타냅니다. 기존의 재정 관리 방식에서 벗어나 새로운 투자나 수입원을 시도할 가능성이 있습니다. 예상치 못한 기회가 나타날 수 있지만, 신중함과 계획성을 잃지 않는 것이 중요합니다. 이 시기의 선택이 향후 재정 상황을 크게 좌우할 수 있으므로 충분히 고려한 후 결정하시기 바랍니다.",
        career: "직업 운세에서 새로운 도전의 기운이 느껴집니다. 현재 직업에서 탈출하거나 새로운 분야로의 전환을 고려하고 있을 수 있습니다. 이전과 다른 방식으로 일을 추진하게 되며, 이는 성장의 기회가 될 수 있습니다. 새로운 기회 앞에서 용기를 내어 첫걸음을 내디딘다면, 예상 이상의 발전을 경험하게 될 것입니다.",
        health: "신체와 정신이 새로운 생활 방식으로의 전환점을 맞이하고 있습니다. 기존의 건강 관리 방법에 변화를 줄 필요가 있으며, 새로운 운동이나 식습관 개선을 시도해 볼 시기입니다. 이 변화는 처음에는 낯설 수 있지만, 신체와 마음에 활기를 불어넣을 것입니다. 주저하지 말고 새로운 시작을 향해 나아가세요."
      },
      magician: {
        love: "당신의 매력과 표현력이 최고조에 이르는 시기입니다. 감정 표현에 능숙해지며 상대방의 마음을 사로잡을 수 있는 소통 능력이 강해집니다. 연인과의 관계는 더욱 깊이 있는 대화와 감정 교감이 가능해지며, 독신이라면 매력적인 인연을 만날 가능성이 높습니다. 이 시기의 자신감 있는 표현과 진심 어린 소통이 관계를 한 단계 끌어올릴 수 있습니다.",
        wealth: "당신이 보유한 능력과 기술이 금전적 수익으로 직결되는 시기입니다. 현재의 기술이나 특기를 활용한 추가 수입 창출이 가능하며, 투자나 사업에 필요한 통찰력과 실행력을 갖추고 있습니다. 지금 내린 금전 결정과 행동이 향후 재정 성공을 결정짓는 중요한 순간이 될 것입니다. 충분한 계획 하에 새로운 재정 전략을 추진하면 좋은 결과를 얻을 수 있습니다.",
        career: "현재 당신은 직업에 있어 최고의 역량을 발휘할 수 있는 상태에 있습니다. 새로운 프로젝트나 기회가 나타나면 적극적으로 참여하세요. 당신의 능력과 기술이 충분히 인정받을 수 있으며, 승진이나 새로운 포지션의 기회도 생길 수 있습니다. 자신감을 가지고 리더십을 발휘한다면 직업적 성공을 크게 성취할 수 있을 것입니다.",
        health: "신체 에너지가 활발해지고 있으며, 건강 상태가 긍정적으로 변화할 시기입니다. 규칙적인 운동이나 명상을 통해 신체와 정신을 조절할 수 있는 능력이 강해집니다. 현재의 건강한 에너지를 유지하면서 새로운 운동이나 건강 관리법을 시도하면 더욱 활력 있는 삶을 살 수 있습니다. 당신의 의지력과 실행력이 건강 목표를 달성하는 핵심이 될 것입니다."
      },
      highPriestess: {
        love: "감정과 직관의 영역이 중요해지는 시기입니다. 상대방의 진정한 감정을 읽을 수 있는 직관력이 높아지며, 표면적인 말보다 마음속 진정한 의도를 이해하게 됩니다. 연인과의 소통에서 더 깊은 수준의 이해와 공감이 가능해지며, 관계의 숨겨진 문제를 인식하고 해결할 수 있습니다. 내면의 목소리에 귀 기울이며 진정성 있는 관계를 만들어가세요.",
        wealth: "금전 문제에 있어 직관과 통찰이 매우 중요한 시기입니다. 표면적인 정보만으로는 판단하지 말고 더 깊은 정보와 조언을 구해야 합니다. 투자나 금전 결정 시 숨겨진 함정이 있을 수 있으니 신중함이 필요합니다. 자신의 직관과 이성을 함께 활용하면 현명한 금전 선택을 할 수 있을 것입니다.",
        career: "직업에서 표면적인 것들보다 본질을 파악하는 것이 중요합니다. 조직 내의 숨겨진 역학관계나 진정한 업무의 의미를 이해하게 되며, 이것이 당신의 강점이 됩니다. 침묵과 관찰을 통해 더 많은 정보를 얻을 수 있으며, 현명한 판단으로 직무에서 신뢰를 얻을 수 있습니다. 더 깊이 있는 분석과 성찰이 직업적 성공의 열쇠입니다.",
        health: "신체의 작은 신호와 심리 상태의 연관성을 이해할 시기입니다. 스트레스나 감정 상태가 신체 건강에 미치는 영향을 인식하고, 명상이나 마음챙김을 통해 건강을 관리해야 합니다. 표면적인 증상 치료보다 근본적인 원인을 찾아 해결하는 것이 중요합니다. 내면의 목소리에 귀 기울이며 정신 건강을 우선적으로 돌봐야 할 시기입니다."
      },
      empress: {
        love: "사랑과 감정이 풍요롭고 풍성한 시기입니다. 상대방에게 충분한 사랑을 표현할 수 있으며, 감정의 표현이 자연스럽고 아름답습니다. 연인과의 관계는 한층 깊어지고 풍요로워지며, 독신이라면 진정한 인연을 만날 좋은 시기입니다. 현재의 감정을 소중히 여기고 충분히 표현한다면, 관계가 더욱 사랑으로 가득 찬 상태가 될 것입니다.",
        wealth: "풍요와 풍성의 에너지가 금전의 영역에 작용합니다. 수입이 증가하고 자산이 늘어날 가능성이 높으며, 새로운 수입원이나 투자 기회가 나타날 수 있습니다. 이 시기의 긍정적인 금전 흐름을 놓치지 말고, 신중하게 관리한다면 장기적인 부의 축적이 가능할 것입니다. 현재의 풍요로움을 감사하며 적절히 나누고 투자하는 것도 더 큰 풍요를 가져올 것입니다.",
        wealth: "풍요와 풍성의 에너지가 금전의 영역에 작용합니다. 수입이 증가하고 자산이 늘어날 가능성이 높으며, 새로운 수입원이나 투자 기회가 나타날 수 있습니다. 이 시기의 긍정적인 금전 흐름을 놓치지 말고, 신중하게 관리한다면 장기적인 부의 축적이 가능할 것입니다. 현재의 풍요로움을 감사하며 적절히 나누고 투자하는 것도 더 큰 풍요를 가져올 것입니다.",
        career: "창의성과 풍성한 표현이 직업 영역에서 꽃을 피우는 시기입니다. 당신의 창의적인 아이디어와 표현 능력이 업무에서 높이 평가받으며, 팀 내 긍정적인 영향력을 미칩니다. 이 시기 제시하는 프로젝트나 제안들이 좋은 반응을 얻을 수 있으며, 직업적 발전의 기회가 생길 수 있습니다. 자신의 능력을 충분히 발휘하고 팀원들과의 협력을 중시한다면 큰 성공을 거둘 수 있습니다.",
        health: "신체와 정신이 활기차고 생명력이 넘치는 시기입니다. 자연 속에서의 활동이나 야외 운동이 특히 좋은 효과를 나타낼 것입니다. 충분한 영양 섭취와 규칙적인 운동으로 신체의 활력을 최대한 유지할 수 있습니다. 이 긍정적인 건강 상태를 유지하면서 새로운 건강 습관을 만든다면, 더욱 활기찬 삶을 영위할 수 있을 것입니다."
      },
      emperor: {
        love: "연애에서 주도권과 책임감이 요구되는 시기입니다. 상대방을 리드하고 보호하려는 욕구가 생기며, 관계 내 결정을 주도하게 됩니다. 연인과의 관계에서 당신의 의지와 계획이 중요한 역할을 하게 되며, 책임감 있는 태도가 상대방의 신뢰를 얻습니다. 다만 너무 독단적이지 않으면서 상대방의 의견도 충분히 고려해야 할 것입니다.",
        wealth: "재정에서 권위와 통제가 중요해지는 시기입니다. 명확한 재정 계획과 규칙적인 관리로 당신의 경제 상황을 완전히 통제할 수 있습니다. 투자나 사업에 있어 리더십과 결정력을 발휘할 수 있으며, 좋은 결과를 기대할 수 있습니다. 현재의 권위와 영향력을 바탕으로 새로운 재정 전략을 추진한다면, 큰 성공을 거둘 수 있을 것입니다.",
        career: "직업에서 리더십과 영향력이 최고조에 이르는 시기입니다. 당신의 결정력과 추진력이 높이 평가받으며, 팀을 이끌 수 있는 기회가 생길 수 있습니다. 상황을 주도적으로 이끌고 명확한 방향성을 제시한다면, 직무에서 큰 성공을 거둘 수 있습니다. 자신의 능력에 자신감을 가지고 책임감 있게 직무를 수행해야 할 시기입니다.",
        health: "신체가 강인하고 에너지 넘치는 상태에 있습니다. 적극적인 운동과 규칙적인 생활 관리로 건강을 한층 강화할 수 있습니다. 현재의 좋은 건강 상태를 바탕으로 새로운 건강 목표를 세우고 추진할 수 있는 시기입니다. 당신의 의지력과 실행력으로 건강 목표를 달성할 수 있을 것입니다."
      },
      sun: {
        love: "연애에서 명확한 행복감과 만족감을 느끼게 됩니다. 관계가 밝아지고 모든 것이 긍정적으로 진행되는 시기입니다. 상대방과의 감정이 깊어지며, 미래에 대한 희망적인 계획을 세울 수 있습니다. 이 행복한 시기를 충분히 즐기고 감사하며 나아가면, 더욱 좋은 관계를 만들어갈 수 있을 것입니다.",
        wealth: "재정이 밝아지고 모든 금전 거래가 순조롭게 진행되는 시기입니다. 수입이 안정적이고 증가할 가능성이 높으며, 투자 수익도 긍정적인 결과를 기대할 수 있습니다. 새로운 재정 기회가 명확하게 나타나며, 이를 잘 포착한다면 큰 성공을 거둘 수 있습니다. 현재의 긍정적인 재정 운을 최대한 활용하세요.",
        career: "직업에서 밝은 미래가 펼쳐지는 시기입니다. 당신의 일이 높이 평가받고, 승진이나 새로운 기회가 나타날 수 있습니다. 팀 내에서의 위치가 강해지며, 모든 프로젝트가 성공적으로 진행될 가능성이 높습니다. 현재의 긍정적인 직업 운을 바탕으로 자신감 있게 업무를 추진하면 큰 성과를 얻을 수 있을 것입니다.",
        health: "건강이 최고조에 이르는 시기입니다. 신체와 정신이 모두 밝고 생기 넘치는 상태에 있습니다. 충분한 활력과 에너지로 모든 활동을 적극적으로 수행할 수 있습니다. 이 좋은 건강 상태를 유지하면서 규칙적인 운동과 긍정적인 마음가짐을 지속한다면, 장기적인 건강을 보장받을 수 있을 것입니다."
      },
      moon: {
        love: "감정이 섬세하고 직관이 중요해지는 시기입니다. 상대방의 내면의 감정을 깊이 있게 이해할 수 있으며, 감정적 교감이 깊어집니다. 다만 불안감이나 의심이 생길 수 있으니, 솔직한 대화로 오해를 풀어야 합니다. 이 시기의 감정 변화는 관계를 더욱 성숙하게 만드는 기회가 될 수 있습니다.",
        wealth: "금전에서 불명확함이나 변동성이 있을 수 있는 시기입니다. 투자 결정에 신중함이 필요하며, 숨겨진 정보나 함정이 있을 수 있으니 충분히 확인하세요. 재정 상황이 명확하지 않다면 전문가의 조언을 구하는 것이 좋습니다. 현재는 새로운 투자보다 기존의 자산을 지키는 데 집중하는 것이 현명할 것입니다.",
        career: "직업에서 혼란이나 불명확함을 느낄 수 있는 시기입니다. 업무의 방향성이 불명확하거나 의사소통이 원활하지 않을 수 있습니다. 이때는 신중함을 유지하고 정확한 정보 수집을 통해 상황을 파악해야 합니다. 어려움을 극복하고 관계를 정리하면, 더욱 명확한 직업의 방향이 나타날 것입니다.",
        health: "신체와 정신에 불안정함이 있을 수 있는 시기입니다. 수면 문제나 스트레스로 인한 신체 증상이 나타날 수 있으니 휴식을 충분히 취해야 합니다. 명상이나 요가 같은 정신 안정 활동이 도움이 될 수 있습니다. 감정을 잘 관리하고 편안한 마음가짐을 유지하면 건강을 회복할 수 있을 것입니다."
      },
      star: {
        love: "희망과 영감이 가득한 연애 시기입니다. 상대방과의 미래에 대한 희망이 커지며, 관계가 한 단계 발전할 가능성이 높습니다. 현재의 인연을 귀중하게 여기고, 미래에 대한 긍정적 계획을 함께 세울 수 있습니다. 이 희망찬 시기의 감정을 충분히 표현하면, 관계가 더욱 견고해질 것입니다.",
        wealth: "재정적 희망과 기회가 나타나는 시기입니다. 당신의 금전 목표에 한 걸음 가까워지고 있으며, 새로운 기회나 이상의 길이 보입니다. 꾸준한 노력과 신중한 계획으로 재정 목표를 달성할 수 있을 것입니다. 희망을 잃지 말고 현재의 긍정적인 기운을 유지하면, 경제적 성공을 거둘 수 있습니다.",
        career: "직업에서 밝은 전망과 희망이 생기는 시기입니다. 당신이 추구해온 직업 목표가 현실에 가까워지고 있으며, 새로운 기회가 나타날 수 있습니다. 현재의 노력이 인정받기 시작하며, 더 큰 무대로 나아갈 가능성도 있습니다. 희망을 가지고 꾸준히 노력한다면, 직업적 꿈을 이룰 수 있을 것입니다.",
        health: "건강에 대한 희망과 회복의 기운이 나타나는 시기입니다. 건강 상태가 개선되고 있으며, 앞으로의 건강에 대한 희망이 생깁니다. 꾸준한 건강 관리와 긍정적인 태도로 건강을 유지할 수 있을 것입니다. 현재의 개선된 건강 상태에 감사하고 이를 유지하기 위한 노력을 계속하세요."
      },
      death: {
        love: "연애에서 이전의 패턴이나 관계 방식이 변화하는 시기입니다. 기존의 관계가 끝나고 새로운 단계로 접어들 수 있으며, 이는 성장의 기회입니다. 헤어짐이 있더라도 그것이 더 좋은 인연으로 이어질 수 있습니다. 현재의 변화를 받아들이고 새로운 가능성에 마음을 열어보세요.",
        wealth: "재정 상황에 근본적인 변화가 일어나는 시기입니다. 기존의 금전 관리 방식이나 수입원이 변할 수 있으며, 이는 새로운 기회로 작용할 수 있습니다. 현재의 재정 상황이 끝나가고 새로운 재정 구조가 시작되는 시점입니다. 변화를 두려워하지 말고, 새로운 기회를 포착하세요.",
        career: "직업에서 근본적인 전환이 일어나는 시기입니다. 기존의 직무나 회사를 떠나 새로운 길로 나아갈 수 있으며, 이는 더 큰 성장의 기회가 될 수 있습니다. 현재의 업무가 끝나가고 새로운 직업 단계가 시작되는 시점입니다. 변화를 받아들이고 새로운 기회를 주도적으로 모색하세요.",
        health: "신체와 생활 습관에 큰 변화가 필요한 시기입니다. 기존의 건강 관리 방식이 더 이상 효과가 없을 수 있으니 새로운 방식을 시도해야 합니다. 이는 더 건강한 삶으로의 전환을 의미합니다. 변화를 받아들이고 새로운 생활 방식을 시작하면, 더욱 좋은 건강 상태를 만들 수 있을 것입니다."
      },
      tower: {
        love: "연애에서 예상치 못한 갈등이나 변화가 일어날 수 있는 시기입니다. 기존의 관계 구조가 흔들리고 불안정해질 수 있으며, 이는 어려운 시간이 될 수 있습니다. 하지만 이러한 위기를 통해 관계가 더욱 견고해질 수도 있습니다. 현재의 어려움을 함께 극복하면서 진정한 신뢰를 쌓으세요.",
        wealth: "재정에서 급격한 변화나 손실이 발생할 수 있는 시기입니다. 예상치 못한 지출이나 투자 손실이 생길 수 있으니 신중함이 필요합니다. 현재는 새로운 투자보다 기존 자산을 보호하는 데 집중해야 합니다. 위기를 현명하게 대처하면, 더욱 강한 재정 기반을 만들 수 있을 것입니다.",
        career: "직업에서 급격한 변화나 위기가 발생할 수 있는 시기입니다. 예상치 못한 업무 변화나 조직 개편이 생길 수 있으며, 이는 도전적인 상황입니다. 현재의 어려움을 극복하는 과정에서 당신의 진정한 능력이 드러날 것입니다. 위기를 기회로 삼으세요.",
        health: "건강에 급격한 변화가 필요한 시기입니다. 기존의 건강 상태가 악화될 수 있으니 즉시 조치가 필요합니다. 전문가의 상담을 받고 신체의 신호에 귀 기울이세요. 현재의 위기를 통해 건강의 중요성을 깨닫고 근본적인 변화를 시작하면, 더욱 건강해질 수 있을 것입니다."
      }
    },
    en: {
      fool: {
        love: "New emotional beginnings are starting. You feel both excitement and tension in your romantic life. There is a high possibility of experiencing a new relationship pattern. It's important to overcome fear and express your sincere feelings, which will positively transform the emotional flow.",
        wealth: "New opportunities are starting in your finances. You may move away from your existing financial management style and attempt new investments or income sources. Unexpected opportunities may appear, but maintaining caution and planning is important. This choice at this time could significantly influence your future financial situation.",
        career: "New challenge energy is felt in your career fortune. You may be considering leaving your current job or transitioning to a new field. You'll proceed with work in a different way, which can be an opportunity for growth. If you take courage and take the first step toward new opportunities, you'll experience unexpected development.",
        health: "Your body and mind are at a turning point toward a new lifestyle. You need to make changes to your existing health management methods and try new exercise or dietary improvements. This change may feel unfamiliar at first, but it will invigorate your body and mind. Don't hesitate and move toward a new beginning."
      },
      magician: {
        love: "Your charm and expressiveness reach their peak. You become skilled in expressing emotions and strengthen your ability to capture the other person's heart through communication. Your relationship with your partner becomes deeper emotional exchange and connection. If you're single, there's a high possibility of meeting an attractive person. Your confident expression and sincere communication during this time can elevate the relationship to the next level.",
        wealth: "Your abilities and skills translate into financial returns. You can create additional income using your current skills or expertise, and you possess the insight and execution necessary for investment or business. The financial decision and action you make now will determine your future financial success. If you pursue new financial strategies with sufficient planning, you can achieve good results.",
        career: "You are currently in a state where you can best demonstrate your abilities in your career. If new projects or opportunities appear, participate actively. Your abilities and skills will be sufficiently recognized, and opportunities for promotion or new positions may arise. If you exercise leadership with confidence, you can achieve great professional success.",
        health: "Your body energy is becoming active, and your health is changing positively. Through regular exercise or meditation, you strengthen your ability to regulate your body and mind. While maintaining this healthy energy, if you try new exercises or health management methods, you can live a more vibrant life. Your willpower and execution will be key to achieving your health goals."
      },
      highPriestess: {
        love: "The realm of emotion and intuition becomes important. You develop heightened intuition to read the other person's true feelings, and understand genuine intentions beyond surface words. Deeper understanding and empathy become possible in communication with your partner. Listen to your inner voice and create genuine relationships.",
        wealth: "Intuition and insight are crucial in financial matters. Don't judge based on surface information alone and seek deeper information and advice. Financial decisions may have hidden pitfalls, so caution is necessary. Using both intuition and reason together will enable wise financial choices.",
        career: "In your career, understanding essence rather than surface is important. You understand the hidden dynamics within the organization and the true meaning of work, which becomes your strength. Through silence and observation, you can gain more information and build trust in your role through wise judgment. Deeper analysis and reflection are keys to professional success.",
        health: "It's time to understand the connection between small body signals and psychological states. Recognize how stress and emotions affect physical health, and manage health through meditation or mindfulness. It's more important to find and solve fundamental causes than surface symptom treatment. This is a time to prioritize mental health."
      },
      empress: {
        love: "Love and emotions are abundant and rich. You can express sufficient love to the other person, and emotional expression is natural and beautiful. Your relationship with your partner becomes deeper and more abundant. If you're single, it's a good time to meet your true soulmate. If you cherish and fully express your feelings, your relationship will become filled with more love.",
        wealth: "Energy of abundance and richness works in the financial realm. Income increases and assets grow with high possibility of appearing new income sources or investment opportunities. Don't miss the positive financial flow during this time, and careful management will enable long-term wealth accumulation. Gratitude for current abundance and appropriate sharing and investment will bring even greater prosperity.",
        career: "Creativity and rich expression blossom in your career. Your creative ideas and expressive abilities are highly valued in your work, having positive influence within the team. Projects or suggestions you present can receive good responses, creating opportunities for professional development. Fully utilizing your abilities and prioritizing team collaboration can achieve great success.",
        health: "Your body and mind are vibrant with abundant life force. Activities in nature or outdoor exercise will have particularly good effects. Sufficient nutrition and regular exercise can maintain maximum body vitality. Maintaining this positive health state while developing new health habits will enable you to live a more vibrant life."
      },
      emperor: {
        love: "Leadership and responsibility are required in romance. The desire to lead and protect your partner arises, and you take initiative in relationship decisions. Your will and plans play an important role in the relationship, and responsible attitude earns the other person's trust. However, avoid being too unilateral and consider the other's opinions sufficiently.",
        wealth: "Authority and control become important in finances. Through clear financial planning and regular management, you can completely control your economic situation. You can exercise leadership and decision-making in investments or business with positive results to expect. Based on your current authority and influence, pursuing new financial strategies could achieve great success.",
        career: "Your leadership and influence reach their peak in your career. Your decision-making and initiative are highly valued, creating opportunities to lead your team. If you actively lead situations and present clear direction, you can achieve great success in your role. It's a time to be confident in your abilities and perform your duties responsibly.",
        health: "Your body is in a strong and energetic state. Through active exercise and regular lifestyle management, you can further strengthen your health. Based on your current good health state, it's a time to set and pursue new health goals. Your willpower and execution can achieve your health goals."
      },
      sun: {
        love: "You feel clear happiness and satisfaction in your romance. The relationship brightens and everything progresses positively. Your connection with your partner deepens and you can make hopeful future plans together. If you fully enjoy and appreciate this happy time, you can create an even better relationship.",
        wealth: "Your finances brighten and all financial transactions proceed smoothly. Income is stable with high possibility of increase, and positive results can be expected from investment returns. New financial opportunities appear clearly, and capturing them well could achieve great success. Make the most of your current positive financial luck.",
        career: "A bright future unfolds in your career. Your work is highly valued and opportunities for promotion or new possibilities may arise. Your position within the team strengthens with all projects likely proceeding successfully. Based on your current positive career luck, proceeding with confidence in your work can achieve great results.",
        health: "Your health reaches its peak. Both your body and mind are in a bright and vibrant state. With sufficient vitality and energy, you can actively perform all activities. Maintaining this good health state while continuing regular exercise and positive mindset will guarantee long-term health."
      },
      moon: {
        love: "Emotions are delicate and intuition becomes important. You deeply understand the other person's inner feelings and emotional connection deepens. However, insecurity or suspicion may arise, so honest dialogue is necessary to resolve misunderstandings. The emotional changes during this time can be an opportunity to mature the relationship.",
        wealth: "This is a time when finances may have unclear or volatile periods. Caution is needed in investment decisions and verify thoroughly for hidden information or pitfalls. If your financial situation is unclear, seek professional advice. Currently, protecting existing assets rather than new investment would be wiser.",
        career: "You may feel confusion or unclear direction in your career. Business direction may be unclear or communication may not flow smoothly. This requires maintaining caution and gathering accurate information to understand the situation. Overcoming difficulties and organizing relationships will reveal a clearer professional direction.",
        health: "Your body and mind may have instability. Sleep issues or body symptoms from stress may appear, requiring sufficient rest. Activities like meditation or yoga can help mental stability. Managing emotions and maintaining a peaceful mindset will enable health recovery."
      },
      star: {
        love: "A romance full of hope and inspiration. Growing hope about your future with the other person with high possibility of relationship advancement. Cherish your current connection and create positive future plans together. Sufficient emotional expression during this hopeful time will solidify the relationship.",
        wealth: "Financial hope and opportunity appear. You're getting closer to your financial goals and new opportunities or paths become visible. Through consistent effort and careful planning, you can achieve your financial goals. Maintaining positive energy without losing hope will enable economic success.",
        career: "Bright prospects and hope emerge in your career. Your pursued career goals are becoming closer to reality with possible new opportunities appearing. Your current efforts begin to be recognized with possibility of moving to a bigger stage. Maintaining hope and consistently striving will help you achieve your professional dreams.",
        health: "Hope and recovery energy for your health appears. Your health is improving with hope for future health emerging. Through consistent health management and positive attitude, you can maintain good health. Thank your current improved health state and continue efforts to maintain it."
      },
      death: {
        love: "Previous relationship patterns change in your romance. Existing relationships end and enter new phases, which is an opportunity for growth. Even with breakups, better connections can follow. Accept current changes and open your heart to new possibilities.",
        wealth: "Fundamental changes occur in your financial situation. Existing financial management methods or income sources may change, which can serve as new opportunities. Current financial situation is ending and new financial structure is beginning. Don't fear change and capture new opportunities.",
        career: "Fundamental transition occurs in your career. You may leave your existing role or company to move toward a new path, which could be an opportunity for greater growth. Current work is ending and a new career stage is beginning. Accept change and actively pursue new opportunities.",
        health: "Major changes are needed in your body and lifestyle habits. Existing health management methods may no longer be effective, requiring you to try new approaches. This means transition to a healthier life. Accepting change and starting new lifestyle will enable creating better health."
      },
      tower: {
        love: "Unexpected conflict or change may occur in your romance. Existing relationship structure may shake and become unstable, which could be a difficult time. However, this crisis could strengthen your relationship. Overcome current difficulties together and build genuine trust.",
        wealth: "Sudden change or loss may occur in finances. Unexpected expenses or investment losses may happen requiring caution. Currently, protecting existing assets rather than new investment should be the focus. Wisely handling the crisis can create a stronger financial foundation.",
        career: "Sudden change or crisis may occur in your career. Unexpected work changes or organizational restructuring may happen. Overcoming current difficulties will reveal your true abilities. Turn crisis into opportunity.",
        health: "Sudden change is needed in your health. Your current health status may worsen requiring immediate action. Seek professional consultation and listen to your body signals. Understanding the importance of health through current crisis and starting fundamental change will enable better health."
      }
    },
    hi: {
      fool: {
        love: "नई भावनात्मक शुरुआत की एक रोमांचक ऊर्जा आपके प्रेम जीवन में प्रवेश कर रही है। आप नए रिश्ते के अनुभव के लिए तैयार हैं - चाहे वह पहली बार हो या पुरानी पद्धति से अलग हो। यह समय उत्साह और थोड़ी चिंता दोनों से भरा हो सकता है, पर यह स्वाभाविक है। डर को अपने ऊपर हावी न होने दें - अपनी सच्ची भावनाओं को खुलेपन से व्यक्त करें। यह साहस ही है जो आपको वह प्रेम पाने में मदद करेगा जिसे आप वास्तव में लायक हैं।",
        wealth: "आपके वित्तीय जीवन में एक नई और रोमांचक शुरुआत हो रही है। पुरानी आर्थिक रणनीतियां बदलने का समय आ गया है और आप नए निवेश, नए आय के स्रोत या अलग वित्तीय दृष्टिकोण आजमा सकते हैं। यह निर्णय महत्वपूर्ण है क्योंकि यह आपके भविष्य की वित्तीय दिशा तय करेगा। सावधानीपूर्वक योजना बनाएं, पर डर से नहीं बल्कि आत्मविश्वास के साथ आगे बढ़ें। अगर आप सही निर्णय लेते हैं तो आर्थिक समृद्धि निश्चित है।",
        career: "आपके पेशेवर जीवन में नई चुनौतियों और संभावनाओं की ऊर्जा पूरी ताकत के साथ काम कर रही है। यह वह समय है जब आप अपनी वर्तमान नौकरी बदलने, नए क्षेत्र में जाने या पूरी तरह नई दिशा चुनने के बारे में सोच सकते हैं। यह परिवर्तन जरूरी है - आपका विकास इसी पर निर्भर है। साहस दिखाएं और अपनी आंतरिक आवाज सुनें। यह बदलाव कठिन लग सकता है, पर यह आपको अपने वास्तविक व्यावसायिक लक्ष्य के करीब ले जाएगा।",
        health: "आपका शारीरिक और मानसिक स्वास्थ्य एक नई जीवनशैली की ओर संकेत दे रहा है। पुरानी स्वास्थ्य पद्धतियों ने अपना काम पूरा किया है और अब परिवर्तन की आवश्यकता है। नई व्यायाम दिनचर्या, बेहतर आहार, या पूरी तरह नई स्वास्थ्य रणनीति अपनाने का समय है। यह बदलाव आपके शरीर और मन दोनों को पुनरुज्जीवित करेगा। डर से पीछे न हटें - स्वास्थ्य ही आपकी सबसे बड़ी संपत्ति है।"
      },
      magician: {
        love: "आपका आकर्षण, प्रभाव और भावनात्मक अभिव्यक्ति अपने शिखर पर है। आप इस समय भावनाओं को व्यक्त करने में बेहद कुशल हैं और दूसरे लोग आपके आकर्षण की ओर खिंचे चले आ रहे हैं। अकेले हैं तो किसी विशेष व्यक्ति से मिलने की संभावना बहुत अधिक है। पहले से किसी रिश्ते में हैं तो यह गहराई और प्रेम का समय है। अपनी शक्ति को समझें और इसे जिम्मेदारी से प्रयोग करें।",
        wealth: "आपकी आर्थिक कौशल और बुद्धिमत्ता अब पूर्ण दृश्यमानता के साथ काम कर रहे हैं। आप न केवल अतिरिक्त आय बना सकते हैं बल्कि स्मार्ट निवेश के माध्यम से अपनी संपत्ति बढ़ा सकते हैं। यह वह समय है जब आपके पास सफलता के लिए आवश्यक सभी कौशल, दूरदर्शिता और कार्यकारी क्षमता है। सही योजना के साथ और सूचित निर्णय लेकर आप आर्थिक सफलता प्राप्त कर सकते हैं। अपनी क्षमताओं पर विश्वास करें।",
        career: "पेशेवर क्षेत्र में यह आपका सर्वश्रेष्ठ प्रदर्शन का समय है। नई परियोजनाओं और चुनौतियों में सक्रिय रूप से भाग लें - आपके पास इन्हें सफलतापूर्वक पूरा करने की क्षमता है। आपकी योग्यता, कौशल और नेतृत्व क्षमता को स्वीकृति मिलेगी और पदोन्नति की संभावना बहुत अधिक है। इस सकारात्मक ऊर्जा का पूरे आत्मविश्वास के साथ लाभ उठाएं।",
        health: "आपकी शारीरिक ऊर्जा अत्यधिक सक्रिय है और आप महसूस कर सकते हैं कि आपके शरीर में जीवन शक्ति का प्रवाह बढ़ गया है। नियमित व्यायाम, सही पोषण और मानसिक सकारात्मकता आपको स्वस्थ और ऊर्जावान रखेगी। यह एक अद्भुत समय है जब आप एक स्वस्थ और सुखी जीवनजापन कर सकते हैं। अपनी स्वास्थ्य लक्ष्यों को प्राथमिकता दें।"
      },
      highPriestess: {
        love: "प्रेम में भावनाएं और अंतर्ज्ञान अत्यंत महत्वपूर्ण हो जाते हैं। आप दूसरे व्यक्ति की सच्ची भावनाओं और अंतरंग इच्छाओं को गहराई से समझ सकते हैं। एक असाधारण रूप से गहरा और आंतरिक जुड़ाव संभव है। बस अपनी आंतरिक आवाज को सुनें - यह आपको सही दिशा दिखाएगी। सतही स्तर के प्रेम के अलावा, आत्मा का गहरा संबंध खोजें।",
        wealth: "वित्त में सतही जानकारी आपके लिए पर्याप्त नहीं है। गहरी वित्तीय सलाह लें, छिपी हुई जानकारी खोजें और निवेश से पहले पूरी तरह जांच-पड़ताल करें। कभी-कभी सबसे अच्छा निर्णय वह नहीं होता जो दिखने में सबसे अच्छा लगता है। अपनी बुद्धिमत्ता और अंतर्ज्ञान दोनों का प्रयोग करें। एक विश्वस्त और अनुभवी पेशेवर की सलाह आपको सुरक्षित रखेगी।",
        career: "काम के क्षेत्र में सतह के नीचे देखना और समझना आपकी ताकत है। संगठन के अंदर की गतिविधियों, राजनीति और छिपी गई गतिविधियों को समझें। सावधानीपूर्वक ध्यान दें, धैर्य रखें और गहरा विश्लेषण करें। यह गहरी समझ ही आपकी सफलता की कुंजी है। किसी को आसानी से विश्वास न करें - तथ्य जानें।",
        health: "आपके स्वास्थ्य के लिए यह समझना महत्वपूर्ण है कि मन और शरीर का गहरा संबंध है। तनाव, चिंता और भावनात्मक अस्थिरता आपके शारीरिक स्वास्थ्य को प्रभावित करती है। ध्यान, योग या प्राणायाम करें। मानसिक स्वास्थ्य को शारीरिक स्वास्थ्य जितना ही महत्व दें। आंतरिक शांति और संतुलन आपको स्वस्थ रखेगा।"
      },
      empress: {
        love: "प्रेम और भावनाओं की एक प्रचुर और सुंदर ऊर्जा आपके रिश्तों को घेर रही है। आप अपनी भावनाओं को गहराई, सुंदरता और माधुर्य के साथ व्यक्त कर सकते हैं। आपके रिश्ते एक नई गहराई पा रहे हैं और भावनात्मक जुड़ाव मजबूत हो रहा है। सृजनशील तरीकों से अपने प्रेम को व्यक्त करें। यह समय प्रेम, स्नेह और आपसी समर्थन का है।",
        wealth: "आर्थिक समृद्धि की ऊर्जा पूरी शक्ति के साथ काम कर रही है। आपकी आय बढ़ रही है, नई आर्थिक संभावनाएं दिख रही हैं और आर्थिक वृद्धि की गति तेज हो रही है। यह समृद्ध समय है जब आप बुद्धिमानी से निवेश कर सकते हैं और लंबे समय के लिए संपत्ति बना सकते हैं। इस सकारात्मक वित्तीय ऊर्जा का पूरे लाभ उठाएं।",
        career: "आपकी रचनात्मकता, अभिव्यक्ति और व्यक्तिगत आकर्षण पूरी ताकत से खिल रहे हैं। आपके विचार, प्रस्ताव और योजनाएं दूसरों की सराहना पा रहे हैं। टीम में आपका प्रभाव बढ़ रहा है और सहयोग के माध्यम से आप असाधारण सफलता प्राप्त कर सकते हैं। आपकी नेतृत्व शैली सहानुभूतिपूर्ण और प्रभावी दोनों है।",
        health: "आपके शरीर और मन में जीवन शक्ति और ऊर्जा का एक सुंदर प्रवाह है। प्रकृति में व्यायाम करें, पोषक भोजन खाएं और अपने शरीर की देखभाल करें। यह समय स्वास्थ्य में निवेश का है। जीवन को आनंद के साथ जिएं और अपने शरीर के साथ अपने संबंध को सुंदर बनाएं।"
      },
      emperor: {
        love: "प्रेम में नेतृत्व, जिम्मेदारी और सुरक्षा की भूमिका महत्वपूर्ण है। आप अपने साथी की रक्षा करना, उनका मार्गदर्शन करना और एक मजबूत, स्थिर रिश्ता बनाना चाहते हैं। आपकी योजनाएं और दीर्घकालिक लक्ष्य महत्वपूर्ण हैं, पर याद रखें कि रिश्ता एकतरफा नहीं होता। दूसरे की राय भी सुनें, समझें और समायोजन करें।",
        wealth: "वित्त में नियंत्रण और सुव्यवस्थित योजना अत्यंत महत्वपूर्ण है। स्पष्ट, विस्तृत वित्तीय योजना बनाएं। अपनी आर्थिक स्थिति को पूरी तरह नियंत्रित करें - कोई भी अनावश्यक खर्च न करें। निवेश में दृढ़ नेतृत्व दिखाएं और दीर्घकालिक संपत्ति निर्माण पर ध्यान दें। आप वह नेता हैं जो आपके वित्त को सफलता की ओर ले जा सकते हैं।",
        career: "नेतृत्व और अधिकार की भूमिका आपके लिए स्वाभाविक है। यह समय आपके प्रभाव को बढ़ाने, अपनी टीम को प्रेरित करने और स्पष्ट दिशा देने का है। आपके निर्णय और कार्यक्रम बड़ी सफलता का कारण बनेंगे। एक अच्छे नेता बनें - निष्पक्ष, दृढ़ और दूरदर्शी।",
        health: "आपके शरीर में शारीरिक शक्ति है, पर आपको इसे सुव्यवस्थित तरीके से प्रयोग करना है। नियमित व्यायाम, स्वस्थ जीवनशैली और अनुशासित दिनचर्या बनाएं। नए स्वास्थ्य लक्ष्य निर्धारित करें और उन्हें पूरे संकल्प के साथ पूरा करें। आपकी इच्छाशक्ति ही आपको स्वस्थ रखेगी।"
      },
      sun: {
        love: "प्रेम में खुशी, उजाला और सफलता का एक स्वर्णिम समय आ गया है। आपके रिश्ते उज्ज्वल, सकारात्मक और भरोसेमंद हो गए हैं। भविष्य के लिए आशा और प्रत्याशा है। यह वह समय है जब आप पूरे हृदय से एक-दूसरे को प्रेम महसूस कर सकते हैं। इस सुंदर पल को कृतज्ञता के साथ आनंद लें।",
        wealth: "आपके वित्तीय जीवन में उजाला है। आय स्थिर है, बिल्कुल नई आर्थिक संभावनाएं खुल रही हैं और निवेश से अच्छे परिणाम आ रहे हैं। यह एक ऐसा समय है जब आर्थिक निर्णय सही साबित हो रहे हैं। इस सकारात्मक समय का पूरा लाभ उठाएं और भविष्य के लिए अच्छी नींव बनाएं।",
        career: "आपके करियर में एक उज्ज्वल और सफल अवधि शुरू हो रही है। आपके काम को स्वीकृति और प्रशंसा मिल रहे हैं। पदोन्नति, बोनस या नई परियोजनाओं की संभावना बहुत अधिक है। आत्मविश्वास के साथ अपने लक्ष्यों की ओर बढ़ें - सफलता निश्चित है।",
        health: "आपका स्वास्थ्य अपने सर्वश्रेष्ठ रूप में है। शरीर और मन दोनों शक्तिशाली हैं और आप जीवन में ऊर्जा से भरे हैं। नियमित व्यायाम जारी रखें और इस स्वास्थ्य स्थिति को बनाए रखें। दीर्घकालीन स्वास्थ्य और सुख सुनिश्चित करने के लिए अभी से सही निर्णय लें।"
      },
      moon: {
        love: "प्रेम में भावनाएं नाजुक और संवेदनशील हैं। आप दूसरे को बहुत गहराई से महसूस करते हैं, लेकिन अनिश्चितता भी हो सकती है। यह समय भ्रम और अस्पष्टता से भरा हो सकता है, पर यह समझाएगा कि आपकी वास्तविक भावनाएं क्या हैं। ईमानदारी और खुली बातचीत करें। सतही प्रेम के बजाय गहरे सत्य को समझने की कोशिश करें।",
        wealth: "वित्त में यह एक अनिश्चित और अस्पष्ट समय है। सतही जानकारी पर निर्भर न करें - गहरी जांच करें। बड़े निवेश से पहले सभी तथ्य जानें। छिपी हुई जानकारी या अप्रत्याशित परिस्थितियां हो सकती हैं। आर्थिक पेशेवर की सलाह लें।",
        career: "काम में अस्पष्टता हो सकती है। संचार कठिन हो सकता है और परिस्थितियां स्पष्ट नहीं दिख सकती हैं। सावधानीपूर्वक आगे बढ़ें। सही जानकारी इकट्ठा करें और गलतफहमी से बचें। धैर्य रखें - स्पष्टता जल्द ही आएगी।",
        health: "शरीर और मन में अस्थिरता और संवेदनशीलता हो सकती है। पर्याप्त और गहरी नींद लें। ध्यान, योग या माइंडफुलनेस प्रैक्टिस करें। मानसिक शांति स्वास्थ्य की कुंजी है। अपनी भावनाओं को संसाधित करें और आंतरिक शांति खोजें।"
      },
      star: {
        love: "प्रेम में आशा, प्रेरणा और एक दिव्य मार्गदर्शन की अनुभूति है। आपका रिश्ता एक अद्भुत दिशा में बढ़ रहा है और भविष्य उज्ज्वल दिख रहा है। एक-दूसरे से प्रेरणा पाएं। एक-दूसरे से जुड़े रहें और सकारात्मक रहें। यह आपके प्रेम को नई ऊंचाइयों पर ले जाएगा।",
        wealth: "आर्थिक जीवन में आशा और सकारात्मकता की एक नई रोशनी है। आपके वित्तीय लक्ष्य अब वास्तविकता के करीब आ गए हैं। निरंतर, धैर्य के साथ और बुद्धिमानी से प्रयास करते रहें। आपकी मेहनत जल्द ही रंग लाएगी। आर्थिक सफलता आपके निकट है।",
        career: "आपके करियर में असीम संभावनाएं हैं। लक्ष्य वास्तविकता के बहुत करीब हैं और नई संभावनाएं दिख रही हैं। विश्वास रखें और प्रयास जारी रखें। आपका समर्पण और कौशल निश्चित रूप से पहचाना जाएगा। बड़ी सफलता इंतजार कर रही है।",
        health: "आपके स्वास्थ्य में सुधार हो रहा है। आशा, उत्साह और पुनः शक्ति की ऊर्जा आ रही है। नियमित प्रयास जारी रखें - व्यायाम करें, सही खाएं और सकारात्मक रहें। आपका स्वास्थ्य बेहतर होते जा रहा है।"
      },
      death: {
        love: "प्रेम में एक बड़ा जीवन चक्र समाप्त हो रहा है और एक नया, अधिक प्रामाणिक और मजबूत चक्र शुरू हो रहा है। पुरानी भावनात्मक पैटर्न, पुरानी समझें और पुरानी परिभाषाएं दूर जा रही हैं। यह रूपांतरण दर्दनाक हो सकता है, पर यह आवश्यक है। परिवर्तन को स्वीकार करें क्योंकि यह आपको एक अधिक सत्य और गहरे प्रेम की ओर ले जाएगा।",
        wealth: "आर्थिक जीवन में बुनियादी और महत्वपूर्ण बदलाव हो रहा है। पुरानी आर्थिक रणनीति अब काम नहीं करेगी। यह अच्छी बात है - यह नई, अधिक प्रभावी रणनीतियों के लिए जगह बना रहा है। बदलाव से न डरें। नई आर्थिक संभावनाएं और स्थिरता आ रही है।",
        career: "करियर में एक महत्वपूर्ण और मौलिक बदलाव हो रहा है। पुरानी नौकरी, पुरानी भूमिका या पुरानी दिशा बदल रहे हैं। यह एक नई, अधिक संतोषजनक दिशा की ओर एक कदम है। परिवर्तन को स्वीकार करें - यह आपके करियर में एक बड़ी वृद्धि का अवसर है। नई संभावनाओं को खोजें और पूरे साहस के साथ आगे बढ़ें।",
        health: "स्वास्थ्य में एक बड़े बदलाव की आवश्यकता है। पुरानी स्वास्थ्य पद्धति अब पर्याप्त नहीं है - एक नई, अधिक प्रभावी दृष्टिकोण की आवश्यकता है। यह रूपांतरण आपको एक स्वस्थ, अधिक संतुलित जीवन की ओर ले जाएगा। नई जीवनशैली अपनाएं - यह आपके स्वास्थ्य को नई ऊंचाइयों पर ले जाएगा।"
      },
      tower: {
        love: "प्रेम में अप्रत्याशित चुनौती और संकट का एक तीव्र समय आ सकता है। रिश्ते में अचानक परिवर्तन, अस्थिरता या संकट की स्थिति हो सकती है। यह कठिन और दर्दनाक समय हो सकता है, लेकिन याद रखें - हर तूफान के बाद शांति आती है। यह परीक्षा आपके रिश्ते को मजबूत कर सकती है, बशर्ते आप दोनों साथ खड़े हों।",
        wealth: "वित्त में अचानक और अप्रत्याशित बदलाव हो सकता है। अप्रत्याशित खर्च, निवेश का नुकसान या आर्थिक संकट की स्थिति हो सकती है। इस कठिन समय में सावधानी बरतें। अपनी बचाई गई संपत्ति की रक्षा करें और जल्दबाजी में कोई निर्णय न लें। यह परीक्षा आपको आर्थिक रूप से अधिक बुद्धिमान बनाएगी।",
        career: "करियर में अचानक संकट, अप्रत्याशित परिवर्तन या चुनौतीपूर्ण परिस्थितियां आ सकती हैं। यह कठिन और अनुमानित समय है, पर यह आपकी वास्तविक क्षमता, सहनशीलता और चरित्र को दिखाएगा। संकट में अपना आत्मविश्वास न खोएं। यह परीक्षा आपको अधिक मजबूत और सक्षम व्यक्ति बनाएगी।",
        health: "स्वास्थ्य में अचानक परिवर्तन या चेतावनी का संकेत आ सकता है। तुरंत चिकित्सकीय ध्यान दें। अपने स्वास्थ्य को गंभीरता से लें। यह परीक्षा आपको अपने स्वास्थ्य के प्रति अधिक जागरूक बनाएगी। सही चिकित्सकीय सलाह लें और इस चुनौती को पार करें - आप इससे अधिक मजबूत होकर निकलेंगे।"
      }
    },
    ja: {
      fool: {
        love: "新しい感情の始まりが始まっています。現在、あなたは恋愛において興奮と緊張を同時に感じています。以前の恋愛パターンから抜け出して、新しい関係経験をする可能性が高いです。恐れを克服して、誠実な感情を表現することが重要であり、このような勇気ある行動が感情の流れをポジティブに変化させるでしょう。",
        wealth: "金銭において新しい機会の始まりを示しています。既存の資産管理方法から離れて、新しい投資や収入源を試す可能性があります。予想外の機会が現れるかもしれませんが、慎重さと計画性を失わないことが重要です。この時期の選択が、将来の財務状況に大きく影響を与える可能性があるため、十分に検討してから決定することをお勧めします。",
        career: "キャリア運勢に新しい挑戦のエネルギーが感じられます。現在の仕事を辞めるか、新しい分野への転職を検討しているかもしれません。異なる方法で仕事を進めることになり、これは成長の機会となる可能性があります。新しい機会に勇気を持って最初の一歩を踏み出せば、予想以上の発展を経験するでしょう。",
        health: "体と心が新しい生活様式への転換点を迎えています。既存の健康管理方法に変化を加える必要があり、新しい運動や食習慣の改善を試す時期です。この変化は最初は奇妙に感じるかもしれませんが、体と心に活気をもたらすでしょう。躊躇せずに新しい始まりに向かって進みましょう。"
      },
      magician: {
        love: "あなたの魅力と表現力が最高潮に達する時期です。感情表現に長けるようになり、相手の心を掴むコミュニケーション能力が強くなります。パートナーとの関係はより深い会話と感情交流が可能になり、独身なら魅力的な縁を結ぶ可能性が高いです。この時期の自信に満ちた表現と心からのコミュニケーションが関係を一段階引き上げることができます。",
        wealth: "あなたが保有している能力と技術が金銭的利益に直結する時期です。現在の技術や特技を活用した追加収入の創出が可能であり、投資やビジネスに必要な洞察力と実行力を備えています。今下した金銭的決定と行動が、将来の財務的成功を決定づける重要な瞬間になるでしょう。十分な計画の下で新しい財務戦略を推し進めれば、良い結果が得られます。",
        career: "現在、あなたはキャリアにおいて最高の能力を発揮できる状態にあります。新しいプロジェクトや機会が現れたら、積極的に参加してください。あなたの能力と技術は十分に認められ、昇進や新しいポジションの機会が生まれるかもしれません。自信を持ってリーダーシップを発揮すれば、キャリア的成功を大きく達成できるでしょう。",
        health: "体のエネルギーが活発になっており、健康状態がポジティブに変化する時期です。定期的な運動や瞑想を通じて、体と心を調整する能力が強くなります。現在の健康的なエネルギーを保ちながら、新しい運動や健康管理法を試してみると、さらに活力ある生活が送られます。あなたの意志力と実行力が健康目標達成の鍵となるでしょう。"
      },
      highPriestess: {
        love: "感情と直感の領域が重要になる時期です。相手の本当の感情を読み取る直感力が高まり、表面的な言葉より心の中の真の意図を理解するようになります。パートナーとのコミュニケーションでは、より深いレベルの理解と共感が可能になり、関係の隠された問題を認識して解決できます。内面の声に耳を傾けながら、真正性のある関係を築いていってください。",
        wealth: "金銭問題において直感と洞察が非常に重要な時期です。表面的な情報だけで判断せず、より深い情報と助言を求める必要があります。投資や金銭的決定の際、隠された落とし穴がある可能性があるため、慎重さが必要です。自分の直感と理性を両方活用すれば、賢明な金銭的選択ができるでしょう。",
        career: "職業では表面的なものより本質を把握することが重要です。組織内の隠された力学関係や業務の真の意味を理解するようになり、これがあなたの強みになります。沈黙と観察を通じて、より多くの情報を得ることができ、賢明な判断で職務における信頼を得られます。より深い分析と省察がキャリア的成功の鍵です。",
        health: "体の小さなシグナルと心理状態の関連性を理解する時期です。ストレスや感情状態が体の健康に与える影響を認識し、瞑想やマインドフルネスを通じて健康を管理する必要があります。表面的な症状治療より根本的な原因を見つけて解決することが重要です。内面の声に耳を傾けながら、精神的健康を優先的に気をつけるべき時期です。"
      },
      empress: {
        love: "愛と感情が豊かで豊富な時期です。相手に十分な愛を表現でき、感情の表現が自然で美しいです。パートナーとの関係はより深まり豊かになり、独身なら真の縁を結ぶ良い時期です。現在の感情を大切にして十分に表現すれば、関係がさらに愛に満ちた状態になるでしょう。",
        wealth: "豊かさと豊富さのエネルギーが金銭の領域に作用します。収入が増加し資産が増える可能性が高く、新しい収入源や投資機会が現れるかもしれません。この時期のポジティブな金銭の流れを見逃さず、慎重に管理すれば、長期的な富の蓄積が可能になるでしょう。現在の豊かさに感謝しながら、適切に分かち合い投資することも、さらに大きな豊かさをもたらすでしょう。",
        career: "職業において最高の能力を発揮できる時期です。新しいプロジェクトや機会が現れたら、積極的に参加してください。あなたの能力と技術は十分に認められ、昇進や新しいポジションの機会が生まれるかもしれません。自信を持ってリーダーシップを発揮すれば、キャリア的成功を大きく達成できるでしょう。",
        health: "体がエネルギーに満ちており、健康状態が最適な状態にあります。積極的な運動と定期的な生活管理により、健康をさらに強化できます。現在の良い健康状態に基づいて、新しい健康目標を立てて実行できる時期です。あなたの意志力と実行力で健康目標を達成できるでしょう。"
      },
      emperor: {
        love: "愛情で明確な幸福感と満足感を感じるようになります。関係が明るくなり、すべてがポジティブに進行する時期です。相手との感情が深まり、未来に対する希望的な計画が立てられます。この幸せな時期を十分に楽しんで感謝しながら進めば、さらに良い関係が築けるでしょう。",
        wealth: "あなたが保有している能力と技術が金銭的利益に直結する時期です。現在の技術や特技を活用した追加収入の創出が可能であり、投資やビジネスに必要な洞察力と実行力を備えています。今下した金銭的決定と行動が、将来の財務的成功を決定づける重要な瞬間になるでしょう。十分な計画の下で新しい財務戦略を推し進めれば、良い結果が得られます。",
        career: "現在、あなたはキャリアにおいて最高の能力を発揮できる状態にあります。新しいプロジェクトや機会が現れたら、積極的に参加してください。あなたの能力と技術は十分に認められ、昇進や新しいポジションの機会が生まれるかもしれません。自信を持ってリーダーシップを発揮すれば、キャリア的成功を大きく達成できるでしょう。",
        health: "体がエネルギーに満ちており、健康状態が最適な状態にあります。積極的な運動と定期的な生活管理により、健康をさらに強化できます。現在の良い健康状態に基づいて、新しい健康目標を立てて実行できる時期です。あなたの意志力と実行力で健康目標を達成できるでしょう。"
      },
      sun: {
        love: "愛情で明確な幸福感と満足感を感じるようになります。関係が明るくなり、すべてがポジティブに進行する時期です。相手との感情が深まり、未来に対する希望的な計画が立てられます。この幸せな時期を十分に楽しんで感謝しながら進めば、さらに良い関係が築けるでしょう。",
        wealth: "あなたの財務が明るくなり、すべての金銭取引がスムーズに進行する時期です。収入が安定しており増加する可能性が高く、投資収益からもポジティブな結果が期待できます。新しい金銭的機会が明確に現れ、これをうまく掴めば大きな成功が達成できます。現在のポジティブな金銭運を最大限に活用してください。",
        career: "キャリアで明るい未来が広がる時期です。あなたの仕事が高く評価され、昇進や新しい可能性の機会が現れるかもしれません。チーム内でのあなたの位置が強くなり、すべてのプロジェクトがうまく進行する可能性が高いです。現在のポジティブなキャリア運に基づいて、自信を持って業務を推し進めれば、大きな成果が得られるでしょう。",
        health: "体と心が活気に満ちた状態にあります。十分な活力とエネルギーで、すべての活動を積極的に遂行できます。この良い健康状態を保ちながら、定期的な運動とポジティブな思考を続ければ、長期的な健康が保障されるでしょう。"
      },
      moon: {
        love: "感情が繊細であり、直感が重要になってきます。相手の内面的な感情を深く理解でき、感情的な結びつきが深まります。しかし、不安や疑いが生じるかもしれないため、誠実な対話が誤解を解くために必要です。この時期の感情的変化は、関係を成熟させる機会となります。",
        wealth: "金銭が不明確または変動性がある時期です。投資判断には注意が必要であり、隠れた情報や落とし穴について十分に確認してください。金銭状況が不明確なら、専門家のアドバイスを求めることが良いでしょう。現在は新しい投資より既存資産を守ることに集中する方が賢明でしょう。",
        career: "職業で混乱または不明確な方向性を感じるかもしれません。業務の方向が不明確だったり、コミュニケーションがスムーズに流れないかもしれません。これは慎重さを保ち、正確な情報を集めて状況を理解する必要があります。困難を克服し関係を整理すれば、より明確な職業的方向が明らかになるでしょう。",
        health: "体と心に不安定性があるかもしれません。睡眠の問題やストレスからの体の症状が現れるかもしれず、十分な休息が必要です。瞑想やヨガのような活動が心の安定に役立ちます。感情を管理し、穏やかな思考を保つことで、健康の回復が可能になるでしょう。"
      },
      star: {
        love: "希望と霊感に満ちた恋愛時期です。相手との未来についての希望が増し、関係が進展する可能性が高いです。現在の結びつきを大切にし、一緒に前向きな未来計画を立てられます。この希望に満ちた時期に十分な感情表現をすれば、関係はより堅固になるでしょう。",
        wealth: "金銭的希望と機会が現れます。あなたの金銭目標に一歩近づきており、新しい機会や道が見えます。継続的な努力と慎重な計画により、金銭目標が達成できるでしょう。希望を失わずに現在のポジティブなエネルギーを保つことで、経済的成功が得られます。",
        career: "キャリアで明るい見通しと希望が生まれます。これまで追求してきたキャリア目標が現実に近づいており、新しい機会が現れるかもしれません。現在の努力が認められ始めており、より大きなステージへ進む可能性もあります。希望を持って着実に努力すれば、職業的な夢が実現できるでしょう。",
        health: "健康への希望と回復のエネルギーが現れます。健康状態が改善しており、未来の健康についての希望が生まれます。継続的な健康管理とポジティブな姿勢により、良い健康を保つことができるでしょう。現在の改善された健康状態に感謝し、それを保つための努力を続けてください。"
      },
      death: {
        love: "恋愛で以前の関係パターンが変化しています。既存の関係が終わり、新しい段階に入り、これは成長の機会です。別れがあっても、より良い結びつきに繋がる可能性があります。現在の変化を受け入れ、新しい可能性に心を開いてみてください。",
        wealth: "金銭状況に根本的な変化が起こっています。既存の金銭管理方法や収入源が変わるかもしれず、これは新しい機会として機能できます。現在の金銭状況は終わりを迎え、新しい金銭構造が始まる時点です。変化を恐れず、新しい機会をつかんでください。",
        career: "キャリアで根本的な転換が起こっています。既存の職務や企業を離れて、新しい道へ進む可能性があり、これはより大きな成長の機会となるかもしれません。現在の仕事は終わりを迎え、新しいキャリア段階が始まる時点です。変化を受け入れ、新しい機会を積極的に模索してください。",
        health: "体とライフスタイルの習慣に大きな変化が必要です。既存の健康管理方法が有効でなくなる可能性があり、新しいアプローチを試す必要があります。これはより健康的な生活への転換を意味します。変化を受け入れ、新しいライフスタイルを開始することで、より良い健康が実現できるでしょう。"
      },
      tower: {
        love: "恋愛で予期しない紛争または変化が生じるかもしれません。既存の関係構造が揺らぎ、不安定になる可能性があり、困難な時期かもしれません。しかし、この危機により関係がより強くなる可能性があります。現在の困難を一緒に克服し、本物の信頼を築いてください。",
        wealth: "金銭に急激な変化または損失が生じるかもしれません。予期しない支出または投資損失が生じる可能性があり、慎重さが必要です。現在は新しい投資より既存資産を守ることに焦点を当てるべきです。危機を賢く対処することで、より強固な金銭的基礎を構築できます。",
        career: "キャリアで急激な変化または危機が生じるかもしれません。予期しない業務変化または組織再編が起こる可能性があります。現在の困難を克服することで、あなたの真の能力が明かされるでしょう。危機を機会に変えてください。",
        health: "健康に急激な変化が必要です。現在の健康状態が悪化する可能性があり、即座の対応が必要です。専門家のコンサルテーションを求め、体の信号に耳を傾けてください。現在の危機を通じて健康の重要性を理解し、根本的な変化を始めることで、より良い健康が実現できるでしょう。"
      }
    },
    zh: {
      fool: {
        love: "爱情中新的开始正在启动。你目前在爱情生活中同时感受到兴奋和紧张。经历新的关系模式的可能性很高。克服恐惧并表达你真诚的感受很重要,这会积极改变感情流。",
        wealth: "金钱中新机会开始出现。你可能会远离现有的财务管理方式，尝试新的投资或收入来源。可能会出现意想不到的机会，但保持谨慎和计划很重要。此时的选择可能会大大影响你未来的财务状况。",
        career: "职业中感受到新的挑战能量。你可能在考虑离开现有工作或转向新领域。你将以不同的方式推进工作，这可以成为成长的机会。如果你鼓起勇气，向新机会迈出第一步，你将体验到意想不到的发展。",
        health: "你的身体和心灵处于向新生活方式转变的转折点。你需要改变现有的健康管理方法，并尝试新的运动或饮食改善。这种改变可能最初感觉陌生，但它会为你的身体和心灵注入活力。不要犹豫，向新的开始前进。"
      },
      magician: {
        love: "你的魅力和表现力达到高峰。你在表达情感方面变得熟练，通过沟通增强了俘获对方心动的能力。与伴侣的关系变得更深层次的情感交流。如果你是单身，有很高的可能性遇见有吸引力的人。此时的自信表达和真诚沟通可以将关系提升到下一个水平。",
        wealth: "你的能力和技能转化为财务回报。你可以利用现有的技能或专长创造额外收入，并具备投资或业务所需的洞察力和执行力。你现在做出的财务决定和行动将决定你未来的财务成功。如果你在充分计划下推行新的财务策略，可以取得良好成果。",
        career: "你目前处于可以在职业中最好地展示自己能力的状态。如果出现新项目或机会，要积极参与。你的能力和技能将得到充分认可，可能会出现晋升或新职位的机会。如果你满怀信心地行使领导力，可以取得巨大的职业成功。",
        health: "你的身体能量变得活跃，你的健康状况发生积极变化。通过定期运动或冥想，你增强了调节身体和心灵的能力。在保持这种健康能量的同时，如果你尝试新的运动或健康管理方法，可以过上更充满活力的生活。你的意志力和执行力将是实现健康目标的关键。"
      },
      highPriestess: {
        love: "情感和直觉的领域变得重要。你开发出了读取对方真实感受的敏锐直觉，理解表面言语之外的真实意图。与伴侣的沟通中可能形成更深层次的理解和同情。内心听从内心的声音，创造真诚的关系。",
        wealth: "在财务问题上，直觉和洞察力至关重要。不要仅基于表面信息做出判断，寻求更深层次的信息和建议。财务决定可能存在隐藏的陷阱，所以需要谨慎。同时使用直觉和理性将能帮助你做出明智的财务选择。",
        career: "在职业中，理解本质而非表面很重要。你开始理解组织内的隐藏动态和工作的真正意义，这成为你的优势。通过沉默和观察，你可以获得更多信息，通过明智的判断在职责中赢得信任。更深层的分析和反思是职业成功的关键。",
        health: "现在是理解小的身体信号与心理状态之间联系的时期。认识压力和情绪如何影响身体健康，通过冥想或正念来管理健康。比起表面症状治疗，更重要的是找到并解决根本原因。现在是优先照顾心理健康的时期。"
      },
      empress: {
        love: "爱情和感情充满而丰富。你可以向对方表达充分的爱，感情表达自然而美妙。与伴侣的关系变得更深更丰富，如果你是单身，这是建立真正缘分的好时期。珍视当前的感受，充分表达它，关系将变得更充满爱。",
        wealth: "丰富和丰盈的能量影响金钱领域。收入增加，资产增长的可能性很高，可能会出现新的收入来源或投资机会。不要错过这个时期的积极金钱流，谨慎管理可以实现长期财富积累。感谢当前的丰裕，适当分享和投资也会带来更大的丰裕。",
        career: "创意和丰盛的表达在职业领域绽放。你的创意想法和表达能力在工作中得到高度评价，对团队产生积极影响。这个时期提出的项目或建议可能获得良好响应，职业发展的机会可能会出现。充分发挥你的能力，重视与团队成员的协作，可以取得巨大成功。",
        health: "身体和精神充满活力。自然中的活动或户外运动会特别有效。充足的营养摄入和定期运动可以最大限度地保持身体活力。在保持这种积极的健康状态的同时创造新的健康习惯，可以过上更加充满活力的生活。"
      },
      emperor: {
        love: "爱情中需要领导力和责任感。你会想要引导和保护对方，并倾向于主导关系中的决定。你在关系中的意愿和计划扮演重要角色，负责任的态度会赢得对方的信任。但要避免过于专制，要充分考虑对方的意见。",
        wealth: "财务中权威和控制变得重要。通过明确的财务计划和规律的管理，你可以完全控制你的经济状况。在投资或业务中，你可以展现领导力和决策力，可以期待好结果。基于当前的权威和影响力推行新的财务策略，可以取得巨大成功。",
        career: "职业中领导力和影响力达到高峰。你的决策力和推动力得到高度评价，可能会出现领导团队的机会。如果你主动引领局面并提供明确的方向，可以在职位上取得巨大成功。现在是以自信心对待你的能力，负责任地执行职责的时期。",
        health: "身体强壮，充满能量。通过积极的运动和规律的生活管理，可以进一步强化健康。这是基于当前良好的健康状态，可以设定新的健康目标并推行的时期。你的意志力和执行力可以实现健康目标。"
      },
      sun: {
        love: "爱情中明确感受到幸福感和满足感。关系变得明亮，一切都以积极方向进行。与对方的感情加深，可以为未来做出充满希望的计划。充分享受这个幸福时期，心存感谢地前进，可以创造更好的关系。",
        wealth: "财务变得明亮，所有金钱交易顺利进行。收入稳定且可能增加，投资收益也可期待积极结果。新的金钱机会明确出现，如果你很好地抓住它，可以取得巨大成功。最大化利用当前的积极财务运。",
        career: "职业中光明的未来正在展开。你的工作得到高度评价，可能会出现晋升或新机会。你在团队中的地位加强，所有项目顺利进行的可能性很高。基于当前的积极职业运，自信地推进工作，可以取得巨大成果。",
        health: "健康状况达到高峰。身体和精神都充满光明和活力。拥有充足的活力和能量，可以积极进行所有活动。保持这种良好的健康状态，同时继续定期运动和积极的心态，可以保证长期健康。"
      },
      moon: {
        love: "感情变得细腻，直觉变得重要。你可以深入理解对方内在的感受，情感联系加深。但可能会产生不安或怀疑，需要诚实的对话来消除误解。这个时期的情感变化可以成为使关系更加成熟的机会。",
        wealth: "金钱存在不确定性或变动性的时期。投资决定需要谨慎，隐藏的信息或陷阱可能存在，需要充分确认。如果财务状况不清楚，最好寻求专家建议。现在比起新的投资，专注于保护现有资产会更明智。",
        career: "职业中可能感到混淆或缺乏方向。工作的方向可能不清楚或沟通不顺畅。此时需要保持谨慎，通过准确收集信息来理解情况。克服困难并理顺关系后，更明确的职业方向会出现。",
        health: "身体和精神可能存在不稳定性。可能出现睡眠问题或来自压力的身体症状，需要充分休息。冥想或瑜伽等活动可能有助于心理稳定。管理好情绪并保持平和的心态，可以恢复健康。"
      },
      star: {
        love: "充满希望和灵感的爱情时期。对与对方的未来充满希望，关系很可能发展。珍视当前的缘分，可以一起为未来做出积极计划。在这个充满希望的时期充分表达感受，关系会变得更加牢固。",
        wealth: "出现财务希望和机会。你在朝着金钱目标前进，新的机会或道路看得清清楚楚。通过持续努力和谨慎计划，可以实现财务目标。不失去希望，保持当前的积极能量，可以获得经济成功。",
        career: "职业中出现光明的前景和希望。一直追求的职业目标正在变为现实，可能会出现新的机会。当前的努力开始得到认可，可能有更大的舞台出现。保持希望并持续努力，可以实现职业梦想。",
        health: "健康中出现希望和恢复的能量。健康状况在改善，对未来的健康产生希望。通过持续的健康管理和积极的态度，可以维持良好的健康。对当前改善的健康状态心存感谢，继续努力维持它。"
      },
      death: {
        love: "爱情中以前的关系模式在改变。现有关系可能结束，进入新阶段，这是成长的机会。即使有分离，也可能导向更好的缘分。接受当前的变化，向新的可能性敞开心扉。",
        wealth: "财务状况发生根本性变化。现有的财务管理方法或收入来源可能改变，这可以作为新的机会发挥作用。当前的财务状况正在结束，新的财务结构开始的时刻。不要害怕变化，抓住新的机会。",
        career: "职业中发生根本性转变。可能离开现有职务或公司，进入新的道路，这可能成为更大成长的机会。当前的工作正在结束，新的职业阶段开始。接受变化，主动探索新的机会。",
        health: "身体和生活习惯需要进行大的改变。现有的健康管理方式可能不再有效，需要尝试新的方法。这意味着向更健康的生活转变。接受变化并开始新的生活方式，可以创造更好的健康状态。"
      },
      tower: {
        love: "爱情中可能出现意想不到的冲突或变化。现有的关系结构可能动摇，变得不稳定，这可能是困难时期。但这场危机也可能使关系变得更加坚强。一起克服当前的困难，建立真正的信任。",
        wealth: "金钱中可能出现急剧的变化或损失。可能出现意想不到的支出或投资损失，需要谨慎。现在应该专注于保护现有资产而不是进行新投资。明智地应对危机，可以建立更强固的财务基础。",
        career: "职业中可能出现急剧的变化或危机。可能出现意想不到的工作变化或组织重组。克服当前的困难，你真正的能力会得到展现。将危机变成机会。",
        health: "健康中需要急剧的改变。当前的健康状况可能恶化，需要立即采取行动。寻求专家咨询，听取身体的信号。通过理解当前危机中健康的重要性，并开始根本性的改变，可以实现更好的健康。"
      }
    },
    es: {
      fool: {
        love: "Nuevos comienzos emocionales están comenzando. Actualmente sientes tanto emoción como tensión en tu vida amorosa. Hay una alta probabilidad de experimentar nuevos patrones de relación. Es importante superar el miedo y expresar tus sentimientos sinceros, lo que transformará positivamente el flujo emocional.",
        wealth: "Nuevas oportunidades están comenzando en tus finanzas. Puedes alejarte de tu estilo actual de gestión financiera e intentar nuevas inversiones o fuentes de ingresos. Pueden aparecer oportunidades inesperadas, pero es importante mantener la precaución y la planificación. Esta elección en este momento podría influir significativamente en tu situación financiera futura.",
        career: "Se siente la energía de nuevos desafíos en tu fortuna laboral. Puedes estar considerando dejar tu trabajo actual o hacer una transición a un nuevo campo. Avanzarás en el trabajo de una manera diferente, lo que puede ser una oportunidad de crecimiento. Si tomas coraje y das el primer paso hacia nuevas oportunidades, experimentarás un desarrollo inesperado.",
        health: "Tu cuerpo y mente están en un punto de inflexión hacia un nuevo estilo de vida. Necesitas hacer cambios en tus métodos actuales de gestión de la salud e intentar nuevos ejercicios o mejoras dietéticas. Este cambio puede parecer desconocido al principio, pero vigorizará tu cuerpo y mente. No dudes y avanza hacia un nuevo comienzo."
      },
      magician: {
        love: "Tu encanto y expresividad alcanzan su apogeo. Te vuelves experto en expresar emociones y fortaleces tu capacidad de captar el corazón de otra persona a través de la comunicación. Tu relación con tu pareja se vuelve un intercambio emocional más profundo y conexión. Si estás soltero, hay una alta probabilidad de conocer a una persona atractiva. Tu expresión segura y comunicación sincera durante este tiempo pueden elevar la relación al siguiente nivel.",
        wealth: "Tus habilidades y destrezas se traducen en retornos financieros. Puedes crear ingresos adicionales utilizando tus habilidades o experiencia actuales, y posees el conocimiento y la ejecución necesarios para la inversión o negocios. La decisión y acción financiera que tomas ahora determinarán tu éxito financiero futuro. Si persigues nuevas estrategias financieras con planificación suficiente, puedes lograr buenos resultados.",
        career: "Actualmente estás en un estado donde puedes demostrar mejor tus habilidades en tu carrera. Si aparecen nuevos proyectos u oportunidades, participa activamente. Tus habilidades y destrezas serán suficientemente reconocidas, y pueden surgir oportunidades de promoción o nuevas posiciones. Si ejerces el liderazgo con confianza, puedes lograr un gran éxito profesional.",
        health: "Tu energía corporal se está volviendo activa, y tu salud está cambiando positivamente. A través del ejercicio regular o meditación, fortaleces tu capacidad de regular tu cuerpo y mente. Mientras mantienes esta energía saludable, si intentas nuevos ejercicios o métodos de gestión de la salud, puedes vivir una vida más vibrante. Tu fuerza de voluntad y ejecución serán clave para lograr tus objetivos de salud."
      },
      highPriestess: {
        love: "El reino de la emoción y la intuición se vuelve importante. Desarrollas una intuición elevada para leer los verdaderos sentimientos de la otra persona, y comprendes las intenciones genuinas más allá de las palabras superficiales. Es posible una comprensión más profunda y empatía en la comunicación con tu pareja. Escucha tu voz interior y crea relaciones genuinas.",
        wealth: "La intuición y la perspicacia son cruciales en asuntos financieros. No juzgues solo basándote en información superficial y busca información y consejos más profundos. Las decisiones financieras pueden tener trampas ocultas, por lo que la precaución es necesaria. Usando tanto la intuición como la razón juntas habilitarás elecciones financieras sabias.",
        career: "En tu carrera, comprender la esencia en lugar de la superficie es importante. Comprendes las dinámicas ocultas dentro de la organización y el verdadero significado del trabajo, lo que se convierte en tu fortaleza. A través del silencio y la observación, puedes obtener más información y construir confianza en tu rol a través del juicio sabio. El análisis más profundo y la reflexión son clave para el éxito profesional.",
        health: "Es hora de entender la conexión entre las pequeñas señales del cuerpo y los estados psicológicos. Reconoce cómo el estrés y las emociones afectan la salud física, y maneja la salud a través de la meditación o la conciencia plena. Es más importante encontrar y resolver las causas fundamentales que el tratamiento de síntomas superficiales. Este es un momento para priorizar la salud mental."
      },
      empress: {
        love: "El amor y las emociones están llenos de abundancia. Puedes expresar suficiente amor a la otra persona, y la expresión emocional es natural y hermosa. Tu relación con tu pareja se vuelve más profunda y abundante, y si estás soltero, este es un buen momento para construir una verdadera conexión del destino. Aprecia tus sentimientos actuales y exprésalos plenamente, y la relación se volverá más llena de amor.",
        wealth: "La energía de la abundancia y la plenitud actúa en el reino financiero. El ingreso aumenta, y la posibilidad de que los activos crezcan es alta, y pueden aparecer nuevas fuentes de ingresos u oportunidades de inversión. No pierdas el flujo positivo de dinero de este período, y una gestión prudente puede lograr la acumulación de riqueza a largo plazo. Agradece la abundancia actual, y compartir e invertir voluntariamente también traerá mayor abundancia.",
        career: "La expresión creativa y la abundancia florecen en el campo profesional. Tus ideas creativas y capacidad de expresión son muy apreciadas en el trabajo, causando un impacto positivo en el equipo. Los proyectos o sugerencias presentados durante este período pueden recibir una buena respuesta, y pueden surgir oportunidades de desarrollo profesional. Desplegar plenamente tus habilidades y valorar la colaboración con los miembros del equipo puede lograr un gran éxito.",
        health: "El cuerpo y el espíritu están llenos de vitalidad. Las actividades en la naturaleza o los deportes al aire libre serán particularmente efectivos. La ingesta nutricional adecuada y el ejercicio regular pueden maximizar el mantenimiento de la vitalidad corporal. Al mantener este estado de salud positivo y crear nuevos hábitos saludables, puedes vivir una vida más llena de vitalidad."
      },
      emperor: {
        love: "El liderazgo y la responsabilidad se requieren en el amor. Quieres guiar y proteger a la otra persona, y tiendes a dominar las decisiones en la relación. Tu voluntad y planes en la relación juegan un papel importante, y una actitud responsable ganará la confianza de la otra persona. Sin embargo, debes evitar ser demasiado autoritario y considerar plenamente las opiniones de la otra persona.",
        wealth: "La autoridad y el control se vuelven importantes en las finanzas. A través de la planificación financiera clara y la gestión regular, puedes controlar completamente tu situación económica. En inversiones o negocios, puedes ejercer liderazgo y poder de decisión, y puedes esperar buenos resultados. Implementar nuevas estrategias financieras basadas en tu autoridad e influencia actual puede lograr un gran éxito.",
        career: "El liderazgo y la influencia alcanzan su pico en la carrera. Tu poder de decisión e impulso de impulso se valoran altamente, y pueden surgir oportunidades para liderar un equipo. Si diriges activamente la situación y proporcionas una dirección clara, puedes lograr un gran éxito en tu posición. Este es un momento para tener confianza en tus habilidades y ejecutar tus responsabilidades de manera responsable.",
        health: "El cuerpo es fuerte y está lleno de energía. A través del ejercicio activo y la gestión regular de la vida, puedes fortalecer aún más tu salud. Este es un momento para establecer nuevos objetivos de salud sobre la base del estado de salud actual bueno y perseguirlos. Tu fuerza de voluntad y ejecución pueden lograr objetivos de salud."
      },
      sun: {
        love: "Experimentas una clara felicidad y satisfacción en el amor. La relación se ilumina, y todo progresa de manera positiva. El sentimiento con la otra persona se profundiza, y se pueden hacer planes esperanzadores para el futuro. Si disfrutas completamente de este período feliz con gratitud y avanzas, puedes crear una relación aún mejor.",
        wealth: "Las finanzas se iluminan, y todos los asuntos monetarios avanzan sin problemas. Los ingresos son estables y es probable que aumenten, y los rendimientos de inversión también pueden esperar resultados positivos. Nuevas oportunidades financieras aparecen claramente, y si las atrapas bien, puedes lograr un gran éxito. Maximiza el uso de tu fortuna monetaria positiva actual.",
        career: "Un futuro brillante se despliega en la carrera. Tu trabajo es altamente valorado, y pueden surgir oportunidades de promoción o nuevas posibilidades. Tu posición dentro del equipo se fortalece, y es probable que todos los proyectos progresensuavemente. Con base en tu fortuna laboral positiva actual, si avanzas en el trabajo con confianza, puedes lograr grandes logros.",
        health: "Tu salud alcanza su pico. El cuerpo y la mente están en un estado brillante y lleno de vitalidad. Con suficiente vitalidad y energía, puedes realizar activamente todas las actividades. Si mantienes este buen estado de salud y continúas con ejercicio regular y una actitud positiva, se puede garantizar una salud a largo plazo."
      },
      moon: {
        love: "Las emociones se vuelven delicadas y la intuición se vuelve importante. Puedes entender profundamente los sentimientos internos de la otra persona, y la conexión emocional se profundiza. Sin embargo, la inseguridad o la duda pueden surgir, por lo que es necesario un diálogo honesto para aclarar los malentendidos. Este cambio emocional durante este período puede ser una oportunidad para madurar la relación.",
        wealth: "Las finanzas tienen un período de incertidumbre o volatilidad. Se requiere precaución en las decisiones de inversión, y puede haber información oculta o trampas que necesitan confirmación suficiente. Si la situación financiera es poco clara, es mejor buscar el consejo de un experto. Actualmente, es más sabio concentrarse en proteger los activos existentes que en nuevas inversiones.",
        career: "Puedes sentir confusión o falta de dirección en tu carrera. La dirección del trabajo puede ser poco clara o la comunicación puede no fluir sin problemas. En este caso, es necesario mantener la precaución y reunir información precisa para entender la situación. Después de superar las dificultades y aclarar las relaciones, una dirección laboral más clara emergirá.",
        health: "El cuerpo y la mente pueden tener inestabilidad. Pueden aparecer problemas de sueño o síntomas corporales del estrés, requiriendo descanso suficiente. Las actividades como la meditación o el yoga pueden ayudar con la estabilidad mental. Al manejar las emociones y mantener una actitud de pensamiento tranquilo, la recuperación de la salud será posible."
      },
      star: {
        love: "Un período de amor lleno de esperanza e inspiración. La esperanza en el futuro con la otra persona aumenta, y la relación es probable que progrese. Valorar la conexión actual y pueden hacer planes futuros positivos juntos. Si expresas plenamente la emoción durante este período lleno de esperanza, la relación se volverá más sólida.",
        wealth: "Aparecen esperanza y oportunidades financieras. Estás acercándote a tu objetivo financiero, y nuevo camino de oportunidad se ve claramente. A través de esfuerzo continuo y planificación cuidadosa, se puede lograr el objetivo financiero. Sin perder la esperanza y mantener la energía positiva actual, se puede lograr el éxito económico.",
        career: "Una perspectiva brillante y esperanza surgen en la carrera. El objetivo de carrera que has perseguido se está acercando a la realidad, y pueden surgir nuevas oportunidades. Tu esfuerzo actual está comenzando a ser reconocido, y hay una posibilidad de pasar a una etapa más grande. Con esperanza y esfuerzo consistente, se puede realizar el sueño profesional.",
        health: "Esperanza y energía de recuperación aparecen en la salud. El estado de salud está mejorando, y surge la esperanza para la salud futura. A través de la gestión continua de la salud y una actitud positiva, se puede mantener una buena salud. Agradece el estado de salud mejorado actual y continúa el esfuerzo para mantenerlo."
      },
      death: {
        love: "El patrón de relación anterior está cambiando en el amor. La relación existente puede terminar, entrando en una nueva etapa, y esto es una oportunidad de crecimiento. Incluso si hay separación, puede conducir a una conexión mejor. Acepta el cambio actual y abre tu corazón a nuevas posibilidades.",
        wealth: "Está ocurriendo un cambio fundamental en la situación financiera. El método de gestión financiera existente o la fuente de ingresos pueden cambiar, y esto puede funcionar como una nueva oportunidad. La situación financiera actual está llegando a su fin, y está comenzando una nueva estructura financiera. No temas el cambio y captura la nueva oportunidad.",
        career: "Está ocurriendo una transformación fundamental en la carrera. Puedes dejar tu deber o empresa existente y avanzar en un nuevo camino, lo que puede ser una oportunidad de mayor crecimiento. El trabajo actual está llegando a su fin, y está comenzando una nueva etapa de carrera. Acepta el cambio y explora activamente nuevas oportunidades.",
        health: "Se requiere un cambio importante en el cuerpo y los hábitos de estilo de vida. El método de gestión de la salud existente puede no ser más efectivo, necesitando intentar nuevos enfoques. Esto significa una transición a un estilo de vida más saludable. Acepta el cambio e inicia un nuevo estilo de vida, y se puede crear un estado de salud mejor."
      },
      tower: {
        love: "Puede haber conflicto o cambio inesperado en el amor. La estructura de relación existente puede tambalearse, volviéndose inestable, y esto puede ser un período difícil. Sin embargo, esta crisis también puede fortalecer la relación. Supera la dificultad actual junto con tu pareja y construye una confianza verdadera.",
        wealth: "Puede haber cambio abrupto o pérdida en las finanzas. Puede haber gasto inesperado o pérdida de inversión, requiriendo precaución. Ahora debes concentrarte en proteger los activos existentes en lugar de hacer nuevas inversiones. Al tratar la crisis de manera inteligente, se puede construir una base financiera más sólida.",
        career: "Puede haber cambio abrupto o crisis en la carrera. Puede haber cambio de trabajo inesperado u reorganización organizacional. Al superar la dificultad actual, tus verdaderas habilidades se revelarán. Convierte la crisis en una oportunidad.",
        health: "Se requiere un cambio abrupto en la salud. El estado de salud actual puede empeorar, requiriendo una acción inmediata. Busca consulta de expertos y escucha las señales del cuerpo. Al entender la importancia de la salud en la crisis actual e iniciar un cambio fundamental, se puede realizar una mejor salud."
      }
    },
    de: {
      fool: {
        love: "Neue emotionale Anfänge beginnen. Sie fühlen derzeit sowohl Vorfreude als auch Angst vor Veränderungen. Es besteht eine hohe Wahrscheinlichkeit, neue Beziehungsmuster zu erleben. Es ist wichtig, Angst zu überwinden und Ihre wahren Gefühle auszudrücken, was den emotionalen Fluss positiv verändert.",
        wealth: "Neue Möglichkeiten beginnen in Ihren Finanzen. Sie können sich von Ihrem derzeitigen Finanzmanagement-Stil entfernen und neue Investitionen oder Einkommensquellen versuchen. Unerwartete Möglichkeiten können erscheinen, aber es ist wichtig, Vorsicht und Planung beizubehalten. Diese Wahl in diesem Moment könnte Ihre zukünftige finanzielle Situation erheblich beeinflussen.",
        career: "Die Energie neuer Herausforderungen ist in Ihrer Berufsvorhersage zu spüren. Sie könnten erwägen, Ihren derzeitigen Job zu verlassen oder in ein neues Feld zu wechseln. Sie werden auf andere Weise in der Arbeit voranschreiten, was eine Wachstumschance sein kann. Wenn Sie Mut haben und den ersten Schritt zu neuen Möglichkeiten wagen, werden Sie unerwartete Entwicklungen erleben.",
        health: "Ihr Körper und Geist sind an einem Wendepunkt zu einem neuen Lebensstil. Sie müssen Änderungen an Ihren derzeitigen Gesundheitsmanagemantmethoden vornehmen und neue Übungen oder Ernährungsverbesserungen versuchen. Diese Veränderung mag am Anfang fremd erscheinen, aber sie wird Ihren Körper und Geist beleben. Zögern Sie nicht und schreiten Sie zu einem neuen Anfang vor."
      },
      magician: {
        love: "Ihr Charme und Ihre Ausdrucksfähigkeit erreichen ihren Höhepunkt. Sie werden geübt im Ausdrücken von Emotionen und stärken Ihre Fähigkeit, das Herz einer anderen Person durch Kommunikation zu gewinnen. Ihre Beziehung mit Ihrem Partner wird ein tieferes emotionales Austausch und Verbindung. Wenn Sie single sind, besteht eine hohe Wahrscheinlichkeit, eine attraktive Person zu treffen. Ihr selbstbewusstes Ausdrücken und aufrichtige Kommunikation während dieser Zeit können die Beziehung auf die nächste Ebene heben.",
        wealth: "Ihre Fähigkeiten und Talente übersetzen sich in finanzielle Renditen. Sie können zusätzliches Einkommen unter Verwendung Ihrer Fähigkeiten oder derzeitigen Erfahrung schaffen, und Sie haben die Einsicht und Ausführung, die für Investitionen oder Geschäftstätigkeit notwendig sind. Die finanzielle Entscheidung und Maßnahme, die Sie jetzt treffen, wird Ihren zukünftigen finanziellen Erfolg bestimmen. Wenn Sie neue finanzielle Strategien mit ausreichender Planung verfolgen, können Sie gute Ergebnisse erzielen.",
        career: "Sie sind derzeit in einem Zustand, in dem Sie Ihre Fähigkeiten in Ihrer Karriere besser demonstrieren können. Wenn neue Projekte oder Möglichkeiten erscheinen, nehmen Sie aktiv teil. Ihre Fähigkeiten und Talente werden ausreichend anerkannt, und Beförderungschancen oder neue Positionen können entstehen. Wenn Sie Führung mit Selbstvertrauen ausüben, können Sie großen beruflichen Erfolg erzielen.",
        health: "Ihre Körperenergie wird aktiv und Ihre Gesundheit ändert sich positiv. Durch regelmäßige Übung oder Meditation stärken Sie Ihre Fähigkeit, Ihren Körper und Geist zu regulieren. Während Sie diese gesunde Energie behalten, können Sie durch den Versuch neuer Übungen oder Gesundheitsmanagemantmethoden ein lebendigeres Leben führen. Ihr Wille und Ihre Ausführung werden essentiell sein, um Ihre Gesundheitsziele zu erreichen."
      },
      highPriestess: {
        love: "Der Bereich von Emotion und Intuition wird wichtig. Sie entwickeln eine hohe Intuition, um die wahren Gefühle der anderen Person zu lesen, und Sie verstehen aufrichtige Absichten jenseits oberflächlicher Worte. Tieferes Verständnis und Empathie werden in der Kommunikation mit Ihrem Partner möglich. Hören Sie auf Ihre innere Stimme und schaffen Sie aufrichtige Beziehungen.",
        wealth: "Intuition und Einsicht sind in Finanzangelegenheiten entscheidend. Urteilen Sie nicht nur auf der Grundlage oberflächlicher Informationen und suchen Sie nach tieferen Informationen und Ratschlägen. Finanzielle Entscheidungen können versteckte Fallstricke enthalten, daher ist Vorsicht notwendig. Durch Verwendung von Intuition und Vernunft können Sie vernünftige finanzielle Entscheidungen treffen.",
        career: "In Ihrer Karriere ist das Verständnis der Essenz statt der Oberfläche wichtig. Sie verstehen die verborgenen Dynamiken innerhalb der Organisation und die wahre Bedeutung der Arbeit, was Ihre Stärke wird. Durch Stille und Beobachtung können Sie mehr Informationen erhalten und Vertrauen in Ihre Rolle durch weise Urteilskraft aufbauen. Tiefere Analyse und Überlegung sind für beruflichen Erfolg essentiell.",
        health: "Es ist Zeit, die Verbindung zwischen kleinen Körpersignalen und psychologischen Zuständen zu verstehen. Erkennen Sie, wie Stress und Emotionen die körperliche Gesundheit beeinflussen, und verwalten Sie die Gesundheit durch Meditation oder Achtsamkeit. Es ist wichtiger, Grundursachen zu finden und zu lösen als oberflächliche Symptome zu behandeln. Dies ist ein Moment, um Ihre psychische Gesundheit zu priorisieren."
      },
      empress: {
        love: "Kreative und reichhaltige Energie erfüllt diese Phase. Ihre Gefühle werden tiefergelegt, und Ihr Vertrauensverhältnis vertieft sich. Diese Zeit ist von natürlicher Schönheit und Charme erfüllt, und andere werden sich von Ihnen angezogen fühlen. Wenn Sie in einer Beziehung sind, vertiefen Sie Ihre emotionale Bindung durch offene Kommunikation. Wenn Sie single sind, können neue Liebesmöglichkeiten auftauchen.",
        wealth: "Abundance und materielle Fülle sind auf dem Weg. Neue finanzielle Chancen entstehen, und Sie können Investitionen oder neue Geschäftsideen erfolgreich durchführen. Dies ist eine Zeit für großzügiges Teilen und Investitionen, die sich langfristig vermehren. Vertrauen Sie auf Ihre finanzielle Einsicht und ergreifen Sie mutige Maßnahmen.",
        career: "Kreative Ideen und innovative Projekte tragen Früchte. Ihre beruflichen Bemühungen werden anerkannt, und neue Chancen entstehen. Dies ist eine gute Zeit, um Ihre Fähigkeiten hervorzuheben und neue Rollen oder Projekte zu ergreifen. Mit Kreativität und Selbstvertrauen können Sie außergewöhnliche Erfolge in Ihrer Karriere erzielen.",
        health: "Ihre Energie ist positiv und ausgeglichen. Dies ist eine Zeit für Pflegeverhalten: ausreichend Ruhe, gesunde Ernährung und positive Aktivitäten. Genießen Sie körperliche Aktivitäten und achten Sie auf die Signale Ihres Körpers. Eine liebevolle Haltung gegenüber sich selbst hilft, langfristige Gesundheit aufzubauen."
      },
      emperor: {
        love: "Führung und Vertrauensfähigkeit sind während dieser wichtigen Phase erforderlich. Sie haben eine Position erreicht, Situationen zu kontrollieren. Sie sollten Ihre Gefühle ausdrücken und Klarheit in Ihrer Beziehung schaffen. Proaktive Maßnahmen und klare Kommunikation werden Missverständnisse klären. Mit Selbstvertrauen können Sie eine stärkere Beziehung aufbauen.",
        wealth: "Finanzielle Kontrolle und strategische Entscheidungen sind jetzt erforderlich. Sie haben die Ressourcen, auf denen Sie aufbauen können, und können klare Ziele setzen. Entscheidungsfreudigkeit und proaktive Maßnahmen führen zu finanziellem Erfolg. Mit kluger Planung und Selbstvertrauen erreichen Sie wirtschaftliche Sicherheit.",
        career: "Dies ist eine Zeit, Ihre Fähigkeiten und Ihre Führungsqualitäten zu zeigen. Sie könnten mit größeren Verantwortungen betraut werden oder eine Führungsposition erreichen. Mit Selbstvertrauen und proaktiven Maßnahmen können Sie bedeutende berufliche Ziele erreichen. Ihre Bemühungen werden bemerkt und führen zu Beförderung oder neuen Chancen.",
        health: "Körperkontrolle und Willenskraft sind wichtig. Sie haben die Fähigkeit, Ihre Gesundheit zu steuern. Mit disziplinierten Übungen und willentlichen Entscheidungen können Sie körperliche Ziele erreichen. Achten Sie auf Ihre Gesundheit als Priorität und ergreifen Sie proaktive Maßnahmen zur Vorbeugung."
      },
      sun: {
        love: "Hellglänzende Liebe und Glück kommen zu Ihnen. Ihr Leben hat jetzt einen klaren romantischen Weg und Ihre Beziehung wird von positiver Energie erfüllt. Dies ist eine Zeit voller Licht und Hoffnung, wo Missverständnisse sich auflösen. Genießen Sie diese Zeit mit Ihrem geliebten Menschen und schaffen Sie glückliche Erinnerungen.",
        wealth: "Hellglänzende finanzielle Energie und Erfolg kommen. Ihre finanziellen Situationen hellen sich auf und neue Chancen für Wohlstand entstehen. Dies ist ein guter Zeitpunkt für Investitionen und neue Geschäftsideen. Mit Vertrauen und Optimismus werden Sie finanzielle Ziele erreichen.",
        career: "Karriereerfolg und Anerkennung kommen. Ihre Arbeit wird bemerkt und Sie können bedeutende berufliche Ziele erreichen. Dies ist eine Zeit des Glanzes, in der Ihre Talente vollständig gezeigt werden. Mit Optimismus und Selbstvertrauen erreichen Sie berufliche Erfolge.",
        health: "Lebendige Energie und vitale Gesundheit entstehen. Dies ist eine Zeit voller Vitalität und Positivität. Körper und Geist sind in gutem Zustand. Genießen Sie diese Zeit bei guter Gesundheit und seien Sie dankbar dafür. Eine positive Haltung unterstützt langfristige Gesundheit."
      },
      moon: {
        love: "Das Reich der Emotion und Intuition wird sehr wichtig. Vieles geschieht in Ihrem Herzen und etwas Tieferes als das Sichtbare wirkt still. Sie können verborgene Wahrheiten in Ihrer Beziehung entdecken. Respektieren Sie Ihre Gefühle und vertrauen Sie auf Ihre Intuition für tiefere Verbindungen.",
        wealth: "Verborgene finanzielle Wahrheiten müssen erkannt werden. Nicht alles ist oberflächlich, und einige finanzielle Situationen erfordern tiefere Analyse. Sie sollten die Realität hinter den Zahlen verstehen. Mit sorgfältiger Analyse und Intuition können Sie bessere Finanzentscheidungen treffen.",
        career: "Verborgene Fähigkeiten und berufliche Chancen warten darauf, erkannt zu werden. Sie sollten Ihre inneren Fähigkeiten entwickeln und versteckte Chancen identifizieren. Intuition ist ein wichtiges Werkzeug in Ihrer Karriere. Vertrauen Sie auf Ihre innere Führung.",
        health: "Die Verbindung zwischen psychischem Zustand und körperlicher Gesundheit ist wichtig. Achten Sie auf Ihre Gefühle und psychischen Zustände. Stress und verborgene Emotionen können körperliche Probleme verursachen. Achtsame Praxis und psychische Gesundheit sind essentiell."
      },
      star: {
        love: "Hoffnung und Inspiration leuchten in Ihrer Liebe. Ihre Träume von Liebe sind der Realität näher gekommen und der Weg zu Ihrem Glück wird klar. Dies ist eine Zeit der Hoffnung auf tiefe und bedeutungsvolle Beziehungen. Mit Glaube und Vertrauen können Ihre Liebenswünsche wahr werden.",
        wealth: "Hoffnung und Inspiration für Wohlstand scheinen auf. Ihre finanziellen Träume sind näher zur Realität gerückt. Dies ist eine Zeit der Hoffnung auf wirtschaftlichen Wohlstand. Mit Glauben und kontinuierlicher Anstrengung werden Ihre finanziellen Ziele erreicht.",
        career: "Karriereträume und berufliche Hoffnung leuchten auf. Die Richtung Ihrer Karriere wird klarer und neue Chancen entstehen. Dies ist eine Zeit mit Hoffnung auf bedeutungsvolle berufliche Erfolge. Mit Glaube und beharrlicher Anstrengung erreichen Sie Ihre beruflichen Träume.",
        health: "Hoffnung und positive Vitalität für Ihre Gesundheit entstehen. Dies ist eine Zeit voller Hoffnung auf verbesserte Gesundheit. Mit positiver Haltung und kontinuierlicher Anstrengung können Sie Ihre Gesundheitsziele erreichen. Vertrauen Sie auf den Heilungsprozess."
      },
      death: {
        love: "Die Zeit der Veränderung und Wiedergeburt ist angekommen. Alte Beziehungsmuster in Ihrer Liebe verschwinden. Dies ist kein Ende, sondern ein Signal eines Neuanfangs in Ihrer Liebe. Auch wenn Trennung schmerzhaft ist, kann dies zu besserer romantischer Zukunft führen. Akzeptieren Sie Veränderung und schreiten Sie zu neuen Liebe vor.",
        wealth: "Eine grundlegende finanzielle Veränderung steht bevor. Alte finanzielle Manaagement- oder Einkommensquellen können sich ändern, was eine neue Gelegenheit sein kann. Dies ist ein Moment, in dem sich alte finanzielle Strukturen auflösen und neue beginnen. Fürchten Sie sich nicht vor Veränderung, sondern erfassen Sie neue finanzielle Chancen.",
        career: "Eine grundlegende berufliche Veränderung steht bevor. Sie können Ihren derzeitigen Job verlassen oder zur neuen Organisation wechseln, was eine Gelegenheit für größeres Wachstum sein kann. Dies markiert das Ende eines Berufsstadiums und den Anfang eines neuen. Akzeptieren Sie Veränderung und erkunden Sie aktiv neue berufliche Chancen.",
        health: "Körper und Lebensstil benötigen größere Veränderungen. Alte Gesundheitsmanagemantmethoden funktionieren möglicherweise nicht mehr und neue Ansätze werden benötigt. Dies bedeutet, sich zu einem gesünderen Leben zu bewegen. Mit Akzeptanz von Veränderung und Beginn eines neuen Lebensstils kann bessere Gesundheit erreicht werden."
      },
      tower: {
        love: "In der Liebe können plötzliche Konflikte oder Veränderungen auftreten. Bestehende Beziehungsstrukturen können wackeln und instabil werden, was eine schwierige Zeit sein kann. Aber diese Krise kann auch die Beziehung stärken. Überwinden Sie aktuelle Schwierigkeiten zusammen mit Ihrem Partner und bauen Sie echtes Vertrauen auf.",
        wealth: "In der Finanzen können plötzliche Veränderungen oder Verluste auftreten. Unerwartete Ausgaben oder Investitionsverluste können auftreten und erfordern Vorsicht. Konzentrieren Sie sich jetzt auf den Schutz bestehender Vermögen statt neuer Investitionen. Durch intelligente Bewältigung der Krise können stabilere finanzielle Grundlagen aufgebaut werden.",
        career: "In der Karriere können plötzliche Veränderungen oder Krisen auftreten. Unerwartete Jobveränderung oder Organisationsreorganisation. Durch Überwindung gegenwärtiger Schwierigkeiten werden Ihre wahren Fähigkeiten gezeigt. Verwandeln Sie die Krise in eine Gelegenheit.",
        health: "In der Gesundheit ist plötzliche Veränderung erforderlich. Der gegenwärtige Gesundheitszustand könnte sich verschlechtern und erfordert sofortige Maßnahmen. Suchen Sie Expertenberatung auf und hören Sie auf die Körpersignale. Durch Verständnis der Wichtigkeit von Gesundheit in gegenwärtiger Krise und Initiierung grundlegender Veränderung kann bessere Gesundheit erreicht werden."
      }
    },
    fr: {
      fool: {
        love: "De nouveaux commencements émotionnels commencent. Vous ressentez actuellement à la fois de l'excitation et de la tension dans votre vie amoureuse. Il existe une forte probabilité d'expérimenter de nouveaux modèles de relation. Il est important de surmonter la peur et d'exprimer vos sentiments sincères, ce qui transformera positivement le flux émotionnel.",
        wealth: "De nouvelles opportunités commencent dans vos finances. Vous pouvez vous éloigner de votre style actuel de gestion financière et essayer de nouveaux investissements ou sources de revenus. Des opportunités inattendues peuvent apparaître, mais il est important de maintenir la prudence et la planification. Ce choix à ce moment pourrait influencer considérablement votre situation financière future.",
        career: "L'énergie de nouveaux défis est ressentie dans votre fortune professionnelle. Vous envisagez peut-être de quitter votre emploi actuel ou de faire la transition vers un nouveau domaine. Vous progresserez dans le travail d'une manière différente, ce qui peut être une opportunité de croissance. Si vous avez du courage et faites le premier pas vers de nouvelles opportunités, vous connaîtrez un développement inattendu.",
        health: "Votre corps et votre esprit sont à un tournant vers un nouveau mode de vie. Vous devez apporter des changements à vos méthodes actuelles de gestion de la santé et essayer de nouveaux exercices ou améliorations alimentaires. Ce changement peut sembler étrange au début, mais il revitalisera votre corps et votre esprit. N'hésitez pas et avancez vers un nouveau commencement."
      },
      magician: {
        love: "Votre charme et votre expressivité atteignent leur apogée. Vous devenez compétent dans l'expression des émotions et renforcez votre capacité à capturer le cœur d'une autre personne par la communication. Votre relation avec votre partenaire devient un échange émotionnel plus profond et une connexion. Si vous êtes célibataire, il y a une forte probabilité de rencontrer une personne attrayante. Votre expression confiante et votre communication sincère pendant cette période peuvent élever la relation au niveau suivant.",
        wealth: "Vos compétences et talents se traduisent par des rendements financiers. Vous pouvez créer un revenu supplémentaire en utilisant vos compétences ou votre expérience actuelles, et vous possédez l'intuition et l'exécution nécessaires pour l'investissement ou les affaires. La décision et l'action financières que vous prenez maintenant détermineront votre succès financier futur. Si vous poursuivez de nouvelles stratégies financières avec une planification suffisante, vous pouvez obtenir de bons résultats.",
        career: "Vous êtes actuellement dans un état où vous pouvez mieux démontrer vos compétences dans votre carrière. Si de nouveaux projets ou opportunités apparaissent, participez activement. Vos compétences et talents seront suffisamment reconnus, et des opportunités de promotion ou de nouveaux postes peuvent survenir. Si vous exercez le leadership avec confiance, vous pouvez réaliser un grand succès professionnel.",
        health: "Votre énergie corporelle devient active et votre santé change positivement. Grâce à l'exercice régulier ou à la méditation, vous renforcez votre capacité à réguler votre corps et votre esprit. Tout en maintenant cette énergie saine, si vous essayez de nouveaux exercices ou méthodes de gestion de la santé, vous pouvez vivre une vie plus dynamique. Votre volonté et votre exécution seront essentielles pour atteindre vos objectifs de santé."
      },
      highPriestess: {
        love: "Le domaine de l'émotion et de l'intuition devient important. Vous développez une intuition élevée pour lire les véritables sentiments de l'autre personne, et vous comprenez les intentions authentiques au-delà des paroles superficielles. Une compréhension plus profonde et l'empathie deviennent possibles dans la communication avec votre partenaire. Écoutez votre voix intérieure et créez des relations authentiques.",
        wealth: "L'intuition et la perspicacité sont cruciales dans les affaires financières. Ne jugez pas uniquement sur la base d'informations superficielles et cherchez des informations et des conseils plus profonds. Les décisions financières peuvent contenir des pièges cachés, la prudence est donc nécessaire. En utilisant à la fois l'intuition et la raison, vous pouvez faire des choix financiers judicieux.",
        career: "Dans votre carrière, la compréhension de l'essence plutôt que de la surface est importante. Vous comprenez les dynamiques cachées au sein de l'organisation et la véritable signification du travail, ce qui devient votre force. Par le silence et l'observation, vous pouvez obtenir plus d'informations et construire la confiance dans votre rôle par un jugement sage. Une analyse plus profonde et la réflexion sont essentielles au succès professionnel.",
        health: "C'est le moment de comprendre la connexion entre les petits signaux du corps et les états psychologiques. Reconnaissez comment le stress et les émotions affectent la santé physique, et gérez la santé par la méditation ou la pleine conscience. Il est plus important de trouver et de résoudre les causes fondamentales que de traiter les symptômes superficiels. C'est un moment pour prioriser la santé mentale."
      },
      empress: {
        love: "L'amour et les émotions sont pleins d'abondance et de richesse. Vous pouvez exprimer suffisamment d'amour à l'autre personne, et l'expression émotionnelle est naturelle et belle. Votre relation avec votre partenaire devient plus profonde et plus abondante. Si vous êtes célibataire, c'est un bon moment pour rencontrer votre véritable âme sœur. Si vous chérissez et exprimez pleinement vos sentiments, votre relation deviendra remplie de plus d'amour.",
        wealth: "L'énergie d'abondance et de plenitude agit dans le domaine financier. Les revenus augmentent et les actifs croissent avec une forte possibilité d'apparition de nouvelles sources de revenus ou d'opportunités d'investissement. Ne manquez pas le flux financier positif pendant cette période, et une gestion prudente permettra l'accumulation de richesses à long terme. La gratitude pour l'abondance actuelle et le partage et l'investissement appropriés apporteront une plus grande prospérité.",
        career: "La créativité et l'expression riche s'épanouissent dans votre carrière. Vos idées créatives et votre capacité expressive sont très appréciées dans votre travail, ayant une influence positive au sein de l'équipe. Les projets ou suggestions que vous présentez peuvent recevoir de bonnes réponses, créant des opportunités de développement professionnel. L'utilisation complète de vos compétences et la priorité à la collaboration d'équipe peuvent réaliser un grand succès.",
        health: "Votre corps et votre esprit sont vibrants avec une force vitale abondante. Les activités dans la nature ou les sports en plein air auront des effets particulièrement bons. Une nutrition suffisante et l'exercice régulier peuvent maintenir la vitalité corporelle maximale. Maintenir cet état de santé positif tout en développant de nouvelles habitudes saines vous permettra de vivre une vie plus dynamique."
      },
      emperor: {
        love: "Le leadership et la responsabilité sont requis en amour. Le désir de guider et de protéger votre partenaire surgit, et vous prenez l'initiative dans les décisions relationnelles. Votre volonté et vos plans jouent un rôle important dans la relation, et une attitude responsable gagne la confiance de l'autre personne. Cependant, évitez d'être trop unilatéral et considérez suffisamment les opinions de l'autre.",
        wealth: "L'autorité et le contrôle deviennent importants dans les finances. Grâce à une planification financière claire et une gestion régulière, vous pouvez contrôler complètement votre situation économique. Vous pouvez exercer le leadership et la prise de décision dans les investissements ou les affaires avec des résultats positifs attendus. Sur la base de votre autorité et de votre influence actuelles, la poursuite de nouvelles stratégies financières pourrait réaliser un grand succès.",
        career: "Votre leadership et votre influence atteignent leur apogée dans votre carrière. Votre prise de décision et votre dynamique sont très appréciées, créant des opportunités pour diriger votre équipe. Si vous menez activement les situations et présentez une direction claire, vous pouvez réaliser un grand succès dans votre rôle. C'est un moment d'être confiant dans vos capacités et d'exécuter vos responsabilités de manière responsable.",
        health: "Votre corps est dans un état fort et énergique. Grâce à l'exercice actif et à une gestion régulière de la vie, vous pouvez renforcer davantage votre santé. Sur la base de votre état de santé actuel bon, c'est un moment pour établir de nouveaux objectifs de santé et les poursuivre. Votre volonté et votre exécution peuvent réaliser vos objectifs de santé."
      },
      sun: {
        love: "Vous ressentez une clarté du bonheur et de la satisfaction en amour. La relation s'éclaire et tout progresse de manière positive. Les sentiments avec l'autre personne s'approfondissent, et des plans prometteurs pour l'avenir peuvent être établis. Si vous profitez complètement de cette période heureuse avec gratitude et avancez, vous pouvez créer une relation encore meilleure.",
        wealth: "Les finances s'éclaircissent et tous les échanges monétaires avancent sans heurts. Les revenus sont stables et il y a une probabilité élevée qu'ils augmentent, et les retours sur investissement peuvent également s'attendre à des résultats positifs. De nouvelles opportunités financières apparaissent clairement, et si vous les saisissez bien, vous pouvez réaliser un grand succès. Maximisez l'utilisation de votre fortune monétaire positive actuelle.",
        career: "Un avenir brillant se déploie dans votre carrière. Votre travail est très apprécié, et des opportunités de promotion ou de nouvelles possibilités peuvent survenir. Votre position au sein de l'équipe se renforce, et il y a une forte probabilité que tous les projets progressent en douceur. Sur la base de votre fortune professionnelle positive actuelle, si vous avancez dans votre travail avec confiance, vous pouvez réaliser de grands succès.",
        health: "Votre santé atteint son apogée. Le corps et l'esprit sont dans un état brillant et rempli de vitalité. Avec une vitalité et une énergie suffisantes, vous pouvez performer activement toutes les activités. Si vous maintenez ce bon état de santé et continuez avec l'exercice régulier et une attitude positive, une santé à long terme peut être garantie."
      },
      moon: {
        love: "Les émotions deviennent délicates et l'intuition devient importante. Vous pouvez comprendre profondément les sentiments internes de l'autre personne, et la connexion émotionnelle s'approfondit. Cependant, l'insécurité ou le doute peut survenir, un dialogue honnête est donc nécessaire pour clarifier les malentendus. Ce changement émotionnel pendant cette période peut être une opportunité pour mûrir la relation.",
        wealth: "Les finances ont une période d'incertitude ou de volatilité. La prudence est requise dans les décisions d'investissement, et il peut y avoir des informations cachées ou des pièges qui nécessitent une confirmation suffisante. Si la situation financière est peu claire, il est préférable de chercher les conseils d'un expert. Actuellement, il est plus judicieux de se concentrer sur la protection des actifs existants que sur les nouveaux investissements.",
        career: "Vous pouvez ressentir de la confusion ou un manque de direction dans votre carrière. La direction du travail peut être peu claire ou la communication peut ne pas s'écouler sans heurts. Dans ce cas, il est nécessaire de maintenir la prudence et de rassembler des informations précises pour comprendre la situation. Après avoir surmonté les difficultés et clarifié les relations, une direction professionnelle plus claire émergera.",
        health: "Le corps et l'esprit peuvent avoir une instabilité. Des problèmes de sommeil ou des symptômes corporels dus au stress peuvent apparaître, nécessitant un repos suffisant. Des activités comme la méditation ou le yoga peuvent aider à la stabilité mentale. En gérant les émotions et en maintenant une attitude tranquille, la récupération de la santé est possible."
      },
      star: {
        love: "Une période d'amour remplie d'espoir et d'inspiration. L'espoir dans l'avenir avec l'autre personne augmente, et la relation est susceptible de progresser. Valorisez la connexion actuelle et des plans futurs positifs peuvent être établis ensemble. Si vous exprimez pleinement l'émotion pendant cette période remplie d'espoir, la relation deviendra plus solide.",
        wealth: "L'espoir et les opportunités financières apparaissent. Vous vous rapprochez de votre objectif financier, et une nouvelle voie d'opportunité se voit clairement. Grâce à l'effort continu et à la planification prudente, l'objectif financier peut être atteint. Sans perdre l'espoir et en maintenant l'énergie positive actuelle, le succès économique peut être réalisé.",
        career: "Une perspective brillante et l'espoir surgissent dans votre carrière. L'objectif de carrière que vous avez poursuivi se rapproche de la réalité, et de nouvelles opportunités peuvent survenir. Votre effort actuel commence à être reconnu, et il y a une possibilité de passer à une plus grande scène. Avec l'espoir et l'effort constant, le rêve professionnel peut être réalisé.",
        health: "L'espoir et l'énergie de récupération apparaissent dans la santé. L'état de santé s'améliore et l'espoir pour la santé future surgit. Grâce à une gestion continue de la santé et une attitude positive, une bonne santé peut être maintenue. Remerciez l'état de santé amélioré actuel et continuez à faire des efforts pour le maintenir."
      },
      death: {
        love: "Le modèle de relation antérieur change en amour. La relation existante peut se terminer, entrant dans une nouvelle étape, et c'est une opportunité de croissance. Même s'il y a séparation, cela peut mener à une meilleure connexion. Acceptez le changement actuel et ouvrez votre cœur à de nouvelles possibilités.",
        wealth: "Un changement fondamental se produit dans la situation financière. La méthode de gestion financière existante ou la source de revenus peut changer, et cela peut fonctionner comme une nouvelle opportunité. La situation financière actuelle approche de sa fin, et une nouvelle structure financière commence. N'ayez pas peur du changement et saisissez la nouvelle opportunité.",
        career: "Une transformation fondamentale se produit dans la carrière. Vous pouvez quitter votre devoir ou entreprise existant et avancer sur une nouvelle voie, ce qui peut être une opportunité de plus grande croissance. Le travail actuel approche de sa fin, et une nouvelle étape de carrière commence. Acceptez le changement et explorez activement de nouvelles opportunités.",
        health: "Un changement significatif est requis dans le corps et les habitudes de mode de vie. La méthode de gestion de la santé existante peut ne plus être efficace, nécessitant d'essayer de nouvelles approches. Cela signifie une transition vers un mode de vie plus sain. Acceptez le changement et initiez un nouveau mode de vie, et un meilleur état de santé peut être créé."
      },
      tower: {
        love: "Il peut y avoir un conflit ou un changement inattendu en amour. La structure de relation existante peut s'ébranler, devenant instable, et cela peut être une période difficile. Cependant, cette crise peut aussi renforcer la relation. Surmontez la difficulté actuelle ensemble avec votre partenaire et construisez une confiance véritable.",
        wealth: "Il peut y avoir un changement abrupt ou une perte dans les finances. Il peut y avoir une dépense inattendue ou une perte d'investissement, nécessitant de la prudence. Vous devez maintenant vous concentrer sur la protection des actifs existants plutôt que de faire de nouveaux investissements. En traitant la crise intelligemment, une base financière plus solide peut être construite.",
        career: "Il peut y avoir un changement abrupt ou une crise dans la carrière. Il peut y avoir un changement de travail inattendu ou une réorganisation organisationnelle. En surmontant la difficulté actuelle, vos véritables capacités se révéleront. Convertissez la crise en opportunité.",
        health: "Un changement abrupt dans la santé est requis. L'état de santé actuel peut s'aggraver, nécessitant une action immédiate. Cherchez une consultation d'experts et écoutez les signaux du corps. En comprenant l'importance de la santé dans la crise actuelle et en initiant un changement fondamental, une meilleure santé peut être réalisée."
      }
    },
    vi: {
      fool: {
        love: "Những khởi đầu mới về cảm xúc đang bắt đầu. Hiện tại bạn đang cảm nhận cả sự mong chờ và lo lắng về những thay đổi. Có khả năng cao sẽ trải nghiệm những mô hình quan hệ mới. Điều quan trọng là vượt qua nỗi sợ và thể hiện những cảm xúc chân thành của mình, điều này sẽ biến đổi tích cực luồng cảm xúc.",
        wealth: "Những cơ hội mới đang bắt đầu trong tài chính của bạn. Bạn có thể tách rời khỏi phong cách quản lý tài chính hiện tại và cố gắng các khoản đầu tư mới hoặc nguồn thu nhập. Những cơ hội bất ngờ có thể xuất hiện, nhưng điều quan trọng là duy trì cảnh báo và lập kế hoạch. Lựa chọn này tại thời điểm này có thể ảnh hưởng đáng kể đến tình hình tài chính tương lai của bạn.",
        career: "Năng lượng của những thách thức mới được cảm nhận trong vận mệnh sự nghiệp. Bạn có thể đang cân nhắc rời bỏ công việc hiện tại hoặc chuyển đến một lĩnh vực mới. Bạn sẽ tiến hành công việc theo cách khác, đó có thể là cơ hội phát triển. Nếu bạn lấy can đảm và bước chân đầu tiên hướng tới những cơ hội mới, bạn sẽ trải nghiệm sự phát triển bất ngờ.",
        health: "Cơ thể và tâm trí của bạn đang ở điểm bước ngoặt hướng tới lối sống mới. Bạn cần thực hiện những thay đổi đối với các phương pháp quản lý sức khỏe hiện tại và cố gắng tập luyện mới hoặc cải thiện chế độ ăn. Sự thay đổi này có thể cảm thấy xa lạ lúc đầu, nhưng nó sẽ làm sống lại cơ thể và tâm trí của bạn. Đừng do dự và tiến tới khởi đầu mới."
      },
      magician: {
        love: "Sức hút và khả năng biểu đạt của bạn đạt đỉnh. Bạn trở nên thành thạo trong việc biểu đạt cảm xúc và tăng cường khả năng lôi cuốn trái tim của người kia thông qua giao tiếp. Mối quan hệ với bạn đời của bạn trở thành trao đổi cảm xúc sâu sắc hơn và kết nối. Nếu bạn độc thân, có khả năng cao sẽ gặp một người hấp dẫn. Sự biểu đạt tự tin và giao tiếp chân thành của bạn trong thời gian này có thể nâng mối quan hệ lên tầm cao tiếp theo.",
        wealth: "Khả năng và kỹ năng của bạn chuyển thành lợi nhuận tài chính. Bạn có thể tạo ra thu nhập bổ sung bằng cách sử dụng kỹ năng hoặc kinh nghiệm hiện tại, và bạn sở hữu cái nhìn sâu sắc và thực thi cần thiết cho đầu tư hoặc kinh doanh. Quyết định tài chính và hành động bạn thực hiện bây giờ sẽ xác định thành công tài chính tương lai của bạn. Nếu bạn theo đuổi các chiến lược tài chính mới với kế hoạch đầy đủ, bạn có thể đạt được kết quả tốt.",
        career: "Bạn hiện đang ở trạng thái có thể thể hiện tốt nhất khả năng của mình trong sự nghiệp. Nếu các dự án hoặc cơ hội mới xuất hiện, hãy tham gia tích cực. Khả năng và kỹ năng của bạn sẽ được công nhận đầy đủ, và các cơ hội thăng chức hoặc vị trí mới có thể phát sinh. Nếu bạn thể hiện sự lãnh đạo với sự tự tin, bạn có thể đạt được thành công nghề nghiệp lớn.",
        health: "Năng lượng cơ thể của bạn đang trở nên hoạt động, và sức khỏe của bạn đang thay đổi tích cực. Thông qua tập luyện thường xuyên hoặc thiền định, bạn tăng cường khả năng điều chỉnh cơ thể và tâm trí. Trong khi duy trì năng lượng khỏe mạnh này, nếu bạn cố gắng tập luyện mới hoặc phương pháp quản lý sức khỏe, bạn có thể sống một cuộc sống sôi động hơn. Ý chí và thực thi của bạn sẽ là chìa khóa để đạt được mục tiêu sức khỏe."
      },
      highPriestess: {
        love: "Lĩnh vực cảm xúc và trực giác trở nên quan trọng. Bạn phát triển trực giác cao để đọc những cảm xúc thực sự của người kia, và hiểu được ý định chân thành vượt ra ngoài lời nói bề ngoài. Sự hiểu biết sâu sắc hơn và sự thấu cảm trở nên có thể trong giao tiếp với bạn đời. Lắng nghe tiếng nói bên trong của bạn và tạo ra những mối quan hệ chân thực.",
        wealth: "Trực giác và sự hiểu biết sâu sắc là rất quan trọng trong các vấn đề tài chính. Đừng phán xét chỉ dựa trên thông tin bề ngoài và tìm kiếm thông tin và lời khuyên sâu sắc hơn. Các quyết định tài chính có thể có những bẫy ẩn, vì vậy cần thận trọng. Sử dụng cả trực giác và lý trí cùng nhau sẽ tạo điều kiện cho các lựa chọn tài chính khôn ngoan.",
        career: "Trong sự nghiệp của bạn, việc hiểu bản chất thay vì bề ngoài là quan trọng. Bạn hiểu những động lực ẩn trong tổ chức và ý nghĩa thực sự của công việc, đây trở thành điểm mạnh của bạn. Thông qua sự im lặng và quan sát, bạn có thể thu thập thêm thông tin và xây dựng sự tin tưởng trong vai trò của mình thông qua phán xét khôn ngoan. Phân tích sâu sắc hơn và suy tư là chìa khóa cho thành công nghề nghiệp.",
        health: "Đã đến lúc hiểu mối liên hệ giữa những tín hiệu nhỏ của cơ thể và trạng thái tâm lý. Công nhận cách căng thẳng và cảm xúc ảnh hưởng đến sức khỏe thể chất, và quản lý sức khỏe thông qua thiền định hoặc chánh niệm. Điều quan trọng hơn là tìm ra và giải quyết các nguyên nhân gốc rễ hơn là điều trị các triệu chứng bề ngoài. Đây là thời điểm để ưu tiên sức khỏe tâm thần."
      },
      empress: {
        love: "Tình yêu và cảm xúc đầy dồi dào. Bạn có thể thể hiện tình yêu đầy đủ cho người kia, và biểu đạt cảm xúc là tự nhiên và xinh đẹp. Mối quan hệ với bạn đời của bạn trở nên sâu sắc hơn và dồi dào hơn. Nếu bạn độc thân, đây là lúc tốt để gặp một mối duyên thực sự. Nếu bạn trân trọng và thể hiện đầy đủ những cảm xúc hiện tại, mối quan hệ sẽ trở nên tràn đầy tình yêu hơn.",
        wealth: "Năng lượng của sự phong phú và dồi dào hoạt động trong lĩnh vực tài chính. Thu nhập tăng và có khả năng cao tài sản sẽ phát triển, và các nguồn thu nhập mới hoặc cơ hội đầu tư có thể xuất hiện. Đừng bỏ lỡ luồng tiền tích cực trong giai đoạn này, và quản lý cẩn thận có thể đạt được tích lũy tài sản lâu dài. Cảm ơn sự phong phú hiện tại, và chia sẻ và đầu tư tự nguyện cũng sẽ mang lại sự phong phú lớn hơn.",
        career: "Sự sáng tạo và biểu đạt phong phú nở rộ trong lĩnh vực nghề nghiệp. Các ý tưởng sáng tạo và khả năng biểu đạt của bạn được đánh giá cao trong công việc, gây ảnh hưởng tích cực đến nhóm. Các dự án hoặc đề xuất được trình bày trong giai đoạn này có thể nhận được phản hồi tích cực, và các cơ hội phát triển nghề nghiệp có thể phát sinh. Sử dụng đầy đủ khả năng của bạn và ưu tiên hợp tác với các thành viên nhóm có thể đạt được thành công lớn.",
        health: "Cơ thể và tâm trí đầy sức sống và sinh lực. Các hoạt động ở thiên nhiên hoặc thể thao ngoài trời sẽ đặc biệt hiệu quả. Chế độ ăn uống đầy đủ và tập luyện thường xuyên có thể duy trì sức sống cơ thể tối đa. Duy trì trạng thái sức khỏe tích cực này trong khi phát triển thói quen sức khỏe mới, bạn có thể sống một cuộc sống sôi động hơn."
      },
      emperor: {
        love: "Sự lãnh đạo và trách nhiệm được yêu cầu trong tình yêu. Mong muốn lãnh đạo và bảo vệ người kia phát sinh, và bạn chủ yếu quyết định trong mối quan hệ. Ý chí và kế hoạch của bạn trong mối quan hệ đóng vai trò quan trọng, và thái độ chịu trách nhiệm giành được sự tin tưởng của người kia. Tuy nhiên, bạn nên tránh quá độc đoán và xem xét đầy đủ ý kiến của người kia.",
        wealth: "Quyền lực và kiểm soát trở nên quan trọng trong tài chính. Thông qua lập kế hoạch tài chính rõ ràng và quản lý thường xuyên, bạn có thể hoàn toàn kiểm soát tình hình kinh tế của mình. Trong đầu tư hoặc kinh doanh, bạn có thể thể hiện sự lãnh đạo và quyết định với kết quả tích cực được mong đợi. Thực hiện các chiến lược tài chính mới dựa trên quyền lực và ảnh hưởng hiện tại có thể đạt được thành công lớn.",
        career: "Sự lãnh đạo và ảnh hưởng đạt đỉnh trong sự nghiệp. Khả năng quyết định và sức đẩy của bạn được đánh giá cao, và các cơ hội lãnh đạo nhóm có thể phát sinh. Nếu bạn chủ động hướng dẫn tình hình và cung cấp hướng rõ ràng, bạn có thể đạt được thành công lớn trong vai trò của mình. Đây là lúc có sự tự tin vào khả năng của bạn và thực hiện trách nhiệm một cách có trách nhiệm.",
        health: "Cơ thể mạnh mẽ và đầy năng lượng. Thông qua tập luyện tích cực và quản lý lối sống thường xuyên, bạn có thể tăng cường sức khỏe thêm. Đây là lúc để đặt mục tiêu sức khỏe mới trên cơ sở trạng thái sức khỏe tốt hiện tại và theo đuổi chúng. Ý chí và thực thi của bạn có thể đạt được mục tiêu sức khỏe."
      },
      sun: {
        love: "Bạn cảm thấy hạnh phúc và sự thỏa mãn rõ ràng trong tình yêu. Mối quan hệ sáng lên và mọi thứ tiến hành tích cực. Cảm xúc với người kia sâu sắc hơn, và có thể lập kế hoạch tương lai đầy hy vọng. Nếu bạn hoàn toàn tận hưởng khoảng thời gian hạnh phúc này với lòng biết ơn và tiến hành, bạn có thể tạo ra một mối quan hệ tốt hơn.",
        wealth: "Tài chính sáng lên và tất cả các giao dịch tiền tệ tiến hành suôn sẻ. Thu nhập ổn định và có khả năng cao sẽ tăng, và lợi nhuận đầu tư cũng có thể mong đợi kết quả tích cực. Những cơ hội tài chính mới xuất hiện rõ ràng, và nếu bạn nắm bắt tốt chúng, bạn có thể đạt được thành công lớn. Tận dụng tối đa vận may tài chính tích cực hiện tại của bạn.",
        career: "Một tương lai sáng bóng nở rộ trong sự nghiệp. Công việc của bạn được đánh giá cao, và các cơ hội thăng chức hoặc khả năng mới có thể phát sinh. Vị trí của bạn trong nhóm được tăng cường, và tất cả các dự án có khả năng cao sẽ tiến hành thành công. Dựa trên vận mệnh sự nghiệp tích cực hiện tại, nếu bạn tiến hành công việc với sự tự tin, bạn có thể đạt được những thành tích lớn.",
        health: "Sức khỏe đạt đỉnh. Cơ thể và tâm trí đang ở trạng thái sáng bóng và tràn đầy sức sống. Với sức sống và năng lượng đầy đủ, bạn có thể tích cực thực hiện tất cả các hoạt động. Duy trì trạng thái sức khỏe tốt này và tiếp tục tập luyện thường xuyên và thái độ tích cực, sức khỏe dài hạn có thể được đảm bảo."
      },
      moon: {
        love: "Cảm xúc trở nên tinh tế và trực giác trở nên quan trọng. Bạn có thể hiểu sâu sắc những cảm xúc nội tâm của người kia, và kết nối cảm xúc sâu hơn. Tuy nhiên, sự không an toàn hoặc nghi ngờ có thể phát sinh, vì vậy cần thiết phải đối thoại trung thực để làm rõ những hiểu lầm. Sự thay đổi cảm xúc trong giai đoạn này có thể là cơ hội để trưởng thành mối quan hệ.",
        wealth: "Tài chính có giai đoạn không chắc chắn hoặc biến động. Cần thận trọng trong các quyết định đầu tư, và có thể có thông tin ẩn hoặc bẫy cần xác nhận đầy đủ. Nếu tình hình tài chính không rõ ràng, tốt hơn nên tìm kiếm lời khuyên của chuyên gia. Hiện tại, tập trung vào bảo vệ tài sản hiện có thay vì đầu tư mới sẽ khôn ngoan hơn.",
        career: "Bạn có thể cảm nhận nhầm lẫn hoặc thiếu hướng trong sự nghiệp. Hướng công việc có thể không rõ ràng hoặc giao tiếp có thể không diễn ra suôn sẻ. Trong trường hợp này, cần thiết phải duy trì cảnh báo và thu thập thông tin chính xác để hiểu tình hình. Sau khi vượt qua những khó khăn và làm rõ các mối quan hệ, một hướng nghề nghiệp rõ ràng hơn sẽ xuất hiện.",
        health: "Cơ thể và tâm trí có thể có sự không ổn định. Các vấn đề về giấc ngủ hoặc các triệu chứng cơ thể từ căng thẳng có thể xuất hiện, đòi hỏi giấc ngủ đầy đủ. Các hoạt động như thiền định hoặc yoga có thể hỗ trợ sự ổn định tinh thần. Quản lý cảm xúc và duy trì thái độ yên tĩnh, sự phục hồi sức khỏe sẽ có thể."
      },
      star: {
        love: "Một khoảng thời gian yêu đương đầy hy vọng và cảm hứng. Hy vọng về tương lai với người kia tăng lên, và mối quan hệ có khả năng cao sẽ tiến hành. Trân trọng kết nối hiện tại và những kế hoạch tương lai tích cực có thể được thiết lập cùng nhau. Nếu bạn biểu đạt đầy đủ cảm xúc trong giai đoạn đầy hy vọng này, mối quan hệ sẽ trở nên vững chắc hơn.",
        wealth: "Hy vọng và cơ hội tài chính xuất hiện. Bạn đang bước gần hơn tới mục tiêu tài chính, và con đường cơ hội mới được nhìn thấy rõ ràng. Thông qua nỗ lực liên tục và lập kế hoạch cẩn thận, mục tiêu tài chính có thể đạt được. Không mất đi hy vọng và duy trì năng lượng tích cực hiện tại, có thể đạt được thành công kinh tế.",
        career: "Triển vọng sáng và hy vọng phát sinh trong sự nghiệp. Mục tiêu sự nghiệp bạn đã theo đuổi đang tiến gần tới hiện thực, và các cơ hội mới có thể phát sinh. Nỗ lực hiện tại của bạn bắt đầu được công nhận, và có khả năng chuyển sang sân khấu lớn hơn. Với hy vọng và nỗ lực liên tục, ước mơ nghề nghiệp có thể được thực hiện.",
        health: "Hy vọng và năng lượng phục hồi xuất hiện trong sức khỏe. Tình trạng sức khỏe đang được cải thiện, và hy vọng về sức khỏe tương lai phát sinh. Thông qua quản lý sức khỏe liên tục và thái độ tích cực, sức khỏe tốt có thể được duy trì. Cảm ơn tình trạng sức khỏe được cải thiện hiện tại và tiếp tục cố gắng duy trì nó."
      },
      death: {
        love: "Mô hình quan hệ trước đó đang thay đổi trong tình yêu. Mối quan hệ hiện có có thể kết thúc, bước vào giai đoạn mới, và đây là cơ hội phát triển. Ngay cả nếu có tách biệt, nó cũng có thể dẫn tới kết nối tốt hơn. Chấp nhận thay đổi hiện tại và mở lòng đón nhận những khả năng mới.",
        wealth: "Sự thay đổi cơ bản đang xảy ra trong tình hình tài chính. Phương pháp quản lý tài chính hiện có hoặc nguồn thu nhập có thể thay đổi, và điều này có thể hoạt động như một cơ hội mới. Tình hình tài chính hiện tại đang tiến gần tới kết thúc, và một cấu trúc tài chính mới bắt đầu. Đừng sợ hãi thay đổi và nắm bắt cơ hội mới.",
        career: "Sự chuyển đổi cơ bản đang xảy ra trong sự nghiệp. Bạn có thể rời bỏ chức vụ hoặc công ty hiện có và tiến hành trên con đường mới, đó có thể là cơ hội phát triển lớn hơn. Công việc hiện tại đang tiến gần tới kết thúc, và giai đoạn sự nghiệp mới bắt đầu. Chấp nhận thay đổi và chủ động khám phá các cơ hội mới.",
        health: "Sự thay đổi lớn được yêu cầu trong cơ thể và thói quen lối sống. Phương pháp quản lý sức khỏe hiện có có thể không còn hiệu quả, cần phải thử các cách tiếp cận mới. Điều này có nghĩa là chuyển đổi sang lối sống lành mạnh hơn. Chấp nhận thay đổi và bắt đầu lối sống mới, một trạng thái sức khỏe tốt hơn có thể được tạo ra."
      },
      tower: {
        love: "Có thể xảy ra xung đột hoặc thay đổi bất ngờ trong tình yêu. Cấu trúc quan hệ hiện có có thể bị rung chuyển, trở nên không ổn định, và điều này có thể là khoảng thời gian khó khăn. Tuy nhiên, cuộc khủng hoảng này cũng có thể làm cho mối quan hệ trở nên vững chắc hơn. Vượt qua khó khăn hiện tại cùng bạn đời và xây dựng sự tin tưởng thực sự.",
        wealth: "Có thể xảy ra thay đổi đột ngột hoặc tổn thất trong tài chính. Có thể xảy ra chi tiêu bất ngờ hoặc tổn thất đầu tư, đòi hỏi sự thận trọng. Hiện tại bạn nên tập trung vào bảo vệ tài sản hiện có hơn là thực hiện đầu tư mới. Xử lý cuộc khủng hoảng một cách thông minh, một nền tảng tài chính mạnh hơn có thể được xây dựng.",
        career: "Có thể xảy ra thay đổi đột ngột hoặc cuộc khủng hoảng trong sự nghiệp. Có thể xảy ra thay đổi công việc bất ngờ hoặc tổ chức lại tổ chức. Vượt qua khó khăn hiện tại, những khả năng thực sự của bạn sẽ được tiết lộ. Chuyển cuộc khủng hoảng thành cơ hội.",
        health: "Sự thay đổi đột ngột trong sức khỏe là bắt buộc. Tình trạng sức khỏe hiện tại có thể trở nên tồi tệ, đòi hỏi hành động ngay lập tức. Tìm kiếm tư vấn của các chuyên gia và lắng nghe các tín hiệu của cơ thể. Hiểu được tầm quan trọng của sức khỏe trong cuộc khủng hoảng hiện tại và bắt đầu những thay đổi cơ bản, sức khỏe tốt hơn có thể được thực hiện."
      }
    },
    pt: {
      fool: {
        love: "Novos começos emocionais estão começando. Você está atualmente sentindo excitação e tensão na sua vida amorosa. Há uma alta probabilidade de experimentar novos padrões de relacionamento. É importante superar o medo e expressar seus sentimentos sinceros, o que transformará positivamente o fluxo emocional.",
        wealth: "Novas oportunidades começam nas suas finanças. Você pode se afastar do seu estilo atual de gerenciamento financeiro e tentar novos investimentos ou fontes de renda. Oportunidades inesperadas podem aparecer, mas é importante manter a cautela e o planejamento. Esta escolha neste momento pode influenciar significativamente sua situação financeira futura.",
        career: "A energia de novos desafios é sentida na sua fortuna profissional. Você pode estar considerando deixar seu trabalho atual ou fazer a transição para um novo campo. Você progredirá no trabalho de maneira diferente, o que pode ser uma oportunidade de crescimento. Se você tiver coragem e der o primeiro passo em direção a novas oportunidades, experimentará um desenvolvimento inesperado.",
        health: "Seu corpo e mente estão em um ponto de viragem para um novo estilo de vida. Você precisa fazer mudanças em seus métodos atuais de gerenciamento de saúde e tentar novos exercícios ou melhorias dietéticas. Esta mudança pode parecer estranha no início, mas reviitalizará seu corpo e mente. Não hesite e avance para um novo começo."
      },
      magician: {
        love: "Seu charme e expressividade atingem o auge. Você se torna competente na expressão de emoções e fortalece sua capacidade de capturar o coração de outra pessoa através da comunicação. Seu relacionamento com seu parceiro se torna uma troca emocional mais profunda e conexão. Se você é solteiro, há uma alta probabilidade de encontrar uma pessoa atraente. Sua expressão confiante e comunicação sincera durante este período podem levar o relacionamento para o próximo nível.",
        wealth: "Suas habilidades e talentos se traduzem em retorno financeiro. Você pode criar renda adicional usando suas habilidades ou experiência atual, e possui a compreensão e execução necessárias para investimento ou negócio. A decisão e ação financeira que você toma agora determinarão seu sucesso financeiro futuro. Se você perseguir novas estratégias financeiras com planejamento adequado, pode obter bons resultados.",
        career: "Você está atualmente em um estado em que pode demonstrar melhor suas habilidades em sua carreira. Se novos projetos ou oportunidades aparecerem, participe ativamente. Suas habilidades e talentos serão plenamente reconhecidos e oportunidades de promoção ou novas posições podem surgir. Se exercer liderança com confiança, pode alcançar grande sucesso profissional.",
        health: "Sua energia corporal está se tornando ativa e sua saúde está mudando positivamente. Através de exercício regular ou meditação, você fortalece sua capacidade de regular seu corpo e mente. Mantendo esta energia saudável, se você tentar novos exercícios ou métodos de gerenciamento de saúde, pode levar uma vida mais vibrante. Sua força de vontade e execução serão a chave para atingir seus objetivos de saúde."
      },
      highPriestess: {
        love: "O reino da emoção e intuição se torna importante. Você desenvolve alta intuição para ler os verdadeiros sentimentos da outra pessoa, e compreende intenções sinceras além de palavras superficiais. Compreensão mais profunda e empatia se tornam possíveis na comunicação com seu parceiro. Ouça sua voz interior e crie relacionamentos autênticos.",
        wealth: "Intuição e compreensão são cruciais em assuntos financeiros. Não julgue apenas com base em informações superficiais e procure informações e conselhos mais profundos. As decisões financeiras podem conter armadilhas ocultas, portanto a cautela é necessária. Usando intuição e razão juntas, você pode tomar decisões financeiras sensatas.",
        career: "Em sua carreira, entender a essência em vez da superfície é importante. Você compreende as dinâmicas ocultas dentro da organização e o verdadeiro significado do trabalho, o que se torna sua força. Através do silêncio e observação, você pode obter mais informações e construir confiança em seu papel através de julgamento sábio. Análise mais profunda e reflexão são essenciais para o sucesso profissional.",
        health: "É hora de entender a conexão entre pequenos sinais corporais e estados psicológicos. Reconheça como o estresse e as emoções afetam a saúde física, e gerencie a saúde através de meditação ou atenção plena. É mais importante encontrar e resolver as causas raízes do que tratar os sintomas superficiais. Este é um momento para priorizar sua saúde mental."
      },
      empress: {
        love: "Amor e emoção abundantes. Você pode expressar amor completo para a outra pessoa, e a expressão de emoção é natural e bonita. Seu relacionamento com seu parceiro se torna mais profundo e abundante. Se você é solteiro, este é um bom momento para encontrar um verdadeiro romance. Se você valorizar e expressar plenamente as emoções atuais, o relacionamento se tornará ainda mais preenchido com amor.",
        wealth: "Energia de abundância e prosperidade funciona na esfera financeira. Renda aumenta e há alta probabilidade de que os ativos cresçam, e novas fontes de renda ou oportunidades de investimento podem aparecer. Não perca o fluxo de dinheiro positivo neste período e gerenciamento cuidadoso pode alcançar acumulação de ativos de longo prazo. Agradeça a abundância atual e compartilhar e investir voluntariamente também trará maior abundância.",
        career: "Criatividade e expressão abundante florescem na esfera profissional. Suas ideias criativas e capacidade de expressão são altamente valorizadas em seu trabalho, tendo um impacto positivo na equipe. Os projetos ou sugestões apresentados neste período podem receber boas respostas, criando oportunidades de desenvolvimento profissional. Usar plenamente suas habilidades e priorizar colaboração em equipe pode realizar grande sucesso.",
        health: "Seu corpo e mente estão vibrantes com abundante força vital. Atividades na natureza ou esportes ao ar livre terão efeitos particularmente bons. Nutrição adequada e exercício regular podem manter a vitalidade máxima do corpo. Manter este estado de saúde positivo enquanto desenvolve novos hábitos saudáveis permitirá que você viva uma vida mais dinâmica."
      },
      emperor: {
        love: "Liderança e responsabilidade são necessárias no amor. O desejo de guiar e proteger seu parceiro surge, e você toma a iniciativa nas decisões relacionais. Sua vontade e planos desempenham um papel importante no relacionamento, e uma atitude responsável ganha a confiança da outra pessoa. No entanto, evite ser muito unilateral e considere suficientemente as opiniões da outra pessoa.",
        wealth: "Autoridade e controle se tornam importantes nas finanças. Através de planejamento financeiro claro e gerenciamento regular, você pode controlar completamente sua situação econômica. Você pode exercer liderança e tomada de decisão em investimentos ou negócios com resultados positivos esperados. Com base em sua autoridade e influência atuais, perseguir novas estratégias financeiras pode realizar grande sucesso.",
        career: "Sua liderança e influência atingem o auge em sua carreira. Sua tomada de decisão e dinâmica são altamente valorizadas, criando oportunidades para liderar sua equipe. Se você guiar ativamente as situações e apresentar uma direção clara, pode realizar grande sucesso em seu papel. Este é um momento de estar confiante em suas habilidades e executar suas responsabilidades de forma responsável.",
        health: "Seu corpo está em um estado forte e energético. Através de exercício ativo e gerenciamento regular da vida, você pode fortalecer ainda mais sua saúde. Com base em seu estado de saúde atual bom, este é um momento para estabelecer novos objetivos de saúde e persegui-los. Sua vontade e execução podem realizar seus objetivos de saúde."
      },
      sun: {
        love: "Você sente clareza de felicidade e satisfação no amor. O relacionamento se ilumina e tudo progride positivamente. Os sentimentos com a outra pessoa se aprofundam e planos promissores para o futuro podem ser estabelecidos. Se você aproveitar completamente este período feliz com gratidão e avançar, pode criar um relacionamento ainda melhor.",
        wealth: "As finanças se iluminam e todas as transações monetárias avançam sem problemas. A renda é estável e há alta probabilidade de aumento, e os retornos sobre investimento também podem esperar resultados positivos. Novas oportunidades financeiras aparecem claramente, e se você as agarrar bem, pode realizar grande sucesso. Maximize o uso de sua fortuna monetária positiva atual.",
        career: "Um futuro brilhante se desdobra em sua carreira. Seu trabalho é altamente valorizado e oportunidades de promoção ou novas possibilidades podem surgir. Sua posição dentro da equipe se fortalece e há alta probabilidade de que todos os projetos avancem suavemente. Com base em sua fortuna profissional positiva atual, se você avançar em seu trabalho com confiança, pode realizar grandes sucessos.",
        health: "Sua saúde atinge o auge. Corpo e mente estão em um estado brilhante e cheio de vitalidade. Com vitalidade e energia adequadas, você pode realizar ativamente todas as atividades. Se você manter este bom estado de saúde e continuar com exercício regular e atitude positiva, a saúde de longo prazo pode ser garantida."
      },
      moon: {
        love: "As emoções se tornam delicadas e a intuição se torna importante. Você pode entender profundamente os sentimentos internos da outra pessoa, e a conexão emocional se aprofunda. No entanto, insegurança ou dúvida pode surgir, portanto diálogo honesto é necessário para esclarecer mal-entendidos. Esta mudança emocional durante este período pode ser uma oportunidade para amadurecer o relacionamento.",
        wealth: "Finanças têm um período de incerteza ou volatilidade. Cautela é necessária em decisões de investimento, e pode haver informações ocultas ou armadilhas que exigem confirmação adequada. Se a situação financeira for pouco clara, é melhor procurar conselho de um especialista. Atualmente, é mais sábio se concentrar em proteger os ativos existentes do que em novos investimentos.",
        career: "Você pode sentir confusão ou falta de direção em sua carreira. A direção do trabalho pode ser pouco clara ou a comunicação pode não fluir sem problemas. Neste caso, é necessário manter cautela e coletar informações precisas para entender a situação. Depois de superar dificuldades e esclarecer os relacionamentos, uma direção profissional mais clara emergirá.",
        health: "Corpo e mente podem ter instabilidade. Problemas de sono ou sintomas corporais devido a estresse podem aparecer, necessitando descanso adequado. Atividades como meditação ou ioga podem ajudar na estabilidade mental. Ao gerenciar emoções e manter uma atitude tranquila, a recuperação da saúde é possível."
      },
      star: {
        love: "Um período de amor cheio de esperança e inspiração. A esperança no futuro com a outra pessoa aumenta, e o relacionamento é provável que progridr. Valorize a conexão atual e planos futuros positivos podem ser estabelecidos juntos. Se você expressar plenamente a emoção durante este período cheio de esperança, o relacionamento se tornará mais sólido.",
        wealth: "Esperança e oportunidades financeiras aparecem. Você está se aproximando de seu objetivo financeiro, e um novo caminho de oportunidade é visto claramente. Através de esforço contínuo e planejamento cuidadoso, o objetivo financeiro pode ser alcançado. Sem perder a esperança e mantendo a energia positiva atual, o sucesso econômico pode ser realizado.",
        career: "Uma perspectiva brilhante e esperança surgem em sua carreira. O objetivo de carreira que você buscou se aproxima da realidade e novas oportunidades podem surgir. Seu esforço atual está começando a ser reconhecido, e há possibilidade de passar para um palco maior. Com esperança e esforço constante, o sonho profissional pode ser realizado.",
        health: "Esperança e energia de recuperação aparecem na saúde. O estado de saúde está melhorando e esperança para a saúde futura surge. Através de gerenciamento contínuo de saúde e atitude positiva, boa saúde pode ser mantida. Agradeça o estado de saúde melhorado atual e continue fazendo esforços para mantê-lo."
      },
      death: {
        love: "O padrão de relacionamento anterior está mudando no amor. O relacionamento existente pode terminar, entrando em um novo estágio, e esta é uma oportunidade de crescimento. Mesmo que haja separação, pode levar a uma conexão melhor. Aceite a mudança atual e abra seu coração para novas possibilidades.",
        wealth: "Uma mudança fundamental está ocorrendo na situação financeira. O método de gerenciamento financeiro existente ou fonte de renda pode mudar, e isso pode funcionar como uma nova oportunidade. A situação financeira atual está chegando ao fim e uma nova estrutura financeira está começando. Não tenha medo da mudança e capture a nova oportunidade.",
        career: "Uma transformação fundamental está ocorrendo na carreira. Você pode deixar seu dever ou empresa existente e avançar em um novo caminho, o que pode ser uma oportunidade de crescimento maior. O trabalho atual está chegando ao fim e um novo estágio de carreira está começando. Aceite a mudança e explore ativamente novas oportunidades.",
        health: "Uma mudança significativa é necessária no corpo e nos hábitos de estilo de vida. O método de gerenciamento de saúde existente pode não ser mais eficaz, necessitando tentar novas abordagens. Isso significa uma transição para um estilo de vida mais saudável. Aceite a mudança e inicie um novo estilo de vida e uma melhor saúde pode ser criada."
      },
      tower: {
        love: "Pode haver conflito ou mudança inesperada no amor. A estrutura de relacionamento existente pode se desestabilizar e se tornar instável, e isso pode ser um período difícil. No entanto, esta crise também pode fortalecer o relacionamento. Supere a dificuldade atual junto com seu parceiro e construa confiança verdadeira.",
        wealth: "Pode haver mudança abrupta ou perda nas finanças. Pode haver despesa inesperada ou perda de investimento, necessitando cautela. Agora você deve se concentrar em proteger os ativos existentes em vez de fazer novos investimentos. Ao lidar com a crise inteligentemente, uma base financeira mais sólida pode ser construída.",
        career: "Pode haver mudança abrupta ou crise na carreira. Pode haver mudança de trabalho inesperada ou reorganização organizacional. Ao superar a dificuldade atual, suas verdadeiras habilidades serão reveladas. Converta a crise em oportunidade.",
        health: "Uma mudança abrupta na saúde é necessária. O estado de saúde atual pode piorar, necessitando ação imediata. Procure consulta de especialistas e ouça os sinais do corpo. Ao entender a importância da saúde na crise atual e iniciar mudança fundamental, melhor saúde pode ser realizada."
      }
    },
    th: {
      fool: {
        love: "การเริ่มต้นใหม่ทางอารมณ์กำลังเริ่มขึ้น คุณกำลังรู้สึกความตื่นเต้นและความตึงเครียดในชีวิตความรักของคุณ มีความเป็นไปได้สูงที่จะสัมผัสรูปแบบความสัมพันธ์ใหม่ สิ่งสำคัญคือการเอาชนะความกลัวและแสดงความรู้สึกอย่างจริงใจของคุณ ซึ่งจะเปลี่ยนแปลงการไหลของอารมณ์เป็นบวก",
        wealth: "โอกาสใหม่เริ่มต้นในด้านการเงินของคุณ คุณอาจจะแยกตัวออกจากรูปแบบการจัดการการเงินในปัจจุบันและลองการลงทุนใหม่หรือแหล่งรายได้ โอกาสที่ไม่คาดคิดอาจเกิดขึ้น แต่สิ่งสำคัญคือต้องรักษาความระมัดระวังและการวางแผน การเลือกในขณะนี้อาจมีผลกระทบอย่างมีนัยสำคัญต่อสถานการณ์การเงินของคุณในอนาคต",
        career: "พลังงานของความท้าทายใหม่ถูกรู้สึกในความโชคดีของอาชีพ คุณอาจกำลังพิจารณาออกจากงานปัจจุบันหรือเปลี่ยนไปยังสาขาใหม่ คุณจะดำเนินการในงานด้วยวิธีที่แตกต่างซึ่งอาจเป็นโอกาสในการเติบโต หากคุณมีความกล้าหาญและก้าวแรกไปยังโอกาสใหม่ คุณจะสัมผัสการพัฒนาที่ไม่คาดคิด",
        health: "ร่างกายและจิตใจของคุณอยู่ที่จุดเปลี่ยนไปยังรูปแบบชีวิตใหม่ คุณต้องทำการเปลี่ยนแปลงต่อวิธีการจัดการสุขภาพปัจจุบันของคุณและลองการออกกำลังกายใหม่หรือการปรับปรุงอาหาร การเปลี่ยนแปลงนี้อาจรู้สึกแปลกตอนแรก แต่จะทำให้ร่างกายและจิตใจของคุณได้รับการฟื้นฟู ห้ามลังเล และก้าวไปยังการเริ่มต้นใหม่"
      },
      magician: {
        love: "魅力และการแสดงออกของคุณถึงจุดสูงสุด คุณเชี่ยวชาญในการแสดงความรู้สึกและเสริมสร้างความสามารถในการจับใจของคนอื่นผ่านการสื่อสาร ความสัมพันธ์กับคู่ของคุณเป็นการแลกเปลี่ยนอารมณ์ที่ลึกขึ้นและการเชื่อมต่อ หากคุณโสด มีความเป็นไปได้สูงที่จะพบกับคนที่น่าดึงดูด การแสดงออกที่มั่นใจและการสื่อสารอย่างจริงใจของคุณในช่วงเวลานี้สามารถนำความสัมพันธ์ไปยังระดับถัดไป",
        wealth: "ทักษะและพรสวรรค์ของคุณสามารถแปลงเป็นผลตอบแทนทางการเงิน คุณสามารถสร้างรายได้เพิ่มเติมโดยใช้ทักษะหรือประสบการณ์ปัจจุบันของคุณ และคุณมีความเข้าใจและการดำเนินการที่จำเป็นสำหรับการลงทุนหรือธุรกิจ การตัดสินใจและการกระทำทางการเงินที่คุณทำในตอนนี้จะกำหนดความสำเร็จทางการเงินของคุณในอนาคต หากคุณติดตามกลยุทธ์การเงินใหม่ด้วยการวางแผนที่เหมาะสม คุณอาจได้ผลลัพธ์ที่ดี",
        career: "คุณอยู่ในสถานะที่สามารถแสดงทักษะของคุณได้ดีที่สุดในอาชีพของคุณ หากโครงการหรือโอกาสใหม่ปรากฏ โปรดมีส่วนร่วมอย่างแข็งขัน ทักษะและพรสวรรค์ของคุณจะได้รับการยอมรับอย่างเต็มที่ และโอกาสในการเลื่อนตำแหน่งหรือตำแหน่งใหม่อาจเกิดขึ้น หากคุณแสดงความเป็นผู้นำด้วยความมั่นใจ คุณจะบรรลุความสำเร็จในอาชีพที่ยิ่งใหญ่",
        health: "พลังงานของร่างกายของคุณกำลังกลายเป็นการกระทำ และสุขภาพของคุณกำลังเปลี่ยนแปลงในเชิงบวก ผ่านการออกกำลังกายอย่างสม่ำเสมอหรือสมาธิ คุณเสริมสร้างความสามารถในการควบคุมร่างกายและจิตใจของคุณ ในขณะที่รักษาพลังงานที่ดีต่อสุขภาพนี้ หากคุณลองการออกกำลังกายใหม่หรือวิธีการจัดการสุขภาพ คุณสามารถสดชื่นขึ้นและมีชีวิตที่สวยสดใจมากขึ้น"
      },
      highPriestess: {
        love: "อาณาจักรของอารมณ์และสัญชาตญาณเป็นสิ่งสำคัญ คุณพัฒนาสัญชาตญาณสูงเพื่ออ่านความรู้สึกที่แท้จริงของคนอื่น และเข้าใจความตั้งใจที่จริงใจเกินกว่าคำพูดผิวเผิน ความเข้าใจที่ลึกขึ้นและความเห็นอกเห็นใจกลายเป็นไปได้ในการสื่อสารกับคู่ของคุณ ฟังเสียงภายในของคุณและสร้างความสัมพันธ์ที่แท้จริง",
        wealth: "สัญชาตญาณและความเข้าใจเป็นสิ่งสำคัญในเรื่องการเงิน อย่าตัดสินใจตามข้อมูลผิวเผิน และแสวงหาข้อมูลและคำแนะนำที่ลึกขึ้น การตัดสินใจทางการเงินอาจมีกับดักที่ซ่อนอยู่ ดังนั้นจึงจำเป็นต้องมีความระมัดระวัง การใช้สัญชาตญาณและเหตุผลร่วมกัน คุณสามารถตัดสินใจทางการเงินที่สติ",
        career: "ในอาชีพของคุณ การเข้าใจสาระสำคัญแทนที่จะเป็นพื้นผิวเป็นสิ่งสำคัญ คุณเข้าใจพลวัตที่ซ่อนอยู่ในองค์กรและความหมายที่แท้จริงของงาน ซึ่งกลายเป็นจุดแข็งของคุณ ผ่านความเงียบและการสังเกต คุณสามารถรวบรวมข้อมูลเพิ่มเติมและสร้างความเชื่อมั่นในบทบาทของคุณผ่านการตัดสินใจที่ชาญฉลาด การวิเคราะห์ที่ลึกขึ้นและการไตร่ตรองเป็นกุญแจสำคัญสำหรับความสำเร็จในอาชีพ",
        health: "ถึงเวลาที่จะเข้าใจความเชื่อมโยงระหว่างสัญญาณร่างกายเล็กน้อยและสถานะทางจิตใจ ยอมรับว่าความเครียดและอารมณ์ส่งผลกระทบต่อสุขภาพร่างกาย และจัดการสุขภาพผ่านสมาธิหรือสติสมาธิ สิ่งสำคัญกว่าคือการค้นหาและแก้ไขสาเหตุหลัก มากกว่าการรักษาอาการผิวเผิน นี่คือช่วงเวลาที่จะให้ความสำคัญกับสุขภาพจิตใจของคุณ"
      },
      empress: {
        love: "ความรักและอารมณ์ที่อุดมสมบูรณ์ คุณสามารถแสดงความรักอย่างเต็มที่ต่อคนอื่น และการแสดงอารมณ์เป็นเรื่องธรรมชาติและสวยงาม ความสัมพันธ์กับคู่ของคุณกลายเป็นลึกขึ้นและอุดมสมบูรณ์มากขึ้น หากคุณโสด นี่คือช่วงเวลาที่ดีที่จะพบกับความรักที่แท้จริง หากคุณเห็นคุณค่าและแสดงอารมณ์ปัจจุบันอย่างเต็มที่ ความสัมพันธ์จะกลายเป็นเต็มไปด้วยความรักมากขึ้น",
        wealth: "พลังงานของความอุดมสมบูรณ์และความมั่งคั่งทำหน้าที่ในด้านการเงิน รายได้เพิ่มขึ้นและมีความเป็นไปได้สูงที่ทรัพย์สินจะเติบโต และแหล่งรายได้ใหม่หรือโอกาสการลงทุนอาจปรากฏ อย่าพลาดการไหลของเงินบวกในช่วงเวลานี้ และการจัดการอย่างรอบคอบสามารถบรรลุการสะสมทรัพย์สินในระยะยาว ขอบคุณสำหรับความอุดมสมบูรณ์ในปัจจุบัน และการแบ่งปันและลงทุนโดยสมัครใจจะนำมาซึ่งความอุดมสมบูรณ์ที่ยิ่งใหญ่ขึ้น",
        career: "ความคิดสร้างสรรค์และการแสดงออกอย่างอุดมสมบูรณ์เบิกบานในด้านอาชีพ แนวคิดสร้างสรรค์และความสามารถในการแสดงออกของคุณได้รับการประเมินค่าสูงในงาน มีผลกระทบเชิงบวกต่อทีม โครงการหรือข้อเสนอที่นำเสนอในช่วงเวลานี้อาจได้รับการตอบรับที่ดี และโอกาสในการพัฒนาอาชีพอาจเกิดขึ้น การใช้ทักษะของคุณอย่างเต็มที่และการสนับสนุนการทำงานร่วมกันของทีมสามารถบรรลุความสำเร็จที่ยิ่งใหญ่",
        health: "ร่างกายและจิตใจสั่นสะเทือนด้วยพลังชีวิตอุดมสมบูรณ์ กิจกรรมในธรรมชาติหรือกีฬากลางแจ้งจะมีผลอย่างดีเป็นพิเศษ โภชนาการที่เพียงพอและการออกกำลังกายอย่างสม่ำเสมอสามารถรักษาพลังชีวิตของร่างกายให้สูงสุด การรักษาสถานะสุขภาพเชิงบวกนี้ในขณะพัฒนานิสัยสุขภาพใหม่จะให้คุณสามารถสดชื่นและมีชีวิตที่สวยสดใจมากขึ้น"
      },
      emperor: {
        love: "ความเป็นผู้นำและความรับผิดชอบจำเป็นในความรัก ความปรารถนาที่จะนำทางและปกป้องคนอื่นเกิดขึ้น และคุณเป็นผู้หนึ่งในการตัดสินใจด้านความสัมพันธ์ ความตั้งใจและแผนของคุณมีบทบาทสำคัญในความสัมพันธ์ และทัศนคติที่รับผิดชอบได้รับความไว้วางใจจากคนอื่น อย่างไรก็ตาม หลีกเลี่ยงการเป็นด้านเดียวและพิจารณาความคิดเห็นของคนอื่นอย่างเพียงพอ",
        wealth: "อำนาจและการควบคุมกลายเป็นสิ่งสำคัญในด้านการเงิน ผ่านการวางแผนการเงินที่ชัดเจนและการจัดการอย่างสม่ำเสมอ คุณสามารถควบคุมสถานการณ์เศรษฐกิจได้อย่างสมบูรณ์ คุณสามารถแสดงความเป็นผู้นำและการตัดสินใจในการลงทุนหรือธุรกิจด้วยผลลัพธ์เชิงบวกที่คาดหวัง บนพื้นฐานของอำนาจและอิทธิพลของคุณในปัจจุบัน การตามกลยุทธ์การเงินใหม่อาจบรรลุความสำเร็จที่ยิ่งใหญ่",
        career: "ความเป็นผู้นำและอิทธิพลของคุณบรรลุจุดสูงสุดในอาชีพ การตัดสินใจและพลวัตของคุณได้รับการประเมินค่าสูง ซึ่งสร้างโอกาสในการนำทางทีมของคุณ หากคุณนำทางสถานการณ์อย่างแข็งขัน และนำเสนอทิศทางที่ชัดเจน คุณสามารถบรรลุความสำเร็จที่ยิ่งใหญ่ในบทบาทของคุณ นี่คือช่วงเวลาที่เชื่อมั่นในความสามารถของคุณและปฏิบัติหน้าที่ของคุณอย่างมีความรับผิดชอบ",
        health: "ร่างกายของคุณแข็งแรงและเต็มไปด้วยพลังงาน ผ่านการออกกำลังกายอย่างแข็งขัน และการจัดการชีวิตอย่างสม่ำเสมอ คุณสามารถเสริมสร้างสุขภาพเพิ่มเติม บนพื้นฐานของสภาพสุขภาพปัจจุบันที่ดี นี่คือช่วงเวลาที่กำหนดวัตถุประสงค์สุขภาพใหม่และตามมัน ความตั้งใจและการดำเนินการของคุณสามารถบรรลุเป้าหมายสุขภาพ"
      },
      sun: {
        love: "คุณรู้สึกความชัดเจนของความสุขและความพึงพอใจในความรัก ความสัมพันธ์สว่างขึ้นและทุกอย่างดำเนินไปในทางที่ดี ความรู้สึกกับคนอื่นลึกซึ้งยิ่งขึ้น และแผนสำหรับอนาคตที่เต็มไปด้วยความหวังสามารถกำหนดได้ หากคุณสนใจช่วงเวลาที่มีความสุขนี้อย่างเต็มที่ด้วยเครื่องรับความขอบคุณ คุณสามารถสร้างความสัมพันธ์ที่ยิ่งดีขึ้นได้",
        wealth: "การเงินสว่างขึ้นและการทำธุรกรรมเงินทั้งหมดดำเนินไปอย่างราบรื่น รายได้มั่นคง และมีความเป็นไปได้สูงว่ารายได้จะเพิ่มขึ้น และผลตอบแทนจากการลงทุนอาจคาดหวังผลลัพธ์เชิงบวก โอกาสการเงินใหม่ปรากฏชัดเจน และหากคุณยึดมันได้ดี คุณอาจบรรลุความสำเร็จที่ยิ่งใหญ่ ทำให้เต็มไปด้วยการใช้ประโยชน์จากความโชคดีด้านการเงินเชิงบวกของคุณในปัจจุบัน",
        career: "อนาคตที่สว่างบาน ผลิบานในอาชีพ งานของคุณได้รับการประเมินค่าสูง และโอกาสในการเลื่อนตำแหน่งหรือความเป็นไปได้ใหม่อาจเกิดขึ้น ตำแหน่งของคุณในทีมเสริมสร้าง และมีความเป็นไปได้สูงว่าโครงการทั้งหมดจะดำเนินไปอย่างราบรื่น บนพื้นฐานของโชคดีด้านอาชีพเชิงบวกปัจจุบัน หากคุณดำเนินงานด้วยความมั่นใจ คุณสามารถบรรลุความสำเร็จที่ยิ่งใหญ่",
        health: "สุขภาพถึงจุดสูงสุด ร่างกายและจิตใจอยู่ในสภาพที่สว่างบานและเต็มไปด้วยสมดุลชีวิต ด้วยสมดุลชีวิตและพลังงานที่เพียงพอ คุณสามารถดำเนินการทั้งหมดอย่างแข็งขัน หากคุณรักษาสภาพสุขภาพที่ดีนี้ และยังคงใช้การออกกำลังกายอย่างสม่ำเสมอและทัศนคติที่ดี สุขภาพในระยะยาวสามารถรับประกันได้"
      },
      moon: {
        love: "อารมณ์เป็นเรื่องที่ละเอียดอ่อน และสัญชาตญาณกลายเป็นสิ่งสำคัญ คุณสามารถเข้าใจความรู้สึกภายในของคนอื่นได้อย่างลึกซึ้ง และความเชื่อมต่อทางอารมณ์ลึกขึ้น อย่างไรก็ตาม ความไม่มั่นใจหรือความสงสัยอาจเกิดขึ้น ดังนั้นการสนทนาอย่างจริงใจจึงจำเป็นเพื่อชี้แจงการเข้าใจผิด การเปลี่ยนแปลงทางอารมณ์ในช่วงเวลานี้อาจเป็นโอกาสในการทำให้ความสัมพันธ์ครบวัฒนาการ",
        wealth: "การเงินมีช่วงเวลาของความไม่แน่นอนหรือความผันผวน ความระมัดระวังจำเป็นในการตัดสินใจลงทุน และอาจมีข้อมูลที่ซ่อนอยู่หรือกับดักที่ต้องการการยืนยันอย่างเพียงพอ หากสถานการณ์การเงินไม่ชัดเจน ดีกว่าที่จะขอคำแนะนำจากผู้เชี่ยวชาญ ปัจจุบัน เป็นสมควรมากกว่าที่จะมุ่งเน้นไปที่การปกป้องทรัพย์สินที่มีอยู่มากกว่าการลงทุนใหม่",
        career: "คุณอาจรู้สึกสับสนหรือขาดทิศทางในอาชีพ ทิศทางของงานอาจไม่ชัดเจน หรือการสื่อสารอาจไม่ไหลโดยราบรื่น ในกรณีนี้ จำเป็นต้องรักษาความระมัดระวังและเก็บรวบรวมข้อมูลที่ชัดเจนเพื่อทำความเข้าใจสถานการณ์ หลังจากเอาชนะความยากลำบากและชี้แจงความสัมพันธ์ ทิศทางในอาชีพที่ชัดเจนยิ่งขึ้นจะโผล่ออกมา",
        health: "ร่างกายและจิตใจอาจมีความไม่เสถียรและความอ่อนไหว ปัญหาการนอนหรืออาการร่างกายเนื่องจากความเครียดอาจปรากฏ ต้องพักผ่อนอย่างเพียงพอ กิจกรรมเช่นสมาธิหรือโยคะสามารถช่วยเรื่องความเสถียรทางจิตใจ ด้วยการจัดการอารมณ์และรักษาทัศนคติที่สงบ การฟื้นตัวของสุขภาพเป็นไปได้"
      },
      star: {
        love: "ช่วงเวลาของความรักที่เต็มไปด้วยความหวังและแรงบันดาลใจ ความหวังสำหรับอนาคตกับคนอื่นเพิ่มขึ้น และความสัมพันธ์มีแนวโน้มที่จะเจริญเติบโต ให้ความสำคัญกับการเชื่อมต่อในปัจจุบัน และแผนอนาคตที่เต็มไปด้วยความหวังสามารถกำหนดได้ร่วมกัน หากคุณแสดงอารมณ์อย่างเต็มที่ในช่วงเวลานี้ที่เต็มไปด้วยความหวัง ความสัมพันธ์จะมั่นคงมากขึ้น",
        wealth: "ความหวังและโอกาสการเงินปรากฏขึ้น คุณกำลังเข้าใกล้เป้าหมายการเงินของคุณ และทางเดินโอกาสใหม่มองเห็นได้อย่างชัดเจน ผ่านความพยายามอย่างต่อเนื่องและการวางแผนอย่างรอบคอบ เป้าหมายการเงินสามารถบรรลุได้ โดยไม่สูญเสียความหวัง และรักษาพลังงานบวกในปัจจุบัน ความสำเร็จทางเศรษฐกิจสามารถบรรลุได้",
        career: "มุมมองที่สว่างบาน และความหวังเกิดขึ้นในอาชีพ เป้าหมายอาชีพที่คุณตามหาเข้าใกล้ความจริง และโอกาสใหม่อาจเกิดขึ้น ความพยายามปัจจุบันของคุณเริ่มที่จะได้รับการยอมรับ และมีความเป็นไปได้ในการเข้าสู่เวทีที่ใหญ่ขึ้น ด้วยความหวังและความพยายามอย่างต่อเนื่อง ฝันในอาชีพสามารถบรรลุได้",
        health: "ความหวังและพลังงานการฟื้นตัวปรากฏในสุขภาพ สภาพสุขภาพกำลังปรับปรุง และความหวังสำหรับสุขภาพในอนาคตเกิดขึ้น ผ่านการจัดการสุขภาพอย่างต่อเนื่องและทัศนคติที่ดี สุขภาพที่ดีสามารถรักษาได้ ขอบคุณสำหรับสภาพสุขภาพที่ปรับปรุงในปัจจุบัน และยังคงพยายามรักษามัน"
      },
      death: {
        love: "รูปแบบความสัมพันธ์ก่อนหน้านี้กำลังเปลี่ยนแปลงในความรัก ความสัมพันธ์ที่มีอยู่อาจสิ้นสุด เข้าสู่ขั้นที่ใหม่ และนี่คือโอกาสในการเติบโต แม้ว่าจะมีการแยกตัว มันสามารถนำไปสู่การเชื่อมต่อที่ดีขึ้น ยอมรับการเปลี่ยนแปลงในปัจจุบัน และเปิดหัวใจของคุณต่อความเป็นไปได้ใหม่",
        wealth: "การเปลี่ยนแปลงที่หลักมูลเกิดขึ้นในสถานการณ์การเงิน วิธีการจัดการการเงินที่มีอยู่หรือแหล่งรายได้อาจเปลี่ยนแปลง และนี่อาจทำหน้าที่เป็นโอกาสใหม่ สถานการณ์การเงินปัจจุบันใกล้จะสิ้นสุด และโครงสร้างการเงินใหม่เริ่มต้น อย่ากลัวการเปลี่ยนแปลง และจับโอกาสใหม่",
        career: "การเปลี่ยนแปลงที่หลักมูลเกิดขึ้นในอาชีพ คุณอาจออกจากหน้าที่หรือบริษัทที่มีอยู่ และเดินไปยังเส้นทางใหม่ ซึ่งอาจเป็นโอกาสในการเติบโตที่ยิ่งใหญ่ขึ้น งานปัจจุบันใกล้จะสิ้นสุด และขั้นตอนอาชีพใหม่เริ่มต้น ยอมรับการเปลี่ยนแปลง และสำรวจโอกาสใหม่อย่างแข็งขัน",
        health: "การเปลี่ยนแปลงที่มีนัยสำคัญจำเป็นในร่างกายและนิสัยการมีชีวิต วิธีการจัดการสุขภาพที่มีอยู่อาจไม่มีประสิทธิภาพอีกต่อไป จำเป็นต้องลองแนวทางใหม่ นี่หมายถึงการเปลี่ยนไปยังรูปแบบชีวิตที่ดีต่อสุขภาพมากขึ้น ยอมรับการเปลี่ยนแปลง และเริ่มรูปแบบชีวิตใหม่ และสุขภาพที่ดีขึ้นสามารถสร้างได้"
      },
      tower: {
        love: "อาจมีความขัดแย้งหรือการเปลี่ยนแปลงที่ไม่คาดคิดในความรัก โครงสร้างความสัมพันธ์ที่มีอยู่อาจสั่นเขยิม กลายเป็นไม่เสถียร และนี่อาจเป็นช่วงเวลาที่ยากลำบาก อย่างไรก็ตาม วิกฤติครั้งนี้อาจเสริมสร้างความสัมพันธ์ให้มั่นคง เอาชนะความยากลำบากปัจจุบัน พร้อมกับคู่ของคุณ และสร้างความเชื่อมั่นที่แท้จริง",
        wealth: "อาจมีการเปลี่ยนแปลงที่ฉับพลันหรือการสูญเสียในด้านการเงิน อาจมีค่าใช้จ่ายที่ไม่คาดคิดหรือการสูญเสียการลงทุน ต้องมีความระมัดระวัง ตอนนี้ คุณควรมุ่งเน้นไปที่การปกป้องทรัพย์สินที่มีอยู่แทนที่จะทำการลงทุนใหม่ ด้วยการจัดการวิกฤติอย่างชาญฉลาด ฐานทางการเงินที่แข็งแกร่งขึ้นสามารถสร้างได้",
        career: "อาจมีการเปลี่ยนแปลงที่ฉับพลันหรือวิกฤติในอาชีพ อาจมีการเปลี่ยนแปลงงานที่ไม่คาดคิดหรือการจัดโครงสร้างองค์กรใหม่ ด้วยการเอาชนะความยากลำบากในปัจจุบัน ความสามารถที่แท้จริงของคุณจะเปิดเผย แปลงวิกฤติเป็นโอกาส",
        health: "การเปลี่ยนแปลงที่ฉับพลันในสุขภาพจำเป็น สภาพสุขภาพปัจจุบันอาจแย่ลง ต้องมีการดำเนินการทันที ขอคำปรึกษาจากผู้เชี่ยวชาญ และฟังสัญญาณของร่างกาย ด้วยการทำความเข้าใจความสำคัญของสุขภาพในวิกฤติปัจจุบัน และเริ่มการเปลี่ยนแปลงที่หลักมูล สุขภาพที่ดีขึ้นสามารถสำเร็จได้"
      }
    }
  };

  // Get interpretation with fallback: current language -> English -> Korean
  const categoryKey = category.toLowerCase();
  const cardKey = cardId.toLowerCase();
  

  if (categoryInterpretations[language]?.[cardKey]?.[categoryKey]) {
    return categoryInterpretations[language][cardKey][categoryKey];
  }
  if (categoryInterpretations.en?.[cardKey]?.[categoryKey]) {
    return categoryInterpretations.en[cardKey][categoryKey];
  }
  if (categoryInterpretations.zh?.[cardKey]?.[categoryKey]) {
    return categoryInterpretations.zh[cardKey][categoryKey];
  }
  if (categoryInterpretations.ko?.[cardKey]?.[categoryKey]) {
    return categoryInterpretations.ko[cardKey][categoryKey];
  }
  
  return "";
};

const getCardNameByLanguage = (
  cardId: string,
  language: "ko" | "en" | "ja" | "zh" | "es" | "fr" | "de" | "pt" | "ru" | "ar" | "hi" | "vi" | "th" | "id"
): string => {
  const names: Record<string, Record<string, string>> = {
    ko: {
      fool: "바보",
      magician: "마술사",
      highPriestess: "여사제",
      empress: "여황제",
      emperor: "황제",
      sun: "태양",
      moon: "달",
      star: "별",
      death: "죽음",
      tower: "탑",
    },
    en: {
      fool: "The Fool",
      magician: "The Magician",
      highPriestess: "The High Priestess",
      empress: "The Empress",
      emperor: "The Emperor",
      sun: "The Sun",
      moon: "The Moon",
      star: "The Star",
      death: "Death",
      tower: "The Tower",
    },
    ja: {
      fool: "愚者",
      magician: "魔術師",
      highPriestess: "女祭司",
      empress: "女帝",
      emperor: "皇帝",
      sun: "太陽",
      moon: "月",
      star: "星",
      death: "死",
      tower: "塔",
    },
    zh: {
      fool: "愚者",
      magician: "魔术师",
      highPriestess: "女祭司",
      empress: "女皇",
      emperor: "皇帝",
      sun: "太阳",
      moon: "月亮",
      star: "星星",
      death: "死亡",
      tower: "塔",
    },
    es: {
      fool: "El Loco",
      magician: "El Mago",
      highPriestess: "La Sacerdotisa",
      empress: "La Emperatriz",
      emperor: "El Emperador",
      sun: "El Sol",
      moon: "La Luna",
      star: "La Estrella",
      death: "La Muerte",
      tower: "La Torre",
    },
    fr: {
      fool: "Le Fou",
      magician: "Le Magicien",
      highPriestess: "La Prêtresse",
      empress: "L'Impératrice",
      emperor: "L'Empereur",
      sun: "Le Soleil",
      moon: "La Lune",
      star: "L'Étoile",
      death: "La Mort",
      tower: "La Tour",
    },
    de: {
      fool: "Der Narr",
      magician: "Der Magier",
      highPriestess: "Die Hohepriesterin",
      empress: "Die Kaiserin",
      emperor: "Der Kaiser",
      sun: "Die Sonne",
      moon: "Der Mond",
      star: "Der Stern",
      death: "Der Tod",
      tower: "Der Turm",
    },
    pt: {
      fool: "O Louco",
      magician: "O Mago",
      highPriestess: "A Sacerdotisa",
      empress: "A Imperatriz",
      emperor: "O Imperador",
      sun: "O Sol",
      moon: "A Lua",
      star: "A Estrela",
      death: "A Morte",
      tower: "A Torre",
    },
    ru: {
      fool: "Шут",
      magician: "Маг",
      highPriestess: "Жрица",
      empress: "Императрица",
      emperor: "Император",
      sun: "Солнце",
      moon: "Луна",
      star: "Звезда",
      death: "Смерть",
      tower: "Башня",
    },
    ar: {
      fool: "الأحمق",
      magician: "الساحر",
      highPriestess: "الكاهنة",
      empress: "الإمبراطورة",
      emperor: "الإمبراطور",
      sun: "الشمس",
      moon: "القمر",
      star: "النجم",
      death: "الموت",
      tower: "البرج",
    },
    hi: {
      fool: "मूर्ख",
      magician: "जादूगर",
      highPriestess: "उच्च पुजारिन",
      empress: "सम्राज्ञी",
      emperor: "सम्राट",
      sun: "सूर्य",
      moon: "चंद्रमा",
      star: "तारा",
      death: "मृत्यु",
      tower: "मीनार",
    },
    vi: {
      fool: "Người Điên",
      magician: "Nhà Phù Thủy",
      highPriestess: "Nữ Tư Tế",
      empress: "Nữ Hoàng",
      emperor: "Hoàng Đế",
      sun: "Mặt Trời",
      moon: "Mặt Trăng",
      star: "Ngôi Sao",
      death: "Cái Chết",
      tower: "Tòa Tháp",
    },
    th: {
      fool: "โง่",
      magician: "นักวิทยาศาสตร์",
      highPriestess: "นักบวชหญิงสูง",
      empress: "จักรพรรดินี",
      emperor: "จักรพรรดิ",
      sun: "ดวงอาทิตย์",
      moon: "พระจันทร์",
      star: "ดาว",
      death: "ความตาย",
      tower: "หอคอย",
    },
    id: {
      fool: "Si Bodoh",
      magician: "Si Pesulap",
      highPriestess: "Pendeta Tinggi",
      empress: "Permaisuri",
      emperor: "Kaisar",
      sun: "Matahari",
      moon: "Bulan",
      star: "Bintang",
      death: "Kematian",
      tower: "Menara",
    },
  };

  // Get name with fallback: current language -> English -> Korean
  const currentName = names[language]?.[cardId];
  if (currentName) return currentName;

  // Extract base card ID (e.g., "card_01" -> "fool")
  const cardMapping: Record<string, string> = {
    "card_01": "fool", "card_02": "magician", "card_03": "highPriestess", "card_04": "empress", "card_05": "emperor",
    "card_06": "sun", "card_07": "moon", "card_08": "star", "card_09": "death", "card_10": "tower",
    "card_11": "fool", "card_12": "magician", "card_13": "highPriestess", "card_14": "empress", "card_15": "emperor",
    "card_16": "sun", "card_17": "moon", "card_18": "star", "card_19": "death", "card_20": "tower",
    "card_21": "fool", "card_22": "magician", "card_23": "highPriestess", "card_24": "empress", "card_25": "emperor",
    "card_26": "sun", "card_27": "moon", "card_28": "star", "card_29": "death", "card_30": "tower",
    "card_31": "fool", "card_32": "magician", "card_33": "highPriestess", "card_34": "empress", "card_35": "emperor",
    "card_36": "sun", "card_37": "moon", "card_38": "star", "card_39": "death", "card_40": "tower",
    "card_41": "fool", "card_42": "magician", "card_43": "highPriestess", "card_44": "empress", "card_45": "emperor",
    "card_46": "sun", "card_47": "moon", "card_48": "star", "card_49": "death", "card_50": "tower",
    "card_51": "fool", "card_52": "magician", "card_53": "highPriestess", "card_54": "empress", "card_55": "emperor",
    "card_56": "sun"
  };

  const baseCardId = cardMapping[cardId];
  if (baseCardId) {
    const baseName = names[language]?.[baseCardId] || names.en?.[baseCardId] || names.ko?.[baseCardId];
    if (baseName) return `${baseName} (${cardId})`;
  }

  const enName = names.en?.[cardId];
  if (enName) return enName;

  const koName = names.ko?.[cardId];
  return koName || cardId;
};

// 운세 해석 헬퍼 함수 - 검은 화면 방지 + 카테고리 정상 출력
const getFortuneInterpretation = (
  fortuneType: string | undefined,
  category: string | undefined,
  lang: string = "ko"
): string => {
  // 1. 기본 방어
  if (!fortuneType) {
    if (lang === "ja") return "運勢の種類を選択してください。";
    if (lang === "en") return "Please select a fortune type.";
    if (lang === "zh") return "请选择运势类型。";
    if (lang === "de") return "Bitte wählen Sie einen Glückstyp.";
    return "운세 종류를 선택해주세요.";
  }
  if (!category) {
    if (lang === "ja") return "運勢カテゴリを選択してください。";
    if (lang === "en") return "Please select a fortune category.";
    if (lang === "zh") return "请选择运势类别。";
    if (lang === "de") return "Bitte wählen Sie eine Glückskategorie.";
    return "운세 카테고리를 선택해주세요.";
  }

  let result = "";

  // 2. 카테고리 분기
  if (lang === "ja") {
    if (category === "恋愛運") {
      result = "全体的な流れ中心の解釈です。今日の全般的な運勢はバランスの取れた流れを示しており、特別な変化より安定的な進行が予想され、計画した事柄が着実に進まれるでしょう。";
    } else if (category === "金運") {
      result = "金銭の流れと収入/支出についての説明です。現在の金銭状況は中程度の安定性を保持しており、無理な支出より計画的な資産管理が重要な時期です。";
    } else if (category === "仕事運") {
      result = "仕事、機会、変化を分析する領域です。新しいプロジェクトや機会が現れる可能性があり、慎重な判断と共に適切なタイミングでの決定が重要です。";
    } else if (category === "健康運") {
      result = "感情と関係の流れを解釈する領域です。感情表現が自然な時期であり、大切な人との通信を通じてさらに深い絆を形成することができます。";
    } else if (category === "大人運") {
      result = "人間関係、協力と紛争を説明する領域です。周辺の人々との関係が前向きな方向に流れており、相互協力の機会が多くあると予想されます。";
    } else if (category === "健康") {
      result = "体調と注意事項を説明する領域です。現在の身体と心の状態は良好であり、規則正しい生活と適切な休息を通じて健康を維持されることをお勧めします。";
    } else {
      result = "運勢情報を読み込んでいます。";
    }
  } else if (lang === "zh") {
    if (category === "爱情运") {
      result = "这是对整体流势的解释。今天的总体运势呈现出平衡的流动，相比于特殊变化更预期稳定推进，计划的事项将稳步进行。";
    } else if (category === "财运") {
      result = "这是对金钱流动和收入/支出的解释。当前的财务状况保持中等程度的稳定性，比起不必要的支出，这是需要计划性资产管理的时期。";
    } else if (category === "事业运") {
      result = "这是分析工作、机会和变化的领域。新的项目或机会可能出现，重要的是在谨慎判断下做出适当时机的决定。";
    } else if (category === "健康运") {
      result = "这是对情感和关系流动的解释。感情表达自然的时期，可以通过与重要的人的沟通来形成更深的联系。";
    } else if (category === "人际运") {
      result = "这是解释人际关系、合作和冲突的领域。与周围人的关系朝着积极的方向发展，预期有很多相互合作的机会。";
    } else if (category === "健康") {
      result = "这是对身体状态和注意事项的解释。目前身体和心理状态良好，建议通过规律生活和适当的休息来维持健康。";
    } else {
      result = "正在加载运势信息。";
    }
  } else if (lang === "en") {
    if (category === "Love Fortune") {
      result = "Overall flow-centered interpretation. Today's general fortune shows a balanced flow with stable progress expected rather than special changes, and your planned activities will progress steadily.";
    } else if (category === "Wealth Fortune") {
      result = "Explanation of financial flow and income/expenses. Your current financial situation maintains moderate stability, and careful financial management is important rather than reckless spending.";
    } else if (category === "Career Fortune") {
      result = "Area for analyzing work, opportunities, and changes. New projects or opportunities may arise, and careful judgment with appropriate timing in decisions is important.";
    } else if (category === "Health Fortune") {
      result = "Area for interpreting emotional and relationship flows. This is a time for natural emotional expression, and deeper bonds can be formed through communication with loved ones.";
    } else {
      result = "Loading fortune information.";
    }
  } else if (lang === "de") {
    if (category === "Liebe") {
      result = "Interpretation mit Fokus auf den Gesamtfluss. Heute zeigt Ihre allgemeine Glücksvorhersage einen ausgewogenen Fluss mit stabilen Fortschritten statt spezieller Veränderungen, und Ihre geplanten Aktivitäten werden stetig voranschreiten.";
    } else if (category === "Vermögen") {
      result = "Erklärung des Geldflusses und der Ein- und Ausgaben. Ihre aktuelle finanzielle Situation behält eine moderate Stabilität bei, und sorgfältige Finanzverwaltung ist wichtiger als leichtfertiges Ausgeben.";
    } else if (category === "Karriere") {
      result = "Bereich zur Analyse von Arbeit, Chancen und Veränderungen. Neue Projekte oder Chancen können auftauchen, und sorgfältige Beurteilung mit angemessenem Timing bei Entscheidungen ist wichtig.";
    } else if (category === "Gesundheit") {
      result = "Bereich zur Interpretation emotionaler und Beziehungsflüsse. Dies ist eine Zeit für natürliche emotionale Ausdrücke, und tiefere Bindungen können durch Kommunikation mit geliebten Menschen gebildet werden.";
    } else {
      result = "Glücksinformationen werden geladen.";
    }
  } else if (lang === "pt") {
    if (category === "Amor") {
      result = "Uma área que interpreta o fluxo emocional e relacionado. Este é um tempo para expressão emocional natural, e ligações mais profundas podem ser formadas através da comunicação com pessoas queridas.";
    } else if (category === "Finanças") {
      result = "Uma explicação do fluxo monetário e receita/despesa. A situação financeira atual mantém um nível médio de estabilidade, e gerenciamento de ativos planejado é mais importante do que despesas precipitadas.";
    } else if (category === "Carreira") {
      result = "Uma área que analisa trabalho, oportunidades e mudanças. Novos projetos ou oportunidades podem aparecer, e é importante fazer julgamento cuidadoso e tomar decisões no tempo apropriado.";
    } else if (category === "Saúde") {
      result = "Uma área que descreve condição e precauções. O estado atual do corpo e mente é bom, e é recomendado manter a saúde através de vida regular e descanso apropriado.";
    } else {
      result = "Informações de sorte estão sendo carregadas.";
    }
  } else if (lang === "th") {
    if (category === "ความรัก") {
      result = "การตีความที่เน้นไปที่โฟลว์โดยรวม ตามเนื้อหาของคุณวันนี้ แสดงการไหลที่สมดุลโดยคาดว่าจะมีความก้าวหน้าที่มั่นคงแทนที่จะมีการเปลี่ยนแปลงพิเศษ";
    } else if (category === "การเงิน") {
      result = "คำอธิบายของการไหลของเงินและรายได้/รายจ่าย สถานการณ์ทางการเงินปัจจุบันของคุณรักษาเสถียรภาพระดับปานกลางและการจัดการสินทรัพย์ที่มีการวางแผนเป็นสิ่งสำคัญมากกว่าการใช้จ่ายที่ประมาท";
    } else if (category === "อาชีพ") {
      result = "พื้นที่สำหรับวิเคราะห์การทำงาน โอกาส และการเปลี่ยนแปลง โครงการหรือโอกาสใหม่อาจเกิดขึ้น และการพิจารณาอย่างรอบคอบด้วยเวลาที่เหมาะสมในการตัดสินใจเป็นสิ่งสำคัญ";
    } else if (category === "สุขภาพ") {
      result = "พื้นที่สำหรับการตีความการไหลของอารมณ์และความสัมพันธ์ นี่คือช่วงเวลาสำหรับการแสดงออกทางอารมณ์อย่างธรรมชาติ และความผูกพันที่ลึกซึ้งยิ่งขึ้นสามารถสร้างได้ผ่านการสื่อสารกับคนที่รักแต่ละคน";
    } else {
      result = "กำลังโหลดข้อมูลทำนายล่วงหน้า";
    }
  } else {
    if (category === "총운") {
      result = "전체 흐름 중심 해석입니다. 오늘의 전반적인 운세는 밸런스 있는 흐름을 보이고 있습니다. 특별한 변화보다는 안정적인 진행이 예상되며, 계획한 일들이 차근차근 진행될 것입니다.";
    } else if (category === "재물운") {
      result = "금전 흐름과 수입/지출에 대한 설명입니다. 현재 금전 상황은 중간 수준의 안정성을 유지하고 있으며, 무리한 지출보다는 계획적인 자산 관리가 중요한 시기입니다.";
    } else if (category === "사업운") {
      result = "일, 기회, 변화를 분석하는 영역입니다. 새로운 프로젝트나 기회가 나타날 가능성이 있으며, 신중한 판단과 함께 적절한 타이밍에 결정을 내리는 것이 중요합니다.";
    } else if (category === "애정운") {
      result = "감정과 관계 흐름을 해석하는 영역입니다. 감정 표현이 자연스러운 시기이며, 소중한 사람과의 소통을 통해 더욱 깊은 유대감을 형성할 수 있습니다.";
    } else if (category === "대인운") {
      result = "인간관계, 협력과 갈등을 설명하는 영역입니다. 주변 사람들과의 관계가 긍정적인 방향으로 흘러가고 있으며, 상호 협력의 기회가 많을 것으로 예상됩니다.";
    } else if (category === "건강운") {
      result = "컨디션과 주의사항을 설명하는 영역입니다. 현재 신체와 정신의 상태는 양호하며, 규칙적인 생활과 적절한 휴식을 통해 건강을 유지하시기 바랍니다.";
    } else {
      result = "운세 정보를 불러오는 중입니다.";
    }
  }

  // 3. 월별운세 추가
  if (fortuneType === "월별운세") {
    if (lang === "ja") {
      result += " 前半は安定、中盤は変化、後半は整理の流れであり、時期別対応が重要です。";
    } else if (lang === "zh") {
      result += " 前半期稳定，中期有变化，后期整理，时期性应对很重要。";
    } else if (lang === "en") {
      result += " Early period shows stability, mid-period shows change, late period shows organization, and time-specific response is important.";
    } else if (lang === "de") {
      result += " Die erste Hälfte ist stabil, die mittlere Periode zeigt Veränderungen, die zweite Hälfte zeigt Organisation, und zeitpezifische Reaktion ist wichtig.";
    } else if (lang === "pt") {
      result += " Primeiro período é estável, período médio mostra mudança, período tardio mostra organização, e resposta específica de tempo é importante.";
    } else {
      result += " 초반은 안정, 중반은 변화, 후반은 정리 흐름이며 시기별 대응이 중요합니다.";
    }
  }

  // 4. 최종 방어 (result가 없으면 기본값)
  if (lang === "ja") {
    result = result || "運勢情報を読み込んでいます。";
  } else if (lang === "zh") {
    result = result || "正在加载运势信息。";
  } else if (lang === "en") {
    result = result || "Loading fortune information.";
  } else if (lang === "de") {
    result = result || "Glücksinformationen werden geladen.";
  } else if (lang === "pt") {
    result = result || "Carregando informações de sorte.";
  } else {
    result = result || "운세 정보를 불러오는 중입니다.";
  }

  // 5. 반환
  return result;
};

// 56개 타로 카드 정의 - 각 카드에 고유 이미지 경로와 의미 포함
const tarotCards: TarotCard[] = [
  { id: "fool", meaningKey: "fool", image: "The Fool" },
  { id: "magician", meaningKey: "magician", image: "The Magician" },
  { id: "highPriestess", meaningKey: "highPriestess", image: "The High Priestess" },
  { id: "empress", meaningKey: "empress", image: "The Empress" },
  { id: "emperor", meaningKey: "emperor", image: "The Emperor" },
  { id: "sun", meaningKey: "sun", image: "The Sun" },
  { id: "moon", meaningKey: "moon", image: "The Moon" },
  { id: "star", meaningKey: "star", image: "The Star" },
  { id: "death", meaningKey: "death", image: "Death" },
  { id: "tower", meaningKey: "tower", image: "The Tower" },
];

// 셔플 함수 - Fisher-Yates 알고리즘
const shuffleDeck = (deck: TarotCard[]): TarotCard[] => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// 카드 ID별 이모지 대체 이미지
const getCardEmoji = (id: string): string => {
  const emojiMap: Record<string, string> = {
    fool: "🤡",
    magician: "🎩",
    highPriestess: "👑",
    empress: "👸",
    emperor: "🤴",
    sun: "☀️",
    moon: "🌙",
    star: "⭐",
    death: "💀",
    tower: "🏰"
  };
  return emojiMap[id] || "✨";
};

export function TestTarotSection({ onExecute }: { onExecute?: () => boolean }) {
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);
  const [threeCardReading, setThreeCardReading] = useState<{
    past: TarotCard | null;
    present: TarotCard | null;
    future: TarotCard | null;
  } | null>(null);
  const [question, setQuestion] = useState("");
  const [selectedCards, setSelectedCards] = useState<{ past: boolean; present: boolean; future: boolean }>({ past: false, present: false, future: false });
  const [cardSelection, setCardSelection] = useState<number>(0); // 0: single, 1: three
  const [gameMode, setGameMode] = useState<"select" | "reveal">("select");
  const [dragIndex, setDragIndex] = useState<number>(0); // For card spread drag effect
  const [touchStart, setTouchStart] = useState<number | null>(null); // For mobile drag
  const [scrollPosition, setScrollPosition] = useState<number>(0); // For horizontal scroll
  const scrollContainerRef = useRef<HTMLDivElement>(null); // Reference for scroll container
  const threeCardScrollRef = useRef<HTMLDivElement>(null); // Reference for three-card scroll container
  const [threeCardSelectedIndices, setThreeCardSelectedIndices] = useState<number[]>([]); // For three-card selection
  const [selectedCardImages, setSelectedCardImages] = useState<TarotCard[]>([]); // Store selected card images
  const [selectedSingleCardIndex, setSelectedSingleCardIndex] = useState<number | null>(null); // Track selected single card index
  const [threeCardIndexMap, setThreeCardIndexMap] = useState<{ [key: number]: number }>({}); // Map index to three-card position
  const { language } = useI18n();
  const uiText = 
    language === "ko"
      ? {
            tarotReading: "타로 읽음",
            chooseQuestion: "질문 선택",
            drawOne: "카드 1장 뽑기",
            drawThree: "카드 3장 뽑기",
            present: "현재",
            ppf: "과거 · 현재 · 미래",
            selectCard: "카드 선택",
            swipeHint: "왼쪽 또는 오른쪽으로 스와이프하여 카드를 선택하세요",
            selectedCard: "선택한 카드",
            wishCard: "선택한 카드",
            cardMeaning: "카드 의미",
            selectCardFirst: "카드를 선택하세요.",
            selectQuestionFirst: "질문을 선택하세요.",
            loadingInterpretation: "카드 해석을 불러오는 중입니다.",
            loadingCardInfo: "카드 정보를 불러오는 중입니다.",
            restart: "다시 시작",
            clickDeselect: "클릭하여 선택 취소",
            clickSelect: "클릭하여 선택",
            past: "과거",
            future: "미래",
          }
    : language === "ja"
      ? {
            tarotReading: "タロット占い",
            chooseQuestion: "質問を選択",
            drawOne: "カード1枚引く",
            drawThree: "カード3枚引く",
            present: "現在",
            ppf: "過去・現在・未来",
            selectCard: "カードを選択",
            swipeHint: "左または右にスワイプしてカードを選択してください",
            selectedCard: "選択したカード",
            wishCard: "選択したカード",
            cardMeaning: "カード意味",
            selectCardFirst: "カードを選択してください。",
            selectQuestionFirst: "質問を選択してください。",
            loadingInterpretation: "カード解釈を読み込んでいます。",
            loadingCardInfo: "カード情報を読み込んでいます。",
            restart: "再起動",
            clickDeselect: "クリックして選択解除",
            clickSelect: "クリックして選択",
            past: "過去",
            future: "未来",
          }
    : language === "zh"
      ? {
            tarotReading: "塔罗牌解读",
            chooseQuestion: "选择问题",
            drawOne: "抽取一张牌",
            drawThree: "抽取三张牌",
            present: "现在",
            ppf: "过去·现在·未来",
            selectCard: "选择卡牌",
            swipeHint: "左右滑动选择卡牌",
            selectedCard: "已选择的卡牌",
            wishCard: "已选择的卡牌",
            cardMeaning: "卡牌含义",
            selectCardFirst: "请选择卡牌。",
            selectQuestionFirst: "请选择问题。",
            loadingInterpretation: "正在加载卡牌解释。",
            loadingCardInfo: "正在加载卡牌信息。",
            restart: "重新开始",
            clickDeselect: "点击取消选择",
            clickSelect: "点击选择",
            past: "过去",
            future: "未来",
          }
    : language === "es"
      ? {
            tarotReading: "Lectura de Tarot",
            chooseQuestion: "Elige una Pregunta",
            drawOne: "Sacar una Carta",
            drawThree: "Sacar Tres Cartas",
            present: "Presente",
            ppf: "Pasado · Presente · Futuro",
            selectCard: "Elige una Carta",
            swipeHint: "Desliza para elegir cartas",
            selectedCard: "Carta Seleccionada",
            wishCard: "Carta Seleccionada",
            cardMeaning: "Significado de la Carta",
            selectCardFirst: "Selecciona una carta.",
            selectQuestionFirst: "Selecciona una pregunta.",
            loadingInterpretation: "Cargando la interpretación de la carta.",
            loadingCardInfo: "Cargando la información de la carta.",
            restart: "Reiniciar",
            clickDeselect: "Haz clic para deseleccionar",
            clickSelect: "Haz clic para seleccionar",
            past: "Pasado",
            future: "Futuro",
          }
    : language === "fr"
      ? {
            tarotReading: "Lecture de Tarot",
            chooseQuestion: "Choisir une Question",
            drawOne: "Tirer une Carte",
            drawThree: "Tirer Trois Cartes",
            present: "Présent",
            ppf: "Passé · Présent · Avenir",
            selectCard: "Choisir une Carte",
            swipeHint: "Glissez vers la gauche ou la droite pour choisir une carte",
            selectedCard: "Carte Sélectionnée",
            wishCard: "Carte Sélectionnée",
            cardMeaning: "Signification de la Carte",
            selectCardFirst: "Sélectionnez une carte.",
            selectQuestionFirst: "Sélectionnez une question.",
            loadingInterpretation: "Chargement de l'interprétation de la carte.",
            loadingCardInfo: "Chargement des informations de la carte.",
            restart: "Recommencer",
            clickDeselect: "Cliquez pour désélectionner",
            clickSelect: "Cliquez pour sélectionner",
            past: "Passé",
            future: "Avenir",
          }
    : language === "de"
      ? {
            tarotReading: "Tarot-Lesung",
            chooseQuestion: "Frage auswählen",
            drawOne: "Eine Karte ziehen",
            drawThree: "Drei Karten ziehen",
            present: "Gegenwart",
            ppf: "Vergangenheit · Gegenwart · Zukunft",
            selectCard: "Wählen Sie eine Karte",
            swipeHint: "Wischen Sie nach links oder rechts, um eine Karte auszuwählen",
            selectedCard: "Ausgewählte Karte",
            wishCard: "Ausgewählte Karte",
            cardMeaning: "Kartenbedeutung",
            selectCardFirst: "Wählen Sie eine Karte aus.",
            selectQuestionFirst: "Wählen Sie eine Frage aus.",
            loadingInterpretation: "Kartendeutung wird geladen.",
            loadingCardInfo: "Kartendaten werden geladen.",
            restart: "Neustart",
            clickDeselect: "Klicken zum Abwählen",
            clickSelect: "Klicken zum Auswählen",
            past: "Vergangenheit",
            future: "Zukunft",
          }
    : language === "pt"
      ? {
            tarotReading: "Leitura de Tarô",
            chooseQuestion: "Escolha uma Pergunta",
            drawOne: "Puxar uma Carta",
            drawThree: "Puxar Três Cartas",
            present: "Presente",
            ppf: "Passado · Presente · Futuro",
            selectCard: "Selecione uma Carta",
            swipeHint: "Deslize para esquerda ou direita para escolher uma carta",
            selectedCard: "Carta Selecionada",
            wishCard: "Carta Selecionada",
            cardMeaning: "Significado da Carta",
            selectCardFirst: "Selecione uma carta.",
            selectQuestionFirst: "Selecione uma pergunta.",
            loadingInterpretation: "Carregando interpretação de carta.",
            loadingCardInfo: "Carregando informações de carta.",
            restart: "Reiniciar",
            clickDeselect: "Clique para desselecionar",
            clickSelect: "Clique para selecionar",
            past: "Passado",
            future: "Futuro",
          }
    : language === "hi"
      ? {
            tarotReading: "टैरो रीडिंग",
            chooseQuestion: "विषय चुनिए",
            drawOne: "एक कार्ड निकालें",
            drawThree: "तीन कार्ड निकालें",
            present: "वर्तमान",
            ppf: "भूत · वर्तमान · भविष्य",
            selectCard: "कार्ड चुनिए",
            swipeHint: "कार्ड चुनने के लिए बाईं या दाईं ओर स्वाइप करें",
            selectedCard: "चुना हुआ कार्ड",
            wishCard: "चुना हुआ कार्ड",
            cardMeaning: "कार्ड का अर्थ",
            selectCardFirst: "एक कार्ड चुनिए।",
            selectQuestionFirst: "एक विषय चुनिए।",
            loadingInterpretation: "कार्ड का अर्थ निकल रहा है।",
            loadingCardInfo: "कार्ड की जानकारी प्राप्त हो रही है।",
            restart: "दोबारा शुरू करें",
            clickDeselect: "हटाने के लिए क्लिक करें",
            clickSelect: "चुनने के लिए क्लिक करें",
            past: "भूत",
            future: "भविष्य",
          }
    : language === "vi"
      ? {
            tarotReading: "Đọc Tarot",
            chooseQuestion: "Chọn Chủ Đề",
            drawOne: "Rút Một Lá Bài",
            drawThree: "Rút Ba Lá Bài",
            present: "Hiện Tại",
            ppf: "Quá Khứ · Hiện Tại · Tương Lai",
            selectCard: "Chọn Một Lá Bài",
            swipeHint: "Vuốt sang trái hoặc phải để chọn lá bài",
            selectedCard: "Lá Bài Đã Chọn",
            wishCard: "Lá Bài Đã Chọn",
            cardMeaning: "Ý Nghĩa Lá Bài",
            selectCardFirst: "Vui lòng chọn một lá bài.",
            selectQuestionFirst: "Vui lòng chọn một chủ đề.",
            loadingInterpretation: "Đang tải cách giải thích lá bài.",
            loadingCardInfo: "Đang tải thông tin lá bài.",
            restart: "Bắt Đầu Lại",
            clickDeselect: "Nhấp để bỏ chọn",
            clickSelect: "Nhấp để chọn",
            past: "Quá Khứ",
            future: "Tương Lai",
          }
    : language === "th"
      ? {
            tarotReading: "การอ่านไพ่ยิปซี",
            chooseQuestion: "เลือกหัวข้อ",
            drawOne: "จั่วไพ่หนึ่งใบ",
            drawThree: "จั่วไพ่สามใบ",
            present: "ปัจจุบัน",
            ppf: "อดีต · ปัจจุบัน · อนาคต",
            selectCard: "เลือกไพ่",
            swipeHint: "ปัดซ้ายหรือขวาเพื่อเลือกไพ่",
            selectedCard: "ไพ่ที่เลือก",
            wishCard: "ไพ่ที่เลือก",
            cardMeaning: "ความหมายของไพ่",
            selectCardFirst: "โปรดเลือกไพ่",
            selectQuestionFirst: "โปรดเลือกหัวข้อ",
            loadingInterpretation: "กำลังโหลดการตีความไพ่",
            loadingCardInfo: "กำลังโหลดข้อมูลไพ่",
            restart: "เริ่มใหม่",
            clickDeselect: "คลิกเพื่อยกเลิก",
            clickSelect: "คลิกเพื่อเลือก",
            past: "อดีต",
            future: "อนาคต",
          }
    : {
            tarotReading: "Tarot Reading",
            chooseQuestion: "Choose Question",
            drawOne: "Draw One Card",
            drawThree: "Draw Three Cards",
            present: "Present",
            ppf: "Past · Present · Future",
            selectCard: "Select a Card",
            swipeHint: "Swipe left or right to choose a card",
            selectedCard: "Selected Card",
            wishCard: "Selected Card",
            cardMeaning: "Card Meaning",
            selectCardFirst: "Select a card.",
            selectQuestionFirst: "Select a question.",
            loadingInterpretation: "Loading card interpretation.",
            loadingCardInfo: "Loading card information.",
            restart: "Restart",
            clickDeselect: "Click to deselect",
            clickSelect: "Click to select",
            past: "Past",
            future: "Future",
          };

  const questions = language === "en" 
    ? [
        { id: "love", label: "Love Fortune", emoji: "💕" },
        { id: "wealth", label: "Wealth Fortune", emoji: "💰" },
        { id: "career", label: "Career Fortune", emoji: "🎯" },
        { id: "health", label: "Health Fortune", emoji: "❤️" },
      ]
    : language === "ja"
      ? [
          { id: "love", label: "恋愛運", emoji: "💕" },
          { id: "wealth", label: "金運", emoji: "💰" },
          { id: "career", label: "仕事運", emoji: "🎯" },
          { id: "health", label: "健康運", emoji: "❤️" },
        ]
    : language === "zh"
      ? [
          { id: "love", label: "爱情运", emoji: "💕" },
          { id: "wealth", label: "财运", emoji: "💰" },
          { id: "career", label: "事业运", emoji: "🎯" },
          { id: "health", label: "健康运", emoji: "❤️" },
        ]
    : language === "es"
      ? [
          { id: "love", label: "Fortuna del Amor", emoji: "💕" },
          { id: "wealth", label: "Fortuna de la Riqueza", emoji: "💰" },
          { id: "career", label: "Fortuna de la Carrera", emoji: "🎯" },
          { id: "health", label: "Fortuna de la Salud", emoji: "❤️" },
        ]
    : language === "fr"
      ? [
          { id: "love", label: "Amour", emoji: "💕" },
          { id: "wealth", label: "Finance", emoji: "💰" },
          { id: "career", label: "Carrière", emoji: "🎯" },
          { id: "health", label: "Santé", emoji: "❤️" },
        ]
    : language === "de"
      ? [
          { id: "love", label: "Liebe", emoji: "💕" },
          { id: "wealth", label: "Vermögen", emoji: "💰" },
          { id: "career", label: "Karriere", emoji: "🎯" },
          { id: "health", label: "Gesundheit", emoji: "❤️" },
        ]
    : language === "pt"
      ? [
          { id: "love", label: "Fortuna no Amor", emoji: "💕" },
          { id: "wealth", label: "Fortuna Financeira", emoji: "💰" },
          { id: "career", label: "Fortuna de Carreira", emoji: "🎯" },
          { id: "health", label: "Fortuna da Saúde", emoji: "❤️" },
        ]
    : language === "hi"
      ? [
          { id: "love", label: "प्रेम", emoji: "💕" },
          { id: "wealth", label: "धन", emoji: "💰" },
          { id: "career", label: "करियर", emoji: "🎯" },
          { id: "health", label: "स्वास्थ्य", emoji: "❤️" },
        ]
    : language === "vi"
      ? [
          { id: "love", label: "Tình Yêu", emoji: "💕" },
          { id: "wealth", label: "Tài Chính", emoji: "💰" },
          { id: "career", label: "Sự Nghiệp", emoji: "🎯" },
          { id: "health", label: "Sức Khỏe", emoji: "❤️" },
        ]
    : language === "th"
      ? [
          { id: "love", label: "ความรัก", emoji: "💕" },
          { id: "wealth", label: "การเงิน", emoji: "💰" },
          { id: "career", label: "อาชีพ", emoji: "🎯" },
          { id: "health", label: "สุขภาพ", emoji: "❤️" },
        ]
    : [
        { id: "love", label: "연애 운세", emoji: "💕" },
        { id: "wealth", label: "재물 운세", emoji: "💰" },
        { id: "career", label: "진로 운세", emoji: "🎯" },
        { id: "health", label: "건강 운세", emoji: "❤️" },
      ];

  const handleSelectQuestion = (q: string) => {
    // 질문 선택 - 검은 화면 방지를 위한 유효성 검사
    if (!q) {
      console.warn("[v0] 유효한 질문이 선택되지 않았습니다.");
      return;
    }
    setQuestion(q);
    setSelectedCard(null);
    setThreeCardReading(null);
    setSelectedCards({ past: false, present: false, future: false });
    setGameMode("select");
  };

  const handleStartSingleCard = () => {
    if (onExecute && !onExecute()) {
      return; // 포인트 부족시 진행 안함
    }
    setCardSelection(0);
    setGameMode("select");
    setSelectedCard(null);
    setSelectedCardImages([]);
    setSelectedSingleCardIndex(null);
    setThreeCardReading(null);
    setSelectedCards({ past: false, present: false, future: false });
    setThreeCardSelectedIndices([]);
    setDrawnCards([]); // Reset drawn cards for new session
  };

  // 전역 상태: 현재 게임에서 뽑은 카드들을 추적
  const [drawnCards, setDrawnCards] = useState<string[]>([]);

  const handleSelectCardFromDeck = () => {
    if (points < 5) {
      setPointError(true);
      return;
    }
    setPointError(false);
    setPoints(points - 5);
    
    // 아직 뽑지 않은 카드 필터링
    const availableCards = tarotCards.filter(card => !drawnCards.includes(card.id));
    
    // 모든 카드를 뽑았으면 초기화
    if (availableCards.length === 0) {
      setDrawnCards([]);
      const shuffled = shuffleDeck(tarotCards);
      setSelectedCard(shuffled[0]);
      setDrawnCards([shuffled[0].id]);
    } else {
      // 사용 가능한 카드에서 랜덤 선택
      const shuffled = shuffleDeck(availableCards);
      const card = shuffled[0];
      setSelectedCard(card);
      setDrawnCards([...drawnCards, card.id]);
    }
  };

  const handleStartThreeCards = () => {
    if (onExecute && !onExecute()) {
      return; // 포인트 부족시 진행 안함
    }
    setCardSelection(1);
    setGameMode("select");
    setThreeCardReading({
      past: null,
      present: null,
      future: null,
    });
    setSelectedCards({ past: false, present: false, future: false });
    setThreeCardSelectedIndices([]);
    setSelectedCardImages([]);
    setDrawnCards([]); // Reset drawn cards for new session
  };

  const handleCardSelect = (position: "past" | "present" | "future") => {
    if (selectedCards[position]) return; // Already selected

    // Select card without revealing
    setSelectedCards(prev => ({ ...prev, [position]: true }));
    
    // 아직 뽑지 않은 카드 필터링
    const availableCards = tarotCards.filter(card => !drawnCards.includes(card.id));
    
    // 사용 가능한 카드가 없으면 모두 사용한 상태 (이 경우는 3장만 필요하므로 발생하지 않음)
    const cardsToChooseFrom = availableCards.length > 0 ? availableCards : tarotCards;
    const shuffled = shuffleDeck(cardsToChooseFrom);
    const selectedCard = shuffled[0];
    
    // drawnCards에 추가
    setDrawnCards([...drawnCards, selectedCard.id]);
    setThreeCardReading(prev => prev ? { ...prev, [position]: selectedCard } : null);
  };

  const handleReset = () => {
    setSelectedCard(null);
    setThreeCardReading(null);
    setQuestion("");
    setSelectedCards({ past: false, present: false, future: false });
    setCardSelection(0);
    setGameMode("select");
    setThreeCardSelectedIndices([]);
    setSelectedCardImages([]);
    setSelectedSingleCardIndex(null);
    setThreeCardIndexMap({});
    setDrawnCards([]);
  };

  // Drag handlers for horizontal scroll
  const handleScrollStart = (e: React.MouseEvent | React.TouchEvent) => {
    if ('touches' in e) {
      setTouchStart(e.touches[0].clientX);
    } else {
      setTouchStart(e.clientX);
    }
  };

  const handleScrollMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (touchStart === null || !scrollContainerRef.current) return;
    
    let currentX: number;
    if ('touches' in e) {
      currentX = e.touches[0].clientX;
    } else {
      currentX = e.clientX;
    }
    
    const diff = touchStart - currentX; // Drag left = positive
    const container = scrollContainerRef.current;
    container.scrollLeft += diff;
    setTouchStart(currentX);
  };

  const handleScrollEnd = () => {
    setTouchStart(null);
  };

  const handleCardClick = (index: number) => {
    const shuffled = shuffleDeck(tarotCards);
    const card = shuffled[0];
    if (card && card.id) {
      setSelectedCard(card);
      setSelectedCardImages([card]);
      setSelectedSingleCardIndex(index);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-6 mb-8 card-hover">
      <p className="text-purple-700 text-2xl font-bold text-center mb-8">{uiText.tarotReading}</p>

      <div className="space-y-3">

        {/* Question Selection */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
          <label className="text-xs font-semibold text-purple-800 block mb-3">{uiText.chooseQuestion}</label>
          <div className="grid grid-cols-2 gap-3">
            {questions
              .filter(
                (item, index, self) =>
                  index === self.findIndex(c => c.id === item.id)
              )
              .map((q) => (
              <Button
                key={q.id}
                onClick={() => handleSelectQuestion(q.id)}
                variant={question === q.id ? "default" : "outline"}
                size="sm"
                className={`text-sm h-16 rounded-lg transition-smooth font-bold ${
                  question === q.id
                    ? "bg-purple-500 text-white border-2 border-purple-600"
                    : "bg-white/70 hover:bg-white text-purple-700 border-2 border-purple-300 hover:border-purple-500"
                }`}
              >
              <div className="flex flex-col items-center gap-1">
                  <span className="text-xl">{q.emoji}</span>
                  <span className={`leading-tight text-center ${language === "es" ? "text-xs line-clamp-2" : "text-sm"}`}>{q.label}</span>
                </div>
              </Button>
            ))}
          </div>
        </div>

        {/* Card Selection Mode - Choose between single or three cards */}
        {question && !selectedCard && !threeCardReading && gameMode === "select" && (
          <div className="flex gap-3">
            <Button
              onClick={handleStartSingleCard}
              variant="outline"
              size="sm"
              className="flex-1 text-sm h-14 rounded-xl transition-smooth font-bold bg-gradient-to-b from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 shadow-lg active:scale-95 border-0 hover:shadow-xl"
            >
              <div className="flex flex-col items-center justify-center gap-0.5 w-full px-1">
                <span className={`leading-tight ${language === "es" ? "text-xs" : "text-sm"}`}>{uiText.drawOne}</span>
                <span className="text-xs font-normal opacity-90">{uiText.present}</span>
              </div>
            </Button>
            <Button
              onClick={handleStartThreeCards}
              variant="outline"
              size="sm"
              className="flex-1 text-sm h-14 rounded-xl transition-smooth font-bold bg-gradient-to-b from-amber-500 to-amber-600 text-white hover:from-amber-600 hover:to-amber-700 shadow-lg active:scale-95 border-0 hover:shadow-xl"
            >
              <div className="flex flex-col items-center justify-center gap-0.5 w-full px-1">
                <span className={`leading-tight ${language === "es" ? "text-xs" : "text-sm"}`}>{uiText.drawThree}</span>
                <span className="text-xs font-normal opacity-90">{uiText.ppf}</span>
              </div>
            </Button>
          </div>
        )}

        {/* Single Card - Horizontal Scrollable Card Spread */}
        {question && cardSelection === 0 && gameMode === "select" && !selectedCard && (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-purple-800 text-center">{uiText.selectCard}</p>
            
            {/* Horizontal Scrollable Container */}
            <div
              ref={scrollContainerRef}
              onMouseDown={handleScrollStart}
              onMouseMove={handleScrollMove}
              onMouseUp={handleScrollEnd}
              onMouseLeave={handleScrollEnd}
              onTouchStart={handleScrollStart}
              onTouchMove={handleScrollMove}
              onTouchEnd={handleScrollEnd}
              className="relative bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg overflow-x-auto overflow-y-hidden scrollbar-hide"
              style={{ scrollBehavior: 'smooth' }}
            >
              {/* Card Container - Overlapping cards */}
              <div className="inline-flex p-4 items-end" style={{ minHeight: '160px' }}>
                {Array.from({ length: 56 }).map((_, idx) => {
                  const isCardSelected = selectedSingleCardIndex === idx;
                  return (
                    <div
                      key={idx}
                      style={{
                        marginLeft: idx > 0 ? '-20px' : '0',
                        zIndex: isCardSelected ? 50 : 0,
                      }}
                      className="flex-shrink-0 flex flex-col items-center"
                    >
                      <button
                        onClick={() => handleCardClick(idx)}
                        className={`w-16 h-24 rounded-lg flex items-center justify-center cursor-pointer transition-all transform border-2 relative overflow-hidden ${
                          isCardSelected
                            ? `bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl scale-110 border-yellow-400 ring-4 ring-yellow-300 ring-offset-2 opacity-100 hover:scale-125 active:scale-100`
                            : `bg-white border-gray-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 hover:border-purple-400`
                        }`}
                        title={isCardSelected ? uiText.selectCard : uiText.selectCard}
                      >
                        {/* Background Image Layer */}
                        {!isCardSelected && (
                          <div 
                            style={{ 
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              backgroundImage: `url('/tarot/card_back.png')`, 
                              backgroundSize: 'cover', 
                              backgroundPosition: 'center',
                              zIndex: 0
                            }}
                          />
                        )}
                        
                        {/* Content Layer (always on top) */}
                        <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {isCardSelected && selectedCard ? (
                            <div className="w-full h-full flex items-center justify-center text-2xl rounded-lg bg-gradient-to-br from-amber-100 to-amber-50">
                              ✨
                            </div>
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-500 font-semibold bg-gradient-to-br from-gray-100 to-gray-50 rounded-sm">
                              <div className="text-center">
                                <div className="text-2xl">🔮</div>
                              </div>
                            </div>
                          )}
                        </div>
                      </button>
                      {/* Label below card */}
                      {isCardSelected && (
                        <span className="text-xs font-semibold text-purple-700 mt-1 text-center">{uiText.wishCard}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            
            <p className="text-xs text-center text-gray-600">{uiText.swipeHint}</p>
          </div>
        )}

        {/* Single Card Result - After selection */}
        {selectedCard && !threeCardReading && selectedCardImages.length === 1 && (
          <div className="space-y-3">
            {/* Selected Card Image Display */}
            <div className="flex justify-center pt-4">
              <div className="w-24 h-32 rounded-lg shadow-lg flex flex-col items-center justify-center border-2 border-amber-300 bg-gradient-to-br from-amber-100 to-orange-50">
                <span className="text-6xl mb-1">{getCardEmoji(selectedCard.id)}</span>
                <span className="text-[10px] font-semibold text-amber-900 text-center px-1">{getCardNameByLanguage(selectedCard.id, language)}</span>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-purple-100 text-center">
              <p className="text-sm font-semibold text-purple-900 mb-2">
                {selectedCard ? getCardNameByLanguage(selectedCard.id, language) : uiText.selectCardFirst}
              </p>
              <p className="text-xs text-gray-600">✨ {uiText.selectedCard}</p>
            </div>
            {/* 카드 해석 - 검은 화면 방지: 질문 선택 여부 확인 후 출력 */}
            <div className="bg-white rounded-lg p-4 border border-purple-100">
              <p className="text-xs font-semibold text-purple-800 mb-2">{uiText.cardMeaning}</p>
              <p className="text-xs text-gray-700 leading-relaxed mb-3">
                {!selectedCard ? (
                  uiText.selectCardFirst
                ) : !question ? (
                  uiText.selectQuestionFirst
                ) : (
                  getCardInterpretationByCategory(selectedCard.id, question, language) || 
                  getCardMeaningByLanguage(selectedCard.meaningKey, language) || 
                  uiText.loadingInterpretation
                )}
              </p>
            </div>
            <Button
              onClick={handleReset}
              size="sm"
              className="w-full text-xs h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
            >
              {uiText.restart}
            </Button>
          </div>
        )}

        {/* Three Cards - Horizontal scrollable card selection */}
        {threeCardReading && cardSelection === 1 && gameMode === "select" && threeCardSelectedIndices.length < 3 && (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-purple-800 text-center">
              {language === "ja"
                ? `カードを選択してください (${threeCardSelectedIndices.length}/3)`
                : language === "zh"
                  ? `请选择卡牌 (${threeCardSelectedIndices.length}/3)`
                  : language === "es"
                    ? `Elige cartas (${threeCardSelectedIndices.length}/3)`
                    : language === "fr"
                      ? `Choisir des cartes (${threeCardSelectedIndices.length}/3)`
                      : language === "de"
                        ? `Wählen Sie Karten (${threeCardSelectedIndices.length}/3)`
                        : language === "pt"
                        ? `Selecione uma carta (${threeCardSelectedIndices.length}/3)`
                        : language === "hi"
                        ? `कार्ड चुनिए (${threeCardSelectedIndices.length}/3)`
                        : language === "vi"
                        ? `Chọn Lá Bài (${threeCardSelectedIndices.length}/3)`
                        : language === "th"
                        ? `เลือกไพ่ (${threeCardSelectedIndices.length}/3)`
                        : language === "en"
                        ? `Select a Card (${threeCardSelectedIndices.length}/3)`
                        : `카드를 선택하세요 (${threeCardSelectedIndices.length}/3)`}
            </p>
            
            {/* Horizontal Scrollable Container */}
            <div
              ref={threeCardScrollRef}
              onMouseDown={handleScrollStart}
              onMouseMove={handleScrollMove}
              onMouseUp={handleScrollEnd}
              onMouseLeave={handleScrollEnd}
              onTouchStart={handleScrollStart}
              onTouchMove={handleScrollMove}
              onTouchEnd={handleScrollEnd}
              className="relative bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg overflow-x-auto overflow-y-hidden scrollbar-hide"
              style={{ scrollBehavior: 'smooth' }}
            >
              {/* Card Container - Overlapping cards */}
              <div className="inline-flex p-4 items-end" style={{ minHeight: '160px' }}>
                {Array.from({ length: 56 }).map((_, idx) => {
                  const isSelected = threeCardSelectedIndices.includes(idx);
                  const position = threeCardSelectedIndices.indexOf(idx);
                  const labelMap = language === "ja" ? ["過去", "現在", "未来"] : (language === "zh" ? ["过去", "现在", "未来"] : (language === "es" ? ["Pasado", "Presente", "Futuro"] : (language === "fr" ? ["Passé", "Présent", "Avenir"] : (language === "de" ? ["Vergangenheit", "Gegenwart", "Zukunft"] : (language === "pt" ? ["Passado", "Presente", "Futuro"] : (language === "hi" ? ["भूत", "वर्तमान", "भविष्य"] : (language === "vi" ? ["Quá Khứ", "Hiện Tại", "Tương Lai"] : (language === "th" ? ["อดีต", "ปัจจุบัน", "อนาคต"] : (language === "en" ? ["Past", "Present", "Future"] : ["과거", "현재", "미래"])))))))));
                  const label = isSelected ? labelMap[position] : null;
                  
                  return (
                    <div
                      key={idx}
                      style={{
                        marginLeft: idx > 0 ? '-20px' : '0',
                        zIndex: isSelected ? 50 + threeCardSelectedIndices.indexOf(idx) : 0,
                      }}
                      className="flex-shrink-0 flex flex-col items-center"
                    >
                      <button
                        onClick={() => {
                          if (isSelected) {
                            // Deselect card
                            const indexToRemove = threeCardSelectedIndices.indexOf(idx);
                            const newIndices = threeCardSelectedIndices.filter((_, i) => i !== indexToRemove);
                            setThreeCardSelectedIndices(newIndices);
                            
                            // Remove from selected card images
                            setSelectedCardImages(prev => {
                              const newImages = [...prev];
                              newImages.splice(indexToRemove, 1);
                              return newImages;
                            });
                            
                            // Update three card reading
                            const newReading = { ...threeCardReading };
                            const positionKey = ["past", "present", "future"][indexToRemove] as "past" | "present" | "future";
                            newReading[positionKey] = null;
                            setThreeCardReading(newReading);
                            
                            // Reset selected state
                            setSelectedCards({ past: false, present: false, future: false });
                          } else if (threeCardSelectedIndices.length < 3) {
                            // Select card only if less than 3 selected - drawnCards 사용하여 중복 제거
                            const availableCards = tarotCards.filter(card => !drawnCards.includes(card.id));
                            const cardsToChooseFrom = availableCards.length > 0 ? availableCards : tarotCards;
                            const shuffled = shuffleDeck(cardsToChooseFrom);
                            const selectedCardForReading = shuffled[0];
                            
                            if (selectedCardForReading && selectedCardForReading.id) {
                              const newIndices = [...threeCardSelectedIndices, idx];
                              setThreeCardSelectedIndices(newIndices);
                              
                              // Store selected card image
                              setSelectedCardImages(prev => [...prev, selectedCardForReading]);
                              
                              // drawnCards에 추가
                              setDrawnCards([...drawnCards, selectedCardForReading.id]);
                              
                              // Update three card reading
                              const newReading = { ...threeCardReading, [["past", "present", "future"][newIndices.length - 1]]: selectedCardForReading };
                              setThreeCardReading(newReading);
                              
                              // Auto proceed when 3 cards selected
                              if (newIndices.length === 3) {
                                setSelectedCards({ past: true, present: true, future: true });
                              }
                            }
                          }
                        }}
                        className={`w-16 h-24 rounded-lg flex items-center justify-center cursor-pointer transition-all transform border-2 relative overflow-hidden ${
                          isSelected
                            ? `bg-gradient-to-br from-purple-600 to-pink-600 shadow-2xl scale-110 border-yellow-400 ring-4 ring-yellow-300 ring-offset-2 hover:scale-125 active:scale-100`
                            : `bg-white border-gray-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95`
                        }`}
                        disabled={false}
                        title={isSelected ? uiText.clickDeselect : uiText.clickSelect}
                      >
                        {/* Background Image Layer */}
                        {!isSelected && (
                          <div 
                            style={{ 
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              backgroundImage: `url('/tarot/card_back.png')`, 
                              backgroundSize: 'cover', 
                              backgroundPosition: 'center',
                              zIndex: 0
                            }}
                          />
                        )}
                        
                        {/* Content Layer (always on top) */}
                        <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {isSelected && selectedCardImages.length > threeCardSelectedIndices.indexOf(idx) && threeCardSelectedIndices.indexOf(idx) >= 0 ? (
                            <div className="w-full h-full flex items-center justify-center text-4xl rounded-lg bg-gradient-to-br from-amber-100 to-amber-50">
                              {getCardEmoji(selectedCardImages[threeCardSelectedIndices.indexOf(idx)].id)}
                            </div>
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-500 font-semibold bg-gradient-to-br from-gray-100 to-gray-50 rounded-sm">
                              <div className="text-center">
                                <div className="text-2xl">🔮</div>
                              </div>
                            </div>
                          )}
                        </div>
                      {/* Label below card */}
                      {isSelected && label && (
                        <span className="text-xs font-semibold text-purple-700 mt-1 text-center">{label}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            
            <p className="text-xs text-center text-gray-600">{uiText.swipeHint}</p>
          </div>
        )}
        {/* Three Cards - Result Display after 3 cards selected */}
        {threeCardReading && cardSelection === 1 && selectedCards.past && selectedCards.present && selectedCards.future && threeCardReading.past && threeCardReading.present && threeCardReading.future && selectedCardImages.length === 3 && (
          <div className="space-y-3">
            {/* Selected Cards Images - 카드 이모지 표시 */}
            <div className="flex justify-center items-center gap-3 pt-2">
              {selectedCardImages.slice(0, 3).map((card, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="w-16 h-24 rounded-lg shadow-lg flex items-center justify-center border-2 border-amber-300 bg-gradient-to-br from-amber-100 to-orange-50">
                    <span className="text-4xl">{getCardEmoji(card.id)}</span>
                  </div>
                  <span className="text-xs font-semibold text-amber-900 mt-1 text-center">
                    {getCardNameByLanguage(card.id, language)}
                  </span>
                </div>
              ))}
            </div>
            
            {/* 과거, 현재, 미래 해석 - 카드 이모지 표시 */}
            {/* Past */}
            <div className="bg-white rounded-lg p-3 border border-purple-100">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{threeCardReading.past ? getCardEmoji(threeCardReading.past.id) : "🔮"}</span>
                <p className="text-xs font-semibold text-purple-900">
                  🌙 {uiText.past}: {threeCardReading.past && threeCardReading.past.id ? getCardNameByLanguage(threeCardReading.past.id, language) : uiText.selectCardFirst}
                </p>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">
                {!threeCardReading.past ? (
                  uiText.loadingCardInfo
                ) : !question ? (
                  uiText.selectQuestionFirst
                ) : (
                  getCardInterpretationByCategory(threeCardReading.past.id, question, language) || 
                  getCardMeaningByLanguage(threeCardReading.past.meaningKey, language) || 
                  uiText.loadingInterpretation
                )}
              </p>
            </div>

            {/* Present */}
            <div className="bg-white rounded-lg p-3 border border-purple-100">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{threeCardReading.present ? getCardEmoji(threeCardReading.present.id) : "🔮"}</span>
                <p className="text-xs font-semibold text-purple-900">
                  ⭐ {uiText.present}: {threeCardReading.present && threeCardReading.present.id ? getCardNameByLanguage(threeCardReading.present.id, language) : uiText.selectCardFirst}
                </p>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">
                {!threeCardReading.present ? (
                  uiText.loadingCardInfo
                ) : !question ? (
                  uiText.selectQuestionFirst
                ) : (
                  getCardInterpretationByCategory(threeCardReading.present.id, question, language) || 
                  getCardMeaningByLanguage(threeCardReading.present.meaningKey, language) || 
                  uiText.loadingInterpretation
                )}
              </p>
            </div>

            {/* Future */}
            <div className="bg-white rounded-lg p-3 border border-purple-100">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{threeCardReading.future ? getCardEmoji(threeCardReading.future.id) : "🔮"}</span>
                <p className="text-xs font-semibold text-purple-900">
                  ✨ {uiText.future}: {threeCardReading.future && threeCardReading.future.id ? getCardNameByLanguage(threeCardReading.future.id, language) : uiText.selectCardFirst}
                </p>
              </div>
              <p className="text-xs text-gray-700 leading-relaxed">
                {!threeCardReading.future ? (
                  uiText.loadingCardInfo
                ) : !question ? (
                  uiText.selectQuestionFirst
                ) : (
                  getCardInterpretationByCategory(threeCardReading.future.id, question, language) || 
                  getCardMeaningByLanguage(threeCardReading.future.meaningKey, language) || 
                  uiText.loadingInterpretation
                )}
              </p>
            </div>

            <Button
              onClick={handleReset}
              size="sm"
              className="w-full text-xs h-8 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
            >
              {uiText.restart}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
