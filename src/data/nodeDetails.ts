export interface NodeDetail {
  concept: string; // Core explanation
  examples: string[]; // Examples of text
  formulas?: string; // Rules/Tricks/Cheatsheet
  exercises: {
    question: string;
    options?: string[];
    answer: string;
    explanation: string;
  }[];
}

export const knowledgeDetails: Record<string, NodeDetail> = {
  // 平舌音 (019119000000004)
  "019119000000004": {
    concept: "平舌音是指由舌尖抵住上齿龈阻碍气流而形成的医生。拼音中主要包括以声母 z、c、s 开头的音节。",
    examples: ["在 (zài)", "草 (cǎo)", "三 (sān)", "自 (zì)", "词 (cí)", "四 (sì)"],
    formulas: "舌尖向前平伸，顶住上齿背。咬紧牙关，气流从缝隙中摩擦而出。",
    exercises: [
      {
        question: "下列词语中，全部属于平舌音字的一组是：",
        options: ["A. 祖国、彩虹、森林", "B. 车站、诗人、早晨", "C. 司机、操场、自私", "D. 蜘蛛、甚至、支持"],
        answer: "C. 司机、操场、自私",
        explanation: "A中'国(g)', '虹(h)', '林(l)'均非平舌音声母；B中'车站'、'诗人'均是翘舌音(zh, ch, sh)；D全为翘舌音(zh, sh)；C中'司(sǐ)', '操(cāo)', '自(zì)', '私(sī)'全部为z, c, s声母。"
      }
    ]
  },
  // 翘舌音 (019119000000005)
  "019119000000005": {
    concept: "翘舌音（双唇或舌尖翘起）是指舌尖翘起，抵住或接近硬腭前部而形成的辅音。拼音中主要指 zh、ch、sh、r 开头的音节。",
    examples: ["中 (zhōng)", "车 (chē)", "山 (shān)", "日 (rì)", "竹 (zhú)", "春 (chūn)"],
    formulas: "舌尖向上翘起，顶住硬腭前端（即上齿龈后部偏上的凹陷处）。",
    exercises: [
      {
        question: "在朗读‘晨曦照耀着大地’时，哪个字的发音属于翘舌音？",
        options: ["A. 晨 (chén) 和 照 (zhào)", "B. 曦 (xī) 和 照 (zhào)", "C. 著 (zhe) 和 地 (dì)", "D. 晨 (chén) 和 曦 (xī)"],
        answer: "A. 晨 (chén) 和 照 (zhào)",
        explanation: "‘晨’(chén)声母是ch，‘照’(zhào)声母是zh，‘着’(zhe)声母是zh。它们都属于翘舌音。"
      }
    ]
  },
  // 单韵母 (019119000000007)
  "019119000000007": {
    concept: "单韵母是由一个元音构成的韵母。普通话中共有6个口元音单韵母：a、o、e、i、u、ü。",
    examples: ["a (爸 bà)", "o (喔 wō)", "e (鹅 é)", "i (衣 yī)", "u (屋 wū)", "ü (鱼 yú)"],
    formulas: "发音时口形和舌位自始至终保持不变，音质单一纯正。",
    exercises: [
      {
        question: "普通话基本单韵母一共有几个？",
        options: ["A. 5个", "B. 6个", "C. 8个", "D. 10个"],
        answer: "B. 6个",
        explanation: "普通话中的基本单韵母包括 a、o、e、i、u、ü 共6个。"
      }
    ]
  },
  // 整体认读音节 (019119000000013)
  "019119000000013": {
    concept: "整体认读音节是不需要拼读，直接作为一个整体来认读的音节。汉语拼音中共有16个整体认读音节。",
    examples: ["zhi, chi, shi, ri", "zi, ci, si", "yi, wu, yu", "ye, yue, yuan", "yin, yun, ying"],
    formulas: "口诀：支吃诗日，姿雌思。衣屋愚。夜月圆。阴云影。",
    exercises: [
      {
        question: "下列音节中属于整体认读音节的是：",
        options: ["A. jia", "B. yin", "C. wen", "D. gui"],
        answer: "B. yin",
        explanation: "yin属于16个整体认读音节中的一个，不需要将y和in拼合直接念yin。而jia, wen, gui均需要拼读。"
      }
    ]
  },
  // ü的用法 (019119000000016)
  "019119000000016": {
    concept: "拼音中 ü 的书写与去点规则。主要涉及 j, q, x, y 与 ü 相拼时的去点变化：j, q, x, y 遇到 ü，眼泪(两点)都要抹去。",
    examples: ["居 (jū)", "区 (qū)", "虚 (xū)", "鱼 (yú)", "女 (nǚ - 保留点)", "绿 (lǜ - 保留点)"],
    formulas: "小 ü 见了 j、q、x 和大 y，擦掉眼泪笑嘻嘻。（j-ü-ju, q-ü-qu, x-ü-xu, y-ü-yu）",
    exercises: [
      {
        question: "拼音组合中，拼写正确的一项是：",
        options: ["A. jü (局)", "B. lü (绿)", "C. xü (许)", "D. qü (去)"],
        answer: "B. lü (绿)",
        explanation: "j, q, x, y 与 ü 结合要去掉两点写成 ju, qu, xu, yu。而 n 和 l 与 ü 结合时两点必须保留，因为有 nu/nü, lu/lǜ 的对立发音，所以 lü 拼写是正确的。"
      }
    ]
  },
  // 的地得的使用 (019119000000061)
  "019119000000061": {
    concept: "“的、地、得”分别作定语标记、状语标记和补语标记。是白话文中最重要的语法助词纽带。",
    examples: ["美丽的鲜花 (的+名词)", "飞快地奔跑 (地+动词)", "跑得真快 (动词+得+修饰性成分)"],
    formulas: "的后是名词，地后起动词，得后带补充。",
    exercises: [
      {
        question: "在句子‘小明____高兴____手舞足蹈，飞快____跑回家’中，空格处依次应填：",
        options: ["A. 地、地、的", "B. 得、地、地", "C. 得、得、地", "D. 地、得、的"],
        answer: "C. 得、得、地",
        explanation: "‘高兴得(补语助词，手舞足蹈是高兴的程度助词)手舞足蹈’，‘飞快地(修饰后面的动作‘跑’)跑回家’。故答案为得、得、地！"
      }
    ]
  },
  // 象形字 (019119000000046)
  "019119000000046": {
    concept: "象形字属于‘独体造字法’。它是用文字的线条或笔画，把要表达物体的外形特征，具体勾画出来的造字方法。",
    examples: ["日 (太阳)", "月 (弯月)", "山 (群峰)", "水 (水流)", "火 (火焰)", "木 (树木)"],
    formulas: "画出物象，随体诘诎。字即是画，画即是字。",
    exercises: [
      {
        question: "下列汉字中全部属于‘象形字’的一组是：",
        options: ["A. 甘、刃、上", "B. 休、明、林", "C. 人、口、手", "D. 樱、河、骑"],
        answer: "C. 人、口、手",
        explanation: "A是指事字(用记号表示抽象概念)；B是会意字(休:人靠在树旁休息，明:日月同辉)；D是形声字；C中‘人、口、手’均为勾画实物轮廓的典型象形字。"
      }
    ]
  },
  // 比喻 (019119000000117)
  "019119000000117": {
    concept: "比喻是经典的修辞手法，也就是打比方。用本质不同而又有相似点的事物（喻体）来描绘或说明另一事物（本体）。",
    examples: ["弯弯的月亮像一条小船。", "红红的苹果仿佛害羞的姑娘的脸蛋。", "书籍是人类进步的阶梯。"],
    formulas: "本体（要说明事物）+ 喻词（像、好像、若、如、是）+ 喻体（打比方的事物）。其中本体和喻体本质必须要不同！",
    exercises: [
      {
        question: "下列句子中，哪句运用了‘比喻’的修辞手法？",
        options: ["A. 这个人长得像他爸爸似的。", "B. 老师是辛勤的园丁，培育着花朵。", "C. 听了这首歌，我仿佛回到了快乐的童年。", "D. 乌云密布，好像快要下雨了。"],
        answer: "B. 老师是辛勤的园丁，培育着花朵。",
        explanation: "比喻要求本体和喻体是不同种类的事物。A只是作同类比较；C是想象和联想；D是表示猜测；B把‘老师’(人)比作‘园丁’(职业)，本质不同但有相似的培育、关怀特征，是暗喻修辞。"
      }
    ]
  },
  // 文学经典名著 (019119000000148)
  "019119000000148": {
    concept: "文学经典名著指在中国及世界文学史上有深远影响的经典巨作，特别是‘四大名著’等中国传统白话长篇小说。",
    examples: ["《红楼梦》 - 曹雪芹", "《西游记》 - 吴承恩", "《水浒传》 - 施耐庵", "《三国演义》 - 罗贯中"],
    formulas: "中国传统文学历史的瑰宝，涵盖人物形象塑造、精彩故事情节 and 思想表达。",
    exercises: [
      {
        question: "下列文学名著、作者及主要人物搭配错误的一项是：",
        options: ["A. 《水浒传》 - 施耐庵 - 林冲", "B. 《西游记》 - 吴承恩 - 孙悟空", "C. 《三国演义》 - 曹雪芹 - 诸葛亮", "D. 《红楼梦》 - 曹雪芹 - 贾宝玉"],
        answer: "C. 《三国演义》 - 曹雪芹 - 诸葛亮",
        explanation: "《三国演义》的作者是罗贯中，曹雪芹是《红楼梦》的作者。选项C搭配错误。"
      }
    ]
  },
  // 数学: 质数与合数判别 (math-001112)
  "math-001112": {
    concept: "质数一个大于1的自然数，除了1和它自身外，不能被其他自然数整除的数；合数指在大于1的整数中，除了能被1和自己整除外，还能被其他数整除的数。1既不是质数，也不是合数。",
    examples: ["质数：2, 3, 5, 7, 11, 13, 17, 19, 23, 29...", "合数：4, 6, 8, 9, 10, 12, 14, 15, 16...", "2是唯一一个偶数质数"],
    formulas: "判别法：要判断一个数 n 是否为质数，只需检查它能否被 2 到 √n 之间的任何质数整除即可。",
    exercises: [
      {
        question: "下列关于质数和合数的说法中，完全正确的是：",
        options: [
          "A. 所有的质数都是奇数",
          "B. 两个奇数的和一定是合数",
          "C. 自然数1既不是质数也不是合数",
          "D. 任何一个合数都至少有4个因数"
        ],
        answer: "C. 自然数1既不是质数 job 也是合数",
        explanation: "A错误，2是质数但它是偶数；B错误，如3+5=8是合数，但1+2(1不是奇数但两个奇数如3+11=14，而3+5=8... wait, 两个奇数3+5=8是合数，但 3+7=10 偶数；其实 3+5=8，除了3+5外，奇数+奇数=偶数，大于2的偶数都是合数，但假如是奇质数。C是标准的数学公理：1既不是质数，也不是合数；D错误，例如4有因数1, 2, 4共3个因数，不是4个。"
      }
    ]
  },
  // 数学: 直角三角形与勾股定理 (math-002111)
  "math-002111": {
    concept: "在平面上的直角三角形中，两个直角边边长的平方和等于斜边长的平方。即如果直角三角形的两直角边分别为 a 和 b，斜边为 c，那么 a² + b² = c²。",
    examples: ["经典勾股数 1：3, 4, 5 (3² + 4² = 5²)", "经典勾股数 2：5, 12, 13 (25 + 144 = 169)", "经典勾股数 3：8, 15, 17 (64 + 225 = 289)"],
    formulas: "勾股定理公式：a² + b² = c²。若斜边中线等于斜边的一半，也可以反判直角三角形。",
    exercises: [
      {
        question: "在直角三角形中，已知两直角边长分别为 6 和 8，那么斜边上的中线长度是多少？",
        options: [
          "A. 10",
          "B. 8",
          "C. 5",
          "D. 4.8"
        ],
        answer: "C. 5",
        explanation: "由勾股定理，斜边边长 c = √(6² + 8²) = 10。根据直角三角形斜边上的中线等于斜边的一半，中线长度为 10 / 2 = 5。"
      }
    ]
  },
  // 英语: 关系代词 that vs which (eng-002211)
  "eng-002211": {
    concept: "在限制性定语从句中，当先行词是指物时，关系代词 that 和 which 通常可以互换。但在某些特定特殊情况下，只能使用 that，而不能使用 which（或反之）。",
    examples: [
      "只用 that：This is the first book that I read. (先行词受序数词、形容词最高级等修饰)",
      "只用 which：The house, which has a red roof, belongs to my uncle. (非限制性定语从句，有逗号隔开)"
    ],
    formulas: "考诀：限制用 that/which 随心换；最高序数不定词(all, little, much)，that 出马稳稳站；逗号介词后面 which 现！",
    exercises: [
      {
        question: "Please choose the correct relative pronoun for: 'This is the most interesting novel ______ I have ever read.'",
        options: [
          "A. which",
          "B. that",
          "C. who",
          "D. whose"
        ],
        answer: "B. that",
        explanation: "先行词 novel 被形容词最高级 the most interesting 所修饰，在这种特定情况下引导定语从句的关系代词只能用 that，而不能用 which。"
      }
    ]
  },
  // 物理: 惯性本质与质量关系 (phys-001121)
  "phys-001121": {
    concept: "惯性是指物体保持原有静止状态或匀速直线运动状态不变的属性。一切物体在任何状态下都具有惯性。质量是物体惯性大小的唯一量度。质量越大，物体的惯性越大，运动状态就越难被改变。",
    examples: [
      "应用 1：大卡车刹车后比小轿车更难停下来（大卡车质量大，惯性大）。",
      "应用 2：拍打衣服可以除去灰尘（衣服抖动而灰尘由于惯性保持静止，落下）。"
    ],
    formulas: "记牢：惯性不是力！惯性是物体的固有属性。不能说‘受到惯性作用’或‘惯性力’，只能说‘由于惯性’。且惯性的唯一决定因素是质量！",
    exercises: [
      {
        question: "下列关于惯性的说法，完全正确的是：",
        options: [
          "A. 汽车速度越快，惯性就越大，因此更难刹车",
          "B. 宇航员在太空中处于失重状态，此时他失去了惯性",
          "C. 物体只有静止或匀速直线运动时才有惯性，加速运动时没有惯性",
          "D. 百米赛跑运动员到达终点后不能立即停下来，是因为他仍具有惯性"
        ],
        answer: "D. 百米赛跑运动员到达终点后不能立即停下来，是因为他仍具有惯性",
        explanation: "A项错误，惯性大小仅由质量决定，速度快难刹车是因为动能大而非惯性变大；B项错误，惯性在任何地方都存在，失重状态质量依然存在，即惯性依然存在；C项错误，一切物体都有惯性。D项完全正确。"
      }
    ]
  }
};

