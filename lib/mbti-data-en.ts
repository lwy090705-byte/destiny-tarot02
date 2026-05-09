// English MBTI Data
export const MBTI_DATA_EN: Record<string, any> = {
  ISTJ: {
    title: "Logical and Responsible Executor",
    personality: {
      core: "ISTJ is a reliable and logical person. They value rules and complete tasks with a strong sense of responsibility, thoroughly finishing whatever is given to them. With realistic thinking, they find efficient methods and prefer stable, predictable environments. ISTJs gain deep trust from those around them through consistent behavior, and they consider keeping their promises the most important. They make decisions based on logic and facts, prioritizing rationality over emotions. They enjoy creating long-term plans and executing them step by step, and feel uncomfortable with unexpected changes.",
      strengths: ["Excellent reliability and responsibility", "Systematic organization and planning", "Cold analysis and problem-solving", "Rule compliance and sense of duty"],
      weaknesses: ["Resistance to change", "Awkward emotional expression", "Limited understanding of different perspectives", "Rigid thinking"],
      growth: "Be more open to new experiences. Effort to understand others' feelings will enrich your relationships. Learn that flexibility sometimes produces greater results than perfection, and recognize that emotions and intuition also have value."
    },
    love: {
      expression: "Although ISTJs don't express emotions well in words, they show love through actions. They desire long-term, stable relationships, faithfully keep promises, and provide trust to their partner. They are also methodical in romance, valuing building the future together. Their style is to express love through consistent trust and responsibility rather than small surprises.",
      strengths: ["Dedicated and responsible partner", "Seeking long-lasting relationships", "Never breaking promises", "Planned future design"],
      conflict: "In conflicts, they tend to analyze problems logically and seek rational solutions. They communicate primarily based on facts rather than feelings. If your partner wants emotional empathy, it's important to listen first. You need respect for their feelings and collaborative problem-solving.",
      idealPartner: "ESFP or ESFJ can brighten ISTJ's seriousness with energetic warmth, making good matches."
    },
    career: {
      jobs: ["Accountant", "Civil servant", "Banker", "Project manager", "System administrator"],
      style: "ISTJs work within clear guidelines and structure. They systematically handle tasks, absolutely meet deadlines, and are trusted by colleagues. They pursue efficiency and excel at preventive task management. They fulfill their responsibilities conscientiously and aim to deliver consistent results.",
      avoid: "Vague instructions, frequently changing policies, and decision-making environments based on emotions stress ISTJs. They also feel uncomfortable in environments emphasizing only creativity without structure."
    },
    compatibility: {
      best: { type: "ESFP", reason: "ESFP softens ISTJ's seriousness with bright energy, while ISTJ provides stability to ESFP." },
      good: ["ESFJ (empathy and care)", "ISFJ (trust and understanding)"],
      challenge: { type: "ENFP", reason: "ENFP's pursuit of change and freedom may conflict with ISTJ's structure orientation." },
      caution: { type: "INFP", reason: "INFP's emphasis on emotions and intuition may be difficult for logic-focused ISTJ to understand." }
    }
  },
  ISFJ: {
    title: "Warm and Dedicated Protector",
    personality: {
      core: "ISFJ is a warm person who views caring for others as their role. Through careful consideration and empathetic ability, they identify others' needs and provide help. They are reliable and dedicated, quiet yet with strong internal values.",
      strengths: ["Excellent empathy and care", "Keen observation and memory", "Dedicated attitude", "Harmonious relationships"],
      weaknesses: ["Lack of self-assertion", "Sensitivity to criticism", "Excessive sense of responsibility", "Ignoring their own needs"],
      growth: "Remember that your needs are sometimes important too. Accept that you can't do everything, and prioritizing yourself can provide better help to others."
    },
    love: {
      expression: "ISFJs express love through small thoughtful gestures for their partner. They have deep feelings and are dedicated partners who prioritize their partner's needs.",
      strengths: ["Noticing and caring for small changes in partner", "Ability to maintain love over long periods", "Emotional support and stability", "Trust and security"],
      conflict: "In conflicts, they may fear hurting their partner and not express their true feelings. Remember that honest dialogue leads to better relationships.",
      idealPartner: "ESFP's bright energy and ISFJ's care complement each other well."
    },
    career: {
      jobs: ["Nurse", "Teacher", "Counselor", "Social worker", "Secretary"],
      style: "ISFJs create harmony within teams. They understand others' needs, enjoy working together, and handle tasks meticulously. They gain trust through genuine work attitude.",
      avoid: "Cold work environments, organizations ignoring their contributions, continuous conflict"
    },
    compatibility: {
      best: { type: "ESFP", reason: "ESFP appreciates ISFJ's warmth and provides bright atmosphere and support." },
      good: ["ISTJ (trust and stability)", "ISFP (emotional understanding)"],
      challenge: { type: "ESTP", reason: "ISFJ's caution and ESTP's boldness may conflict." },
      caution: { type: "INFJ", reason: "Both types don't express emotions well, which may cause misunderstandings." }
    }
  },
  INFJ: {
    title: "Insightful Idealist",
    personality: {
      core: "INFJ is a rare type with deep insight and strong intuition. They pursue meaningful relationships and life purpose, sensitively detecting others' emotions. Although idealistic, they have good reality sense and dedicate themselves to their beliefs.",
      strengths: ["Excellent insight and intuition", "Deep conversation ability", "Genuine care for others", "Creative problem-solving"],
      weaknesses: ["Excessive emotional involvement", "Difficulty acknowledging limitations", "Perfectionism", "Sensitivity to criticism"],
      growth: "Accept that you cannot solve everything. Sometimes depending on and receiving help from others is a valuable experience."
    },
    love: {
      expression: "INFJs pursue deep connection with soulmates. Their emotional expression is quiet but profound, seeking to understand their partner's soul.",
      strengths: ["Soul-level deep connection", "Deep understanding of partner", "Unwavering dedication", "Emotional intuition"],
      conflict: "In conflicts, they may take situations too seriously. They tend to assign great meaning to small actions, so try to maintain objectivity.",
      idealPartner: "ENFP can understand INFJ's depth while filling gaps with bright energy."
    },
    career: {
      jobs: ["Psychotherapist", "Writer", "Artist", "Social activist", "Educator"],
      style: "INFJs pursue meaningful work. They perform at their best on projects reflecting their beliefs and find fulfillment in helping others grow.",
      avoid: "Meaningless tasks, work without human connection, environments conflicting with your beliefs"
    },
    compatibility: {
      best: { type: "ENFP", reason: "INFJ's depth and ENFP's creativity create perfect synergy." },
      good: ["INFP (emotional depth)", "INTJ (deep conversation)"],
      challenge: { type: "ESFJ", reason: "INFJ's idealism and ESFJ's practicality may conflict." },
      caution: { type: "ESTP", reason: "INFJ's emotion-centeredness and ESTP's action-orientation may be hard to understand." }
    }
  },
  INTJ: {
    title: "Independent Strategist",
    personality: {
      core: "INTJ is an independent type with excellent strategic thinking. They see the big picture and move toward goals, valuing logic and reason. They are confident in their abilities and trust their own judgment more than others' opinions.",
      strengths: ["Excellent strategic thinking", "Strong will and independence", "Efficient problem-solving", "Intellectual depth"],
      weaknesses: ["Lack of emotional expression", "Insufficient listening to others' opinions", "Perfectionism", "Difficulty in relationships"],
      growth: "Respect diverse perspectives from others and learn that emotions aren't always illogical. Warm relationships will enrich your life."
    },
    love: {
      expression: "Although INTJs don't express emotions in words, they show deep dedication when they respect and trust their partner. They prefer partners for intellectual conversation.",
      strengths: ["Deep intellectual conversation", "Unwavering loyalty", "Supporting partner's growth", "Providing independence space"],
      conflict: "In conflicts, they may only analyze logically, ignoring their partner's feelings. Acknowledging that your partner's emotions are valid improves relationships.",
      idealPartner: "ENFP or INFP can warm INTJ's coldness."
    },
    career: {
      jobs: ["Management consultant", "Software engineer", "Scientist", "Executive", "Investment specialist"],
      style: "INTJs lead strategic planning and efficient execution. They confidently pursue challenging projects and present long-term vision.",
      avoid: "Emotional work environments, bureaucratic procedures, organizations not recognizing their abilities"
    },
    compatibility: {
      best: { type: "ENFP", reason: "INTJ's strategy and ENFP's creativity form a powerful team." },
      good: ["INTP (intellectual conversation)", "ENTJ (vision sharing)"],
      challenge: { type: "ISFJ", reason: "INTJ's coldness and ISFJ's care may be hard to understand." },
      caution: { type: "ESFJ", reason: "Fundamentally different values may cause conflict." }
    }
  },
  ISTP: {
    title: "Practical Analyst",
    personality: {
      core: "ISTP is a practical and independent problem-solver. They enjoy making things and understanding how they work, analyzing situations objectively. They pursue efficiency and avoid unnecessary emotional expression.",
      strengths: ["Excellent practicality and technical sense", "Logical analysis", "Creative problem-solving", "Composure in crisis"],
      weaknesses: ["Lack of emotional expression", "Social difficulties", "Long-term planning difficulties", "Limited understanding of others' emotions"],
      growth: "Learn that relationships with others are also important. Expressing emotions isn't weakness but a way to deepen relationships."
    },
    love: {
      expression: "ISTPs value their space and respect their partner's independence. Though they struggle with emotional expression, they're reliable when needed.",
      strengths: ["Respecting partner's independence", "Trust-based relationships", "Providing practical help", "Reliable without impulsiveness"],
      conflict: "In conflicts, they may prioritize logic over their partner's feelings. It's important to listen to your partner's feelings first.",
      idealPartner: "ESFP can soften ISTP's coldness with bright energy."
    },
    career: {
      jobs: ["Mechanical engineer", "Programmer", "Mechanic", "Scientist", "Pilot"],
      style: "ISTPs like things that work practically. They find efficient methods, understand complex systems, and solve problems quickly when they arise.",
      avoid: "Theory-only environments, emotion-centered work approaches, long periods of people-focused work"
    },
    compatibility: {
      best: { type: "ESFP", reason: "ESFP's bright energy and ISTP's practicality create good balance." },
      good: ["ISFP (emotional sharing)", "ESTP (shared practicality)"],
      challenge: { type: "INFJ", reason: "ISTP's objectivity and INFJ's emotion-focus may conflict." },
      caution: { type: "ENFJ", reason: "Limited understanding of emotional expression may cause conflict." }
    }
  },
  ISFP: {
    title: "Warm Artist",
    personality: {
      core: "ISFP is an artist with rich emotions and strong aesthetic sense. They cherish the present moment, value genuine feelings, and are gentle yet firm in their values.",
      strengths: ["Excellent aesthetic sense and creativity", "Warm care for others", "Living in the present", "Genuine emotional expression"],
      weaknesses: ["Lack of confidence", "Impulsive decisions", "Sensitivity to criticism", "Lack of decisiveness"],
      growth: "Trust your abilities more and build confidence. Your unique perspective and creativity have great value."
    },
    love: {
      expression: "ISFPs pursue genuine emotional connection. They create beautiful moments for their partner and share deep feelings.",
      strengths: ["Emotionally present and warm", "Creating special moments for partner", "Deep emotional sharing", "Tender care"],
      conflict: "In conflicts, they may overly accept their partner's evaluation. Remember that your feelings are also valid.",
      idealPartner: "ENFP or ESFP can understand and encourage ISFP's creativity."
    },
    career: {
      jobs: ["Designer", "Musician", "Artist", "Counselor", "Environmental specialist"],
      style: "ISFPs excel in work emphasizing aesthetic value. They understand others' feelings and handle delicate tasks carefully.",
      avoid: "Cold work environments, uncreative repetitive work, organizations ignoring emotions"
    },
    compatibility: {
      best: { type: "ENFP", reason: "ENFP's passion and ISFP's feelings create beautiful harmony." },
      good: ["ISFJ (empathy and care)", "INFP (emotional depth)"],
      challenge: { type: "ISTJ", reason: "ISFP's flexibility and ISTJ's structure-orientation may conflict." },
      caution: { type: "INTJ", reason: "Emotional-logical differences may be hard to understand." }
    }
  },
  INFP: {
    title: "Ideal Mediator",
    personality: {
      core: "INFP is a deep-feeling idealistic mediator. They respect each person's uniqueness and believe goodness exists in everyone. They pursue personal growth and self-actualization, striving to live authentically.",
      strengths: ["Deep empathetic ability", "Creative thinking", "Ability to compromise and harmonize", "Authenticity"],
      weaknesses: ["Decision difficulty", "Excessive emotional involvement", "Lack of realism", "Conflict avoidance"],
      growth: "Accept that difficult decisions must be made. Sometimes clear stance-taking creates better relationships."
    },
    love: {
      expression: "INFPs seek to understand their partner's soul and pursue genuine emotional connection. They desire romantic and idealistic love.",
      strengths: ["Soul understanding and empathy", "Unchanging love", "Supporting partner's growth", "Providing emotional stability"],
      conflict: "In conflicts, they may avoid problems fearing to hurt their partner. Learn that honest dialogue creates better relationships.",
      idealPartner: "ENFJ can understand INFP's depth while leading with decisiveness."
    },
    career: {
      jobs: ["Writer", "Psychotherapist", "Educator", "Social activist", "Designer"],
      style: "INFPs pour passion into meaningful work. They find fulfillment in helping others grow and in creative projects, creating harmonious team atmosphere.",
      avoid: "Meaningless repetitive work, environments ignoring emotions, organizations denying personal values"
    },
    compatibility: {
      best: { type: "ENFJ", reason: "ENFJ's leadership and INFP's feelings achieve excellent balance." },
      good: ["INFJ (emotional depth)", "ISFP (emotional sharing)"],
      challenge: { type: "ESTJ", reason: "INFP's idealism and ESTJ's practicality may conflict." },
      caution: { type: "ISTP", reason: "Fundamental emotion-logic differences may be hard to understand." }
    }
  },
  INTP: {
    title: "Logical Thinker",
    personality: {
      core: "INTP is a curious thinker who enjoys theoretical thinking. They analyze and understand complex concepts, deeply exploring until reaching their own conclusions. They are independent and trust their thinking.",
      strengths: ["Excellent analysis and logic", "Deep theoretical thinking", "Creative ideas", "Objectivity"],
      weaknesses: ["Social difficulty", "Weak execution", "Difficulty understanding emotions", "Perfectionism"],
      growth: "Theory is as important as execution. Try to implement good ideas in reality. Also, recognize that others' emotions are valid."
    },
    love: {
      expression: "INTPs seek to understand their partner through intellectual conversation. Though emotional expression is awkward, they respect and trust their partner's thinking.",
      strengths: ["Deep conversation ability", "Supporting partner's intellectual growth", "Independent partnership", "Logical loyalty"],
      conflict: "In conflicts, they may prioritize logic over their partner's emotions. Understanding their emotions first is important.",
      idealPartner: "ENTJ or INTJ can understand and converse with INTP's intellectual level."
    },
    career: {
      jobs: ["Researcher", "Software developer", "Mathematician", "Philosopher", "Scientist"],
      style: "INTPs conduct deep research in their interest areas. They present creative solutions on theoretical foundations but may need support in execution.",
      avoid: "Emotion-centered work environments, work without theory, environments restricting creativity"
    },
    compatibility: {
      best: { type: "ENTJ", reason: "ENTJ's strategy and INTP's analysis create powerful synergy." },
      good: ["INTJ (deep thinking)", "ENTP (intellectual conversation)"],
      challenge: { type: "ESFP", reason: "INTP's analysis and ESFP's execution may conflict." },
      caution: { type: "ESFJ", reason: "Fundamentally different interests may be hard to understand." }
    }
  },
  ESTP: {
    title: "Bold Entrepreneur",
    personality: {
      core: "ESTP is an energetic adventurer who enjoys risk-taking. They focus on the present moment and adapt quickly to changing situations. They are action-oriented and value actual results.",
      strengths: ["Excellent adaptability and action", "Agile response to current situations", "Sociability and charisma", "Fast problem-solving"],
      weaknesses: ["Impulsiveness", "Lack of long-term planning", "Ignoring others' emotions", "Inconsistency"],
      growth: "Sometimes careful planning is also necessary. Develop the habit of thinking before impulsive decisions. Considering others' emotions will deepen relationships."
    },
    love: {
      expression: "ESTPs want to share exciting experiences with partners. They express love through direct expression and action, pursuing adventurous relationships.",
      strengths: ["Direct and honest expression", "Sharing exciting experiences", "Lively relationships", "Enjoying present moments"],
      conflict: "In conflicts, they may ignore their partner's feelings and escalate arguments. Understanding their perspective is important.",
      idealPartner: "ISFP can soften ESTP's boldness and add emotional depth."
    },
    career: {
      jobs: ["Salesperson", "Entrepreneur", "Firefighter", "Stunt performer", "Athlete"],
      style: "ESTPs excel in challenging situations. They adapt quickly to changing environments and solve practical problems fast.",
      avoid: "Repetitive boring work, emotion-centered environments, long preparation phases"
    },
    compatibility: {
      best: { type: "ISFP", reason: "ISFP's feelings and ESTP's action create good balance." },
      good: ["ESFP (shared energy)", "ISFJ (emotional understanding)"],
      challenge: { type: "INFP", reason: "ESTP's directness and INFP's emotion-focus may conflict." },
      caution: { type: "INFJ", reason: "Action-focus vs. emotion-focus may be hard to understand." }
    }
  },
  ESFP: {
    title: "Vivid Entertainer",
    personality: {
      core: "ESFP is a vivid personality who maximizes enjoyment of present moments. They are sociable and warm, brightening the atmosphere. They learn through experience and value genuine emotional exchange.",
      strengths: ["Excellent sociability and warmth", "Creating present enjoyment", "Flexibility in changing situations", "Charisma that brightens surroundings"],
      weaknesses: ["Lack of long-term planning", "Inconsistency", "Limited deep thinking", "Insufficient responsibility"],
      growth: "Remember that future matters too. Find balance between enjoying the present and making responsible choices. Deeper thinking enriches life."
    },
    love: {
      expression: "ESFPs most value enjoyable time with partners. They express love with direct warmth and action, seeking exciting experiences together.",
      strengths: ["Warm and direct affection", "Creating joyful time together", "Effort to please partner", "Immediate emotional sharing"],
      conflict: "In conflicts, they may avoid serious conversation. Remember that difficult conversations are sometimes necessary.",
      idealPartner: "ISTJ can accept ESFP's brightness and provide stability."
    },
    career: {
      jobs: ["Entertainer", "Salesperson", "Event planner", "Tour guide", "Hospitality worker"],
      style: "ESFPs shine in people-interaction work. They create pleasant atmospheres, respond quickly to situations, and gain popularity.",
      avoid: "Monotonous work environment, long solitary work, emotion-unnecessary tasks"
    },
    compatibility: {
      best: { type: "ISTJ", reason: "ESFP's brightness and ISTJ's stability create perfect harmony." },
      good: ["ISFJ (warmth and care)", "ESTP (shared energy)"],
      challenge: { type: "INFJ", reason: "ESFP's surface and INFJ's depth may conflict." },
      caution: { type: "INTJ", reason: "Fundamentally different values make understanding difficult." }
    }
  },
  ENFP: {
    title: "Passionate Activist",
    personality: {
      core: "ENFP is a curious activist pursuing possibilities. They love new ideas and experiences, inspiring others around them. They are optimistic and warm, valuing relationships.",
      strengths: ["Excellent creativity and curiosity", "Ability to inspire people", "Positive energy", "Adaptability"],
      weaknesses: ["Scattered focus", "Decision difficulty", "Lack of responsibility", "Difficult deep focus"],
      growth: "Learn to focus on one thing. Completion matters. True change comes when good intention meets perfect execution."
    },
    love: {
      expression: "ENFPs want to make every moment with their partner special. They express feelings passionately and honestly, bringing vitality to their partner.",
      strengths: ["Passionate emotional expression", "Offering endless fresh experiences", "Believing in partner's potential", "Positive energy"],
      conflict: "In conflicts, they may avoid serious conversation or be overly optimistic. Remember that sometimes you must face reality and address problems seriously.",
      idealPartner: "INTJ can understand ENFP's creativity while providing grounding."
    },
    career: {
      jobs: ["Marketer", "Trainer", "Entrepreneur", "Content creator", "Counselor"],
      style: "ENFPs present ideas across various projects and inspire teams. They continuously discover new possibilities and improve existing approaches.",
      avoid: "Repetitive work, creativity-limiting environments, emotion-less obligations"
    },
    compatibility: {
      best: { type: "INTJ", reason: "INTJ's strategy and ENFP's creativity create powerful synergy." },
      good: ["INFJ (emotional depth)", "INFP (emotional sharing)"],
      challenge: { type: "ISTJ", reason: "ENFP's changeability and ISTJ's stability may conflict." },
      caution: { type: "ISTP", reason: "Expression vs. silence differences may be hard to understand." }
    }
  },
  ENTP: {
    title: "Original Debater",
    personality: {
      core: "ENTP is an original debater who loves argumentation. They analyze situations from diverse perspectives and question existing ways. They enjoy intellectual challenges and finding creative solutions.",
      strengths: ["Excellent logic and persuasion", "Analysis from diverse perspectives", "Creative problem-solving", "Adaptability"],
      weaknesses: ["Argumentative attitude", "Inconsistency", "Difficulty understanding emotions", "Lack of realism"],
      growth: "Not everything should be debatable. Sometimes understanding is more valuable than winning. Respect others' emotions."
    },
    love: {
      expression: "ENTPs connect through intellectual conversation and stimulating debate. They pursue passionate, stimulating relationships, respecting their partner's thinking.",
      strengths: ["Deep intellectual conversation", "Stimulating partner's growth", "Offering new perspectives", "Passionate support"],
      conflict: "In conflicts, they may try to win or argue excessively. Acknowledging your partner's feelings is important.",
      idealPartner: "INTJ or ENTJ can understand and converse with ENTP's intellectual level."
    },
    career: {
      jobs: ["Lawyer", "Entrepreneur", "Inventor", "Consultant", "Journalist"],
      style: "ENTPs question existing approaches and suggest new possibilities. They solve problems with creative strategy and lead stimulating team discussions.",
      avoid: "Environments only emphasizing rules, organizations restricting creativity, emotion-only work"
    },
    compatibility: {
      best: { type: "INTJ", reason: "Both types are intellectual and share long-term vision." },
      good: ["INTP (deep conversation)", "ENTJ (strategy sharing)"],
      challenge: { type: "ISFJ", reason: "Logic-focus and emotion-focus differences may cause conflict." },
      caution: { type: "ESFJ", reason: "Fundamental value differences make understanding difficult." }
    }
  },
  ESTJ: {
    title: "Strong Leader",
    personality: {
      core: "ESTJ is a systematic, realistic type with excellent leadership. They value rules and order, pursue efficiency, and dedicate to goal achievement. They are reliable and responsible leaders.",
      strengths: ["Excellent leadership and organization", "Realistic and efficient thinking", "Strong will and execution", "Responsibility"],
      weaknesses: ["Rigid thinking", "Lack of emotional expression", "Resistance to change", "Ignoring others' emotions"],
      growth: "Rules sometimes need flexible application. Learn that others' emotions are important information. Warm leadership creates greater influence."
    },
    love: {
      expression: "ESTJs are responsible partners. They keep promises, plan the future, and work to create stable foundation for their partner.",
      strengths: ["Reliable promise-keeping", "Long-term future planning", "Responsible attitude", "Pursuit of stable relationship"],
      conflict: "In conflicts, they may only analyze logically, ignoring partner's feelings. Listening to emotions first is important.",
      idealPartner: "ISFP can soften ESTJ's strictness and add emotional depth."
    },
    career: {
      jobs: ["Executive", "Administrator", "Military officer", "Project manager", "Supervisor"],
      style: "ESTJs lead organizations and build systems. They move teams with clear goals and efficient processes, working result-oriented.",
      avoid: "Vague instructions, emotion-based decision-making, frequently changing policies"
    },
    compatibility: {
      best: { type: "ISFP", reason: "ISFP's feelings and ESTJ's leadership create good balance." },
      good: ["ISTJ (trust and stability)", "ESFJ (care and responsibility)"],
      challenge: { type: "INFP", reason: "ESTJ's practicality and INFP's idealism may conflict." },
      caution: { type: "ENFP", reason: "Planning vs. freedom differences may cause conflict." }
    }
  },
  ESFJ: {
    title: "Warm Supporter",
    personality: {
      core: "ESFJ is a warm supporter who cares for others and values harmonious relationships. They view group needs as their responsibility, are sociable and reliable, and find meaning in others' recognition and gratitude.",
      strengths: ["Excellent sociability and care", "Creating harmonious relationships", "Responsibility and dedication", "Sensitivity to others' needs"],
      weaknesses: ["Dependence on others' opinions", "Sensitivity to criticism", "Ignoring own needs", "Stubbornness"],
      growth: "Your opinion is sometimes important too. Accept that you cannot please everyone. Prioritizing yourself provides better help."
    },
    love: {
      expression: "ESFJs cherish time with their partner and express love through small gestures. They desire warm family-like relationships, viewing their partner's happiness as their own.",
      strengths: ["Caring attention to partner's needs", "Warm emotional expression", "Effort to grow together", "Trustworthy partner"],
      conflict: "In conflicts, they may fear hurting their partner and not express their opinion. Remember that honest expression is part of love.",
      idealPartner: "ISFP can accept ESFJ's care and add emotional depth."
    },
    career: {
      jobs: ["Nurse", "Teacher", "HR specialist", "Social worker", "Customer service representative"],
      style: "ESFJs create harmony and satisfaction in teams. They value relationships, work considerately, and shape organizational culture.",
      avoid: "Cold work environment, organizations ignoring contributions, people-less work"
    },
    compatibility: {
      best: { type: "ISFP", reason: "ISFP's aesthetics and ESFJ's care create beautiful harmony." },
      good: ["ISFJ (empathy and understanding)", "ISTJ (trust and stability)"],
      challenge: { type: "INTP", reason: "Emotion-focus and logic-focus differences may cause conflict." },
      caution: { type: "INTJ", reason: "Fundamentally different values make understanding difficult." }
    }
  },
  ENFJ: {
    title: "Charismatic Leader",
    personality: {
      core: "ENFJ is a charismatic leader who is sociable, warm, and has strong leadership. They find meaning in helping others grow and inspiring them, with excellent empathy and persuasion. They enjoy creating harmonious groups.",
      strengths: ["Excellent leadership and charisma", "Ability to help others grow", "Excellent empathy", "Effective communication"],
      weaknesses: ["Excessive idealism", "Sensitivity to criticism", "Imposing own perspective", "Ignoring own emotions"],
      growth: "Accept that you cannot change everyone. Sometimes respecting others' choices is necessary. Value your own emotions too."
    },
    love: {
      expression: "ENFJs support their partner's growth and pursue passionate, deep connection. They encourage their partner to be their best self and desire genuine emotional exchange.",
      strengths: ["Actively supporting partner's growth", "Passionate emotional expression", "Deep conversation", "Charismatic relationship"],
      conflict: "In conflicts, they may try to convince their partner from their perspective. Respecting your partner's opinion is important.",
      idealPartner: "INFP can trust ENFJ's leadership while sharing emotional depth."
    },
    career: {
      jobs: ["Leader", "Speaker", "Educator", "Counselor", "HR specialist"],
      style: "ENFJs lead teams and inspire. They present clear vision, support others' growth, and develop organizations with charismatic leadership.",
      avoid: "Emotion-less environments, work excluding others' growth, individually-focused organizations"
    },
    compatibility: {
      best: { type: "INFP", reason: "INFP's emotional depth and ENFJ's leadership create perfect harmony." },
      good: ["ENFP (shared passion)", "INFJ (deep conversation)"],
      challenge: { type: "ISTP", reason: "Emotions and reality differences may be hard to understand." },
      caution: { type: "INTP", reason: "People-focus and logic-focus differences may cause conflict." }
    }
  }
};
