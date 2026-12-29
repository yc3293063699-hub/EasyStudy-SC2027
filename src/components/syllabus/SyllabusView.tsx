import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Search,
  Star,
  Zap,
} from 'lucide-react';
import {
  Bookmark,
  Chapter,
  DataVersion,
  KnowledgePoint,
  Question,
  StudyRecord,
  Subject,
  SubjectId,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { VerificationBadge } from '../common/VerificationBadge';
import { KnowledgeDetail } from './KnowledgeDetail';
import { aggregateMastery, computeKnowledgeMastery } from '../../utils/mastery';

interface SyllabusViewProps {
  subjects: Subject[];
  chapters: Chapter[];
  knowledgePoints: KnowledgePoint[];
  questions: Question[];
  studyRecords: StudyRecord[];
  bookmarks: Bookmark[];
  versions: DataVersion[];
  selectedSubjectId: SubjectId;
  onChangeSubject: (id: SubjectId) => void;
  selectedKnowledgeId: string | null;
  onSelectKnowledge: (id: string | null) => void;
  onPracticeQuestions: (questionIds: string[], title: string) => void;
  onOpenVersionCenter: () => void;
}

type KpFilter = 'all' | 'high_freq' | 'unmastered' | 'pending';

/** 考纲考点梳理视图：三科切换、章节权重、考点搜索过滤与详情精讲 */
export const SyllabusView: React.FC<SyllabusViewProps> = ({
  subjects,
  chapters,
  knowledgePoints,
  questions,
  studyRecords,
  bookmarks,
  versions,
  selectedSubjectId,
  onChangeSubject,
  selectedKnowledgeId,
  onSelectKnowledge,
  onPracticeQuestions,
  onOpenVersionCenter,
}) => {
  const [keyword, setKeyword] = useState('');
  const [filterMode, setFilterMode] = useState<KpFilter>('all');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  const selectedKp = useMemo(
    () => knowledgePoints.find((k) => k.id === selectedKnowledgeId) ?? null,
    [knowledgePoints, selectedKnowledgeId]
  );

  const subject = useMemo(
    () => subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0],
    [subjects, selectedSubjectId]
  );

  const subjectChapters = useMemo(
    () =>
      chapters
        .filter((c) => c.subjectId === selectedSubjectId)
        .sort((a, b) => a.order - b.order),
    [chapters, selectedSubjectId]
  );

  const filteredKps = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return knowledgePoints.filter((kp) => {
      if (kp.subjectId !== selectedSubjectId) return false;
      if (filterMode === 'high_freq' && kp.examFrequency < 5) return false;
      if (filterMode === 'unmastered' && kp.masteryState === 'mastered') return false;
      if (filterMode === 'pending' && kp.verificationStatus === 'verified') return false;
      if (q) {
        const hay = `${kp.code} ${kp.title} ${kp.tags.join(' ')} ${kp.detailedExplanation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [knowledgePoints, selectedSubjectId, filterMode, keyword]);

  if (selectedKp) {
    const chapter = chapters.find((c) => c.id === selectedKp.chapterId);
    const version = versions.find((v) => v.id === selectedKp.versionId);
    const relatedQuestions = questions.filter((q) =>
      q.knowledgePointIds.includes(selectedKp.id)
    );
    const isBookmarked = bookmarks.some(
      (b) => b.targetType === 'knowledge' && b.targetId === selectedKp.id
    );
    return (
      <KnowledgeDetail
        kp={selectedKp}
        chapter={chapter}
        version={version}
        relatedQuestions={relatedQuestions}
        studyRecords={studyRecords}
        isBookmarked={isBookmarked}
        onBack={() => onSelectKnowledge(null)}
        onPracticeRelated={() =>
          onPracticeQuestions(
            relatedQuestions.map((q) => q.id),
            `考点专项 · ${selectedKp.title}`
          )
        }
        onOpenVersionCenter={onOpenVersionCenter}
      />
    );
  }

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !(prev[chapterId] ?? true),
    }));
  };

  return (
    <div className="animate-view-in space-y-3.5 px-4 pb-6 pt-3">
      {/* 科目分段切换 */}
      <div className="glass-surface flex gap-1 rounded-2xl p-1">
        {subjects.map((subj) => {
          const active = subj.id === selectedSubjectId;
          return (
            <button
              key={subj.id}
              type="button"
              onClick={() => onChangeSubject(subj.id)}
              className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all glass-press ${
                active
                  ? 'btn-liquid-primary text-white'
                  : 'text-[var(--text-secondary)] hover:bg-black/[0.04]'
              }`}
            >
              {subj.name}
            </button>
          );
        })}
      </div>

      {/* 科目考情摘要卡 */}
      {subject && (
        <GlassCard variant="subtle" padding="sm">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  满分 {subject.fullScore} 分 · {subject.durationMinutes} 分钟
                </span>
                <VerificationBadge
                  status={subject.verificationStatus}
                  sourceType="official_syllabus"
                  sourceRef={subject.contentRatioNote}
                  version={versions.find((v) => v.id === subject.versionId)}
                  compact
                  onGoVersionCenter={onOpenVersionCenter}
                />
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                题型：{subject.examFormat}
              </p>
              <p className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
                {subject.contentRatioNote}
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* 搜索与筛选胶囊 */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索章节、知识点、公式或秒杀法关键词..."
            className="glass-input w-full rounded-xl py-2 pl-9 pr-3 text-xs"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {(
            [
              { id: 'all', label: '全部考点' },
              { id: 'high_freq', label: '五星高频' },
              { id: 'unmastered', label: '未掌握' },
              { id: 'pending', label: '待核验原文' },
            ] as { id: KpFilter; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterMode(f.id)}
              className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-medium transition-all glass-press ${
                filterMode === f.id
                  ? 'bg-[var(--accent-primary)] text-white shadow-sm'
                  : 'glass-subtle text-[var(--text-secondary)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 章节手风琴列表 */}
      <div className="space-y-3">
        {subjectChapters.map((chap) => {
          const chapKps = filteredKps.filter((k) => k.chapterId === chap.id);
          if (keyword.trim() || filterMode !== 'all') {
            if (chapKps.length === 0) return null;
          }
          const allChapKps = knowledgePoints.filter((k) => k.chapterId === chap.id);
          const agg = aggregateMastery(allChapKps, studyRecords);
          const expanded = expandedChapters[chap.id] ?? true;

          return (
            <GlassCard key={chap.id} padding="none" className="overflow-hidden">
              <button
                type="button"
                onClick={() => toggleChapter(chap.id)}
                className="flex w-full items-start justify-between gap-2 p-3.5 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                      {chap.title}
                    </span>
                    {chap.weightPercent !== undefined && (
                      <span className="rounded-full bg-teal-500/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-teal)]">
                        约{chap.weightPercent}%
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-muted)]">
                    {chap.summary}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-400/20">
                      <div
                        className="h-full rounded-full bg-[var(--accent-primary)] transition-all"
                        style={{ width: `${agg.percent}%` }}
                      />
                    </div>
                    <span className="text-[10.5px] font-medium text-[var(--text-secondary)] tabular-nums">
                      {agg.percent}% ({agg.masteredCount}/{agg.total})
                    </span>
                  </div>
                </div>
                <div className="mt-1 shrink-0 text-[var(--text-muted)]">
                  {expanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </div>
              </button>

              {expanded && chapKps.length > 0 && (
                <div className="divide-y divide-slate-400/15 border-t border-slate-400/15 bg-black/[0.015]">
                  {chapKps.map((kp) => {
                    const m = computeKnowledgeMastery(kp, studyRecords);
                    const statePill =
                      kp.masteryState === 'mastered'
                        ? { text: '已掌握', cls: 'badge-verified' }
                        : kp.masteryState === 'learning'
                          ? { text: '巩固中', cls: 'bg-[var(--accent-soft)] text-[var(--accent-primary)] border border-sky-500/25' }
                          : { text: '未学习', cls: 'bg-slate-500/10 text-[var(--text-muted)] border border-slate-500/15' };
                    return (
                      <button
                        key={kp.id}
                        type="button"
                        onClick={() => onSelectKnowledge(kp.id)}
                        className="flex w-full items-center justify-between gap-2.5 px-3.5 py-2.5 text-left transition-colors hover:bg-white/30 dark:hover:bg-white/5"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10.5px] font-semibold text-[var(--accent-primary)]">
                              {kp.code}
                            </span>
                            <span className="text-[12.5px] font-medium text-[var(--text-primary)]">
                              {kp.title}
                            </span>
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px]">
                            <span className={`rounded-full px-2 py-0.2 ${statePill.cls}`}>
                              {statePill.text}
                            </span>
                            <span className="text-[var(--text-muted)]">
                              {kp.requirementLevel}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-300">
                              <Star className="h-2.5 w-2.5 fill-current" />
                              {kp.examFrequency}
                            </span>
                            {kp.fastMethods.length > 0 && (
                              <span className="inline-flex items-center gap-0.5 text-[var(--accent-teal)] font-medium">
                                <Zap className="h-2.5 w-2.5" />
                                {kp.fastMethods.length}个秒杀法
                              </span>
                            )}
                            {m.attempts > 0 && (
                              <span className="text-[var(--text-muted)]">
                                练{m.attempts}题·{m.percent}%
                              </span>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                      </button>
                    );
                  })}
                </div>
              )}
            </GlassCard>
          );
        })}

        {filteredKps.length === 0 && (
          <GlassCard padding="lg" className="text-center text-xs text-[var(--text-muted)]">
            未找到符合条件的知识点，请清空筛选关键词重试。
          </GlassCard>
        )}
      </div>
    </div>
  );
};
