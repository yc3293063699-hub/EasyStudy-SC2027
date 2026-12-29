/**
 * 2027年四川省专升本工科类（理工农医类）学习与复习APP
 * 全量核心数据结构定义
 */

/** 数据核验状态：已核验官方原文 / 待核验 / 示例待更新 */
export type VerificationStatus = 'verified' | 'pending_verification' | 'pending_update';

/** 数据来源类型 */
export type SourceType =
  | 'official_syllabus'
  | 'past_exam_original'
  | 'recall_unverified'
  | 'sample_placeholder'
  | 'user_imported';

/** 科目ID（工科类三大统考科目） */
export type SubjectId = 'math' | 'english' | 'computer';

/** 考纲要求层级 */
export type RequirementLevel = '了解' | '理解' | '掌握' | '熟练运用';

/** 知识点掌握状态 */
export type MasteryState = 'unlearned' | 'learning' | 'mastered';

/** 试题题型 */
export type QuestionType =
  | 'single_choice'
  | 'multiple_choice'
  | 'true_false'
  | 'fill_blank'
  | 'calculation'
  | 'proof_application'
  | 'reading'
  | 'translation'
  | 'short_answer';

/** 错因分类 */
export type WrongReason =
  | 'concept_unclear'
  | 'calc_error'
  | 'misread_stem'
  | 'method_slow'
  | 'forgotten'
  | 'other';

/** 导入模式 */
export type ImportMode = 'append' | 'upsert' | 'replace_target';

/** 考纲/题库版本记录 */
export interface DataVersion {
  id: string;
  target: 'syllabus' | 'question_bank';
  versionTag: string;
  title: string;
  sourceName: string;
  sourceUrl?: string;
  sourceDocumentNo?: string;
  status: VerificationStatus;
  changelog: string;
  itemCount: number;
  importedAt: string;
  isActive: boolean;
}

/** 科目定义 */
export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  fullScore: number;
  durationMinutes: number;
  description: string;
  examFormat: string;
  contentRatioNote: string;
  accentColor: string;
  versionId: string;
  verificationStatus: VerificationStatus;
}

/** 章节定义 */
export interface Chapter {
  id: string;
  subjectId: SubjectId;
  moduleGroup?: string;
  order: number;
  title: string;
  weightPercent?: number;
  summary: string;
  versionId: string;
  verificationStatus: VerificationStatus;
  sourceRef: string;
}

/** 快捷高效解题/记忆方法 */
export interface FastMethod {
  title: string;
  trigger: string;
  steps: string;
  example?: string;
}

/** 考纲知识点 */
export interface KnowledgePoint {
  id: string;
  subjectId: SubjectId;
  chapterId: string;
  code: string;
  title: string;
  requirementLevel: RequirementLevel;
  examFrequency: 1 | 2 | 3 | 4 | 5;
  officialClause: string;
  detailedExplanation: string;
  fastMethods: FastMethod[];
  commonTraps: string[];
  tags: string[];
  masteryState: MasteryState;
  versionId: string;
  verificationStatus: VerificationStatus;
  sourceType: SourceType;
  sourceRef: string;
  updatedAt: string;
}

/** 试题选项 */
export interface QuestionOption {
  key: string;
  text: string;
}

/** 题库试题（支持近十年真题 2017-2026 及可替换示例数据） */
export interface Question {
  id: string;
  year: number;
  subjectId: SubjectId;
  questionType: QuestionType;
  chapterId: string;
  knowledgePointIds: string[];
  stem: string;
  options?: QuestionOption[];
  answer: string;
  detailedAnalysis: string;
  quickMethod?: string;
  examTags: string[];
  difficulty: 1 | 2 | 3;
  score: number;
  isRealExam: boolean;
  sourceType: SourceType;
  verificationStatus: VerificationStatus;
  versionId: string;
  sourceRef: string;
  sourceNote?: string;
  createdAt: string;
  updatedAt: string;
}