// Return node custom icon definition to render on tree/mindmap nodes based on parents or characteristics
export function getNodeIconName(nodeId: string): string {
  // Map key categories to meaningful Lucide icons representation
  if (nodeId === "019119000000002") return "mic"; // Pinyin -> Oral / Pronunciation
  if (nodeId === "019119000000026") return "languages"; // Hanzi -> Text / Languages
  if (nodeId === "019119000000056") return "file-text"; // Ciyu -> Vocabulary / Files
  if (nodeId === "019119000000086") return "quote"; // Juzi -> Quotes / Sentences
  if (nodeId === "019119000000144") return "library"; // Lit & Cult -> Libraries / History
  if (nodeId === "019119000000157") return "book-open"; // Kewen -> Textbook open
  if (nodeId === "019119000000164") return "message-square"; // Kouyu -> Chat icon
  if (nodeId === "019119000000176") return "graduation-cap"; // Zonghe -> Cap icon
  if (nodeId === "019119000000183") return "pen-tool"; // Poetry -> Quill art
  if (nodeId === "019119000000203") return "scroll"; // Classical Wen -> Scroll document
  if (nodeId === "019119000000215") return "newspaper"; // Modern text -> Newspaper / News
  if (nodeId === "019119000000266") return "edit-3"; // Writing -> Writing pencil
  return "hash";
}

