import {
  KnowledgePoint,
  Question,
  QuestionOption,
  QuestionType,
  RequirementLevel,
  SourceType,
  SubjectId,
  VerificationStatus,
} from '../types';
import { parseCsv } from './csv';

const VALID_SUBJECTS: SubjectId[] = ['math', 'english', 'computer'];
const VALID_Q_TYPES: QuestionType[] = [
  'single_choice',
  'multiple_choice',
  'true_false',
  'fill_blank',
  'calculation',
  'proof_application',
  'reading',
  'translation',
  'short_answer',
];
const VALID_REQ: RequirementLevel[] = ['了解', '理解', '掌握', '熟练运用'];

export interface ValidationResult<T> {
  items: T[];
  errors: string[];
  format: 'json' | 'csv';
}

function splitList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((x) => String(x).trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    return raw
      .split(/[;；,，|]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function parseOptions(raw: unknown): QuestionOption[] | undefined {
  if (!raw) return undefined;
  if (Array.isArray(raw)) {
    return raw
      .filter((o) => o && typeof o === 'object' && 'key' in o && 'text' in o)
      .map((o) => ({ key: String((o as QuestionOption).key).trim(), text: String((o as QuestionOption).text) }));
  }
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return parseOptions(parsed);
    } catch {
      return undefined;
    }
  }
  return undefined;
}

/** 校验并规范化批量导入的题库 JSON / CSV 文本 */
export function parseAndValidateQuestions(
  rawText: string,
  meta: {
    versionId: string;
    sourceRef: string;
    defaultStatus: VerificationStatus;
    defaultSourceType: SourceType;
  }
): ValidationResult<Question> {
  const trimmed = rawText.trim();
  const errors: string[] = [];
  if (!trimmed) {
    return { items: [], errors: ['导入内容为空，请上传文件或粘贴 JSON/CSV 文本。'], format: 'json' };
  }

  let format: 'json' | 'csv' = 'json';
  let rows: Record<string, unknown>[] = [];

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      rows = Array.isArray(parsed) ? parsed : [parsed];
    } catch (err) {
      return {
        items: [],
        errors: [`JSON 解析失败：${err instanceof Error ? err.message : String(err)}`],
        format: 'json',
      };
    }
  } else {
    format = 'csv';
    rows = parseCsv(trimmed);
    if (rows.length === 0) {
      return { items: [], errors: ['未识别到有效的 CSV 表头或数据行。'], format: 'csv' };
    }
  }

  const now = new Date().toISOString();
  const items: Question[] = [];

  rows.forEach((row, index) => {
    const lineNo = index + 1;
    const subjectId = String(row.subjectId ?? '').trim() as SubjectId;
    const questionType = String(row.questionType ?? 'single_choice').trim() as QuestionType;
    const stem = String(row.stem ?? '').trim();
    const answer = String(row.answer ?? '').trim();
    const yearNum = Number(row.year);

    if (!VALID_SUBJECTS.includes(subjectId)) {
      errors.push(`第 ${lineNo} 条：subjectId "${subjectId}" 无效，应为 math / english / computer。`);
      return;
    }
    if (!VALID_Q_TYPES.includes(questionType)) {
      errors.push(`第 ${lineNo} 条：questionType "${questionType}" 不受支持。`);
      return;
    }
    if (!stem) {
      errors.push(`第 ${lineNo} 条：题干 stem 不能为空。`);
      return;
    }
    if (!answer) {
      errors.push(`第 ${lineNo} 条：答案 answer 不能为空。`);
      return;
    }
    if (!Number.isFinite(yearNum) || yearNum < 2010 || yearNum > 2030) {
      errors.push(`第 ${lineNo} 条：年份 year "${String(row.year)}" 超出合理范围（2010–2030）。`);
      return;
    }

    const chapterId = String(row.chapterId || `${subjectId}-c1`).trim();
    const options = parseOptions(row.options ?? row.optionsJson);
    if ((questionType === 'single_choice' || questionType === 'multiple_choice') && (!options || options.length < 2)) {
      errors.push(`第 ${lineNo} 条：选择题必须提供至少 2 个选项（options）。`);
      return;
    }

    const statusRaw = String(row.verificationStatus ?? meta.defaultStatus) as VerificationStatus;
    const verificationStatus: VerificationStatus = ['verified', 'pending_verification', 'pending_update'].includes(
      statusRaw
    )
      ? statusRaw
      : meta.defaultStatus;

    const isRealExam = row.isRealExam === true || String(row.isRealExam).toLowerCase() === 'true';
    const rawDifficulty = Number(row.difficulty);
    const difficulty: 1 | 2 | 3 = rawDifficulty === 1 || rawDifficulty === 2 || rawDifficulty === 3 ? rawDifficulty : 2;
    const score = Number.isFinite(Number(row.score)) && Number(row.score) > 0 ? Number(row.score) : 5;

    const id = String(row.id || `imp-${subjectId}-${yearNum}-${Date.now()}-${index}`).trim();

    items.push({
      id,
      year: yearNum,
      subjectId,
      questionType,
      chapterId,
      knowledgePointIds: splitList(row.knowledgePointIds),
      stem,
      options,
      answer,
      detailedAnalysis: String(row.detailedAnalysis || '（导入时未填写详细解析，可点击“核验/编辑”补充）'),
      quickMethod: row.quickMethod ? String(row.quickMethod) : undefined,
      examTags: splitList(row.examTags),
      difficulty,
      score,
      isRealExam,
      sourceType: (row.sourceType as SourceType) || meta.defaultSourceType,
      verificationStatus,
      versionId: meta.versionId,
      sourceRef: String(row.sourceRef || meta.sourceRef),
      sourceNote: row.sourceNote ? String(row.sourceNote) : undefined,
      createdAt: now,
      updatedAt: now,
    });
  });

  return { items, errors, format };
}

