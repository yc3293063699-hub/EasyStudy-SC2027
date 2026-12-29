import { KnowledgePoint, Question, StudyRecord, SubjectId } from '../types';

/** 艾宾浩斯错题复习间隔（天） */
export const REVIEW_INTERVAL_DAYS = [1, 2, 4, 7, 15];

/** 计算下次错题复习时间 ISO 字符串 */
export function computeNextReviewAt(wrongCount: number): string {
  const days = REVIEW_INTERVAL_DAYS[Math.min(Math.max(0, wrongCount - 1), REVIEW_INTERVAL_DAYS.length - 1)];
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

/** 客观题判断：支持单选、多选（乱序容错）、判断 */
export function isObjectiveQuestion(q: Question): boolean {
  return q.questionType === 'single_choice' || q.questionType === 'multiple_choice' || q.questionType === 'true_false' || q.questionType === 'reading';
}

/** 对比用户答案与标准答案 */
export function checkAnswer(question: Question, userAnswer: string): boolean {
  const norm = (s: string) =>
    s
      .trim()
      .toUpperCase()
      .replace(/[\s,，;；]+/g, '');

  const u = norm(userAnswer);
  const a = norm(question.answer);
  if (!u || !a) return false;

  if (question.questionType === 'multiple_choice') {
    const sortChars = (s: string) => s.split('').sort().join('');
    return sortChars(u) === sortChars(a);
  }
  if (question.questionType === 'true_false') {
    const mapTF = (s: string) => {
      if (['正确', '对', 'T', 'TRUE', '√'].includes(s)) return 'T';
      if (['错误', '错', 'F', 'FALSE', '×'].includes(s)) return 'F';
      return s;
    };
    return mapTF(u) === mapTF(a);
  }
  return u === a;
}

/** 根据知识点自身标注状态与作答正确率计算综合掌握度（0~100） */
export function computeKnowledgeMastery(
  kp: KnowledgePoint,
  records: StudyRecord[]
): { percent: number; attempts: number; correct: number } {
  const matched = records.filter((r) => r.knowledgePointIds.includes(kp.id));
  const attempts = matched.length;
  const correct = matched.filter((r) => r.isCorrect).length;

  let selfScore = 0;
  if (kp.masteryState === 'mastered') selfScore = 88;
  else if (kp.masteryState === 'learning') selfScore = 45;

  if (attempts === 0) {
    return { percent: selfScore, attempts: 0, correct: 0 };
  }
  const acc = Math.round((correct / attempts) * 100);
  // 若有作答记录，综合正确率（70%）与自评状态（30%）
  const percent = kp.masteryState === 'unlearned' ? acc : Math.round(acc * 0.7 + selfScore * 0.3);
  return { percent, attempts, correct };
}

/** 按章节或科目聚合掌握度 */
export function aggregateMastery(
  kps: KnowledgePoint[],
  records: StudyRecord[]
): { percent: number; masteredCount: number; learningCount: number; total: number } {
  if (kps.length === 0) return { percent: 0, masteredCount: 0, learningCount: 0, total: 0 };
  let sum = 0;
  let masteredCount = 0;
  let learningCount = 0;
  for (const kp of kps) {
    sum += computeKnowledgeMastery(kp, records).percent;
    if (kp.masteryState === 'mastered') masteredCount++;
    else if (kp.masteryState === 'learning') learningCount++;
  }
  return {
    percent: Math.round(sum / kps.length),
    masteredCount,
    learningCount,
    total: kps.length,
  };
}

/** Fisher-Yates 洗牌 */
export function shuffleArray<T>(list: T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** 模拟考试智能组卷 */
export function pickMockQuestions(
  allQuestions: Question[],
  subjectId: SubjectId | 'all',
  targetCount: number
): Question[] {
  const pool = subjectId === 'all' ? allQuestions : allQuestions.filter((q) => q.subjectId === subjectId);
  return shuffleArray(pool).slice(0, Math.min(targetCount, pool.length));
}

/** 计算倒计时天数 */
export function daysUntil(targetDateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${targetDateStr}T00:00:00`);
  const diffMs = target.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
}

/** 获取近 7 天日期字符串列表（MM-DD 显示 + YYYY-MM-DD key） */
export function getLast7Days(): { key: string; label: string }[] {
  const result: { key: string; label: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const label = `${d.getMonth() + 1}/${d.getDate()}`;
    result.push({ key, label });
  }
  return result;
}
