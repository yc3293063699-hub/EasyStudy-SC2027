import { describe, expect, it } from 'vitest';
import { parseCsv, stringifyCsv } from '../csv';
import {
  aggregateMastery,
  checkAnswer,
  computeKnowledgeMastery,
  computeNextReviewAt,
} from '../mastery';
import {
  parseAndValidateKnowledgePoints,
  parseAndValidateQuestions,
} from '../importValidator';
import { MATH_CHAPTERS, MATH_KNOWLEDGE_POINTS } from '../../data/syllabusMath';
import { ENGLISH_CHAPTERS, ENGLISH_KNOWLEDGE_POINTS } from '../../data/syllabusEnglish';
import { COMPUTER_CHAPTERS, COMPUTER_KNOWLEDGE_POINTS } from '../../data/syllabusComputer';
import { SAMPLE_QUESTIONS } from '../../data/sampleQuestions';
import { QUESTION_CSV_TEMPLATE, QUESTION_JSON_TEMPLATE, SYLLABUS_JSON_TEMPLATE } from '../../data/importTemplates';
import { Question, StudyRecord } from '../../types';

function makeQuestion(partial: Partial<Question>): Question {
  return {
    id: 'test-q',
    year: 2026,
    subjectId: 'math',
    questionType: 'single_choice',
    chapterId: 'math-c1',
    knowledgePointIds: ['kp-math-1-2'],
    stem: '测试题干',
    answer: 'B',
    detailedAnalysis: '测试解析',
    examTags: ['测试'],
    difficulty: 1,
    score: 5,
    isRealExam: false,
    sourceType: 'sample_placeholder',
    verificationStatus: 'pending_update',
    versionId: 'v0',
    sourceRef: 'test',
    createdAt: '2026-12-29T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
    ...partial,
  };
}

describe('答题判分逻辑 checkAnswer', () => {
  it('支持单选题大小写与空白容错', () => {
    const q = makeQuestion({ answer: 'D' });
    expect(checkAnswer(q, 'd')).toBe(true);
    expect(checkAnswer(q, ' D ')).toBe(true);
    expect(checkAnswer(q, 'A')).toBe(false);
    expect(checkAnswer(q, '')).toBe(false);
  });

  it('支持多选题乱序容错', () => {
    const q = makeQuestion({ questionType: 'multiple_choice', answer: 'ABC' });
    expect(checkAnswer(q, 'CBA')).toBe(true);
    expect(checkAnswer(q, 'b, a, c')).toBe(true);
    expect(checkAnswer(q, 'AB')).toBe(false);
  });

  it('支持判断题多种中文与英文等价表述', () => {
    const qT = makeQuestion({ questionType: 'true_false', answer: '正确' });
    expect(checkAnswer(qT, '对')).toBe(true);
    expect(checkAnswer(qT, 'true')).toBe(true);
    expect(checkAnswer(qT, '√')).toBe(true);
    expect(checkAnswer(qT, '错误')).toBe(false);

    const qF = makeQuestion({ questionType: 'true_false', answer: '错误' });
    expect(checkAnswer(qF, '错')).toBe(true);
    expect(checkAnswer(qF, 'F')).toBe(true);
    expect(checkAnswer(qF, '×')).toBe(true);
  });
});

describe('CSV 解析、序列化与公式注入防护', () => {
  it('正确解析含逗号、双引号与换行的 CSV', () => {
    const csv = 'id,stem,note\n1,"含,逗号的题干","带""引号""\n第二行"';
    const rows = parseCsv(csv);
    expect(rows).toHaveLength(1);
    expect(rows[0].stem).toBe('含,逗号的题干');
    expect(rows[0].note).toBe('带"引号"\n第二行');
  });

  it('导出 CSV 时对公式触发字符增加前置单引号防护', () => {
    const csv = stringifyCsv(['formula', 'normal'], [
      { formula: '=SUM(A1:A10)', normal: '普通文本' },
      { formula: '+cmd|calc', normal: '@evil' },
      { formula: '-1+2', normal: 'ok' },
    ]);
    expect(csv).toContain("'=SUM(A1:A10)");
    expect(csv).toContain("'+cmd|calc");
    expect(csv).toContain("'@evil");
    expect(csv).toContain("'-1+2");
    expect(csv).toContain('普通文本');
  });
});

