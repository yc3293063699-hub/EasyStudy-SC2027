import {
  Bookmark,
  DataVersion,
  ImportMode,
  KnowledgePoint,
  MasteryState,
  MockSession,
  Note,
  PlanTask,
  Question,
  SourceType,
  StudyPlan,
  StudyRecord,
  SubjectId,
  VerificationStatus,
  WrongReason,
} from '../types';
import { db } from './database';
import { computeNextReviewAt } from '../utils/mastery';

/** 记录一次答题并自动维护错题本与艾宾浩斯复习周期 */
export async function recordAnswer(params: {
  question: Question;
  userAnswer: string;
  isCorrect: boolean;
  mode: StudyRecord['mode'];
  timeSpentSec: number;
  sessionId?: string;
  reasonTag?: WrongReason;
}): Promise<void> {
  const { question, userAnswer, isCorrect, mode, timeSpentSec, sessionId, reasonTag } = params;
  const now = new Date().toISOString();

  await db.transaction('rw', [db.studyRecords, db.wrongQuestions], async () => {
    const rec: StudyRecord = {
      id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      questionId: question.id,
      subjectId: question.subjectId,
      chapterId: question.chapterId,
      knowledgePointIds: question.knowledgePointIds,
      mode,
      sessionId,
      userAnswer,
      isCorrect,
      timeSpentSec,
      answeredAt: now,
    };
    await db.studyRecords.put(rec);

    const existing = await db.wrongQuestions.get(question.id);
    if (!isCorrect) {
      const nextWrongCount = (existing?.wrongCount ?? 0) + 1;
      await db.wrongQuestions.put({
        questionId: question.id,
        subjectId: question.subjectId,
        chapterId: question.chapterId,
        wrongCount: nextWrongCount,
        consecutiveCorrect: 0,
        lastUserAnswer: userAnswer,
        reasonTag: reasonTag ?? existing?.reasonTag ?? 'concept_unclear',
        lastWrongAt: now,
        nextReviewAt: computeNextReviewAt(nextWrongCount),
        resolved: false,
      });
    } else if (existing && !existing.resolved) {
      const nextConsecutive = existing.consecutiveCorrect + 1;
      await db.wrongQuestions.update(question.id, {
        consecutiveCorrect: nextConsecutive,
        resolved: nextConsecutive >= 2,
      });
    }
  });
}

/** 更新错题原因标签 */
export async function updateWrongReason(questionId: string, reasonTag: WrongReason): Promise<void> {
  await db.wrongQuestions.update(questionId, { reasonTag });
}

/** 手动标记错题已掌握或恢复待复习 */
export async function toggleWrongResolved(questionId: string, resolved: boolean): Promise<void> {
  await db.wrongQuestions.update(questionId, {
    resolved,
    consecutiveCorrect: resolved ? 2 : 0,
  });
}

/** 清空已掌握的错题 */
export async function clearResolvedWrong(): Promise<number> {
  const resolved = await db.wrongQuestions.filter((w) => w.resolved).primaryKeys();
  await db.wrongQuestions.bulkDelete(resolved);
  return resolved.length;
}

/** 切换知识点掌握状态 */
export async function updateKnowledgeMastery(kpId: string, masteryState: MasteryState): Promise<void> {
  await db.knowledgePoints.update(kpId, { masteryState, updatedAt: new Date().toISOString() });
}

/** 在线核验/编辑知识点考纲原文与状态 */
export async function updateKnowledgeVerification(
  kpId: string,
  patch: Partial<Pick<KnowledgePoint, 'officialClause' | 'verificationStatus' | 'sourceType' | 'sourceRef' | 'detailedExplanation'>>
): Promise<void> {
  await db.knowledgePoints.update(kpId, {
    ...patch,
    updatedAt: new Date().toISOString(),
  });
}

/** 在线核验/编辑试题原文与答案解析 */
export async function updateQuestionVerification(
  qId: string,
  patch: Partial<
    Pick<
      Question,
      'stem' | 'answer' | 'detailedAnalysis' | 'quickMethod' | 'verificationStatus' | 'sourceType' | 'sourceRef' | 'isRealExam' | 'sourceNote'
    >
  >
): Promise<void> {
  await db.questions.update(qId, {
    ...patch,
    updatedAt: new Date().toISOString(),
  });
}