/** 学习作答记录 */
export interface StudyRecord {
  id: string;
  questionId: string;
  subjectId: SubjectId;
  chapterId: string;
  knowledgePointIds: string[];
  mode: 'chapter' | 'real_exam' | 'mock' | 'random' | 'wrong_retry' | 'filtered';
  sessionId?: string;
  userAnswer: string;
  isCorrect: boolean;
  timeSpentSec: number;
  answeredAt: string;
}

/** 模拟考试会话 */
export interface MockSession {
  id: string;
  title: string;
  subjectId: SubjectId | 'all';
  questionIds: string[];
  durationSec: number;
  startedAt: string;
  submittedAt?: string;
  answers: Record<string, string>;
  flaggedIds: string[];
  selfScores?: Record<string, boolean>;
  scoreObtained?: number;
  scoreTotal: number;
  correctCount?: number;
  status: 'in_progress' | 'submitted';
}

/** 错题本条目 */
export interface WrongQuestion {
  questionId: string;
  subjectId: SubjectId;
  chapterId: string;
  wrongCount: number;
  consecutiveCorrect: number;
  lastUserAnswer: string;
  reasonTag: WrongReason;
  lastWrongAt: string;
  nextReviewAt: string;
  resolved: boolean;
}

/** 收藏条目 */
export interface Bookmark {
  id: string;
  targetType: 'question' | 'knowledge';
  targetId: string;
  subjectId: SubjectId;
  folder: string;
  createdAt: string;
}

/** 个人笔记 */
export interface Note {
  id: string;
  targetType: 'question' | 'knowledge' | 'general';
  targetId?: string;
  subjectId: SubjectId;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

/** 复习阶段定义 */
export interface PlanPhase {
  id: string;
  name: string;
  dateRange: string;
  goal: string;
}

/** 复习计划主配置 */
export interface StudyPlan {
  id: string;
  targetExamDate: string;
  targetDateNote: string;
  dailyQuestionGoal: number;
  dailyMinutesGoal: number;
  phases: PlanPhase[];
  updatedAt: string;
}

/** 复习计划任务 */
export interface PlanTask {
  id: string;
  phaseId: string;
  subjectId: SubjectId | 'all';
  date: string;
  title: string;
  description?: string;
  targetCount?: number;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
}

/** 应用顶部导航视图 */
export type MainTab = 'home' | 'syllabus' | 'practice' | 'review' | 'stats';

/** 刷题筛选条件 */
export interface QuestionFilter {
  years: number[];
  subjectId: SubjectId | 'all';
  questionTypes: QuestionType[];
  chapterId: string | 'all';
  knowledgePointId: string | 'all';
  verificationStatus: VerificationStatus | 'all';
  keyword: string;
}

/** 题目中文映射字典 */
export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  single_choice: '单选题',
  multiple_choice: '多选题',
  true_false: '判断题',
  fill_blank: '填空题',
  calculation: '计算题',
  proof_application: '证明/应用题',
  reading: '阅读理解',
  translation: '翻译题',
  short_answer: '简答题',
};

/** 错因中文映射字典 */
export const WRONG_REASON_LABELS: Record<WrongReason, string> = {
  concept_unclear: '概念不清',
  calc_error: '计算失误',
  misread_stem: '审题偏差',
  method_slow: '方法不熟',
  forgotten: '记忆遗忘',
  other: '其他原因',
};

/** 来源类型中文映射字典 */
export const SOURCE_TYPE_LABELS: Record<SourceType, string> = {
  official_syllabus: '官方考纲文件',
  past_exam_original: '历年真题原文',
  recall_unverified: '考生回忆版(待核验)',
  sample_placeholder: '示例占位数据(非真题)',
  user_imported: '用户自定义导入',
};

/** 核验状态中文映射字典 */
export const VERIFICATION_LABELS: Record<VerificationStatus, string> = {
  verified: '已核验原文',
  pending_verification: '待核验',
  pending_update: '待更新·示例数据',
};

/** 近十年年份列表（2026 -> 2017） */
export const EXAM_YEARS: number[] = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017];
