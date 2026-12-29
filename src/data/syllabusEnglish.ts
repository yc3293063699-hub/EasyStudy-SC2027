import { Chapter, KnowledgePoint } from '../types';

const VER_ID = 'ver-syl-2027-draft';
const NOW = '2026-12-29T12:00:00.000Z';
const SRC_REF = '参照2024–2026年四川省统考《大学英语》公开大纲框架整理（待2027官方文件原文核验）';

/** 《大学英语》7大核心模块 */
export const ENGLISH_CHAPTERS: Chapter[] = [
  {
    id: 'eng-c1',
    subjectId: 'english',
    moduleGroup: '语言知识模块',
    order: 1,
    title: '一、核心词汇与高频搭配（约3500词）',
    weightPercent: 15,
    summary: '高频动词短语、介词固定搭配、构词法与形近词辨析。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'eng-c2',
    subjectId: 'english',
    moduleGroup: '语言知识模块',
    order: 2,
    title: '二、动词时态、语态与主谓一致',
    weightPercent: 10,
    summary: '高频八大时态时间标志、被动语态及主谓一致三大原则。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'eng-c3',
    subjectId: 'english',
    moduleGroup: '语言知识模块',
    order: 3,
    title: '三、非谓语动词与虚拟语气',
    weightPercent: 12,
    summary: 'doing / done / to do 区分、if 条件虚拟与建议命令类虚拟。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'eng-c4',
    subjectId: 'english',
    moduleGroup: '语言知识模块',
    order: 4,
    title: '四、三大从句与特殊句型',
    weightPercent: 13,
    summary: '定语从句、名词性从句、状语从句、倒装与强调句。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'eng-c5',
    subjectId: 'english',
    moduleGroup: '综合能力模块',
    order: 5,
    title: '五、阅读理解与选词/补全对话',
    weightPercent: 28,
    summary: '细节定位、主旨推断、词义猜测、同义替换与情景交际。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'eng-c6',
    subjectId: 'english',
    moduleGroup: '综合能力模块',
    order: 6,
    title: '六、中英文互译（英译汉/汉译英）',
    weightPercent: 10,
    summary: '长难句拆分重组、被动语态转化、定语前置与后置处理。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'eng-c7',
    subjectId: 'english',
    moduleGroup: '综合能力模块',
    order: 7,
    title: '七、短文写作（应用文与议论文）',
    weightPercent: 12,
    summary: '书信/通知格式规范、三段式议论文骨架与高分衔接词。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
];

/** 《大学英语》14个详尽核心知识点 */
export const ENGLISH_KNOWLEDGE_POINTS: KnowledgePoint[] = [
  {
    id: 'kp-eng-1-1',
    subjectId: 'english',
    chapterId: 'eng-c1',
    code: 'E1.1',
    title: '高频动词短语与介词固定搭配',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握约3500个常用单词及相应习惯搭配。',
    detailedExplanation: `专升本词汇题常考查“同一动词 + 不同介词/副词”以及高频 \`to\` 介词结构：
- **look 系列**：look forward to（期盼）、look up（查阅/好转）、look down upon（轻视）、look into（调查）；
- **turn 系列**：turn down（调小/拒绝）、turn out（结果是）、turn up（出现/调大）、turn in（上交）；
- **后接 doing 的高频介词 to**：be used to（习惯于）、look forward to、pay attention to、devote...to、object to（反对）。`,
    fastMethods: [
      {
        title: '“词根词缀 + 介词画面感”速记法',
        trigger: '生词过多或动词短语易混淆',
        steps: '1. 高频否定前缀：`un- / in- / im- / dis- / ir-`；\n2. 常见后缀定词性：`-tion/-ment/-ness`（名词）、`-able/-ful/-ous`（形容词）、`-ize/-ify`（动词）；\n3. 遇到 `to` 立刻问“这里是‘去干嘛’（不定式）还是‘对着某个对象’（介词）？”——凡是“习惯于/期盼/致力于/反对”后面一定是名词或 `doing`！',
      },
    ],
    commonTraps: [
      '误把 `look forward to` 后接动词原形（应为 `looking forward to hearing from you`）。',
    ],
    tags: ['3500词', '动词短语', '固定搭配'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-1-2',
    subjectId: 'english',
    chapterId: 'eng-c1',
    code: 'E1.2',
    title: '高频易混词与词性辨析',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：能够在语境中准确辨析常用词义与词性用法。',
    detailedExplanation: `高频必考对比组：
- **affect (v.) / effect (n.)**：\`have an effect on\` = \`affect\`；
- **rise (vi. 上升) / raise (vt. 举起/筹集/抚养)**：raise 后必须跟宾语；
- **spend / cost / take / pay**：人 spend (time/money) on sth / (in) doing；物 cost 人 钱；It takes 人 时间 to do；人 pay 钱 for 物。`,
    fastMethods: [
      {
        title: '“主语是人是物 + 后有无宾语”1秒排除',
        trigger: '词汇单选在 spend/cost/take 或 rise/raise 间纠结',
        steps: '直接看空格前主语：物做主语先锁 `cost`；形式主语 `It` 先锁 `takes`；看空格后有无宾语区分 `vi./vt.`。',
      },
    ],
    commonTraps: [
      '`in the past/last + 时间段` 连用时通常搭配现在完成时，而非一般过去时。',
    ],
    tags: ['易混词', '词性辨析'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-2-1',
    subjectId: 'english',
    chapterId: 'eng-c2',
    code: 'E2.1',
    title: '核心时态语态与时间标志词',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握英语动词主要时态、被动语态的基本结构与用法。',
    detailedExplanation: `三大高频压轴时态：
- **现在完成时 (\`have/has done\`)**：\`since + 过去点\`、\`for + 时间段\`、\`so far\`、\`up to now\`、\`by now\`；
- **过去完成时 (\`had done\`)**：强调“过去的过去”，标志为 \`by the end of last year\`、\`by the time + 过去时\`；
- **将来完成时 (\`will have done\`)**：标志为 \`by the end of next year\`、\`by + 将来时间\`。`,
    fastMethods: [
      {
        title: '“by 线秒杀 + 主将从现”口诀',
        trigger: '语法单选题考动词时态',
        steps: '1. 看到 **`by + 时间`**：过去时间选 `had done`，现在选 `have done`，将来选 `will have done`；\n2. 看到 **`if / when / as soon as / unless`**：主句将来时，从句用一般现在时（**主将从现**）；\n3. 最后一定补查**主被动**（主语能否发出该动作？不能就带 `be done`）。',
      },
    ],
    commonTraps: [
      '短暂性动词（die, buy, join, borrow）在 `for + 时间段` 或 `since` 句子中要换成延续性状态（be dead, have, be a member of, keep）。',
    ],
    tags: ['时态', '被动语态', '主将从现'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-2-2',
    subjectId: 'english',
    chapterId: 'eng-c2',
    code: 'E2.2',
    title: '主谓一致三大黄金原则',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握主谓一致常见句型的语法规则。',
    detailedExplanation: `- **就远原则**：\`A + with / together with / as well as / along with + B\`，谓语动词跟 **A** 保持一致；
- **就近原则**：\`either...or / neither...nor / not only...but also / there be\`，谓语跟**最近的主语**一致；
- **固定单数**：\`each / every / no one / doing作主语 / 时间距离金钱作整体\` 均用单数；\`a number of + 复数\`（许多）用复数，\`the number of + 复数\`（……的数量）用单数。`,
    fastMethods: [
      {
        title: '“括号划掉插入语”找真主语',
        trigger: '主语后紧跟长介词短语、with/as well as',
        steps: '直接把 `with/together with/as well as` 及其后成分划掉，剩下的第一个核心名词就是决定单复数的真主语！',
      },
    ],
    commonTraps: [
      '易把 `The number of students in our school` 误当作复数主语（真主语是 `number`，谓语用 `is`）。',
    ],
    tags: ['主谓一致', '就近就远'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-3-1',
    subjectId: 'english',
    chapterId: 'eng-c3',
    code: 'E3.1',
    title: '非谓语动词（doing / done / to do）',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握不定式、动名词及分词的基本句法功能。',
    detailedExplanation: `非谓语动词在句中**不能作谓语**，主要充当主语、宾语、定语、状语和补语：
- \`to do\`：表**将来、目的**或未发生；
- \`doing\`：表**主动、进行**；
- \`done\`：表**被动、完成**；
- \`having done / having been done\`：明确发生在主句谓语动作**之前**。`,
    fastMethods: [
      {
        title: '“找谓语 → 找逻辑主语 → 定主被动与先后”三步秒判',
        trigger: '空格给动词，且句中已有完整谓语又无连词',
        steps: '1. 划掉已有的谓语动词，确定空格是非谓语；\n2. 找逻辑主语（作状语看**主句主语**，作定语看**前面被修饰名词**）；\n3. 主动进行 → `doing`；被动完成 → `done`；目的/尚未发生 → `to do`！',
        example: '`____ from the top of the hill, the city looks beautiful.` 城市被看 → `Seen`。',
      },
    ],
    commonTraps: [
      '句子里没有连词时出现两个谓语动词必定错误；若出现 `and / but / which`，则要检查是否填谓语。',
    ],
    tags: ['非谓语动词', '高频语法', '必考五星'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-3-2',
    subjectId: 'english',
    chapterId: 'eng-c3',
    code: 'E3.2',
    title: '虚拟语气两大核心模型',
    requirementLevel: '掌握',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握 if 虚拟条件句及名词性从句中的虚拟语气。',
    detailedExplanation: `**1. if 非真实条件句“时间错位表”**：
| 假设时间 | 从句谓语 | 主句谓语 |
| --- | --- | --- |
| 与现在相反 | \`did / were\` | \`would/could + do\` |
| 与过去相反 | \`had done\` | \`would/could + have done\` |
| 与将来相反 | \`did / should do / were to do\` | \`would/could + do\` |

**2. 建议/要求/命令类虚拟**：\`suggest, advise, insist, order, demand, require, recommend\` 后接 \`that\` 从句用 **\`(should) + 动词原形\`**。`,
    fastMethods: [
      {
        title: '虚拟语气“一二三四”口诀',
        trigger: '出现 suggest/insist/wish/if only/would rather/it is high time',
        steps: '- **一坚持** `insist`，**二命令** `order, command`，**三建议** `suggest, advise, recommend`，**四要求** `demand, require, request, ask` → 从句统统 `(should) + do`；\n- `It is high time that + 过去式 did`；\n- `as if / wish` 与现在相反用 `did/were`，与过去相反用 `had done`。',
      },
    ],
    commonTraps: [
      '当 `suggest` 意为“表明/暗示”，`insist` 意为“坚持说（事实）”时，**不用虚拟**，按正常时态走。',
    ],
    tags: ['虚拟语气', 'if条件句'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-4-1',
    subjectId: 'english',
    chapterId: 'eng-c4',
    code: 'E4.1',
    title: '定语从句与名词性从句辨析',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握关系代词、关系副词及名词性从句连接词用法。',
    detailedExplanation: `**定语从句**（修饰先行词）：
- 缺主/宾/表：指人 \`who/whom/that\`，指物 \`which/that\`；
- 缺定语（表“……的”）：\`whose\`；
- 缺状语：时间 \`when\`、地点 \`where\`、原因 \`why\`。
- **只用 that 不用 which**：先行词含最高级、序数词、\`all/everything/nothing/the only/the very\` 或既有人又有物。

**名词性从句**（主/宾/表/同位）：
- 句子完整不缺成分且意思明确：\`that\`；
- 句子缺主/宾/表（表示“……的事物”）：\`what\`；
- 句子完整表“是否”：\`whether\`（句首或介词后只用 whether 不用 if）。`,
    fastMethods: [
      {
        title: '“看成分、判缺项”两步通杀所有从句',
        trigger: '单选在 that / which / what / where / when 间选择',
        steps: '1. 先定位置：修饰名词 → 定语从句；在动词/介词后或句首 → 名词性从句；\n2. 再看**从句主干是否完整**（主谓宾齐不齐）：缺主/宾 → 选关系代词或 `what`；不缺 → 定语从句选关系副词（`where/when/why`），名词性从句选 `that / whether`。',
      },
    ],
    commonTraps: [
      '非限制性定语从句（逗号后）和介词后面，绝对不能用 `that`！',
    ],
    tags: ['定语从句', '名词性从句', 'what与that'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-4-2',
    subjectId: 'english',
    chapterId: 'eng-c4',
    code: 'E4.2',
    title: '倒装句与强调句型',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握部分倒装与强调句 It is/was...that/who... 结构。',
    detailedExplanation: `**高频部分倒装**（把助动词/情态动词/be 提到主语前）：
1. 否定副词放句首：\`Never, Seldom, Hardly, Little, Not only, By no means\`；
2. **\`Only + 状语\`**（副词/介词短语/状语从句）放句首。

**强调句**：\`It is/was + 被强调部分 + that/who + 其余部分\`。`,
    fastMethods: [
      {
        title: '强调句“去壳还原”验证法',
        trigger: '分不清是强调句还是主语从句',
        steps: '把 `It is/was` 和 `that` 一起**删掉**！剩下的词能拼成语法完整的一句话 → **一定是强调句**；否则就是主语从句或其他从句。',
        example: 'It was yesterday that he left. 去掉后：`Yesterday he left.` 完整 → 强调句！',
      },
    ],
    commonTraps: [
      '`Only` 后面跟的是**主语**（如 `Only he knows it`）时，不需要倒装！',
    ],
    tags: ['倒装句', '强调句'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-5-1',
    subjectId: 'english',
    chapterId: 'eng-c5',
    code: 'E5.1',
    title: '阅读理解：定位、同义替换与推断',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：能读懂常见题材短文，理解主旨大意、细节信息、词义及作者态度。',
    detailedExplanation: `阅读理解核心考查五类题型：细节事实题、主旨大意题、推理判断题、词义猜测题、观点态度题。`,
    fastMethods: [
      {
        title: '“题干定位词 → 题文同序 → 同义替换”黄金流程',
        trigger: '考场时间紧、长文生词多',
        steps: '1. **先看题干不看选项**，圈出专有名词/数字/年份/核心实词；\n2. 遵循**题文同序**原则回到原文找定位句（上下各多看 1 句）；\n3. 正确选项往往是原文的**同义替换**（换词性/近义词）；**原词照搬且带绝对化词**（`only/never/must/always`）要高度警惕！\n4. 主旨题重点读**首段尾句 + 各段首句 + 尾段转折后**。',
      },
    ],
    commonTraps: [
      '推断题切忌“过度联想”，正确答案必须紧扣原文证据做一步合理推导。',
    ],
    tags: ['阅读理解', '同义替换', '高分技巧'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-5-2',
    subjectId: 'english',
    chapterId: 'eng-c5',
    code: 'E5.2',
    title: '补全对话与完形/选词填空',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：考查情景交际应对能力与语篇词汇语法综合运用能力。',
    detailedExplanation: `**补全对话**：关注礼貌请求、道歉应答（\`Never mind / That\'s all right\`）、感谢回应（\`You\'re welcome / Don\'t mention it\`）、电话用语与就医问路。

**选词填空**：先给备选词标注词性（n./v./adj./adv./v-ed/v-ing），再判断空格缺少的词性，候选项直接缩小到 2–3 个。`,
    fastMethods: [
      {
        title: '完形填空“逻辑连词 + 复现词”抓手',
        trigger: '完形二选一拿不准',
        steps: '重点找 `but / however / although / therefore / for example` 这类逻辑路标词，以及上下文重复出现的同义/反义主题词。',
      },
    ],
    commonTraps: [
      '切勿用中式思维回复 `Would you mind opening the window?`——表示“不介意（可以开）”应答 **`Not at all. / Of course not.`**。',
    ],
    tags: ['补全对话', '完形填空', '选词填空'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-6-1',
    subjectId: 'english',
    chapterId: 'eng-c6',
    code: 'E6.1',
    title: '英译汉长难句拆分与语序重组',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：能够准确理解一般性话题原文，译文基本准确、通顺。',
    detailedExplanation: `英译汉评分重在“采意踩点 + 中文通顺”，常见难点为：长定语从句、被动语态、\`it\` 形式主语、否定转移。`,
    fastMethods: [
      {
        title: '“断句 → 找主干 → 顺译/前置”三步法',
        trigger: '遇到 25 词以上英文长难句翻译',
        steps: '1. 在连词（`which/that/when/because`）、介词短语、分词前做斜线断开；\n2. 先把核心主谓宾翻译出来作为骨架；\n3. **短定语前置（“……的”）**，**长定语从句独立成句顺译**；被动语态常转成主动无主句（如 `It is believed that...` → “人们普遍认为……”）。',
      },
    ],
    commonTraps: [
      '漏译时间状语、否定词或把专业高频词译成生硬字面义。',
    ],
    tags: ['英译汉', '长难句', '翻译技巧'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-6-2',
    subjectId: 'english',
    chapterId: 'eng-c6',
    code: 'E6.2',
    title: '汉译英常用主干与衔接句型',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：完成一般性话题中英文互译任务，语句通顺、语法正确。',
    detailedExplanation: `高频实用汉译英框架：
- 越……越……：\`the + 比较级..., the + 比较级...\`
- 不仅……而且……：\`not only...but also...\`
- 毫无疑问：\`There is no doubt that...\`
- 值得做某事：\`be worth doing\``,
    fastMethods: [
      {
        title: '“主干优先、宁简勿错”原则',
        trigger: '考场汉译英遇到不会的高级词汇',
        steps: '先定句子的**时态 + 主谓宾主干**，再用简单准确的同义表达替代生僻词（避免拼写与语法硬伤丢分）。',
      },
    ],
    commonTraps: [
      '中式流水句直接逗号连接两个完整英文句子（Comma Splice 错误），必须加连词或改成分词。',
    ],
    tags: ['汉译英', '句型'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-7-1',
    subjectId: 'english',
    chapterId: 'eng-c7',
    code: 'E7.1',
    title: '应用文写作（书信 / 通知）格式规范',
    requirementLevel: '掌握',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：能够写出常见体裁的应用文（如书信、通知等），文体规范、拼写正确。',
    detailedExplanation: `**书信标准结构（建议 110–130 词）**：
1. 称呼：\`Dear Sir or Madam,\` / \`Dear Li Hua,\`
2. 首段：自我介绍（如需）+ 明确写信目的（\`I am writing to invite / thank / apply for...\`）
3. 中段：2–3 个具体要点，使用 \`First of all, / In addition, / What\'s more,\`
4. 尾段：期待回复（\`I would appreciate it if you could... / Looking forward to your early reply.\`）
5. 落款：\`Yours sincerely,\`（已知姓名）或 \`Yours faithfully,\`（不知姓名）+ \`Li Hua\`（注意考题署名要求）。`,
    fastMethods: [
      {
        title: '“首尾固定 + 中段扩句”稳拿 80% 基础分',
        trigger: '备考时间紧张需要快速搭建作文底盘',
        steps: '提前背熟 3 组通用开篇与结尾句；写作时把题目中文要点逐条翻译成 2–3 句主谓宾完整句，最后用 **2 分钟专项排查：时态、单复数、三单、拼写**。',
      },
    ],
    commonTraps: [
      '通知（`NOTICE`）标题要居中大写，落款不要写 `Yours sincerely`。',
    ],
    tags: ['应用文', '书信', '写作模板'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-eng-7-2',
    subjectId: 'english',
    chapterId: 'eng-c7',
    code: 'E7.2',
    title: '三段式议论文与高分亮点升级',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：根据提纲或材料进行写作，能完整连贯地表达观点。',
    detailedExplanation: `**标准三段式骨架**：
- **第 1 段（引出话题 + 表明立场）**：\`Nowadays, there is a heated discussion about... From my perspective,...\`
- **第 2 段（分论点 + 论证）**：主题句 + \`For one thing,... For another,...\`
- **第 3 段（总结 + 展望建议）**：\`In conclusion, taking all factors into consideration, we should...\``,
    fastMethods: [
      {
        title: '句型升档“二件套”',
        trigger: '普通句式太单调想提高语言分',
        steps: '全篇自然嵌入 1 个**强调句**（`It is ... that ...`）或 **非谓语状语** + 1 个 **with 复合结构/定语从句**，比堆砌生僻大词更稳妥提分！',
      },
    ],
    commonTraps: [
      '字数明显低于 100 词会被扣档分，卷面整洁度和段落缩进同样影响印象分。',
    ],
    tags: ['议论文', '写作提分'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
];