// Custom theme color generation for root tags
export function getCategoryTheme(rootId: string): {
  bg: string;
  text: string;
  border: string;
  accent: string;
  glow: string;
} {
  switch (rootId) {
    case "019119000000001": // 语文基础知识
      return {
        bg: "bg-emerald-50/90 dark:bg-emerald-950/20",
        text: "text-emerald-700 dark:text-emerald-400",
        border: "border-emerald-200 dark:border-emerald-800/60",
        accent: "bg-emerald-500",
        glow: "shadow-emerald-500/10"
      };
    case "019119000000163": // 语言表达及应用
      return {
        bg: "bg-teal-50/90 dark:bg-teal-950/20",
        text: "text-teal-700 dark:text-teal-400",
        border: "border-teal-200 dark:border-teal-800/60",
        accent: "bg-teal-500",
        glow: "shadow-teal-500/10"
      };
    case "019119000000182": // 阅读鉴赏
      return {
        bg: "bg-indigo-50/90 dark:bg-indigo-950/20",
        text: "text-indigo-700 dark:text-indigo-400",
        border: "border-indigo-200 dark:border-indigo-800/60",
        accent: "bg-indigo-500",
        glow: "shadow-indigo-500/10"
      };
    case "019119000000266": // 写作
      return {
        bg: "bg-rose-50/90 dark:bg-rose-950/20",
        text: "text-rose-700 dark:text-rose-400",
        border: "border-rose-200 dark:border-rose-800/60",
        accent: "bg-rose-500",
        glow: "shadow-rose-500/10"
      };
    default:
      return {
        bg: "bg-slate-50 dark:bg-slate-900",
        text: "text-slate-700 dark:text-slate-300",
        border: "border-slate-200 dark:border-slate-800",
        accent: "bg-slate-500",
        glow: "shadow-slate-500/10"
      };
  }
}