describe('批量导入校验器 importValidator', () => {
  const meta = {
    versionId: 'v-test',
    sourceRef: '单元测试来源',
    defaultStatus: 'verified' as const,
    defaultSourceType: 'past_exam_original' as const,
  };

  it('题库 JSON 与 CSV 内置模板均可通过校验', () => {
    const jsonRes = parseAndValidateQuestions(QUESTION_JSON_TEMPLATE, meta);
    expect(jsonRes.errors).toHaveLength(0);
    expect(jsonRes.items).toHaveLength(1);

    const csvRes = parseAndValidateQuestions(QUESTION_CSV_TEMPLATE, meta);
    expect(csvRes.errors).toHaveLength(0);
    expect(csvRes.items).toHaveLength(1);
  });

  it('考纲 JSON 内置模板可通过校验', () => {
    const res = parseAndValidateKnowledgePoints(SYLLABUS_JSON_TEMPLATE, {
      ...meta,
      defaultSourceType: 'official_syllabus',
    });
    expect(res.errors).toHaveLength(0);
    expect(res.items).toHaveLength(1);
  });

  it('非法科目、缺失选项或异常年份会被明确拦截', () => {
    const bad = JSON.stringify([
      { subjectId: 'physics', year: 2026, questionType: 'single_choice', stem: 'x', answer: 'A' },
      { subjectId: 'math', year: 1999, questionType: 'single_choice', stem: 'x', answer: 'A', options: [{ key: 'A', text: '1' }, { key: 'B', text: '2' }] },
      { subjectId: 'math', year: 2026, questionType: 'single_choice', stem: 'x', answer: 'A', options: [] },
    ]);
    const res = parseAndValidateQuestions(bad, meta);
    expect(res.items).toHaveLength(0);
    expect(res.errors).toHaveLength(3);
  });
});

describe('掌握度与艾宾浩斯复习周期', () => {
  it('按错题次数递增安排下次复习时间', () => {
    const t1 = new Date(computeNextReviewAt(1)).getTime();
    const t3 = new Date(computeNextReviewAt(3)).getTime();
    const t5 = new Date(computeNextReviewAt(5)).getTime();
    expect(t3).toBeGreaterThan(t1);
    expect(t5).toBeGreaterThan(t3);
  });

  it('正确计算知识点综合掌握度与章节聚合', () => {
    const kp = MATH_KNOWLEDGE_POINTS[0];
    const records: StudyRecord[] = [
      {
        id: 'r1',
        questionId: 'q1',
        subjectId: 'math',
        chapterId: 'math-c1',
        knowledgePointIds: [kp.id],
        mode: 'chapter',
        userAnswer: 'A',
        isCorrect: true,
        timeSpentSec: 10,
        answeredAt: '2026-12-29T00:00:00.000Z',
      },
      {
        id: 'r2',
        questionId: 'q2',
        subjectId: 'math',
        chapterId: 'math-c1',
        knowledgePointIds: [kp.id],
        mode: 'chapter',
        userAnswer: 'B',
        isCorrect: false,
        timeSpentSec: 12,
        answeredAt: '2026-12-29T00:01:00.000Z',
      },
    ];
    const stat = computeKnowledgeMastery(kp, records);
    expect(stat.attempts).toBe(2);
    expect(stat.correct).toBe(1);
    expect(stat.percent).toBe(50);

    const agg = aggregateMastery([kp, { ...kp, id: 'kp-other', masteryState: 'mastered' }], records);
    expect(agg.total).toBe(2);
    expect(agg.masteredCount).toBe(1);
    expect(agg.percent).toBe(Math.round((50 + 88) / 2));
  });
});

describe('内置数据完整性与合规标注核验', () => {
  const allChapters = [...MATH_CHAPTERS, ...ENGLISH_CHAPTERS, ...COMPUTER_CHAPTERS];
  const allKps = [...MATH_KNOWLEDGE_POINTS, ...ENGLISH_KNOWLEDGE_POINTS, ...COMPUTER_KNOWLEDGE_POINTS];
  const chapterIds = new Set(allChapters.map((c) => c.id));
  const kpIds = new Set(allKps.map((k) => k.id));

  it('三科章节与知识点数量准确且 ID 唯一', () => {
    expect(allChapters).toHaveLength(25);
    expect(chapterIds.size).toBe(25);
    expect(allKps).toHaveLength(51);
    expect(kpIds.size).toBe(51);
  });

  it('全部知识点均标注为待核验且不含被 JS 转义吃掉的 LaTeX 控制字符', () => {
    for (const kp of allKps) {
      expect(chapterIds.has(kp.chapterId)).toBe(true);
      expect(kp.verificationStatus).toBe('pending_verification');
      const combined = [kp.detailedExplanation, ...kp.fastMethods.map((m) => m.steps + m.trigger)].join('\n');
      // 若 JS 字符串中误写了单反斜杠 \lim / \frac / \tan，会生成 \x0c (form feed) 或丢失反斜杠变成 lim_
      expect(combined).not.toMatch(/[\x0c\x08]/);
      expect(combined).not.toMatch(/\$(?:lim|frac|sin|cos|tan|int|sum)_/);
    }
  });

  it('48道内置示例题引用完整、ID唯一且严格标注非官方真题', () => {
    const qIds = new Set(SAMPLE_QUESTIONS.map((q) => q.id));
    expect(SAMPLE_QUESTIONS).toHaveLength(48);
    expect(qIds.size).toBe(48);

    for (const q of SAMPLE_QUESTIONS) {
      expect(chapterIds.has(q.chapterId)).toBe(true);
      for (const kid of q.knowledgePointIds) {
        expect(kpIds.has(kid)).toBe(true);
      }
      expect(q.isRealExam).toBe(false);
      expect(q.sourceType).toBe('sample_placeholder');
      expect(q.verificationStatus).toBe('pending_update');
    }
  });
});
