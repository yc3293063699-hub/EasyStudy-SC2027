import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  QUESTION_TYPE_LABELS,
  Question,
  Subject,
  SubjectId,
  WRONG_REASON_LABELS,
  WrongQuestion,
  WrongReason,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { MathContent } from '../common/MathContent';
import { clearResolvedWrong, toggleWrongResolved } from '../../db/repository';

interface WrongBookPanelProps {
  subjects: Subject[];
  questions: Question[];
  wrongQuestions: WrongQuestion[];
  onStartRetry: (questionIds: string[], title: string) => void;
}

/** 错题本：科目/错因/状态筛选、艾宾浩斯到期提醒、错题重练与自动消错 */
export const WrongBookPanel: React.FC<WrongBookPanelProps> = ({
  subjects,
  questions,
  wrongQuestions,
  onStartRetry,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [reasonFilter, setReasonFilter] = useState<WrongReason | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'active' | 'resolved' | 'all'>('active');

  const nowIso = new Date().toISOString();

  const filtered = useMemo(() => {
    return wrongQuestions
      .filter((w) => {
        if (subjectFilter !== 'all' && w.subjectId !== subjectFilter) return false;
        if (reasonFilter !== 'all' && w.reasonTag !== reasonFilter) return false;
        if (statusFilter === 'active' && w.resolved) return false;
        if (statusFilter === 'resolved' && !w.resolved) return false;
        return true;
      })
      .sort((a, b) => b.lastWrongAt.localeCompare(a.lastWrongAt));
  }, [wrongQuestions, subjectFilter, reasonFilter, statusFilter]);

  const resolvedCount = wrongQuestions.filter((w) => w.resolved).length;

  return (
    <div className="space-y-3">
      {/* 筛选栏 */}
      <GlassCard variant="subtle" padding="sm" className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as SubjectId | 'all')}
            className="glass-input flex-1 rounded-xl px-2.5 py-1.5 text-xs"
          >
            <option value="all">全部科目</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <select
            value={reasonFilter}
            onChange={(e) => setReasonFilter(e.target.value as WrongReason | 'all')}
            className="glass-input flex-1 rounded-xl px-2.5 py-1.5 text-xs"
          >
            <option value="all">全部错因</option>
            {(Object.keys(WRONG_REASON_LABELS) as WrongReason[]).map((rk) => (
              <option key={rk} value={rk}>
                {WRONG_REASON_LABELS[rk]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex gap-1">
            {(
              [
                { id: 'active', label: '待复习' },
                { id: 'resolved', label: '已掌握' },
                { id: 'all', label: '全部' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium ${
                  statusFilter === s.id
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-black/[0.04] text-[var(--text-secondary)]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {resolvedCount > 0 && (
            <button
              type="button"
              onClick={() => void clearResolvedWrong()}
              className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[var(--text-muted)] hover:text-rose-500"
            >
              <Trash2 className="h-3 w-3" />
              清空已掌握({resolvedCount})
            </button>
          )}
        </div>
      </GlassCard>

      {/* 一键重练按钮 */}
      {filtered.length > 0 && (
        <button
          type="button"
          onClick={() =>
            onStartRetry(
              filtered.map((w) => w.questionId),
              `错题重练（${filtered.length} 题）`
            )
          }
          className="btn-liquid-primary flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-semibold"
        >
          <Play className="h-3.5 w-3.5" />
          一键重练当前错题（连续答对2次自动消错）
        </button>
      )}

      {/* 错题列表 */}
      {filtered.length === 0 ? (
        <GlassCard padding="lg" className="text-center text-xs text-[var(--text-muted)]">
          当前筛选条件下暂无错题。刷题答错的题目会自动收录于此，并按艾宾浩斯周期提醒复习。
        </GlassCard>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((wq) => {
            const q = questions.find((item) => item.id === wq.questionId);
            if (!q) return null;
            const isDue = !wq.resolved && wq.nextReviewAt <= nowIso;
            return (
              <GlassCard key={wq.questionId} padding="md" className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                    <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 font-semibold text-[var(--accent-primary)]">
                      {subjects.find((s) => s.id === wq.subjectId)?.shortName} · {QUESTION_TYPE_LABELS[q.questionType]}
                    </span>
                    <span className="badge-danger rounded-full px-2 py-0.5 font-medium">
                      {WRONG_REASON_LABELS[wq.reasonTag]} · 错{wq.wrongCount}次
                    </span>
                    {isDue && (
                      <span className="badge-warn rounded-full px-2 py-0.5 font-medium">今日应复习</span>
                    )}
                    {wq.resolved && (
                      <span className="badge-verified rounded-full px-2 py-0.5 font-medium">已掌握</span>
                    )}
                  </div>
                </div>

                <div className="line-clamp-3 text-[12.5px] text-[var(--text-primary)]">
                  <MathContent text={q.stem} />
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-400/15 pt-2 text-[11px]">
                  <span className="text-[var(--text-muted)]">
                    上次错选：<strong>{wq.lastUserAnswer}</strong> · 连续对 {wq.consecutiveCorrect}/2
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => void toggleWrongResolved(wq.questionId, !wq.resolved)}
                      className="glass-subtle inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium text-[var(--text-secondary)]"
                    >
                      {wq.resolved ? (
                        <>
                          <RotateCcw className="h-3 w-3" /> 恢复
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3 w-3 text-emerald-600" /> 标记掌握
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartRetry([q.id], '单题错题重练')}
                      className="btn-liquid-primary rounded-full px-2.5 py-1 font-semibold"
                    >
                      重做
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
