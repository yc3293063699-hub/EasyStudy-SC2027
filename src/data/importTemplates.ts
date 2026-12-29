import { INITIAL_VERSIONS } from './versions';
import { MATH_KNOWLEDGE_POINTS } from './syllabusMath';
import { ENGLISH_KNOWLEDGE_POINTS } from './syllabusEnglish';
import { COMPUTER_KNOWLEDGE_POINTS } from './syllabusComputer';

/** 更新初始考纲版本中的知识点准确总数 */
export const ALL_INITIAL_VERSIONS = INITIAL_VERSIONS.map((v) =>
  v.target === 'syllabus'
    ? {
        ...v,
        itemCount:
          MATH_KNOWLEDGE_POINTS.length +
          ENGLISH_KNOWLEDGE_POINTS.length +
          COMPUTER_KNOWLEDGE_POINTS.length,
      }
    : v
);

/** 标准题库 JSON 导入模板（可直接下载后替换为2017–2026真题原文） */
export const QUESTION_JSON_TEMPLATE = `[
  {
    "id": "sc-2026-math-001",
    "year": 2026,
    "subjectId": "math",
    "questionType": "single_choice",
    "chapterId": "math-c1",
    "knowledgePointIds": ["kp-math-1-2"],
    "stem": "在此填入2026年四川省专升本《高等数学》真题原文（支持LaTeX公式如 $\\\\lim_{x\\\\to 0}\\\\frac{\\\\sin x}{x}$）",
    "options": [
      { "key": "A", "text": "选项A" },
      { "key": "B", "text": "选项B" },
      { "key": "C", "text": "选项C" },
      { "key": "D", "text": "选项D" }
    ],
    "answer": "A",
    "detailedAnalysis": "在此填写核验后的分步详细解析",
    "quickMethod": "在此填写快捷解题秒杀法（可选）",
    "examTags": ["极限", "2026真题"],
    "difficulty": 2,
    "score": 5,
    "isRealExam": true,
    "sourceType": "past_exam_original",
    "verificationStatus": "verified",
    "sourceNote": "来源说明，例如：原卷核对页码或机构回忆版"
  }
]`;

/** 标准题库 CSV 导入模板 */
export const QUESTION_CSV_TEMPLATE = `id,year,subjectId,questionType,chapterId,knowledgePointIds,stem,optionsJson,answer,detailedAnalysis,quickMethod,examTags,difficulty,score,isRealExam
sc-2026-comp-001,2026,computer,single_choice,comp-c1,kp-comp-1-2,"示例：将二进制数101010B转换为十进制数是多少？","[{""key"":""A"",""text"":""40""},{""key"":""B"",""text"":""42""},{""key"":""C"",""text"":""44""},{""key"":""D"",""text"":""46""}]",B,"按位权展开：1×32+1×8+1×2=42。","8421拼图法直接相加32+8+2=42。","进制转换;二进制",1,3,false`;

/** 标准考纲知识点 JSON 导入模板（用于2027官方考纲公布后替换） */
export const SYLLABUS_JSON_TEMPLATE = `[
  {
    "id": "kp-math-1-2",
    "subjectId": "math",
    "chapterId": "math-c1",
    "code": "M1.2",
    "title": "两个重要极限与等价无穷小替换",
    "requirementLevel": "熟练运用",
    "examFrequency": 5,
    "officialClause": "在此粘贴2027年四川省教育考试院官方考纲原文条款",
    "detailedExplanation": "核心精讲内容（支持Markdown与LaTeX公式）",
    "fastMethods": [
      {
        "title": "1^∞型极限秒杀公式",
        "trigger": "u(x)->1 且 v(x)->∞",
        "steps": "直接计算 e^{lim(u-1)v}"
      }
    ],
    "commonTraps": ["加减法严禁盲目等价替换"],
    "tags": ["极限", "官方核验"],
    "verificationStatus": "verified",
    "sourceType": "official_syllabus"
  }
]`;

/** 考纲 CSV 导入模板 */
export const SYLLABUS_CSV_TEMPLATE = `id,subjectId,chapterId,code,title,requirementLevel,examFrequency,officialClause,detailedExplanation,commonTraps,tags
kp-math-1-2,math,math-c1,M1.2,"两个重要极限与等价无穷小替换",熟练运用,5,"在此填入2027官方考纲原文条文","精讲内容","加减法防抵消陷阱","极限;必考"`;
