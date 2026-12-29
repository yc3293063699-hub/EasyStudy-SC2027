import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Grid,
  HelpCircle,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import {
  Chapter,
  DataVersion,
  QUESTION_TYPE_LABELS,
  Question,
  SubjectId,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { MathContent } from '../common/MathContent';
import { ProgressRing } from '../common/ProgressRing';
import { VerificationBadge } from '../common/VerificationBadge';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { checkAnswer, isObjectiveQuestion } from '../../utils/mastery';
import { recordAnswer, saveMockSession } from '../../db/repository';

interface MockExamRunnerProps {
  title: string;
  subjectId: SubjectId | 'all';
  durationMinutes: number;
  questions: Question[];
  chapters: Chapter[];
  versions: DataVersion[];
  onClose: () => void;
  onOpenVersionCenter: () => void;
}

interface MockReport {
  obtained: number;
  total: number;
  correctCount: number;
  pendingCount: number;
  usedSec: number;
  chapterStats: { chapterTitle: string; correct: number; total: number }[];
}

function formatClock(sec: number): string {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

/** 计算模考成绩报告（客观题自动判分，主观题按 selfScores 自评结果计算） */
function computeReport(
  questions: Question[],
  chapters: Chapter[],
  answers: Record<string, string>,
  selfScores: Record<string, boolean>,
  usedSec: number
): MockReport {
  let obtained = 0;
  let total = 0;
  let correctCount = 0;
  let pendingCount = 0;
  const chapMap = new Map<string, { title: string; correct: number; total: number }>();

  for (const q of questions) {
    total += q.score;
    const ua = answers[q.id] ?? '';
    const isObj = isObjectiveQuestion(q);
    let ok = false;
    if (isObj) {
      ok = checkAnswer(q, ua);
    } else if (selfScores[q.id] !== undefined) {
      ok = selfScores[q.id];
    } else {
      pendingCount += 1;
    }

    if (ok) {
      obtained += q.score;
      correctCount += 1;
    }
    const cTitle = chapters.find((c) => c.id === q.chapterId)?.title ?? '未分类章节';
    const entry = chapMap.get(q.chapterId) ?? { title: cTitle, correct: 0, total: 0 };
    entry.total += 1;
    if (ok) entry.correct += 1;
    chapMap.set(q.chapterId, entry);
  }

  return {
    obtained,
    total,
    correctCount,
    pendingCount,
    usedSec,
    chapterStats: Array.from(chapMap.values()).map((v) => ({
      chapterTitle: v.title,
      correct: v.correct,
      total: v.total,
    })),
  };
}

/** 模拟考试引擎：无闭包陈旧问题、倒计时、标疑、主观题自评重算、液态玻璃确认弹窗 */
export const MockExamRunner: React.FC<MockExamRunnerProps> = ({
  title,
  subjectId,
  durationMinutes,
  questions,
  chapters,
  versions,
  onClose,
  onOpenVersionCenter,
}) => {
  const totalSec = durationMinutes * 60;
  const [remainingSec, setRemainingSec] = useState(totalSec);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [selfScores, setSelfScores] = useState<Record<string, boolean>>({});
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sessionId] = useState(() => `mock-${Date.now()}`);
  const [startedAt] = useState(() => new Date().toISOString());
  const [report, setReport] = useState<MockReport | null>(null);

  // 使用 ref 镜像最新状态，彻底消除倒计时超时自动交卷时的 React 闭包陈旧值问题
  const answersRef = useRef(answers);
  const flaggedRef = useRef(flagged);
  const remainingRef = useRef(remainingSec);
  const submittedRef = useRef(submitted);
  const usedSecRef = useRef(0);

  answersRef.current = answers;
  flaggedRef.current = flagged;
  remainingRef.current = remainingSec;
  submittedRef.current = submitted;

  const current = questions[index];

  const handleSubmitExam = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitted(true);
    setConfirmSubmitOpen(false);
    setSheetOpen(false);

    const latestAnswers = answersRef.current;
    const latestFlagged = flaggedRef.current;
    const usedSec = Math.max(1, totalSec - remainingRef.current);
    usedSecRef.current = usedSec;

    // 仅将客观题立即写入作答记录与错题本；主观题待用户在成绩单中自评后写入
    for (const q of questions) {
      if (!isObjectiveQuestion(q)) continue;
      const ans = latestAnswers[q.id] ?? '';
      const ok = checkAnswer(q, ans);
      await recordAnswer({
        question: q,
        userAnswer: ans || '未作答',
        isCorrect: ok,
        mode: 'mock',
        sessionId,
        timeSpentSec: Math.max(1, Math.round(usedSec / Math.max(1, questions.length))),
      });
    }

    const nextReport = computeReport(questions, chapters, latestAnswers, {}, usedSec);
    await saveMockSession({
      id: sessionId,
      title,
      subjectId,
      questionIds: questions.map((q) => q.id),
      durationSec: totalSec,
      startedAt,
      submittedAt: new Date().toISOString(),
      answers: latestAnswers,
      flaggedIds: latestFlagged,
      selfScores: {},
      scoreObtained: nextReport.obtained,
      scoreTotal: nextReport.total,
      correctCount: nextReport.correctCount,
      status: 'submitted',
    });

    setReport(nextReport);
  }, [chapters, questions, sessionId, startedAt, subjectId, title, totalSec]);

  // 主观题复盘自评并实时重算总分与错题本
  const handleJudgeSubjective = async (q: Question, ok: boolean) => {
    const nextSelf = { ...selfScores, [q.id]: ok };
    setSelfScores(nextSelf);

    const latestAnswers = answersRef.current;
    await recordAnswer({
      question: q,
      userAnswer: latestAnswers[q.id] || (ok ? '主观自评：正确' : '主观自评：有误'),
      isCorrect: ok,
      mode: 'mock',
      sessionId,
      timeSpentSec: Math.max(1, Math.round(usedSecRef.current / Math.max(1, questions.length))),
    });

    const nextReport = computeReport(
      questions,
      chapters,
      latestAnswers,
      nextSelf,
      usedSecRef.current
    );
    setReport(nextReport);

    await saveMockSession({
      id: sessionId,
      title,
      subjectId,
      questionIds: questions.map((item) => item.id),
      durationSec: totalSec,
      startedAt,
      submittedAt: new Date().toISOString(),
      answers: latestAnswers,
      flaggedIds: flaggedRef.current,
      selfScores: nextSelf,
      scoreObtained: nextReport.obtained,
      scoreTotal: nextReport.total,
      correctCount: nextReport.correctCount,
      status: 'submitted',
    });
  };

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          remainingRef.current = 0;
          void handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, handleSubmitExam]);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheetOpen]);

  const isUrgent = remainingSec <= 180;
  const answeredCount = useMemo(
    () => Object.values(answers).filter((v) => v.trim().length > 0).length,
    [answers]
  );

  if (submitted && report) {
    const pct = report.total > 0 ? Math.round((report.obtained / report.total) * 100) : 0;
    return (
      <div className="liquid-canvas min-h-dvh px-4 pb-10 pt-safe">
        <div className="mx-auto max-w-xl space-y-4 pt-3">
          <GlassCard variant="elevated" padding="lg" className="text-center">
            <Award className="mx-auto h-9 w-9 text-[var(--accent-primary)]" />
            <h2 className="mt-2 text-lg font-bold text-[var(--text-primary)]">模拟考试成绩报告</h2>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">{title}</p>

            <div className="mt-4 flex justify-center">
              <ProgressRing percent={pct} size={108} strokeWidth={9} label="得分率" />
            </div>

            {report.pendingCount > 0 && (
              <div className="badge-warn mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-medium">
                <HelpCircle className="h-3.5 w-3.5" />
                还有 {report.pendingCount} 道主观题待自评，完成后将实时计入总分
              </div>
            )}

            <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-black/[0.03] p-3 text-xs">
              <div>
                <div className="text-lg font-bold text-[var(--text-primary)] tabular-nums">
                  {report.obtained}/{report.total}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">卷面得分</div>
              </div>
              <div>
                <div className="text-lg font-bold text-emerald-600 tabular-nums">
                  {report.correctCount}/{questions.length}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">已判对题数</div>
              </div>
              <div>
                <div className="text-lg font-bold text-[var(--text-primary)] tabular-nums">
                  {formatClock(report.usedSec)}
                </div>
                <div className="text-[10.5px] text-[var(--text-muted)]">实际用时</div>
              </div>
            </div>
          </GlassCard>

          {/* 各章节得分率 */}
          <GlassCard padding="md">
            <h3 className="mb-2.5 text-sm font-semibold text-[var(--text-primary)]">章节掌握分布</h3>
            <div className="space-y-2.5">
              {report.chapterStats.map((st) => {
                const rate = Math.round((st.correct / st.total) * 100);
                return (
                  <div key={st.chapterTitle}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="truncate text-[var(--text-primary)]">{st.chapterTitle}</span>
                      <span className="shrink-0 font-semibold text-[var(--accent-primary)] tabular-nums">
                        {st.correct}/{st.total} ({rate}%)
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-400/20">
                      <div
                        className="h-full rounded-full bg-[var(--accent-teal)] transition-all"
                        style={{ width: `${rate}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* 逐题复盘与主观题自评 */}
          <GlassCard padding="md" className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              逐题复盘（客观错题已自动入错题本）
            </h3>
            {questions.map((q, idx) => {
              const ua = answers[q.id] ?? '';
              const isObj = isObjectiveQuestion(q);
              const judged = isObj ? checkAnswer(q, ua) : selfScores[q.id];
              return (
                <div key={q.id} className="rounded-xl border border-slate-400/20 p-3 text-xs">
                  <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      第 {idx + 1} 题 · {QUESTION_TYPE_LABELS[q.questionType]}（{q.score}分）
                    </span>
                    {judged === true && (
                      <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-600">
                        <CheckCircle2 className="h-3.5 w-3.5" /> 正确
                      </span>
                    )}
                    {judged === false && (
                      <span className="inline-flex items-center gap-0.5 font-semibold text-rose-500">
                        <XCircle className="h-3.5 w-3.5" /> 待复习
                      </span>
                    )}
                    {judged === undefined && (
                      <span className="badge-warn rounded-full px-2 py-0.5 text-[10px] font-medium">
                        待自评
                      </span>
                    )}
                  </div>
                  <MathContent text={q.stem} />
                  <div className="mt-1.5 text-[11px] text-[var(--text-secondary)]">
                    你的作答：<strong>{ua || '未作答'}</strong> ｜ 参考答案：
                    <strong className="text-[var(--accent-primary)]">{q.answer}</strong>
                  </div>

                  {!isObj && (
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        onClick={() => void handleJudgeSubjective(q, false)}
                        className={`flex flex-1 items-center justify-center gap-1 rounded-xl border py-1.5 text-[11px] font-semibold ${
                          selfScores[q.id] === false
                            ? 'border-rose-500 bg-rose-500 text-white'
                            : 'border-rose-500/35 bg-rose-500/10 text-rose-600 dark:text-rose-300'
                        }`}
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        有误 · 入错题本
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleJudgeSubjective(q, true)}
                        className={`flex flex-1 items-center justify-center gap-1 rounded-xl border py-1.5 text-[11px] font-semibold ${
                          selfScores[q.id] === true
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        做对了（+{q.score}分）
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </GlassCard>

          <button
            type="button"
            onClick={onClose}
            className="btn-liquid-primary w-full rounded-2xl py-3 text-sm font-semibold"
          >
            返回刷题大厅
          </button>
        </div>
      </div>
    );
  }

  if (!current) return null;

  const ua = answers[current.id] ?? '';
  const isFlagged = flagged.includes(current.id);
  const currentVersion = versions.find((v) => v.id === current.versionId);

  const toggleFlag = () => {
    setFlagged((prev) =>
      prev.includes(current.id) ? prev.filter((id) => id !== current.id) : [...prev, current.id]
    );
  };

  const selectOpt = (key: string) => {
    if (current.questionType === 'multiple_choice') {
      const s = new Set(ua.split('').filter(Boolean));
      if (s.has(key)) s.delete(key);
      else s.add(key);
      setAnswers((p) => ({ ...p, [current.id]: Array.from(s).sort().join('') }));
    } else {
      setAnswers((p) => ({ ...p, [current.id]: key }));
    }
  };

  return (
    <div className="liquid-canvas flex min-h-dvh flex-col">
      <header className="glass-surface pt-safe sticky top-0 z-30 flex items-center justify-between gap-2 px-3.5 py-2.5">
        <button
          type="button"
          onClick={() => setConfirmExitOpen(true)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)]"
          aria-label="退出模考"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold tabular-nums ${
            isUrgent ? 'badge-danger' : 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          {formatClock(remainingSec)}
        </div>

        <button
          type="button"
          onClick={() => setConfirmSubmitOpen(true)}
          className="btn-liquid-primary inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold"
        >
          <Send className="h-3 w-3" />
          交卷
        </button>
      </header>

      <main className="mx-auto w-full max-w-xl flex-1 space-y-3 px-4 pb-28 pt-4">
        <GlassCard variant="elevated" padding="md">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[var(--accent-primary)]">
                第 {index + 1} / {questions.length} 题 · {QUESTION_TYPE_LABELS[current.questionType]}（{current.score}分）
              </span>
              <VerificationBadge
                status={current.verificationStatus}
                sourceType={current.sourceType}
                sourceRef={current.sourceRef}
                sourceNote={current.sourceNote}
                version={currentVersion}
                updatedAt={current.updatedAt}
                compact
                onGoVersionCenter={onOpenVersionCenter}
              />
            </div>
            <button
              type="button"
              onClick={toggleFlag}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                isFlagged ? 'bg-amber-500/20 text-amber-600' : 'glass-subtle text-[var(--text-muted)]'
              }`}
            >
              <Flag className={`h-3 w-3 ${isFlagged ? 'fill-current' : ''}`} />
              {isFlagged ? '已标疑' : '标疑'}
            </button>
          </div>

          <MathContent text={current.stem} />

          {current.options && current.options.length > 0 && (
            <div className="mt-4 space-y-2">
              {current.options.map((opt) => {
                const selected =
                  current.questionType === 'multiple_choice'
                    ? ua.includes(opt.key)
                    : ua === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => selectOpt(opt.key)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-[13.5px] glass-press ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                        : 'glass-subtle border-transparent'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        selected
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-black/[0.06] text-[var(--text-secondary)]'
                      }`}
                    >
                      {opt.key}
                    </span>
                    <div className="min-w-0 flex-1">
                      <MathContent text={opt.text} inline />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {current.questionType === 'true_false' && (
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {['正确', '错误'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => selectOpt(opt)}
                  className={`rounded-xl border py-3 text-sm font-semibold ${
                    ua === opt
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                      : 'glass-subtle border-transparent'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {!isObjectiveQuestion(current) && (
            <textarea
              rows={4}
              value={ua}
              onChange={(e) => setAnswers((p) => ({ ...p, [current.id]: e.target.value }))}
              placeholder="在此输入你的作答步骤或关键结论（交卷后在成绩单中对照参考答案自评）..."
              className="glass-input mt-4 w-full rounded-xl p-3 text-xs"
            />
          )}
        </GlassCard>
      </main>

      <footer className="glass-dock pb-safe fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-xl rounded-t-2xl px-4 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="glass-subtle inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> 上一题
          </button>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="glass-subtle inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            <Grid className="h-3.5 w-3.5" /> 答题卡 ({answeredCount}/{questions.length})
          </button>
          <button
            type="button"
            disabled={index === questions.length - 1}
            onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
            className="btn-liquid-primary inline-flex items-center gap-1 rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-40"
          >
            下一题 <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>

      {sheetOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="模考答题卡"
            className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/35 backdrop-blur-sm"
            onClick={() => setSheetOpen(false)}
          >
            <div
              className="glass-elevated animate-modal-in w-full max-w-xl rounded-t-3xl p-5 pb-safe"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold">模考答题卡</h3>
                <button type="button" onClick={() => setSheetOpen(false)} aria-label="关闭答题卡">
                  <X className="h-4 w-4 text-[var(--text-muted)]" />
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {questions.map((q, idx) => {
                  const done = (answers[q.id] ?? '').trim().length > 0;
                  const fl = flagged.includes(q.id);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setIndex(idx);
                        setSheetOpen(false);
                      }}
                      className={`rounded-xl py-2 text-xs font-semibold ${
                        fl
                          ? 'badge-warn'
                          : done
                            ? 'bg-[var(--accent-primary)] text-white'
                            : 'glass-subtle text-[var(--text-secondary)]'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )}

      <ConfirmDialog
        open={confirmExitOpen}
        title="退出本次模拟考试？"
        description="退出后当前作答进度将不会被保存，确定要返回刷题大厅吗？"
        confirmText="确认退出"
        cancelText="继续作答"
        variant="danger"
        onConfirm={onClose}
        onCancel={() => setConfirmExitOpen(false)}
      />

      <ConfirmDialog
        open={confirmSubmitOpen}
        title="确认立即交卷？"
        description={`当前已作答 ${answeredCount} / ${questions.length} 题，剩余时间 ${formatClock(remainingSec)}。交卷后客观题将立即判分，主观题可在报告页自评。`}
        confirmText="立即交卷"
        cancelText="再检查一下"
        onConfirm={() => void handleSubmitExam()}
        onCancel={() => setConfirmSubmitOpen(false)}
      />
    </div>
  );
};
