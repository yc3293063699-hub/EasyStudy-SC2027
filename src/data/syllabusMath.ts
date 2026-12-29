import { Chapter, KnowledgePoint } from '../types';

const VER_ID = 'ver-syl-2027-draft';
const NOW = '2026-12-29T12:00:00.000Z';
const SRC_REF = '参照2024–2026年四川省统考《高等数学》公开大纲框架整理（待2027官方文件原文核验）';

/** 《高等数学》11章（高数7章约占80% + 线性代数4章约占20%） */
export const MATH_CHAPTERS: Chapter[] = [
  {
    id: 'math-c1',
    subjectId: 'math',
    moduleGroup: '高等数学部分（约80%）',
    order: 1,
    title: '第一章 函数、极限与连续',
    weightPercent: 14,
    summary: '函数性质、极限计算、无穷小阶的比较、连续性与间断点分类。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-c2',
    subjectId: 'math',
    moduleGroup: '高等数学部分（约80%）',
    order: 2,
    title: '第二章 一元函数微分学',
    weightPercent: 18,
    summary: '导数定义、求导法则、微分中值定理、洛必达法则、单调性极值与渐近线。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-c3',
    subjectId: 'math',
    moduleGroup: '高等数学部分（约80%）',
    order: 3,
    title: '第三章 一元函数积分学',
    weightPercent: 18,
    summary: '不定积分换元与分部、牛顿-莱布尼茨公式、反常积分、面积与旋转体体积。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-c4',
    subjectId: 'math',
    moduleGroup: '高等数学部分（约80%）',
    order: 4,
    title: '第四章 向量代数与空间解析几何',
    weightPercent: 6,
    summary: '点乘与叉乘、平面与直线方程、距离公式与常见二次曲面。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-c5',
    subjectId: 'math',
    moduleGroup: '高等数学部分（约80%）',
    order: 5,
    title: '第五章 多元函数微积分学',
    weightPercent: 10,
    summary: '偏导数、全微分、复合与隐函数求导、二重积分直角坐标与极坐标计算。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-c6',
    subjectId: 'math',
    moduleGroup: '高等数学部分（约80%）',
    order: 6,
    title: '第六章 无穷级数',
    weightPercent: 7,
    summary: '正项级数审敛法、交错级数、绝对与条件收敛、幂级数收敛域。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-c7',
    subjectId: 'math',
    moduleGroup: '高等数学部分（约80%）',
    order: 7,
    title: '第七章 常微分方程',
    weightPercent: 7,
    summary: '可分离变量、一阶线性微分方程、二阶常系数齐次与非齐次方程。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-l1',
    subjectId: 'math',
    moduleGroup: '线性代数部分（约20%）',
    order: 8,
    title: '第八章 行列式',
    weightPercent: 4,
    summary: '行列式性质、按行（列）展开定理与三角化计算。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-l2',
    subjectId: 'math',
    moduleGroup: '线性代数部分（约20%）',
    order: 9,
    title: '第九章 矩阵',
    weightPercent: 6,
    summary: '矩阵乘法与转置、伴随与逆矩阵、初等变换与矩阵的秩。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-l3',
    subjectId: 'math',
    moduleGroup: '线性代数部分（约20%）',
    order: 10,
    title: '第十章 向量',
    weightPercent: 4,
    summary: '线性表示、线性相关与无关判定、极大线性无关组与向量组的秩。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'math-l4',
    subjectId: 'math',
    moduleGroup: '线性代数部分（约20%）',
    order: 11,
    title: '第十一章 线性方程组',
    weightPercent: 6,
    summary: '有解判定、齐次方程组基础解系、非齐次方程组通解结构。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
];

/** 《高等数学》22个详尽核心知识点（全部附快捷高效秒杀法） */
export const MATH_KNOWLEDGE_POINTS: KnowledgePoint[] = [
  {
    id: 'kp-math-1-1',
    subjectId: 'math',
    chapterId: 'math-c1',
    code: 'M1.1',
    title: '函数定义域与四大基本性质',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解函数概念，掌握定义域求法与奇偶性、单调性、周期性、有界性判定。',
    detailedExplanation: `求函数定义域只需抓住 5 条约束求交集：
1. 分母不为 0；
2. 偶次根号内表达式 $\\ge 0$；
3. 对数真数 $> 0$，底数 $> 0$ 且 $\\ne 1$；
4. 反三角 $\\arcsin u, \\arccos u$ 需满足 $|u| \\le 1$；
5. 正切 $\\tan u$ 需满足 $u \\ne k\\pi + \\frac{\\pi}{2}$。

**奇偶性核心结论**（前提：定义域关于原点对称）：
- 偶函数：$f(-x) = f(x)$，图像关于 $y$ 轴对称；
- 奇函数：$f(-x) = -f(x)$，图像关于原点对称，若在 $x=0$ 有定义则必有 $f(0)=0$；
- 常见奇函数：$\\sin x,\\ \\tan x,\\ \\arcsin x,\\ \\ln(x+\\sqrt{1+x^2}),\\ \\ln\\frac{1+x}{1-x},\\ \\frac{e^x-1}{e^x+1}$。`,
    fastMethods: [
      {
        title: '奇偶运算“乘法同偶异奇”速判法',
        trigger: '小题判断复杂乘积或复合函数的奇偶性',
        steps: '把偶函数视作 $+1$、奇函数视作 $-1$：\n- **乘除**：$(+1)(+1)=+1$（偶），$(-1)(-1)=+1$（偶），$(+1)(-1)=-1$（奇）；\n- **复合 $f(g(x))$**：内偶必偶，内奇随外（外奇则奇、外偶则偶）；\n- **任一函数拆奇偶**：$f(x)=\\frac{f(x)+f(-x)}{2}(\\text{偶})+\\frac{f(x)-f(-x)}{2}(\\text{奇})$。',
        example: '判断 $g(x)=x\\cdot\\ln(x+\\sqrt{1+x^2})$：奇×奇 = 偶函数，无需代入 $-x$ 化简！',
      },
    ],
    commonTraps: [
      '忘记先检验定义域是否关于原点对称，例如 $f(x)=x^2, x\\in(-1,2)$ 既非奇也非偶。',
      '复合函数求定义域混淆“括号内范围一致”原则：若 $f(x)$ 定义域为 $[a,b]$，求 $f(g(x))$ 需解 $a\\le g(x)\\le b$。',
    ],
    tags: ['定义域', '奇偶性', '高频基础'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-1-2',
    subjectId: 'math',
    chapterId: 'math-c1',
    code: 'M1.2',
    title: '两个重要极限与等价无穷小替换',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握两个重要极限及常用等价无穷小在未定式极限计算中的应用。',
    detailedExplanation: `**两个重要极限**：
$$\\lim_{\\Box\\to 0}\\frac{\\sin\\Box}{\\Box}=1,\\qquad \\lim_{\\Box\\to 0}(1+\\Box)^{\\frac{1}{\\Box}}=e$$

**当 $\\Box \\to 0$ 时必背等价无穷小**：
- 一阶：$\\sin\\Box \\sim \\tan\\Box \\sim \\arcsin\\Box \\sim \\arctan\\Box \\sim e^{\\Box}-1 \\sim \\ln(1+\\Box) \\sim \\Box$
- 一阶指数：$(1+\\Box)^\\alpha - 1 \\sim \\alpha\\Box$，$a^\\Box - 1 \\sim \\Box\\ln a$
- 二阶：$1-\\cos\\Box \\sim \\frac{1}{2}\\Box^2$
- 三阶：$\\Box - \\sin\\Box \\sim \\frac{1}{6}\\Box^3$，$\\tan\\Box - \\Box \\sim \\frac{1}{3}\\Box^3$，$\\Box - \\ln(1+\\Box) \\sim \\frac{1}{2}\\Box^2$`,
    fastMethods: [
      {
        title: '1^∞ 型极限“三步化 e”秒杀公式',
        trigger: '出现 $\\lim u(x)^{v(x)}$ 且 $u(x)\\to 1,\\ v(x)\\to\\infty$',
        steps: '1. 确认是 $1^\\infty$ 未定式；\n2. 直接套用万能公式：$$\\lim u^{v} = e^{\\lim (u-1)\\cdot v}$$\n3. 对 $(u-1)\\cdot v$ 用等价无穷小或洛必达秒出答案，彻底免去凑 $(1+\\frac{1}{\\Box})^\\Box$ 的繁琐变形。',
        example: '$\\lim_{x\\to 0}(1+2\\sin x)^{\\frac{3}{x}} = e^{\\lim 2\\sin x \\cdot \\frac{3}{x}} = e^6$。',
      },
      {
        title: '加减替换防错口诀（泰勒低阶速展）',
        trigger: '分子或分母出现两个同阶无穷小相减（如 $\\tan x - \\sin x$）',
        steps: '直接记口诀：**“乘除大胆换，加减要看比值不为 $-1$（否则展开到首项不抵消）”**。\n常用三阶泰勒：\n- $\\sin x = x - \\frac{x^3}{6} + o(x^3)$\n- $\\tan x = x + \\frac{x^3}{3} + o(x^3)$\n- $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3)$',
        example: '$\\tan x - \\sin x \\sim (x+\\frac{x^3}{3})-(x-\\frac{x^3}{6})=\\frac{1}{2}x^3$。',
      },
    ],
    commonTraps: [
      '严禁在未定式加减中盲目等价替换导致主部完全抵消为 0（如错把 $\\frac{\\tan x - \\sin x}{x^3}$ 算成 $0$）。',
      '非 $1^\\infty$ 型不可直接套用 $e^{\\lim(u-1)v}$，务必先分别代值检验底数与指数趋势。',
    ],
    tags: ['极限', '等价无穷小', '1^∞', '必考五星'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-1-3',
    subjectId: 'math',
    chapterId: 'math-c1',
    code: 'M1.3',
    title: '函数连续性、间断点分类与零点定理',
    requirementLevel: '掌握',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解连续性概念，会判别间断点类型，掌握闭区间上连续函数的性质。',
    detailedExplanation: `函数 $f(x)$ 在 $x_0$ 处连续的充要条件是：
$$\\lim_{x\\to x_0^-} f(x) = \\lim_{x\\to x_0^+} f(x) = f(x_0)$$

**间断点分类（先看左右极限是否都存在）**：
- **第一类间断点**（左右极限**都存在**且有限）：
  - **可去间断点**：左极限 = 右极限（但不等于 $f(x_0)$ 或该点无定义）；
  - **跳跃间断点**：左极限 $\\ne$ 右极限。
- **第二类间断点**（左右极限至少一个不存在）：
  - **无穷间断点**：至少一侧极限为 $\\infty$；
  - **振荡间断点**：如 $\\lim_{x\\to 0}\\sin\\frac{1}{x}$。`,
    fastMethods: [
      {
        title: '有理分式间断点“先约分再判类”',
        trigger: '题目给出分式 $f(x)=\\frac{P(x)}{Q(x)}$ 判断间断点个数与类型',
        steps: '1. 先找原分母 $Q(x)=0$ 的所有根（这是全部候选间断点，注意**不能漏掉可约去的根**）；\n2. 分子分母因式分解约分：能把 $(x-x_0)$ 完全约掉 → **可去间断点**；分母仍残留 $(x-x_0)$ 且分子非 0 → **无穷间断点**。',
        example: '$f(x)=\\frac{x^2-1}{x(x-1)}$：$x=1$ 可约去（可去间断点），$x=0$ 不可约（无穷间断点）。',
      },
    ],
    commonTraps: [
      '求间断点前先约分，会直接把“可去间断点”漏掉！',
      '遇到 $e^{1/x}$、$\\arctan(1/x)$、$\\frac{|x|}{x}$ 等，必须分别算 $x\\to 0^+$ 与 $x\\to 0^-$ 两侧极限。',
    ],
    tags: ['连续性', '间断点', '零点定理'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-2-1',
    subjectId: 'math',
    chapterId: 'math-c2',
    code: 'M2.1',
    title: '导数定义、几何意义与高阶求导',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解导数概念与几何意义，掌握基本求导法则、隐函数及参数方程求导。',
    detailedExplanation: `导数定义式：
$$f'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}$$
可导 $\\Rightarrow$ 连续（反之不成立，如 $f(x)=|x|$ 在 $x=0$ 连续但不可导）。

**切线与法线**：在点 $(x_0, y_0)$ 处切线斜率 $k=f'(x_0)$；法线斜率 $k_\\perp = -\\frac{1}{f'(x_0)}$（$f'(x_0)\\ne 0$）。

**参数方程二阶导**：
$$\\frac{dy}{dx}=\\frac{y'_t}{x'_t},\\qquad \\frac{d^2y}{dx^2}=\\frac{\\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)}{x'_t}$$`,
    fastMethods: [
      {
        title: '抽象导数定义式“分子系数差 ÷ 分母系数”秒算',
        trigger: '求 $\\lim_{h\\to 0}\\frac{f(x_0+ah)-f(x_0+bh)}{ch}$',
        steps: '前提：题目明确给出 $f(x)$ 在 $x_0$ 处**可导**！\n直接读系数：$$\\lim_{h\\to 0}\\frac{f(x_0+ah)-f(x_0+bh)}{ch} = \\frac{a-b}{c}f\'(x_0)$$（本质是对 $h$ 洛必达一次，选择填空 3 秒出结果）。',
        example: '若 $f\'(1)=2$，则 $\\lim_{h\\to 0}\\frac{f(1+3h)-f(1-h)}{2h}=\\frac{3-(-1)}{2}\\times 2=4$。',
      },
      {
        title: '隐函数求导偏导公式法',
        trigger: '方程 $F(x,y)=0$ 求 $\\frac{dy}{dx}$',
        steps: '无需逐项记 $y\'$ 移项，直接用公式：$$\\frac{dy}{dx}=-\\frac{F\'_x}{F\'_y}$$（注意求 $F\'_x$ 时把 $y$ 当常数，求 $F\'_y$ 时把 $x$ 当常数）。',
      },
    ],
    commonTraps: [
      '只有题目已知 $f(x_0)$ 可导时才能用“系数差”速算；若只给出对称差分 $\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0-h)}{2h}$ 存在，不能反推 $f\'(x_0)$ 存在。',
      '参数方程求二阶导极易忘记再除以一次 $x\'_t$。',
    ],
    tags: ['导数定义', '隐函数', '参数方程'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-2-2',
    subjectId: 'math',
    chapterId: 'math-c2',
    code: 'M2.2',
    title: '中值定理（罗尔 / 拉格朗日）',
    requirementLevel: '理解',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解罗尔中值定理、拉格朗日中值定理，会用于简单证明与估计。',
    detailedExplanation: `**罗尔定理**：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)$ $\\Rightarrow$ $\\exists \\xi\\in(a,b)$ 使 $f'(\\xi)=0$。

**拉格朗日中值定理**：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导 $\\Rightarrow$ $\\exists \\xi\\in(a,b)$ 使：
$$f(b)-f(a)=f'(\\xi)(b-a)$$`,
    fastMethods: [
      {
        title: '辅助函数“还原法（微分方程逆推）”',
        trigger: '证明题要求证明 $\\exists\\xi$ 使 $f\'(\\xi)+g(\\xi)f(\\xi)=0$ 或类似等式',
        steps: '1. 把 $\\xi$ 换成 $x$，当成一阶微分方程看；\n2. 记忆三大高频组合：\n- $f\'+kf=0 \\implies F(x)=e^{kx}f(x)$\n- $xf\'+nf=0 \\implies F(x)=x^n f(x)$\n- $f\'g+fg\'=0 \\implies F(x)=f(x)g(x)$\n3. 验证 $F(a)=F(b)$，直接套罗尔定理收尾。',
      },
    ],
    commonTraps: [
      '证明题必须完整写出“在 $[a,b]$ 上连续、在 $(a,b)$ 内可导”这两个前提，否则扣步骤分。',
    ],
    tags: ['罗尔定理', '拉格朗日', '证明题'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-2-3',
    subjectId: 'math',
    chapterId: 'math-c2',
    code: 'M2.3',
    title: '洛必达法则、极值拐点与渐近线',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握洛必达法则求未定式极限，会求单调区间、极值最值、凹凸性拐点及渐近线。',
    detailedExplanation: `**洛必达法则**仅适用于 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型，其它型（$0\\cdot\\infty$、$\\infty-\\infty$、$1^\\infty$、$0^0$、$\\infty^0$）须先化型。

**极值与拐点**：
- 极值第一/第二充分条件：驻点或不可导点左右 $f'$ 变号；或 $f'(x_0)=0$ 且 $f''(x_0)<0$ 为极大值，$>0$ 为极小值。
- 拐点：是**点坐标 $(x_0, f(x_0))$**，需 $f''$ 左右变号。

**三条渐近线**：
1. 铅垂：$\\lim_{x\\to x_0}f(x)=\\infty \\Rightarrow x=x_0$；
2. 水平：$\\lim_{x\\to\\pm\\infty}f(x)=A \\Rightarrow y=A$；
3. 斜渐近线（当该方向无水平渐近线时）：$a=\\lim_{x\\to\\pm\\infty}\\frac{f(x)}{x},\\ b=\\lim_{x\\to\\pm\\infty}[f(x)-ax] \\Rightarrow y=ax+b$。`,
    fastMethods: [
      {
        title: '洛必达“先化简、先提非零因子”减负法',
        trigger: '连续用两次以上洛必达运算越来越复杂',
        steps: '1. 每一步求导前先检查：是否有**极限非零的乘积因子**？有就立即算出常数提出来！\n2. 能用等价无穷小换的乘除因子先换掉再洛必达，计算量直降 70%。',
      },
      {
        title: '渐近线条数“先铅垂后双向无穷”防漏法',
        trigger: '求曲线渐近线总条数',
        steps: '记住：**$x\\to +\\infty$ 和 $x\\to -\\infty$ 必须分开看！**含 $e^x,\\ \\arctan x,\\ \\sqrt{x^2}$ 的函数常常两侧水平渐近线不同。',
      },
    ],
    commonTraps: [
      '拐点填空题误只写 $x_0$，正确写法是坐标 $(x_0, f(x_0))$。',
      '斜渐近线与水平渐近线在同一无穷方向（同为 $+\\infty$ 或同为 $-\\infty$）互斥。',
    ],
    tags: ['洛必达', '极值', '拐点', '渐近线'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-3-1',
    subjectId: 'math',
    chapterId: 'math-c3',
    code: 'M3.1',
    title: '不定积分：换元法与分部积分',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握基本积分公式、第一与第二类换元法及分部积分法。',
    detailedExplanation: `**分部积分公式**：$\\int u\\,dv = uv - \\int v\\,du$。

选 $u$ 优先级口诀：**“反对幂指三”**（越靠前越优先当 $u$，越靠后越优先凑进 $dv$）：
- 反三角函数（$\\arcsin x, \\arctan x$）
- 对数函数（$\\ln x$）
- 幂函数（$x^n$）
- 指数函数（$e^{ax}$）
- 三角函数（$\\sin x, \\cos x$）`,
    fastMethods: [
      {
        title: '表格分部积分法（DI 法）',
        trigger: '被积函数是“多项式 $P(x)$ × $e^{ax}$ / $\\sin(ax)$ / $\\cos(ax)$”',
        steps: '画两列：左列 **D（求导）** 放 $P(x)$ 直到求导为 0；右列 **I（积分）** 放 $e^{ax}$ 或三角函数连续积分。\n然后**斜向连线相乘，符号从 $+$ 开始正负交替**，最后一行加积分常数 $C$，10 秒搞定三次分部积分！',
        example: '$\\int x^2 e^x dx$：D列 $(x^2, 2x, 2, 0)$，I列 $(e^x, e^x, e^x, e^x)$，斜乘交替得 $(x^2 - 2x + 2)e^x + C$。',
      },
    ],
    commonTraps: [
      '不定积分结果末尾漏写 $+C$ 会扣分。',
      '第二类换元三角代换结束后忘记把变量 $t$ 换回原变量 $x$。',
    ],
    tags: ['不定积分', '分部积分', 'DI法', '必考五星'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-3-2',
    subjectId: 'math',
    chapterId: 'math-c3',
    code: 'M3.2',
    title: '定积分、变上限积分与反常积分',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握牛顿-莱布尼茨公式、变上限积分求导、对称区间性质及反常积分计算。',
    detailedExplanation: `**变上限积分求导公式**：
$$\\frac{d}{dx}\\int_{\\alpha(x)}^{\\beta(x)} f(t)\\,dt = f(\\beta(x))\\beta'(x) - f(\\alpha(x))\\alpha'(x)$$

**牛顿-莱布尼茨公式**：$\\int_a^b f(x)dx = F(b) - F(a)$。

**常用 $p$-积分敛散结论**：
- $\\int_1^{+\\infty}\\frac{dx}{x^p}$：当 **$p > 1$ 收敛**，$p \\le 1$ 发散；
- $\\int_0^1\\frac{dx}{x^p}$：当 **$p < 1$ 收敛**，$p \\ge 1$ 发散。`,
    fastMethods: [
      {
        title: '“奇零偶倍”+ 华里士点火公式',
        trigger: '对称区间 $[-a,a]$ 积分或 $\\int_0^{\\pi/2}\\sin^n x\\,dx$',
        steps: '1. 对称区间 $[-a,a]$：先拆奇偶，**奇函数直接归 0**，偶函数变 $2\\int_0^a$；\n2. 点火公式：$$\\int_0^{\\pi/2}\\sin^n x\\,dx = \\int_0^{\\pi/2}\\cos^n x\\,dx = \\frac{n-1}{n}\\cdot\\frac{n-3}{n-2}\\cdots \\times \\begin{cases} \\frac{\\pi}{2}, & n\\text{偶}\\\\ 1, & n\\text{奇} \\end{cases}$$',
        example: '$\\int_0^{\\pi/2}\\sin^4 x\\,dx = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2}=\\frac{3\\pi}{16}$。',
      },
    ],
    commonTraps: [
      '变上限积分若被积函数内部含有 $x$（如 $\\int_0^x (x-t)f(t)dt$），必须先展开把 $x$ 提到积分号外再求导！',
      '定积分换元时忘记同步修改上下限。',
    ],
    tags: ['定积分', '变上限积分', '点火公式', '反常积分'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-3-3',
    subjectId: 'math',
    chapterId: 'math-c3',
    code: 'M3.3',
    title: '定积分几何应用（面积与旋转体体积）',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握用定积分求平面图形面积及绕坐标轴旋转体体积。',
    detailedExplanation: `**平面图形面积**：
- $X$ 型：$S = \\int_a^b [y_{\\text{上}}(x) - y_{\\text{下}}(x)]\\,dx$；
- $Y$ 型：$S = \\int_c^d [x_{\\text{右}}(y) - x_{\\text{左}}(y)]\\,dy$。

**旋转体体积**：
- 绕 $x$ 轴：$V_x = \\pi\\int_a^b [y_{\\text{外}}^2(x) - y_{\\text{内}}^2(x)]\\,dx$；
- 绕 $y$ 轴（柱壳法免反解）：$V_y = 2\\pi\\int_a^b x\\,|y_{\\text{上}}(x) - y_{\\text{下}}(x)|\\,dx$（$a\\ge 0$）。`,
    fastMethods: [
      {
        title: '绕 y 轴“柱壳法”免求反函数',
        trigger: '曲线 $y=f(x)$ 难以反解出 $x(y)$ 却要求绕 $y$ 轴体积',
        steps: '直接记柱壳公式 $V_y = 2\\pi\\int_a^b x f(x)\\,dx$（其中 $0\\le a < b$，$f(x)\\ge 0$），不用拆区间也不用反解！',
      },
    ],
    commonTraps: [
      '绕 $x$ 轴体积是“平方之差 $\\pi(y_1^2-y_2^2)$”，绝不是“差之平方 $\\pi(y_1-y_2)^2$”。',
    ],
    tags: ['面积', '旋转体体积', '柱壳法'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-4-1',
    subjectId: 'math',
    chapterId: 'math-c4',
    code: 'M4.1',
    title: '向量点乘叉乘与平面直线方程',
    requirementLevel: '掌握',
    examFrequency: 3,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握向量的数量积与向量积，掌握平面与空间直线方程及距离公式。',
    detailedExplanation: `设 $\\vec{a}=(a_1,a_2,a_3),\\ \\vec{b}=(b_1,b_2,b_3)$：
- **数量积（点乘，得标量）**：$\\vec{a}\\cdot\\vec{b}=a_1b_1+a_2b_2+a_3b_3$；**垂直** $\\iff \\vec{a}\\cdot\\vec{b}=0$。
- **向量积（叉乘，得向量）**：$\\vec{a}\\times\\vec{b}=\\begin{vmatrix}\\vec{i}&\\vec{j}&\\vec{k}\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}$；**平行** $\\iff \\vec{a}\\times\\vec{b}=\\vec{0}$。
- **点 $(x_0,y_0,z_0)$ 到平面 $Ax+By+Cz+D=0$ 距离**：$d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$。`,
    fastMethods: [
      {
        title: '“求垂用点乘，求公垂用叉乘”',
        trigger: '求两直线/平面方程中的法向量 $\\vec{n}$ 或方向向量 $\\vec{s}$',
        steps: '只要新向量同时垂直于已知向量 $\\vec{a}$ 和 $\\vec{b}$，立即做叉乘 $\\vec{a}\\times\\vec{b}$；验证垂直永远用点乘等于 0！',
      },
    ],
    commonTraps: [
      '空间两直线/直线与平面夹角公式中，线面夹角用的是 $\\sin\\theta = \\frac{|\\vec{s}\\cdot\\vec{n}|}{|\\vec{s}||\\vec{n}|}$，别误写成 $\\cos\\theta$。',
    ],
    tags: ['向量', '平面方程', '点到平面距离'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-5-1',
    subjectId: 'math',
    chapterId: 'math-c5',
    code: 'M5.1',
    title: '偏导数、全微分与多元复合求导',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解偏导数与全微分概念，掌握多元复合函数与隐函数求导法则。',
    detailedExplanation: `**全微分公式**：$dz = \\frac{\\partial z}{\\partial x}dx + \\frac{\\partial z}{\\partial y}dy$。

**复合链式法则**：若 $z=f(u,v)$ 且 $u=u(x,y),\\ v=v(x,y)$，则：
$$\\frac{\\partial z}{\\partial x} = f'_u\\frac{\\partial u}{\\partial x} + f'_v\\frac{\\partial v}{\\partial x}$$

**隐函数求偏导**：由 $F(x,y,z)=0$ 确定 $z(x,y)$，则：
$$\\frac{\\partial z}{\\partial x} = -\\frac{F'_x}{F'_z},\\qquad \\frac{\\partial z}{\\partial y} = -\\frac{F'_y}{F'_z}$$`,
    fastMethods: [
      {
        title: '“一微分到底”求全微分与隐函数偏导',
        trigger: '复杂方程 $F(x,y,z)=0$ 同时要求 $\\frac{\\partial z}{\\partial x}$ 和 $\\frac{\\partial z}{\\partial y}$',
        steps: '利用一阶微分形式不变性，直接对等式两边取全微分 $d(\\cdots)$，整理成 $dz = A\\,dx + B\\,dy$，直接读出 $\\frac{\\partial z}{\\partial x}=A,\\ \\frac{\\partial z}{\\partial y}=B$！',
      },
    ],
    commonTraps: [
      '计算二阶混合偏导 $\\frac{\\partial^2 z}{\\partial x\\partial y}$ 时，先对 $x$ 求偏导再对 $y$ 求偏导；连续时两者相等。',
    ],
    tags: ['偏导数', '全微分', '链式法则'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-5-2',
    subjectId: 'math',
    chapterId: 'math-c5',
    code: 'M5.2',
    title: '二重积分计算（直角与极坐标）',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握二重积分性质、直角坐标与极坐标计算及积分次序交换。',
    detailedExplanation: `**直角坐标**：$d\\sigma = dx\\,dy$；先 $y$ 后 $x$ 时，内层上下限是 $y_{\\text{下}}(x),\\ y_{\\text{上}}(x)$。

**极坐标**（$x=r\\cos\\theta,\\ y=r\\sin\\theta,\\ x^2+y^2=r^2$）：
$$\\iint_D f(x,y)\\,d\\sigma = \\int_{\\alpha}^{\\beta}d\\theta\\int_{r_1(\\theta)}^{r_2(\\theta)} f(r\\cos\\theta,r\\sin\\theta)\\cdot r\\,dr$$`,
    fastMethods: [
      {
        title: '见圆选极 + 雅可比因子 $r$ 防漏法',
        trigger: '积分区域含圆域、扇形、圆环，或被积函数含 $x^2+y^2$',
        steps: '立刻切换极坐标！**写 $dr$ 前先强制写上 $r$**（口诀：“面积微元 $r\\,dr\\,d\\theta$”）。若被积函数关于 $x$ 奇且区域关于 $y$ 轴对称，直接写 0！',
      },
    ],
    commonTraps: [
      '极坐标变换最常丢掉额外的 $r$ 因子。',
      '交换积分次序时必须先准确画出区域草图，再从另一个方向“穿线定上下限”。',
    ],
    tags: ['二重积分', '极坐标', '交换次序'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-6-1',
    subjectId: 'math',
    chapterId: 'math-c6',
    code: 'M6.1',
    title: '常数项级数审敛法与交错级数',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解级数敛散概念，掌握正项级数比较/比值/根值法与莱布尼茨审敛法。',
    detailedExplanation: `**必要条件**：若 $\\sum u_n$ 收敛，则 $\\lim_{n\\to\\infty} u_n = 0$（逆否：极限不为 0 必发散）。

**正项级数常用判据**：
- $p$-级数 $\\sum\\frac{1}{n^p}$：$p>1$ 收敛，$p\\le 1$ 发散；
- 等比级数 $\\sum aq^n$：$|q|<1$ 收敛，$|q|\\ge 1$ 发散；
- 比值法 $\\rho=\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}$：$\\rho<1$ 收敛，$\\rho>1$ 发散，$\\rho=1$ 失效。

**交错级数 $\\sum (-1)^n u_n$（莱布尼茨定理）**：若 $u_n\\ge u_{n+1}>0$ 且 $\\lim u_n=0$，则级数收敛。`,
    fastMethods: [
      {
        title: '“看通项选判法”3秒决策树',
        trigger: '判断任意常数项级数敛散性/绝对或条件收敛',
        steps: '1. 先看 $\\lim u_n$：不为 0 直接发散；\n2. 含 $n!$ 或 $a^n$ → **比值法**；\n3. 含 $(\\cdots)^n$ → **根值法**；\n4. 分式多项式/根式 → **比较极限法**（抓最高次幂比成 $p$-级数）；\n5. 交错项 → 先判 $\\sum|u_n|$（若收则绝对收敛），再套莱布尼茨（若收则条件收敛）。',
      },
    ],
    commonTraps: [
      '把 $\\lim u_n=0$ 误当作级数收敛的充分条件（反例：调和级数 $\\sum\\frac{1}{n}$ 发散）。',
    ],
    tags: ['常数项级数', '比值法', '绝对收敛'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-6-2',
    subjectId: 'math',
    chapterId: 'math-c6',
    code: 'M6.2',
    title: '幂级数收敛半径与收敛域',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握求幂级数收敛半径、收敛区间与收敛域，了解常见函数麦克劳林展开式。',
    detailedExplanation: `对标准型幂级数 $\\sum a_n x^n$，若 $\\rho = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|$，则收敛半径 $R = \\frac{1}{\\rho}$（$\\rho=0$ 时 $R=+\\infty$，$\\rho=+\\infty$ 时 $R=0$）。

收敛区间为 $(-R, R)$，**求收敛域必须单独代入两个端点 $x=-R$ 和 $x=R$** 判断常数项级数敛散！`,
    fastMethods: [
      {
        title: '缺项幂级数“整体换元 $t$”防错法',
        trigger: '出现 $\\sum a_n (x-x_0)^{2n}$ 等缺项幂级数',
        steps: '直接把整个通项 $u_n(x)$ 用比值法求极限 $\\lim\\left|\\frac{u_{n+1}(x)}{u_n(x)}\\right|<1$，一步解出 $x$ 的范围，无需死记 $R$ 变形公式！',
      },
    ],
    commonTraps: [
      '解答题要求“收敛域”时只写开区间 $(-R,R)$ 而漏检两个端点，直接扣分。',
    ],
    tags: ['幂级数', '收敛半径', '收敛域'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-7-1',
    subjectId: 'math',
    chapterId: 'math-c7',
    code: 'M7.1',
    title: '一阶微分方程（可分离 / 线性）',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握可分离变量、齐次及一阶线性微分方程的解法。',
    detailedExplanation: `**一阶线性微分方程标准型**：$y' + P(x)y = Q(x)$。

**通解公式**：
$$y = e^{-\\int P(x)dx}\\left[\\int Q(x)e^{\\int P(x)dx}\\,dx + C\\right]$$`,
    fastMethods: [
      {
        title: '“首系数归一 + 积分因子乘积法则”',
        trigger: '一阶线性方程怕背错公式符号',
        steps: '1. 先把 $y\'$ 前系数化成 $1$，确认 $P(x)$ 连带正负号；\n2. 记住 $I(x)=e^{\\int P(x)dx}$ 满足 $[y\\cdot I(x)]\' = Q(x)\\cdot I(x)$；\n3. 两边同时积分再除以 $I(x)$，绝不会记错正负号！',
      },
    ],
    commonTraps: [
      '代入公式前忘记把 $y\'$ 前面的系数除掉（如 $xy\' + 2y = x$ 中 $P(x)=\\frac{2}{x}$，而非 $2$）。',
    ],
    tags: ['微分方程', '一阶线性', '必考公式'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-7-2',
    subjectId: 'math',
    chapterId: 'math-c7',
    code: 'M7.2',
    title: '二阶常系数线性微分方程',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握二阶常系数齐次线性微分方程及自由项为特殊形式时的非齐次特解求法。',
    detailedExplanation: `特征方程 $r^2 + pr + q = 0$，根据根的三种情况写齐次通解 $y_h$：
1. 两个不等实根 $r_1 \\ne r_2$：$y_h = C_1 e^{r_1 x} + C_2 e^{r_2 x}$；
2. 两个相等实根 $r_1 = r_2 = r$：$y_h = (C_1 + C_2 x)e^{rx}$；
3. 一对共轭复根 $\\alpha \\pm i\\beta$：$y_h = e^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$。

非齐次通解：$y = y_h + y^*$。`,
    fastMethods: [
      {
        title: '特解设法“查重乘 x^k”速查口诀',
        trigger: '自由项为 $P_m(x)e^{\\lambda x}$ 型求特解 $y^*$',
        steps: '直接设 $y^* = x^k Q_m(x)e^{\\lambda x}$，其中 $k$ 只看 **$\\lambda$ 是特征根的几重根**：\n- 不是根 → $k=0$；\n- 单根 → $k=1$；\n- 二重根 → $k=2$。\n（$Q_m(x)$ 是与 $P_m(x)$ 同次的**完全多项式**，不可缺低次项！）',
        example: '$y\'\'-y=e^x$：特征根 $\\pm 1$，$\\lambda=1$ 是单根，故设 $y^* = axe^x$。',
      },
    ],
    commonTraps: [
      '自由项为 $2x e^x$ 时误只设 $ax e^x$ 而漏掉常数项 $b$，正确为 $x^k(ax+b)e^x$。',
    ],
    tags: ['二阶微分方程', '特征根', '特解'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-l1-1',
    subjectId: 'math',
    chapterId: 'math-l1',
    code: 'L1.1',
    title: '行列式性质与按行（列）展开',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解行列式定义与性质，掌握按行（列）展开及常见行列式计算。',
    detailedExplanation: `**核心性质**：
- 互换两行（列），行列式变号；
- 某行（列）乘 $k$ 加到另一行（列），行列式**值不变**；
- 某行（列）公因子 $k$ 可提到外面；故 $|kA| = k^n |A|$（$A$ 为 $n$ 阶方阵）；
- $|AB| = |A||B|$，$|A^T|=|A|$，$|A^{-1}|=|A|^{-1}$，$|A^*|=|A|^{n-1}$。`,
    fastMethods: [
      {
        title: '“造零再展开”+ 行和相等提公因式',
        trigger: '三/四阶数字型行列式或各行元素之和相等的行列式',
        steps: '1. 各行和相等 → 把所有列都加到第 1 列，提出公因式后变成全 1 列，再逐行减第 1 行秒变上三角！\n2. 普通行列式 → 优先找含 $1$ 或 $-1$ 的行/列消零，降阶到二阶交叉相乘。',
      },
    ],
    commonTraps: [
      '混淆 $|kA|=k^n|A|$ 与矩阵数乘，尤其三阶方阵提常数时忘了立方 $k^3$。',
    ],
    tags: ['线性代数', '行列式', '高频公式'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-l2-1',
    subjectId: 'math',
    chapterId: 'math-l2',
    code: 'L2.1',
    title: '矩阵运算、逆矩阵与伴随矩阵',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握矩阵乘法、转置、逆矩阵（初等变换/伴随法）及矩阵的秩。',
    detailedExplanation: `**重要公式**：
- $(AB)^T = B^T A^T$，$(AB)^{-1} = B^{-1}A^{-1}$（**穿脱原则：逆序！**）；
- $AA^* = A^*A = |A|E$，故当 $|A|\\ne 0$ 时 $A^{-1} = \\frac{1}{|A|}A^*$；
- 二阶方阵 $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ 伴随矩阵：$A^*=\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$。`,
    fastMethods: [
      {
        title: '二阶求逆口诀：“主对角互换，副对角变号，除以行列式”',
        trigger: '求任意二阶方阵的逆矩阵 $A^{-1}$',
        steps: '$$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$$3 秒口算，无需行变换！三阶及以上统一用增广矩阵 $(A\\mid E) \\xrightarrow{\\text{初等行变换}} (E\\mid A^{-1})$。',
      },
    ],
    commonTraps: [
      '矩阵乘法**不满足交换律**，故 $(A+B)^2 = A^2+AB+BA+B^2$ 不能合并为 $2AB$。',
    ],
    tags: ['矩阵', '逆矩阵', '伴随矩阵'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-l2-2',
    subjectId: 'math',
    chapterId: 'math-l2',
    code: 'L2.2',
    title: '初等行变换与矩阵的秩',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解矩阵初等变换与秩的概念，掌握用初等行变换求矩阵的秩。',
    detailedExplanation: `**矩阵秩的定义**：矩阵 $A$ 中非零子式的最高阶数，记作 $r(A)$。初等变换不改变矩阵的秩。

**常用秩不等式**：
- $r(AB) \\le \\min\\{r(A), r(B)\\}$；
- 若 $AB=O$（$A$ 为 $m\\times n$），则 $r(A)+r(B)\\le n$；
- 伴随矩阵秩（$n\\ge 2$）：$r(A^*)=\\begin{cases}n, & r(A)=n\\\\ 1, & r(A)=n-1\\\\ 0, & r(A)<n-1\\end{cases}$。`,
    fastMethods: [
      {
        title: '“化行阶梯数非零行”秒求秩',
        trigger: '计算任意矩阵的秩或含参矩阵的秩讨论',
        steps: '只做**初等行变换**化为阶梯形矩阵，直接数**不全为 0 的行数**就是 $r(A)$！含参时先消元到最底层出现含参项，再分类令其 $=0$ 与 $\\ne 0$。',
      },
    ],
    commonTraps: [
      '伴随矩阵秩的分类极易记反：记住“满秩仍满、降一变 1、降二全 0”。',
    ],
    tags: ['矩阵的秩', '初等变换', '线代核心'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-l3-1',
    subjectId: 'math',
    chapterId: 'math-l3',
    code: 'L3.1',
    title: '向量组线性相关性与极大无关组',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握向量组线性相关与无关的判定、极大线性无关组及向量组的秩。',
    detailedExplanation: `将 $s$ 个 $n$ 维列向量拼成矩阵 $A=(\\alpha_1,\\alpha_2,\\dots,\\alpha_s)$：
- **线性无关** $\\iff r(A) = s$（若为方阵则 $\\iff |A|\\ne 0$）；
- **线性相关** $\\iff r(A) < s$（若 $s > n$，**向量个数大于维数，必线性相关**）。`,
    fastMethods: [
      {
        title: '“列排做行变换，首非零元所在列即为极大无关组”',
        trigger: '求向量组的秩、极大线性无关组，并把其余向量线性表示',
        steps: '1. 把向量按**列**排成矩阵 $A$；\n2. **只做初等行变换**化为行最简形；\n3. 主元（每行第一个非零元）所在列对应的**原向量**构成极大无关组；\n4. 非主元列的数字直接就是线性表示的系数！',
      },
    ],
    commonTraps: [
      '做行变换后必须写回**原始向量**构成极大无关组，绝不能写变换后的矩阵列！',
    ],
    tags: ['向量组', '线性相关', '极大无关组'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-math-l4-1',
    subjectId: 'math',
    chapterId: 'math-l4',
    code: 'L4.1',
    title: '线性方程组解的判定与通解结构',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握方程组有解判定、齐次基础解系与非齐次通解求法。',
    detailedExplanation: `设 $Ax=b$ 含 $n$ 个未知数，增广矩阵为 $\\bar{A}=(A\\mid b)$：
- $r(A) < r(\\bar{A})$：**无解**；
- $r(A) = r(\\bar{A}) = n$：**唯一解**；
- $r(A) = r(\\bar{A}) < n$：**无穷多解**，基础解系含 $n - r(A)$ 个线性无关解向量。

**非齐次通解结构**：$x = \\eta^* + k_1\\xi_1 + k_2\\xi_2 + \\dots + k_{n-r}\\xi_{n-r}$（特解 + 对应齐次通解）。`,
    fastMethods: [
      {
        title: '“自由变量轮流取 1 其余取 0”写基础解系',
        trigger: '已知行最简形写齐次/非齐次方程组通解',
        steps: '1. 主元列为约束变量，非主元列为自由变量（共 $n-r$ 个）；\n2. 给自由变量依次赋 $(1,0,\\dots,0),\\ (0,1,\\dots,0),\\dots$，直接读出约束变量值；\n3. 非齐次特解直接令全部自由变量为 0，读取右端常数列即可！',
      },
    ],
    commonTraps: [
      '解答题求无穷多解时，必须注明任意常数 $k_1, k_2, \\dots \\in \\mathbb{R}$。',
    ],
    tags: ['线性方程组', '基础解系', '通解', '线代压轴'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
];