/** 切换收藏状态 */
export async function toggleBookmark(
  targetType: Bookmark['targetType'],
  targetId: string,
  subjectId: SubjectId,
  folder = '默认收藏夹'
): Promise<boolean> {
  const existing = await db.bookmarks
    .where('targetId')
    .equals(targetId)
    .and((b) => b.targetType === targetType)
    .first();
  if (existing) {
    await db.bookmarks.delete(existing.id);
    return false;
  }
  await db.bookmarks.put({
    id: `bm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    targetType,
    targetId,
    subjectId,
    folder,
    createdAt: new Date().toISOString(),
  });
  return true;
}

/** 新增或更新笔记 */
export async function saveNote(
  note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
): Promise<string> {
  const now = new Date().toISOString();
  if (note.id) {
    await db.notes.update(note.id, {
      title: note.title,
      content: note.content,
      subjectId: note.subjectId,
      updatedAt: now,
    });
    return note.id;
  }
  const id = `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  await db.notes.put({
    ...note,
    id,
    createdAt: now,
    updatedAt: now,
  });
  return id;
}

/** 删除笔记 */
export async function deleteNote(noteId: string): Promise<void> {
  await db.notes.delete(noteId);
}

/** 保存模拟考试记录 */
export async function saveMockSession(session: MockSession): Promise<void> {
  await db.mockSessions.put(session);
}

/** 更新复习计划设置 */
export async function updateStudyPlan(
  patch: Partial<Pick<StudyPlan, 'targetExamDate' | 'targetDateNote' | 'dailyQuestionGoal' | 'dailyMinutesGoal'>>
): Promise<void> {
  await db.studyPlans.update('plan-2027-sc', {
    ...patch,
    updatedAt: new Date().toISOString(),
  });
}

/** 新增复习计划任务 */
export async function addPlanTask(
  task: Omit<PlanTask, 'id' | 'createdAt' | 'completed'>
): Promise<string> {
  const id = `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  await db.planTasks.put({
    ...task,
    id,
    completed: false,
    createdAt: new Date().toISOString(),
  });
  return id;
}

/** 切换任务完成状态 */
export async function togglePlanTask(taskId: string, completed: boolean): Promise<void> {
  await db.planTasks.update(taskId, {
    completed,
    completedAt: completed ? new Date().toISOString() : undefined,
  });
}

/** 删除任务 */
export async function deletePlanTask(taskId: string): Promise<void> {
  await db.planTasks.delete(taskId);
}

/** 批量导入题库并记录版本追溯信息 */
export async function importQuestionBatch(params: {
  items: Question[];
  mode: ImportMode;
  versionTag: string;
  title: string;
  sourceName: string;
  sourceUrl?: string;
  sourceDocumentNo?: string;
  status: VerificationStatus;
  sourceType: SourceType;
  changelog: string;
}): Promise<DataVersion> {
  const now = new Date().toISOString();
  const version: DataVersion = {
    id: `ver-qbank-${Date.now()}`,
    target: 'question_bank',
    versionTag: params.versionTag.trim() || `v-${new Date().toISOString().slice(0, 10)}`,
    title: params.title.trim() || '自定义导入题库批次',
    sourceName: params.sourceName.trim() || '用户导入数据',
    sourceUrl: params.sourceUrl?.trim() || undefined,
    sourceDocumentNo: params.sourceDocumentNo?.trim() || undefined,
    status: params.status,
    changelog: params.changelog.trim() || `通过「${params.mode}」模式导入 ${params.items.length} 道试题。`,
    itemCount: params.items.length,
    importedAt: now,
    isActive: true,
  };

  const stamped = params.items.map((item) => ({
    ...item,
    versionId: version.id,
    sourceRef: `${version.versionTag} · ${version.sourceName}`,
    verificationStatus: item.verificationStatus || params.status,
    sourceType: item.sourceType || params.sourceType,
    updatedAt: now,
  }));

  await db.transaction(
    'rw',
    [db.dataVersions, db.questions, db.wrongQuestions, db.bookmarks],
    async () => {
      if (params.mode === 'replace_target') {
        const oldVers = await db.dataVersions.where('target').equals('question_bank').toArray();
        for (const old of oldVers) {
          await db.dataVersions.update(old.id, { isActive: false });
        }
        await db.questions.clear();
        await db.dataVersions.put(version);
        await db.questions.bulkPut(stamped);
        // 清理已不存在题目对应的错题与收藏孤儿记录
        const newIds = new Set(stamped.map((x) => x.id));
        const orphanWrong = await db.wrongQuestions
          .filter((w) => !newIds.has(w.questionId))
          .primaryKeys();
        if (orphanWrong.length > 0) await db.wrongQuestions.bulkDelete(orphanWrong);
        const orphanBm = await db.bookmarks
          .filter((b) => b.targetType === 'question' && !newIds.has(b.targetId))
          .primaryKeys();
        if (orphanBm.length > 0) await db.bookmarks.bulkDelete(orphanBm);
        return;
      }
      await db.dataVersions.put(version);
      if (params.mode === 'append') {
        const existingIds = new Set(await db.questions.toCollection().primaryKeys());
        const freshOnly = stamped.filter((x) => !existingIds.has(x.id));
        await db.questions.bulkPut(freshOnly);
        await db.dataVersions.update(version.id, { itemCount: freshOnly.length });
        version.itemCount = freshOnly.length;
      } else {
        await db.questions.bulkPut(stamped);
      }
    }
  );

  return version;
}

/** 批量导入考纲知识点并记录版本追溯信息 */
export async function importSyllabusBatch(params: {
  items: KnowledgePoint[];
  mode: ImportMode;
  versionTag: string;
  title: string;
  sourceName: string;
  sourceUrl?: string;
  sourceDocumentNo?: string;
  status: VerificationStatus;
  changelog: string;
}): Promise<DataVersion> {
  const now = new Date().toISOString();
  const version: DataVersion = {
    id: `ver-syl-${Date.now()}`,
    target: 'syllabus',
    versionTag: params.versionTag.trim() || `v-${new Date().toISOString().slice(0, 10)}`,
    title: params.title.trim() || '自定义导入考纲批次',
    sourceName: params.sourceName.trim() || '用户导入考纲文件',
    sourceUrl: params.sourceUrl?.trim() || undefined,
    sourceDocumentNo: params.sourceDocumentNo?.trim() || undefined,
    status: params.status,
    changelog: params.changelog.trim() || `通过「${params.mode}」模式导入 ${params.items.length} 条知识点。`,
    itemCount: params.items.length,
    importedAt: now,
    isActive: true,
  };

  const stamped = params.items.map((item) => ({
    ...item,
    versionId: version.id,
    sourceRef: `${version.versionTag} · ${version.sourceName}`,
    updatedAt: now,
  }));

  await db.transaction('rw', [db.dataVersions, db.knowledgePoints], async () => {
    if (params.mode === 'replace_target') {
      const oldVers = await db.dataVersions.where('target').equals('syllabus').toArray();
      for (const old of oldVers) {
        await db.dataVersions.update(old.id, { isActive: false });
      }
      await db.knowledgePoints.clear();
    }
    await db.dataVersions.put(version);
    if (params.mode === 'append') {
      const existingIds = new Set(await db.knowledgePoints.toCollection().primaryKeys());
      const freshOnly = stamped.filter((x) => !existingIds.has(x.id));
      await db.knowledgePoints.bulkPut(freshOnly);
      await db.dataVersions.update(version.id, { itemCount: freshOnly.length });
      version.itemCount = freshOnly.length;
    } else {
      await db.knowledgePoints.bulkPut(stamped);
    }
  });

  return version;
}

/** 导出全量数据库备份 JSON */
export async function exportFullBackupJson(): Promise<string> {
  const payload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    app: 'EasyStudy-SC2027',
    dataVersions: await db.dataVersions.toArray(),
    subjects: await db.subjects.toArray(),
    chapters: await db.chapters.toArray(),
    knowledgePoints: await db.knowledgePoints.toArray(),
    questions: await db.questions.toArray(),
    studyRecords: await db.studyRecords.toArray(),
    mockSessions: await db.mockSessions.toArray(),
    wrongQuestions: await db.wrongQuestions.toArray(),
    bookmarks: await db.bookmarks.toArray(),
    notes: await db.notes.toArray(),
    studyPlans: await db.studyPlans.toArray(),
    planTasks: await db.planTasks.toArray(),
  };
  return JSON.stringify(payload, null, 2);
}

/** 恢复全量 JSON 备份 */
export async function restoreFullBackupJson(rawText: string): Promise<void> {
  if (rawText.length > 10 * 1024 * 1024) {
    throw new Error('备份文件超过 10MB 上限，请确认文件是否正确。');
  }
  const data = JSON.parse(rawText);
  if (!data || typeof data !== 'object' || data.app !== 'EasyStudy-SC2027') {
    throw new Error('备份文件格式不匹配（缺少 EasyStudy-SC2027 标识）。');
  }
  if (!Array.isArray(data.subjects) || !Array.isArray(data.chapters)) {
    throw new Error('备份文件缺少必要的 subjects 或 chapters 结构数组。');
  }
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
      if (Array.isArray(data.dataVersions)) {
        await db.dataVersions.clear();
        await db.dataVersions.bulkPut(data.dataVersions);
      }
      if (Array.isArray(data.subjects)) {
        await db.subjects.clear();
        await db.subjects.bulkPut(data.subjects);
      }
      if (Array.isArray(data.chapters)) {
        await db.chapters.clear();
        await db.chapters.bulkPut(data.chapters);
      }
      if (Array.isArray(data.knowledgePoints)) {
        await db.knowledgePoints.clear();
        await db.knowledgePoints.bulkPut(data.knowledgePoints);
      }
      if (Array.isArray(data.questions)) {
        await db.questions.clear();
        await db.questions.bulkPut(data.questions);
      }
      if (Array.isArray(data.studyRecords)) {
        await db.studyRecords.clear();
        await db.studyRecords.bulkPut(data.studyRecords);
      }
      if (Array.isArray(data.mockSessions)) {
        await db.mockSessions.clear();
        await db.mockSessions.bulkPut(data.mockSessions);
      }
      if (Array.isArray(data.wrongQuestions)) {
        await db.wrongQuestions.clear();
        await db.wrongQuestions.bulkPut(data.wrongQuestions);
      }
      if (Array.isArray(data.bookmarks)) {
        await db.bookmarks.clear();
        await db.bookmarks.bulkPut(data.bookmarks);
      }
      if (Array.isArray(data.notes)) {
        await db.notes.clear();
        await db.notes.bulkPut(data.notes);
      }
      if (Array.isArray(data.studyPlans)) {
        await db.studyPlans.clear();
        await db.studyPlans.bulkPut(data.studyPlans);
      }
      if (Array.isArray(data.planTasks)) {
        await db.planTasks.clear();
        await db.planTasks.bulkPut(data.planTasks);
      }
    }
  );
}