/** 校验并规范化批量导入的考纲知识点 JSON / CSV 文本 */
export function parseAndValidateKnowledgePoints(
  rawText: string,
  meta: {
    versionId: string;
    sourceRef: string;
    defaultStatus: VerificationStatus;
    defaultSourceType: SourceType;
  }
): ValidationResult<KnowledgePoint> {
  const trimmed = rawText.trim();
  const errors: string[] = [];
  if (!trimmed) {
    return { items: [], errors: ['导入内容为空，请上传文件或粘贴 JSON/CSV 文本。'], format: 'json' };
  }

  let format: 'json' | 'csv' = 'json';
  let rows: Record<string, unknown>[] = [];

  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    try {
      const parsed = JSON.parse(trimmed);
      rows = Array.isArray(parsed) ? parsed : [parsed];
    } catch (err) {
      return {
        items: [],
        errors: [`JSON 解析失败：${err instanceof Error ? err.message : String(err)}`],
        format: 'json',
      };
    }
  } else {
    format = 'csv';
    rows = parseCsv(trimmed);
    if (rows.length === 0) {
      return { items: [], errors: ['未识别到有效的 CSV 表头或数据行。'], format: 'csv' };
    }
  }

  const now = new Date().toISOString();
  const items: KnowledgePoint[] = [];

  rows.forEach((row, index) => {
    const lineNo = index + 1;
    const subjectId = String(row.subjectId ?? '').trim() as SubjectId;
    const chapterId = String(row.chapterId ?? '').trim();
    const title = String(row.title ?? '').trim();

    if (!VALID_SUBJECTS.includes(subjectId)) {
      errors.push(`第 ${lineNo} 条：subjectId "${subjectId}" 无效。`);
      return;
    }
    if (!chapterId) {
      errors.push(`第 ${lineNo} 条：chapterId 不能为空。`);
      return;
    }
    if (!title) {
      errors.push(`第 ${lineNo} 条：知识点标题 title 不能为空。`);
      return;
    }

    const reqRaw = String(row.requirementLevel ?? '掌握') as RequirementLevel;
    const requirementLevel: RequirementLevel = VALID_REQ.includes(reqRaw) ? reqRaw : '掌握';
    const freqNum = Math.min(5, Math.max(1, Number(row.examFrequency) || 3)) as 1 | 2 | 3 | 4 | 5;
    const statusRaw = String(row.verificationStatus ?? meta.defaultStatus) as VerificationStatus;
    const verificationStatus: VerificationStatus = ['verified', 'pending_verification', 'pending_update'].includes(
      statusRaw
    )
      ? statusRaw
      : meta.defaultStatus;

    let fastMethods = [] as KnowledgePoint['fastMethods'];
    if (Array.isArray(row.fastMethods)) {
      fastMethods = row.fastMethods as KnowledgePoint['fastMethods'];
    }

    const id = String(row.id || `kp-imp-${subjectId}-${Date.now()}-${index}`).trim();

    items.push({
      id,
      subjectId,
      chapterId,
      code: String(row.code || `NEW-${index + 1}`),
      title,
      requirementLevel,
      examFrequency: freqNum,
      officialClause: String(row.officialClause || '【待2027官方考纲原文核验】'),
      detailedExplanation: String(row.detailedExplanation || '请补充该知识点的详细精讲与公式推导。'),
      fastMethods,
      commonTraps: splitList(row.commonTraps),
      tags: splitList(row.tags),
      masteryState: 'unlearned',
      versionId: meta.versionId,
      verificationStatus,
      sourceType: (row.sourceType as SourceType) || meta.defaultSourceType,
      sourceRef: String(row.sourceRef || meta.sourceRef),
      updatedAt: now,
    });
  });

  return { items, errors, format };
}
