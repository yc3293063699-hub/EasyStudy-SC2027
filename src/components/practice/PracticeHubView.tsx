import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  Filter,
  FileSpreadsheet,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  Upload,
} from 'lucide-react';
import {
  Chapter,
  EXAM_YEARS,
  KnowledgePoint,
  QUESTION_TYPE_LABELS,
  Question,
  QuestionFilter,
  QuestionType,
  Subject,
  SubjectId,
  VerificationStatus,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { pickMockQuestions, shuffleArray } from '../../utils/mastery';

interface PracticeHubViewProps {
  subjects: Subject[];
  chapters: Chapter[];
  knowledgePoints: KnowledgePoint[];
  questions: Question[];
  initialSubTab?: 'modes' | 'filter' | 'real_exam' | 'mock' | 'random';
  onStartQuiz: (
    questionIds: string[],
    title: string,
    mode: 'chapter' | 'real_exam' | 'random' | 'filtered'
  ) => void;
  onStartMock: (questionIds: string[], title: string, subjectId: SubjectId | 'all', durationMin: number) => void;
  onOpenVersionCenter: () => void;
}

const DEFAULT_FILTER: QuestionFilter = {
  years: [],
  subjectId: 'all',
  questionTypes: [],
  chapterId: 'all',
  knowledgePointId: 'all',
  verificationStatus: 'all',
  keyword: '',
};

/** 刷题演练大厅：模式入口 / 十年真题墙 / 模拟考试 / 随机刷题 / 多维筛选 */
export const PracticeHubView: React.FC<PracticeHubViewProps> = ({
  subjects,
  chapters,
  knowledgePoints,
  questions,
  initialSubTab = 'modes',
  onStartQuiz,
  onStartMock,
  onOpenVersionCenter,
}) => {
  const [subTab, setSubTab] = useState<'modes' | 'filter' | 'real_exam' | 'mock' | 'random'>(
    initialSubTab
  );
  const [filter, setFilter] = useState<QuestionFilter>(DEFAULT_FILTER);
  const [chapterSubject, setChapterSubject] = useState<SubjectId>('math');
  const [mockSubject, setMockSubject] = useState<SubjectId | 'all'>('math');
  const [mockDuration, setMockDuration] = useState<number>(30);
  const [mockCount, setMockCount] = useState<number>(12);
  const [randSubject, setRandSubject] = useState<SubjectId | 'all'>('all');
  const [randCount, setRandCount] = useState<number>(10);

  // 多维筛选计算
  const filteredQuestions = useMemo(() => {
    const kw = filter.keyword.trim().toLowerCase();
    return questions.filter((q) => {
      if (filter.years.length > 0 && !filter.years.includes(q.year)) return false;
      if (filter.subjectId !== 'all' && q.subjectId !== filter.subjectId) return false;
      if (filter.questionTypes.length > 0 && !filter.questionTypes.includes(q.questionType))
        return false;
      if (filter.chapterId !== 'all' && q.chapterId !== filter.chapterId) return false;
      if (
        filter.knowledgePointId !== 'all' &&
        !q.knowledgePointIds.includes(filter.knowledgePointId)
      )
        return false;
      if (
        filter.verificationStatus !== 'all' &&
        q.verificationStatus !== filter.verificationStatus
      )
        return false;
      if (kw) {
        const hay = `${q.stem} ${q.examTags.join(' ')} ${q.detailedAnalysis}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [questions, filter]);

  const availableChapters = useMemo(
    () =>
      chapters
        .filter((c) => filter.subjectId === 'all' || c.subjectId === filter.subjectId)
        .sort((a, b) => a.order - b.order),
    [chapters, filter.subjectId]
  );

  const availableKps = useMemo(
    () =>
      knowledgePoints.filter(
        (kp) =>
          (filter.subjectId === 'all' || kp.subjectId === filter.subjectId) &&
          (filter.chapterId === 'all' || kp.chapterId === filter.chapterId)
      ),
    [knowledgePoints, filter.subjectId, filter.chapterId]
  );

  const toggleYear = (y: number) => {
    setFilter((prev) => ({
      ...prev,
      years: prev.years.includes(y) ? prev.years.filter((v) => v !== y) : [...prev.years, y],
    }));
  };

  const toggleQType = (t: QuestionType) => {
    setFilter((prev) => ({
      ...prev,
      questionTypes: prev.questionTypes.includes(t)
        ? prev.questionTypes.filter((v) => v !== t)
        : [...prev.questionTypes, t],
    }));
  };

  return (
    <div className="animate-view-in space-y-3.5 px-4 pb-6 pt-3">
      {/* 顶部分段切换 */}
      <div className="glass-surface flex gap-1 overflow-x-auto no-scrollbar rounded-2xl p-1">
        {(
          [
            { id: 'modes', label: '章节' },
            { id: 'real_exam', label: '十年真题' },
            { id: 'mock', label: '模考' },
            { id: 'random', label: '随机' },
            { id: 'filter', label: '多维筛选' },
          ] as { id: typeof subTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`flex-1 whitespace-nowrap rounded-xl px-2.5 py-2 text-[11.5px] font-semibold transition-all glass-press ${
              subTab === tab.id
                ? 'btn-liquid-primary text-white'
                : 'text-[var(--text-secondary)] hover:bg-black/[0.04]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 1. 章节练习 */}
      {subTab === 'modes' && (
        <div className="space-y-3">
          <div className="flex gap-1.5">
            {subjects.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setChapterSubject(s.id)}
                className={`flex-1 rounded-full py-1.5 text-xs font-medium glass-press ${
                  chapterSubject === s.id
                    ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                    : 'glass-subtle text-[var(--text-secondary)]'
                }`}
              >
                {s.shortName}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {chapters
              .filter((c) => c.subjectId === chapterSubject)
              .sort((a, b) => a.order - b.order)
              .map((chap) => {
                const chapQs = questions.filter((q) => q.chapterId === chap.id);
                return (
                  <GlassCard
                    key={chap.id}
                    interactive={chapQs.length > 0}
                    padding="md"
                    onClick={() =>
                      chapQs.length > 0 &&
                      onStartQuiz(
                        chapQs.map((q) => q.id),
                        `章节练习 · ${chap.title}`,
                        'chapter'
                      )
                    }
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                          {chap.title}
                        </span>
                        {chap.weightPercent !== undefined && (
                          <span className="rounded-full bg-teal-500/15 px-1.5 py-0.5 text-[10px] font-medium text-[var(--accent-teal)]">
                            {chap.weightPercent}%
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                        当前收录 {chapQs.length} 题（含示例数据）
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={chapQs.length === 0}
                      className="btn-liquid-primary inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-medium"
                    >
                      <Play className="h-3 w-3" />
                      开练
                    </button>
                  </GlassCard>
                );
              })}
          </div>
        </div>
      )}

      {/* 2. 近十年真题演练网格（2017–2026） */}
      {subTab === 'real_exam' && (
        <div className="space-y-3">
          <GlassCard variant="subtle" padding="sm" className="border-amber-500/35 bg-amber-500/[0.08]">
            <div className="flex items-start justify-between gap-2 text-[11px] leading-relaxed">
              <div className="text-[var(--text-secondary)]">
                <strong className="text-[var(--status-warn-fg)]">十年真题槽位（2017–2026）</strong>：
                当前内置题目均为可替换<strong>示例占位数据</strong>（非官方原题）。2024起四川省实行全省统考，建议获取原卷后通过导入工具替换。
              </div>
              <button
                type="button"
                onClick={onOpenVersionCenter}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-600 px-2.5 py-1 text-[10.5px] font-semibold text-white"
              >
                <Upload className="h-3 w-3" />
                导入
              </button>
            </div>
          </GlassCard>

          <div className="grid grid-cols-2 gap-2.5">
            {EXAM_YEARS.map((year) => {
              const yearQs = questions.filter((q) => q.year === year);
              const verifiedCount = yearQs.filter((q) => q.verificationStatus === 'verified').length;
              const isUnified = year >= 2024;
              return (
                <GlassCard
                  key={year}
                  interactive={yearQs.length > 0}
                  padding="md"
                  onClick={() =>
                    yearQs.length > 0 &&
                    onStartQuiz(
                      yearQs.map((q) => q.id),
                      `${year}年真题演练槽位`,
                      'real_exam'
                    )
                  }
                  className="flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <CalendarClock className="h-4 w-4 text-[var(--accent-primary)]" />
                        <span className="text-lg font-extrabold text-[var(--text-primary)] tabular-nums">
                          {year}
                        </span>
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)]">
                        {isUnified ? '全省统考年份' : '院校命题时期'}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-medium ${
                        verifiedCount > 0 && verifiedCount === yearQs.length
                          ? 'badge-verified'
                          : 'badge-sample'
                      }`}
                    >
                      {verifiedCount > 0 && verifiedCount === yearQs.length ? '已核验' : '示例槽位'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                    <span>收录 {yearQs.length} 题</span>
                    <span className="font-medium text-[var(--accent-primary)]">
                      {yearQs.length > 0 ? '演练 →' : '待导入'}
                    </span>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. 全真模拟考试 */}
      {subTab === 'mock' && (
        <GlassCard variant="elevated" padding="lg" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-[var(--text-primary)]">限时模拟考试</h2>
              <p className="text-[11px] text-[var(--text-muted)]">倒计时 · 标疑答题卡 · 自动判分与章节复盘</p>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-[var(--text-secondary)]">选择科目</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { id: 'math', label: '高数' },
                  { id: 'english', label: '英语' },
                  { id: 'computer', label: '计算机' },
                  { id: 'all', label: '综合' },
                ] as { id: SubjectId | 'all'; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMockSubject(item.id)}
                  className={`rounded-xl py-2 text-xs font-semibold glass-press ${
                    mockSubject === item.id
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'glass-subtle text-[var(--text-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">考试时长</label>
              <select
                value={mockDuration}
                onChange={(e) => setMockDuration(Number(e.target.value))}
                className="glass-input w-full rounded-xl px-3 py-2 text-xs"
              >
                <option value={15}>15 分钟（碎片测）</option>
                <option value={30}>30 分钟（快速模考）</option>
                <option value={60}>60 分钟（半卷模拟）</option>
                <option value={120}>120 分钟（标准全真）</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">抽取题量</label>
              <select
                value={mockCount}
                onChange={(e) => setMockCount(Number(e.target.value))}
                className="glass-input w-full rounded-xl px-3 py-2 text-xs"
              >
                <option value={8}>8 题</option>
                <option value={12}>12 题</option>
                <option value={16}>16 题</option>
                <option value={30}>30 题</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const picked = pickMockQuestions(questions, mockSubject, mockCount);
              if (picked.length === 0) return;
              const label =
                mockSubject === 'all'
                  ? '工科三科综合模考'
                  : `${subjects.find((s) => s.id === mockSubject)?.name ?? ''}模拟考试`;
              onStartMock(
                picked.map((q) => q.id),
                label,
                mockSubject,
                mockDuration
              );
            }}
            className="btn-liquid-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold"
          >
            <Play className="h-4 w-4" />
            开始模拟考试
          </button>
        </GlassCard>
      )}

      {/* 4. 随机刷题 */}
      {subTab === 'random' && (
        <GlassCard variant="elevated" padding="lg" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
              <Shuffle className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-[var(--text-primary)]">随机抽题速练</h2>
              <p className="text-[11px] text-[var(--text-muted)]">碎片时间打乱顺序强化记忆提取</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {(
              [
                { id: 'all', label: '全科' },
                { id: 'math', label: '高数' },
                { id: 'english', label: '英语' },
                { id: 'computer', label: '计算机' },
              ] as { id: SubjectId | 'all'; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setRandSubject(item.id)}
                className={`rounded-xl py-2 text-xs font-semibold glass-press ${
                  randSubject === item.id
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'glass-subtle text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
              本次抽题数量：{randCount} 题
            </label>
            <input
              type="range"
              min={5}
              max={Math.max(5, Math.min(30, questions.length))}
              step={1}
              value={randCount}
              onChange={(e) => setRandCount(Number(e.target.value))}
              className="w-full accent-[var(--accent-primary)]"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              const pool =
                randSubject === 'all'
                  ? questions
                  : questions.filter((q) => q.subjectId === randSubject);
              const picked = shuffleArray(pool).slice(0, Math.min(randCount, pool.length));
              if (picked.length === 0) return;
              onStartQuiz(
                picked.map((q) => q.id),
                `随机刷题 · ${picked.length} 题`,
                'random'
              );
            }}
            className="btn-liquid-primary flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold"
          >
            <Shuffle className="h-4 w-4" />
            立即随机开刷
          </button>
        </GlassCard>
      )}

      {/* 5. 多维题库筛选器（年份 + 科目 + 题型 + 章节 + 知识点 + 核验状态 + 关键词） */}
      {subTab === 'filter' && (
        <div className="space-y-3">
          <GlassCard variant="elevated" padding="md" className="space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                <Filter className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>多维题库筛选</span>
              </div>
              <button
                type="button"
                onClick={() => setFilter(DEFAULT_FILTER)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-primary)]"
              >
                <RotateCcw className="h-3 w-3" />
                重置条件
              </button>
            </div>

            {/* 关键词 */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                value={filter.keyword}
                onChange={(e) => setFilter((p) => ({ ...p, keyword: e.target.value }))}
                placeholder="搜题干、考点标签、公式关键词..."
                className="glass-input w-full rounded-xl py-2 pl-9 pr-3 text-xs"
              />
            </div>

            {/* 年份 */}
            <div>
              <div className="mb-1.5 text-[11px] font-medium text-[var(--text-secondary)]">
                年份（可多选，未选代表全部）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EXAM_YEARS.map((y) => {
                  const active = filter.years.includes(y);
                  return (
                    <button
                      key={y}
                      type="button"
                      onClick={() => toggleYear(y)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium glass-press ${
                        active
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'glass-subtle text-[var(--text-secondary)]'
                      }`}
                    >
                      {y}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 科目 / 章节 / 知识点 / 核验状态 */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[11px] text-[var(--text-secondary)]">科目</label>
                <select
                  value={filter.subjectId}
                  onChange={(e) =>
                    setFilter((p) => ({
                      ...p,
                      subjectId: e.target.value as SubjectId | 'all',
                      chapterId: 'all',
                      knowledgePointId: 'all',
                    }))
                  }
                  className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
                >
                  <option value="all">全部科目</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] text-[var(--text-secondary)]">核验状态</label>
                <select
                  value={filter.verificationStatus}
                  onChange={(e) =>
                    setFilter((p) => ({
                      ...p,
                      verificationStatus: e.target.value as VerificationStatus | 'all',
                    }))
                  }
                  className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
                >
                  <option value="all">全部状态</option>
                  <option value="verified">已核验原文</option>
                  <option value="pending_verification">待核验</option>
                  <option value="pending_update">示例待更新</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] text-[var(--text-secondary)]">章节</label>
              <select
                value={filter.chapterId}
                onChange={(e) =>
                  setFilter((p) => ({ ...p, chapterId: e.target.value, knowledgePointId: 'all' }))
                }
                className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
              >
                <option value="all">全部章节</option>
                {availableChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] text-[var(--text-secondary)]">知识点</label>
              <select
                value={filter.knowledgePointId}
                onChange={(e) => setFilter((p) => ({ ...p, knowledgePointId: e.target.value }))}
                className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
              >
                <option value="all">全部知识点</option>
                {availableKps.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.code} {k.title}
                  </option>
                ))}
              </select>
            </div>

            {/* 题型 */}
            <div>
              <div className="mb-1.5 text-[11px] font-medium text-[var(--text-secondary)]">题型（可多选）</div>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]).map((qt) => {
                  const active = filter.questionTypes.includes(qt);
                  return (
                    <button
                      key={qt}
                      type="button"
                      onClick={() => toggleQType(qt)}
                      className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium glass-press ${
                        active
                          ? 'bg-[var(--accent-teal)] text-white'
                          : 'glass-subtle text-[var(--text-secondary)]'
                      }`}
                    >
                      {QUESTION_TYPE_LABELS[qt]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 结果按钮 */}
            <button
              type="button"
              disabled={filteredQuestions.length === 0}
              onClick={() =>
                onStartQuiz(
                  filteredQuestions.map((q) => q.id),
                  `筛选练习（${filteredQuestions.length} 题）`,
                  'filtered'
                )
              }
              className="btn-liquid-primary flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-sm font-semibold"
            >
              <Play className="h-4 w-4" />
              开始练习匹配试题（共 {filteredQuestions.length} 题）
            </button>
          </GlassCard>
        </div>
      )}
    </div>
  );
};
