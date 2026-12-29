import { Chapter, KnowledgePoint } from '../types';

const VER_ID = 'ver-syl-2027-draft';
const NOW = '2026-12-29T12:00:00.000Z';
const SRC_REF = '参照2024–2026年四川省统考《计算机基础》公开大纲框架整理（待2027官方文件原文核验）';

/** 《计算机基础》7大模块（严格对应公开大纲参考权重：15%/20%/35%/10%/10%/5%/5%） */
export const COMPUTER_CHAPTERS: Chapter[] = [
  {
    id: 'comp-c1',
    subjectId: 'computer',
    moduleGroup: '基础理论与系统',
    order: 1,
    title: '一、计算机基础知识',
    weightPercent: 15,
    summary: '发展历程、特点分类、进制转换、原反补码、ASCII 与存储单位。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'comp-c2',
    subjectId: 'computer',
    moduleGroup: '基础理论与系统',
    order: 2,
    title: '二、计算机软硬件基础',
    weightPercent: 20,
    summary: '冯·诺依曼结构、五大部件、性能指标、操作系统与数字媒体。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'comp-c3',
    subjectId: 'computer',
    moduleGroup: '核心实操高分模块',
    order: 3,
    title: '三、办公自动化（Word / Excel / PPT）',
    weightPercent: 35,
    summary: '全卷占比最高模块！排版、邮件合并、函数公式、图表与母版。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'comp-c4',
    subjectId: 'computer',
    moduleGroup: '网络与编程应用',
    order: 4,
    title: '四、网络与信息安全',
    weightPercent: 10,
    summary: 'OSI/TCP-IP 分层、IPv4 地址分类、常用协议端口、病毒与防护。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'comp-c5',
    subjectId: 'computer',
    moduleGroup: '网络与编程应用',
    order: 5,
    title: '五、算法与程序设计',
    weightPercent: 10,
    summary: '算法五大特征、编译与解释、三大控制结构、程序流程图阅读。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'comp-c6',
    subjectId: 'computer',
    moduleGroup: '拓展与前沿',
    order: 6,
    title: '六、数据库技术',
    weightPercent: 5,
    summary: 'DB/DBMS/DBS、关系术语、主键外键、选择/投影/连接运算。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
  {
    id: 'comp-c7',
    subjectId: 'computer',
    moduleGroup: '拓展与前沿',
    order: 7,
    title: '七、计算机新技术',
    weightPercent: 5,
    summary: '云计算（IaaS/PaaS/SaaS）、大数据 5V、物联网三层架构、人工智能。',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceRef: SRC_REF,
  },
];

/** 《计算机基础》16个详尽核心知识点 */
export const COMPUTER_KNOWLEDGE_POINTS: KnowledgePoint[] = [
  {
    id: 'kp-comp-1-1',
    subjectId: 'computer',
    chapterId: 'comp-c1',
    code: 'C1.1',
    title: '计算机发展史、分类与主要应用',
    requirementLevel: '了解',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：了解计算机概念、发展四代电子器件、特点、分类及应用领域。',
    detailedExplanation: `- **第一台电子数字计算机**：ENIAC（1946年，美国宾夕法尼亚大学），使用电子管。
- **四代电子器件演变**：电子管 → 晶体管 → 中小规模集成电路 → 大规模/超大规模集成电路。
- **主要应用领域**：科学计算（最早）、数据处理（最广）、过程控制、计算机辅助（CAD设计/CAM制造/CAI教学/CAT测试）、人工智能。`,
    fastMethods: [
      {
        title: '“管-晶-小-大”与 CAD 家族秒记',
        trigger: '考第几代核心器件或辅助系统缩写辨析',
        steps: '按时间记：**“电晶中小超大”**；CAD = Design(设计)，CAM = Manufacturing(制造)，CAI = Instruction(教学)，看到末字母直接秒选！',
      },
    ],
    commonTraps: [
      'ENIAC 没有采用“存储程序”思想，第一台采用冯·诺依曼存储程序思想的是 EDVAC。',
    ],
    tags: ['发展史', '电子器件', 'CAD'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-1-2',
    subjectId: 'computer',
    chapterId: 'comp-c1',
    code: 'C1.2',
    title: '数制及其相互转换（二 / 八 / 十 / 十六）',
    requirementLevel: '掌握',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解数制概念，掌握二进制、八进制、十进制、十六进制间的相互转换。',
    detailedExplanation: `常用后缀标识符：\`B\`（二进制）、\`O/Q\`（八进制）、\`D\`（十进制）、\`H\`（十六进制，A=10 ~ F=15）。

- **R 进制 → 十进制**：按位权展开相加。
- **十进制 → R 进制**：整数部分**除 R 取余逆序排**；小数部分**乘 R 取整顺序排**。
- **二 ↔ 八**：3 位二进制对应 1 位八进制（4-2-1 权值）；
- **二 ↔ 十六**：4 位二进制对应 1 位十六进制（8-4-2-1 权值）。`,
    fastMethods: [
      {
        title: '“8421 拼图法”10秒心算十↔二',
        trigger: '选择题给出如 `173D = (?)B` 避免反复除 2',
        steps: '背熟 2 的幂：`128, 64, 32, 16, 8, 4, 2, 1`。从大到小凑和，用到写 `1`、不用写 `0`！\n再转十六进制直接 **4 位一组按 8421 读数**，比除 16 快 3 倍！',
        example: '`173 = 128 + 32 + 8 + 4 + 1` → `10101101B` → 分组 `1010(A) 1101(D)` → `ADH`。',
      },
    ],
    commonTraps: [
      '二进制转八/十六进制时，**整数部分从右向左分组（高位补0），小数部分从左向右分组（低位补0）**。',
    ],
    tags: ['进制转换', '8421法', '必考五星'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-1-3',
    subjectId: 'computer',
    chapterId: 'comp-c1',
    code: 'C1.3',
    title: '原码/反码/补码、ASCII 与存储单位',
    requirementLevel: '掌握',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握数值数据与字符数据表示方法，掌握信息存储单位换算。',
    detailedExplanation: `**存储单位**：1 Byte = 8 bit；1 KB = 1024 B；1 MB = 1024 KB；1 GB = 1024 MB；1 TB = 1024 GB（注意硬盘标称厂商常用 1000 进制，故标称容量高于系统显示）。

**ASCII 码（7 位，共 128 个字符，占 1 字节）**：
- 空格 \`Space\` = **32**；数字 \`'0'\` = **48**；大写 \`'A'\` = **65**；小写 \`'a'\` = **97**。
- 大小关系：**空格 < 数字 < 大写字母 < 小写字母**（小写 = 大写 + 32）。

**汉字编码**：国标码 = 区位码(H) + 2020H；**机内码 = 国标码 + 8080H = 区位码(H) + A0A0H**（占 2 字节，最高位均为 1）。

**有符号数（8 位为例）**：正数原=反=补；负数反码=符号位不变按位取反，**补码=反码+1**。`,
    fastMethods: [
      {
        title: '“48-65-97”基准锚点秒算 ASCII',
        trigger: '求某字母或数字的 ASCII 码值',
        steps: '只背 3 个数字：`' + "'0'=48, 'A'=65, 'a'=97" + '`。例如求 `' + "'G'" + '`：`A` 是第 1 个，`G` 是第 7 个 → `65 + 6 = 71`！',
      },
    ],
    commonTraps: [
      '单位大小写：`b`（小写）代表位 **bit**，`B`（大写）代表字节 **Byte**，差 8 倍！如 100Mbps 理论下载速度上限为 `100/8 = 12.5MB/s`。',
    ],
    tags: ['ASCII', '补码', '存储单位', '汉字编码'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-2-1',
    subjectId: 'computer',
    chapterId: 'comp-c2',
    code: 'C2.1',
    title: '冯·诺依曼结构与五大硬件部件',
    requirementLevel: '理解',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解冯·诺依曼体系结构、五大部件功能及总线概念。',
    detailedExplanation: `**冯·诺依曼两大核心思想**：
1. 采用**二进制**表示数据与指令；
2. **存储程序并程序控制**。

**五大硬件部件**：运算器（ALU）+ 控制器（CU）= **CPU**；存储器（内存储器 ROM/RAM/Cache 与外存储器硬盘/U盘）；输入设备（键盘/鼠标/扫描仪）；输出设备（显示器/打印机/绘图仪）。

**既输入又输出设备**：触摸屏、网卡、调制解调器、外存储器。

**三类系统总线**：数据总线（双向，决定字长）、地址总线（单向，决定最大寻址内存）、控制总线（双向）。`,
    fastMethods: [
      {
        title: '“速度与容量金字塔”秒判存储器',
        trigger: '比较寄存器/Cache/RAM/硬盘的速度、价格、断电易失性',
        steps: '从快到慢、从贵到廉、从小到大：**寄存器 > Cache > 内存(RAM) > 固态/机械硬盘**；其中 RAM 断电数据**丢失**，ROM 与外存断电**不丢失**。',
      },
    ],
    commonTraps: [
      '主板上的 **BIOS** 存储在 ROM（闪存）芯片中，不是 RAM。',
      'CPU 不能直接访问硬盘（外存）中的数据，必须先调入内存（RAM）后再由 CPU 执行。',
    ],
    tags: ['冯·诺依曼', '五大部件', '总线', '存储器'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-2-2',
    subjectId: 'computer',
    chapterId: 'comp-c2',
    code: 'C2.2',
    title: '软件系统、操作系统功能与 Windows',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解系统软件与应用软件区分，掌握操作系统五大管理功能及 Windows 基础操作。',
    detailedExplanation: `- **系统软件**：操作系统（Windows/Linux/macOS）、数据库管理系统（DBMS）、语言处理程序（编译/解释器）、驱动程序；
- **应用软件**：Office、Photoshop、浏览器等。
- **操作系统五大功能**：处理器（CPU）管理、存储器管理、设备管理、文件管理、作业/用户接口管理。
- **高频 Windows 快捷键**：\`Ctrl+C/V/X/Z/A\`、\`Ctrl+Shift+Esc\`（任务管理器）、\`Alt+Tab\`（切换窗口）、\`Shift+Delete\`（永久删除不进回收站）、\`Win+D\`（显示桌面）、\`Win+E\`（资源管理器）。`,
    fastMethods: [
      {
        title: '系统软件“四大金刚”排除法',
        trigger: '单选问“以下属于系统软件的是”',
        steps: '只认准：**操作系统、语言处理程序、DBMS（数据库管理系统）、驱动**，其余面向具体办公/娱乐任务的全部属于应用软件！',
      },
    ],
    commonTraps: [
      'Word、Excel 属于应用软件；MySQL/Access/Oracle 等 DBMS 属于系统软件。',
    ],
    tags: ['操作系统', '系统软件', 'Windows快捷键'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-2-3',
    subjectId: 'computer',
    chapterId: 'comp-c2',
    code: 'C2.3',
    title: '数字媒体基础（图像 / 音频 / 视频容量）',
    requirementLevel: '理解',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解音频、视频与图像的数字化处理过程及常见格式。',
    detailedExplanation: `- **未压缩位图图像容量（Byte）**：$\\frac{\\text{水平像素} \\times \\text{垂直像素} \\times \\text{颜色位数(bit)}}{8}$。
- **未压缩音频容量（Byte）**：$\\frac{\\text{采样频率(Hz)} \\times \\text{量化位数(bit)} \\times \\text{声道数} \\times \\text{时间(s)}}{8}$。
- **常见格式**：无损图像 \`BMP/PNG\`，有损图像 \`JPG/JPEG\`；无损音频 \`WAV/FLAC\`，有损音频 \`MP3\`。`,
    fastMethods: [
      {
        title: '“颜色数转位数取 log₂，结果必除 8 变 Byte”',
        trigger: '计算图片或音频文件大小（KB/MB）',
        steps: '1. 256 色 → $2^8$ → **8 位**；65536 色 → **16 位**；真彩色 → **24 位**；\n2. 乘积算完是 **bit**，先除以 8 得 Byte，再除 1024 得 KB！',
      },
    ],
    commonTraps: [
      '双声道立体声音频忘记乘以声道数 `2`。',
    ],
    tags: ['数字媒体', '容量计算', '位图'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-3-1',
    subjectId: 'computer',
    chapterId: 'comp-c3',
    code: 'C3.1',
    title: 'Word 文字处理核心排版与长文档',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握 Word 编辑、排版、表格、图文混排、分节、目录及邮件合并。',
    detailedExplanation: `- **三大视图**：页面视图（所见即所得，编辑首选）、大纲视图（管理标题层级）、阅读视图；
- **分页符 vs 分节符**：分页符只换页不改格式；**分节符**可将文档拆成独立节，从而实现**不同页面方向（横竖混排）、不同页眉页脚、不同页码格式**！
- **自动生成目录**：前提必须先为各级标题应用“**标题 1 / 标题 2**”等内置**样式**。
- **邮件合并**：由“主文档”+“数据源（如 Excel 表格）”批量生成邀请函、成绩单、信封。`,
    fastMethods: [
      {
        title: '“格式独立找分节，目录生成找样式”',
        trigger: 'Word 综合应用/单选题问实现途径',
        steps: '题目出现“封面无页眉 / 某页横向排版 / 目录自动生成 / 批量生成通知书”时直接秒映射：**分节符 / 样式 / 邮件合并**！',
      },
    ],
    commonTraps: [
      'Word 剪贴板最多可保存 **24 项**复制内容（Office 通用）。',
      '默认文件扩展名：`.docx`（普通文档）、`.dotx`（模板文档）。',
    ],
    tags: ['Word', '分节符', '邮件合并', '办公自动化'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-3-2',
    subjectId: 'computer',
    chapterId: 'comp-c3',
    code: 'C3.2',
    title: 'Excel 单元格引用与高频必考函数',
    requirementLevel: '熟练运用',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握 Excel 单元格引用、常用函数公式、排序筛选、分类汇总及图表。',
    detailedExplanation: `**三种引用方式**：
- 相对引用：\`A1\`（随公式位置相对移动）；
- 绝对引用：\`$A$1\`（行列均锁死不变）；
- 混合引用：\`$A1\`（锁列不锁行）、\`A$1\`（锁行不锁列）。

**高频必考函数**：
- 统计：\`SUM\`、\`AVERAGE\`、\`MAX\`、\`MIN\`、\`COUNT\`（只计数值）、\`COUNTA\`（计非空）；
- 条件：\`IF(条件, 真值, 假值)\`、\`COUNTIF(区域, 条件)\`、\`SUMIF(条件区域, 条件, 求和区域)\`；
- 查找与文本：\`VLOOKUP(找谁, 区域, 第几列, 0精确/1近似)\`、\`LEFT/RIGHT/MID\`、\`RANK(数值, 区域, 0降序/1升序)\`。`,
    fastMethods: [
      {
        title: '“美元符号 $ 锁谁谁不动”与常见错误码速查',
        trigger: '考公式复制后的新地址或错误值含义',
        steps: '1. 复制公式移动了 Δ列、Δ行：**有 `$` 保持不变，无 `$` 跟着加减 Δ**；\n2. 必背五大错误值：\n- `#DIV/0!`（除数为 0）\n- `#NAME?`（函数名拼错）\n- `#VALUE!`（参数类型错，如文本参加算术运算）\n- `#REF!`（引用单元格被删）\n- `#####`（列宽不够显示不下，非公式错！）',
      },
    ],
    commonTraps: [
      '**分类汇总前必须先按分类字段进行排序！**否则同类数据分散无法正确汇总。',
      '公式必须以英文等号 `=` 开头；输入纯文本数字（如身份证号）需先加英文单引号 `\'`。',
    ],
    tags: ['Excel', '函数公式', '绝对引用', '必考五星'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-3-3',
    subjectId: 'computer',
    chapterId: 'comp-c3',
    code: 'C3.3',
    title: 'PowerPoint 幻灯片母版、动画与切换',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握 PPT 演示文稿创建、切换、动画、母版设置及放映打包。',
    detailedExplanation: `- **切换 vs 动画**：“切换”针对**整张幻灯片之间的过渡**；“动画”针对**幻灯片内部的单个对象**（进入/强调/退出/动作路径）。
- **幻灯片母版**：统一批量修改所有幻灯片的背景、字体、Logo 和页脚。
- **放映快捷键**：\`F5\` 从头开始放映，\`Shift+F5\` 从当前页放映，\`Esc\` 退出放映，放映中按 \`B\` 黑屏 / \`W\` 白屏。
- **文件扩展名**：\`.pptx\`（可编辑演示文稿）、\`.ppsx\`（双击直接放映）。`,
    fastMethods: [
      {
        title: '“统一风格找母版，页间过渡找切换”',
        trigger: '区分 PPT 各项功能所属选项卡与作用范围',
        steps: '题目问“让所有幻灯片统一出现学校校徽” → **视图 → 幻灯片母版**；问“为标题设置飞入效果” → **动画**；问“每页停留 5 秒自动翻页” → **切换**。',
      },
    ],
    commonTraps: [
      '不要混淆 `F5`（从头放映）与 `Shift+F5`（从当前页放映）。',
    ],
    tags: ['PPT', '母版', '动画切换'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-4-1',
    subjectId: 'computer',
    chapterId: 'comp-c4',
    code: 'C4.1',
    title: '计算机网络拓扑、OSI 与 TCP/IP 模型',
    requirementLevel: '掌握',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解网络分类、拓扑结构、常见设备及 OSI/TCP-IP 分层。',
    detailedExplanation: `**按覆盖范围**：PAN（个域网）、LAN（局域网）、MAN（城域网）、WAN（广域网，最大典型为 Internet）。

**OSI 七层模型（自下而上）**：物理层 → 数据链路层 → 网络层 → 传输层 → 会话层 → 表示层 → 应用层。

**设备对应层级**：集线器/中继器（物理层）、**交换机/网桥**（数据链路层）、**路由器**（网络层）。`,
    fastMethods: [
      {
        title: 'OSI 七层口诀：“物数网传会表应”',
        trigger: '考协议或设备属于哪一层',
        steps: '记住三对应：**物理看集线比特流，链路看交换 MAC 帧，网络看路由 IP 包，传输看 TCP/UDP 段**！',
      },
    ],
    commonTraps: [
      '星型拓扑中心节点故障会导致全网瘫痪，但单个终端故障不影响其他终端。',
    ],
    tags: ['计算机网络', 'OSI七层', '路由器'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-4-2',
    subjectId: 'computer',
    chapterId: 'comp-c4',
    code: 'C4.2',
    title: 'IPv4 地址分类、协议端口与信息安全',
    requirementLevel: '掌握',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握 IPv4/IPv6 基本常识、DNS/WWW/FTP/E-mail 服务及病毒防护。',
    detailedExplanation: `**IPv4（32位 = 4 字节，每段 0~255）分类（看首字节）**：
- **A 类**：\`1 ~ 126\`（默认掩码 \`255.0.0.0\`）；\`127.0.0.1\` 为本地回环测试地址；
- **B 类**：\`128 ~ 191\`（默认掩码 \`255.255.0.0\`）；
- **C 类**：\`192 ~ 223\`（默认掩码 \`255.255.255.0\`）。
- **IPv6**：**128 位**，解决 IPv4 地址枯竭问题。

**常用应用层协议**：\`HTTP\`（80）、\`HTTPS\`（443）、\`FTP\`（21 控制 / 20 数据）、\`SMTP\`（25 发邮件）、\`POP3\`（110 收邮件）、\`DNS\`（53 域名解析）。

**计算机病毒五大特征**：传染性、潜伏性、隐蔽性、破坏性、可触发性（本质是一段人为编写的**恶意程序代码**）。`,
    fastMethods: [
      {
        title: 'IPv4 合法性 2 秒排雷',
        trigger: '单选问“以下合法的 IP 地址是”',
        steps: '一看段数必须为 **4 段**；二看每段必须在 **0~255** 之间（含 256 以上直接淘汰）；三看是否含有字母或多余小数点！',
      },
    ],
    commonTraps: [
      '发邮件用 `SMTP`，收邮件用 `POP3 / IMAP`，两者常被命题人故意对调！',
      '防火墙不能清除已感染到本机硬盘的病毒，杀毒需靠防病毒软件。',
    ],
    tags: ['IPv4', '协议端口', '计算机病毒', '信息安全'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-5-1',
    subjectId: 'computer',
    chapterId: 'comp-c5',
    code: 'C5.1',
    title: '算法特征、程序设计语言与执行方式',
    requirementLevel: '理解',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解算法概念与五大特征，了解机器/汇编/高级语言及编译与解释区别。',
    detailedExplanation: `**算法五大特征**：有穷性（必须在有限步内结束）、确定性（无二义性）、可行性、输入（**0 个或多个**）、输出（**1 个或多个**）。

**语言执行方式**：
- **编译型（C / C++ / Go）**：整体翻译生成目标程序（如 \`.exe\`），运行速度快；
- **解释型（Python / JavaScript）**：逐句翻译逐句执行，不生成独立目标文件，跨平台性好。`,
    fastMethods: [
      {
        title: '“零入必有出”记算法输入输出',
        trigger: '判断题考查“算法必须有输入和输出”',
        steps: '记住：**可以没有输入（0 个），但至少必须有 1 个输出！**没有输出的算法没有任何意义。',
      },
    ],
    commonTraps: [
      '算法 ≠ 程序；程序可以无穷运行（如操作系统），但算法必须满足有穷性。',
    ],
    tags: ['算法特征', '编译与解释'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-5-2',
    subjectId: 'computer',
    chapterId: 'comp-c5',
    code: 'C5.2',
    title: '三大控制结构与程序流程图读图',
    requirementLevel: '掌握',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：掌握顺序、选择、循环三种基本控制结构及标准流程图阅读。',
    detailedExplanation: `**标准流程图符号**：
- **圆角矩形（椭圆）**：起止框（开始 / 结束）；
- **平行四边形**：输入 / 输出框；
- **矩形**：处理框（赋值 / 计算）；
- **菱形**：判断框（唯一有 1 个入口、2 个出口的框！）。`,
    fastMethods: [
      {
        title: '循环流程图“变量追踪列表法”',
        trigger: '给流程图求最后输出结果 `S` 或循环次数',
        steps: '在草稿纸画表列出每个变量（如 `i`、`S`），**按轮次一行一行填值，每轮核对一次菱形条件**，直到走出出口！绝对不要心算跳步，100% 拿满分。',
      },
    ],
    commonTraps: [
      '特别区分 `while`（先判断后执行，可能执行 0 次）与 `do-while`（先执行后判断，至少执行 1 次）。',
    ],
    tags: ['流程图', '循环结构', '追踪法'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-6-1',
    subjectId: 'computer',
    chapterId: 'comp-c6',
    code: 'C6.1',
    title: '关系数据库核心术语与三大基本运算',
    requirementLevel: '理解',
    examFrequency: 5,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：理解 DB/DBMS/DBS、关系术语（元组/属性/主键）及选择/投影/连接运算。',
    detailedExplanation: `**层次关系**：**DBS（数据库系统）** ⊃ DB（数据库）+ **DBMS（数据库管理系统）** + DBA + 应用程序。

**关系表术语**：一张二维表 = 一个**关系**；每一行 = 一条记录 / **元组**；每一列 = 一个字段 / **属性**；唯一标识元组的字段 = **主键（Primary Key，不可空不可重）**。

**三大关系运算**：
- **选择（σ）**：从行方向筛选满足条件的记录（**横切**）；
- **投影（π）**：从列方向选取指定的字段（**竖切**）；
- **连接（⋈）**：按共同字段把两张表拼成一张表。`,
    fastMethods: [
      {
        title: '“选择切行，投影切列，主键非空且唯一”',
        trigger: '单选区分选择与投影运算',
        steps: '想象用刀切表格：**`SELECT * FROM ... WHERE` 筛选行 = 选择**；**`SELECT 学号,姓名 FROM ...` 选几列 = 投影**！',
      },
    ],
    commonTraps: [
      '主键（Primary Key）既不能重复也不能为 `NULL`；外键（Foreign Key）用于建立表与表之间的关联。',
    ],
    tags: ['数据库', '关系运算', '主键'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-7-1',
    subjectId: 'computer',
    chapterId: 'comp-c7',
    code: 'C7.1',
    title: '云计算、大数据 5V 与物联网架构',
    requirementLevel: '了解',
    examFrequency: 4,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：了解云计算、大数据、物联网等前沿信息技术基本概念。',
    detailedExplanation: `- **云计算三大服务模式（自底向上）**：
  - \`IaaS\`（基础设施即服务：租云主机/存储）；
  - \`PaaS\`（平台即服务：租运行环境/数据库平台）；
  - \`SaaS\`（软件即服务：直接用浏览器办公软件/钉钉/云文档）。
- **大数据 5V 特征**：\`Volume\`（体量大）、\`Velocity\`（速度快）、\`Variety\`（多样性）、\`Value\`（**价值密度低**）、\`Veracity\`（真实性）。
- **物联网三层架构**：**感知层**（RFID/传感器采集）→ **网络层**（传输）→ **应用层**（智能应用）。`,
    fastMethods: [
      {
        title: '“I-P-S 租房子比喻”',
        trigger: '混淆 IaaS / PaaS / SaaS 典型案例',
        steps: '`IaaS` = 租毛坯地皮（自己装系统）；`PaaS` = 租精装厨房（直接开发写菜）；`SaaS` = 直接下馆子点菜吃（打开即用软件）！',
      },
    ],
    commonTraps: [
      '大数据的 `Value` 指的是**价值密度低**（而非“没有价值”），总量大但有效信息稀疏。',
    ],
    tags: ['云计算', '大数据5V', '物联网'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
  {
    id: 'kp-comp-7-2',
    subjectId: 'computer',
    chapterId: 'comp-c7',
    code: 'C7.2',
    title: '人工智能、机器学习与大模型常识',
    requirementLevel: '了解',
    examFrequency: 3,
    officialClause: '【待2027官方考纲原文核验】参照2024–2026框架：了解人工智能、机器学习、深度学习及生成式AI等前沿常识。',
    detailedExplanation: `- **包含关系**：**人工智能（AI） ⊃ 机器学习（ML） ⊃ 深度学习（DL）**。
- **机器学习三类范式**：监督学习（有标签数据，如分类/回归）、无监督学习（无标签数据，如聚类）、强化学习（奖励反馈驱动）。
- **典型应用**：自然语言处理（NLP）、计算机视觉（CV）、语音识别与大语言模型（LLM）。`,
    fastMethods: [
      {
        title: '“有答案监督，没答案无监督，奖惩是强化”',
        trigger: '识别机器学习范式分类选择题',
        steps: '看数据有没有人工提前标注“答案标签”：有标签预测类别 → 监督；自行分组聚类 → 无监督；下棋打游戏拿积分 → 强化学习。',
      },
    ],
    commonTraps: [
      '提出“机器能否思考”并设计图灵测试的是阿兰·图灵（计算机科学之父）。',
    ],
    tags: ['人工智能', '机器学习', '深度学习'],
    masteryState: 'unlearned',
    versionId: VER_ID,
    verificationStatus: 'pending_verification',
    sourceType: 'official_syllabus',
    sourceRef: SRC_REF,
    updatedAt: NOW,
  },
];
