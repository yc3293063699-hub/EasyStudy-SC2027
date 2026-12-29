import Dexie, { Table } from 'dexie';
import {
  Bookmark,
  Chapter,
  DataVersion,
  KnowledgePoint,
  MockSession,
  Note,
  PlanTask,
  Question,
  StudyPlan,
  StudyRecord,
  Subject,
  WrongQuestion,
} from '../types';
import { INITIAL_SUBJECTS } from '../data/versions';
import { ALL_INITIAL_VERSIONS } from '../data/importTemplates';
import { MATH_CHAPTERS, MATH_KNOWLEDGE_POINTS } from '../data/syllabusMath';
import { ENGLISH_CHAPTERS, ENGLISH_KNOWLEDGE_POINTS } from '../data/syllabusEnglish';
import { COMPUTER_CHAPTERS, COMPUTER_KNOWLEDGE_POINTS } from '../data/syllabusComputer';
import { SAMPLE_QUESTIONS } from '../data/sampleQuestions';
import { buildInitialPlanTasks, DEFAULT_STUDY_PLAN } from '../data/defaultPlan';

/**
 * 2027年四川省专升本工科类 APP 本地数据库（IndexedDB via Dexie）
 * 支持离线持久化、多维题库筛选索引、版本追溯与批量导入事务
 */
export class EasyStudyDatabase extends Dexie {
  dataVersions!: Table<DataVersion, string>;
  subjects!: Table<Subject, string>;
  chapters!: Table<Chapter, string>;
  knowledgePoints!: Table<KnowledgePoint, string>;
  questions!: Table<Question, string>;
  studyRecords!: Table<StudyRecord, string>;
  mockSessions!: Table<MockSession, string>;
  wrongQuestions!: Table<WrongQuestion, string>;
  bookmarks!: Table<Bookmark, string>;
  notes!: Table<Note, string>;
  studyPlans!: Table<StudyPlan, string>;
  planTasks!: Table<PlanTask, string>;

  constructor() {
    super('EasyStudySC2027DB');
    this.version(1).stores({
      dataVersions: 'id, target, versionTag, status, isActive, importedAt',
      subjects: 'id',
      chapters: 'id, subjectId, order, verificationStatus, versionId',
      knowledgePoints:
        'id, subjectId, chapterId, code, masteryState, verificationStatus, versionId, *tags',
      questions:
        'id, year, subjectId, questionType, chapterId, verificationStatus, versionId, isRealExam, *knowledgePointIds, *examTags',
      studyRecords: 'id, questionId, subjectId, chapterId, mode, sessionId, isCorrect, answeredAt',
      mockSessions: 'id, subjectId, status, startedAt',
      wrongQuestions: 'questionId, subjectId, chapterId, reasonTag, resolved, nextReviewAt',
      bookmarks: 'id, targetType, targetId, subjectId, createdAt',
      notes: 'id, targetType, targetId, subjectId, updatedAt',
      studyPlans: 'id',
      planTasks: 'id, phaseId, subjectId, date, completed',
    });
  }
}

export const db = new EasyStudyDatabase();

let seedPromise: Promise<void> | null = null;

/** 首次启动时初始化默认考纲、示例题库、版本记录与默认复习计划 */
export async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const subjectCount = await db.subjects.count();
      if (subjectCount > 0) return;

      await db.transaction(
        'rw',
        [
          db.dataVersions,
          db.subjects,
          db.chapters,
          db.knowledgePoints,
          db.questions,
          db.studyPlans,
          db.planTasks,
        ],
        async () => {
          await db.dataVersions.bulkPut(ALL_INITIAL_VERSIONS);
          await db.subjects.bulkPut(INITIAL_SUBJECTS);
          await db.chapters.bulkPut([...MATH_CHAPTERS, ...ENGLISH_CHAPTERS, ...COMPUTER_CHAPTERS]);
          await db.knowledgePoints.bulkPut([
            ...MATH_KNOWLEDGE_POINTS,
            ...ENGLISH_KNOWLEDGE_POINTS,
            ...COMPUTER_KNOWLEDGE_POINTS,
          ]);
          await db.questions.bulkPut(SAMPLE_QUESTIONS);
          await db.studyPlans.put(DEFAULT_STUDY_PLAN);
          await db.planTasks.bulkPut(buildInitialPlanTasks());
        }
      );
    })();
  }
  return seedPromise;
}

/** 重置为内置初始演示数据（清空个人作答记录） */
export async function resetToInitialSeed(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.dataVersions,
      db.subjects,
      db.chapters,
      db.knowledgePoints,
      db.questions,
      db.studyRecords,
      db.mockSessions,
      db.wrongQuestions,
      db.bookmarks,
      db.notes,
      db.studyPlans,
      db.planTasks,
    ],
    async () => {
      await Promise.all([
        db.dataVersions.clear(),
        db.subjects.clear(),
        db.chapters.clear(),
        db.knowledgePoints.clear(),
        db.questions.clear(),
        db.studyRecords.clear(),
        db.mockSessions.clear(),
        db.wrongQuestions.clear(),
        db.bookmarks.clear(),
        db.notes.clear(),
        db.studyPlans.clear(),
        db.planTasks.clear(),
      ]);

      await db.dataVersions.bulkPut(ALL_INITIAL_VERSIONS);
      await db.subjects.bulkPut(INITIAL_SUBJECTS);
      await db.chapters.bulkPut([...MATH_CHAPTERS, ...ENGLISH_CHAPTERS, ...COMPUTER_CHAPTERS]);
      await db.knowledgePoints.bulkPut([
        ...MATH_KNOWLEDGE_POINTS,
        ...ENGLISH_KNOWLEDGE_POINTS,
        ...COMPUTER_KNOWLEDGE_POINTS,
      ]);
      await db.questions.bulkPut(SAMPLE_QUESTIONS);
      await db.studyPlans.put(DEFAULT_STUDY_PLAN);
      await db.planTasks.bulkPut(buildInitialPlanTasks());
    }
  );
}
