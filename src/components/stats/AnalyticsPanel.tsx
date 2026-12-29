import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react';
import {
  Chapter,
  KnowledgePoint,
  Question,
  StudyRecord,
  Subject,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { ProgressRing } from '../common/ProgressRing';
import {
  aggregateMastery,
  computeKnowledgeMastery,
  getLast7Days,
} from '../../utils/mastery';

interface AnalyticsPanelProps {
  subjects: Subject[];
  chapters: Chapter[];
  knowledgePoints: KnowledgePoint[];
  questions: Question[];
  studyRecords: StudyRecord[];
  onJumpKnowledge: (kpId: string) => void;
  onPracticeQuestions: (questionIds: string[], title: string) => void;
}

/** 三级掌握度统计（科目 → 章节 → 知识点）+ 近7日趋势图 + 薄弱点补弱 */
export const AnalyticsPanel: React.FC<AnalyticsPanelProps> = ({
  subjects,
  chapters,
  knowledgePoints,
  questions,
  studyRecords,
  onJumpKnowledge,
  onPracticeQuestions,
}) => {
  const [openSubjects, setOpenSubjects] = useState<Record<string, boolean>>({ math: true });
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});

  const totalAttempts = studyRecords.length;
  const totalCorrect = studyRecords.filter((r) => r.isCorrect).length;
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
  const activeDays = new Set(studyRecords.map((r) => r.answeredAt.slice(0, 10))).size;

  const last7 = useMemo(() => {
    const days = getLast7Days();
    const counts = days.map((d) => ({
      ...d,
      count: studyRecords.filter((r) => r.answeredAt.slice(0, 10) === d.key).length,
    }));
    const maxVal = Math.max(5, ...counts.map((c) => c.count));
    return { counts, maxVal };
  }, [studyRecords]);

  // 自动识别薄弱考点（有作答且正确率 < 70%，或高频未掌握）
  const weakKps = useMemo(() => {
    return knowledgePoints
      .map((kp) => ({ kp, stat: computeKnowledgeMastery(kp, studyRecords) }))
      .filter((x) => (x.stat.attempts > 0 && x.stat.percent < 70) || (x.kp.examFrequency === 5 && x.kp.masteryState === 'unlearned'))
      .sort((a, b) => a.stat.percent - b.stat.percent)
      .slice(0, 5);
  }, [knowledgePoints, studyRecords]);

  return (
    <div className="space-y-3.5">
      {/* 核心指标卡 */}
      <div className="grid grid-cols-3 gap-2">
        <GlassCard padding="sm" className="text-center">
          <div className="text-xl font-extrabold text-[var(--text-primary)] tabular-nums">
            {totalAttempts}
          </div>
          <div className="text-[10.5px] text-[var(--text-muted)]">累计作答</div>
        </GlassCard>
        <GlassCard padding="sm" className="text-center">
          <div className="text-xl font-extrabold text-[var(--accent-primary)] tabular-nums">
            {accuracy}%
          </div>
          <div className="text-[10.5px] text-[var(--text-muted)]">总正确率</div>
        </GlassCard>
        <GlassCard padding="sm" className="text-center">
          <div className="text-xl font-extrabold text-[var(--accent-teal)] tabular-nums">
            {activeDays}
          </div>
          <div className="text-[10.5px] text-[var(--text-muted)]">活跃天数</div>
        </GlassCard>
      </div>

      {/* 近7日刷题趋势 */}
      <GlassCard padding="md">
        <h3 className="mb-3 text-sm font-semibold text-[var(--text-primary)]">近 7 日刷题趋势</h3>
        <div className="flex h-28 items-end justify-between gap-2">
          {last7.counts.map((item) => {
            const hPct = Math.round((item.count / last7.maxVal) * 100);
            return (
              <div key={item.key} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[10px] font-medium text-[var(--text-secondary)] tabular-nums">
                  {item.count}
                </span>
                <div className="flex h-18 w-full max-w-8 items-end overflow-hidden rounded-lg bg-slate-400/15">
                  <div
                    className="w-full rounded-lg bg-gradient-to-t from-[var(--accent-primary)] to-[var(--accent-teal)] transition-all"
                    style={{ height: `${Math.max(item.count > 0 ? 12 : 2, hPct)}%` }}
                  />
                </div>
                <span className="text-[9.5px] text-[var(--text-muted)]">{item.label}</span>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* 薄弱知识点一键补弱 */}
      {weakKps.length > 0 && (
        <GlassCard variant="fast" padding="md">
          <div className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
            <Sparkles className="h-4 w-4 text-[var(--accent-teal)]" />
            <span>优先补弱考点建议</span>
          </div>
          <div className="space-y-1.5">
            {weakKps.map(({ kp, stat }) => {
              const relQs = questions.filter((q) => q.knowledgePointIds.includes(kp.id));
              return (
                <div
                  key={kp.id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-white/55 px-3 py-2 text-xs dark:bg-black/20"
                >
                  <button
                    type="button"
                    onClick={() => onJumpKnowledge(kp.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="truncate font-medium text-[var(--text-primary)]">
                      {kp.code} {kp.title}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      掌握度 {stat.percent}% · {stat.attempts > 0 ? `已练${stat.attempts}题` : '五星高频未学'}
                    </div>
                  </button>
                  <button
                    type="button"
                    disabled={relQs.length === 0}
                    onClick={() =>
                      onPracticeQuestions(
                        relQs.map((q) => q.id),
                        `补弱专项 · ${kp.title}`
                      )
                    }
                    className="btn-liquid-primary shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-semibold"
                  >
                    补弱
                  </button>
                </div>
              );
            })}
          </div>
        </GlassCard>
      )}

      {/* 科目 → 章节 → 知识点 三级掌握度钻取 */}
      <div className="space-y-2.5">
        <h3 className="px-0.5 text-sm font-semibold text-[var(--text-primary)]">
          三级掌握度明细（科目 → 章节 → 知识点）
        </h3>
        {subjects.map((subj) => {
          const sKps = knowledgePoints.filter((k) => k.subjectId === subj.id);
          const sAgg = aggregateMastery(sKps, studyRecords);
          const sOpen = openSubjects[subj.id] ?? false;

          return (
            <GlassCard key={subj.id} padding="none" className="overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenSubjects((p) => ({ ...p, [subj.id]: !sOpen }))}
                className="flex w-full items-center justify-between gap-3 p-3.5 text-left"
              >
                <div className="flex items-center gap-3">
                  <ProgressRing percent={sAgg.percent} size={46} strokeWidth={5} color={subj.accentColor} />
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{subj.name}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      已掌握 {sAgg.masteredCount}/{sAgg.total} · 巩固中 {sAgg.learningCount}
                    </div>
                  </div>
                </div>
                {sOpen ? (
                  <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-[var(--text-muted)]" />
                )}
              </button>

              {sOpen && (
                <div className="divide-y divide-slate-400/15 border-t border-slate-400/15">
                  {chapters
                    .filter((c) => c.subjectId === subj.id)
                    .sort((a, b) => a.order - b.order)
                    .map((chap) => {
                      const cKps = sKps.filter((k) => k.chapterId === chap.id);
                      const cAgg = aggregateMastery(cKps, studyRecords);
                      const cOpen = openChapters[chap.id] ?? false;
                      return (
                        <div key={chap.id}>
                          <button
                            type="button"
                            onClick={() => setOpenChapters((p) => ({ ...p, [chap.id]: !cOpen }))}
                            className="flex w-full items-center justify-between gap-2 bg-black/[0.015] px-4 py-2.5 text-left"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                                {chap.title}
                              </div>
                              <div className="mt-1 flex items-center gap-2">
                                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-400/20">
                                  <div
                                    className="h-full rounded-full"
                                    style={{ width: `${cAgg.percent}%`, background: subj.accentColor }}
                                  />
                                </div>
                                <span className="text-[10.5px] font-medium text-[var(--text-secondary)] tabular-nums">
                                  {cAgg.percent}%
                                </span>
                              </div>
                            </div>
                            {cOpen ? (
                              <ChevronDown className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                            )}
                          </button>

                          {cOpen && (
                            <div className="divide-y divide-slate-400/10 px-5 pb-1">
                              {cKps.map((kp) => {
                                const km = computeKnowledgeMastery(kp, studyRecords);
                                return (
                                  <button
                                    key={kp.id}
                                    type="button"
                                    onClick={() => onJumpKnowledge(kp.id)}
                                    className="flex w-full items-center justify-between gap-2 py-2 text-left text-[11.5px]"
                                  >
                                    <span className="truncate text-[var(--text-secondary)]">
                                      {kp.code} {kp.title}
                                    </span>
                                    <span className="shrink-0 font-semibold text-[var(--accent-primary)] tabular-nums">
                                      {km.percent}%
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
