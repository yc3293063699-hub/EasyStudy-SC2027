import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark as BookmarkIcon,
  CheckCircle2,
  Edit3,
  FileText,
  Grid,
  Save,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  Bookmark,
  Chapter,
  DataVersion,
  KnowledgePoint,
  QUESTION_TYPE_LABELS,
  Question,
  StudyRecord,
  VerificationStatus,
  WRONG_REASON_LABELS,
  WrongReason,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { MathContent } from '../common/MathContent';
import { VerificationBadge } from '../common/VerificationBadge';
import { checkAnswer, isObjectiveQuestion } from '../../utils/mastery';
import {
  recordAnswer,
  saveNote,
  toggleBookmark,
  updateQuestionVerification,
  updateWrongReason,
} from '../../db/repository';

interface QuizRunnerProps {
  title: string;
  mode: StudyRecord['mode'];
  questions: Question[];
  chapters: Chapter[];
  knowledgePoints: KnowledgePoint[];
  bookmarks: Bookmark[];
  versions: DataVersion[];
  onClose: () => void;
  onJumpKnowledge: (kpId: string) => void;
  onOpenVersionCenter: () => void;
}

/** 沉浸式做题引擎：支持练习/背题双模式、客观判分、主观自评、详尽解析、秒杀法与在线核验 */
export const QuizRunner: React.FC<QuizRunnerProps> = ({
  title,
  mode,
  questions,
  chapters,
  knowledgePoints,
  bookmarks,
  versions,
  onClose,
  onJumpKnowledge,
  onOpenVersionCenter,
}) => {
  const [index, setIndex] = useState(0);
  const [studyMode, setStudyMode] = useState<'practice' | 'recite'>('practice');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [correctMap, setCorrectMap] = useState<Record<string, boolean>>({});
  const [sheetOpen, setSheetOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [editStem, setEditStem] = useState('');
  const [editAnswer, setEditAnswer] = useState('');
  const [editAnalysis, setEditAnalysis] = useState('');
  const [editStatus, setEditStatus] = useState<VerificationStatus>('verified');
  const [reasonTag, setReasonTag] = useState<WrongReason>('concept_unclear');
  const [toast, setToast] = useState<string | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const current = questions[index];

  useEffect(() => {
    startTimeRef.current = Date.now();
    setNoteOpen(false);
    setReasonTag('concept_unclear');
  }, [index]);

  useEffect(() => {
    if (!sheetOpen && !verifyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSheetOpen(false);
        setVerifyOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheetOpen, verifyOpen]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const chapter = useMemo(
    () => chapters.find((c) => c.id === current?.chapterId),
    [chapters, current]
  );

  const version = useMemo(
    () => versions.find((v) => v.id === current?.versionId),
    [versions, current]
  );

  const matchedKps = useMemo(
    () =>
      current
        ? knowledgePoints.filter((kp) => current.knowledgePointIds.includes(kp.id))
        : [],
    [knowledgePoints, current]
  );

  if (!current) {
    return (
      <div className="p-6 text-center text-xs text-[var(--text-muted)]">
        未找到题目数据。
        <button type="button" onClick={onClose} className="ml-2 text-[var(--accent-primary)] underline">
          返回
        </button>
      </div>
    );
  }

  const isBookmarked = bookmarks.some(
    (b) => b.targetType === 'question' && b.targetId === current.id
  );
  const userAns = answers[current.id] ?? '';
  const isSubmitted = studyMode === 'recite' || Boolean(submitted[current.id]);
  const isObj = isObjectiveQuestion(current);
  const isRight = correctMap[current.id];

  const handleSelectOption = (key: string) => {
    if (submitted[current.id] && studyMode === 'practice') return;
    if (current.questionType === 'multiple_choice') {
      const chars = new Set(userAns.split('').filter(Boolean));
      if (chars.has(key)) chars.delete(key);
      else chars.add(key);
      setAnswers((prev) => ({
        ...prev,
        [current.id]: Array.from(chars).sort().join(''),
      }));
    } else {
      setAnswers((prev) => ({ ...prev, [current.id]: key }));
    }
  };

  const handleSubmitObjective = async () => {
    if (!userAns.trim()) {
      showToast('请先选择或输入答案');
      return;
    }
    const right = checkAnswer(current, userAns);
    const spent = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    setSubmitted((p) => ({ ...p, [current.id]: true }));
    setCorrectMap((p) => ({ ...p, [current.id]: right }));
    await recordAnswer({
      question: current,
      userAnswer: userAns,
      isCorrect: right,
      mode,
      timeSpentSec: spent,
    });
    if (!right) showToast('已自动收录至错题本');
  };

  const handleSelfJudge = async (right: boolean) => {
    const spent = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
    setSubmitted((p) => ({ ...p, [current.id]: true }));
    setCorrectMap((p) => ({ ...p, [current.id]: right }));
    await recordAnswer({
      question: current,
      userAnswer: userAns || (right ? '主观自评：会做' : '主观自评：不会/有误'),
      isCorrect: right,
      mode,
      timeSpentSec: spent,
    });
    showToast(right ? '已计入答对' : '已自动加入错题本');
  };

  const handleSaveNote = async () => {
    if (!noteText.trim()) return;
    await saveNote({
      targetType: 'question',
      targetId: current.id,
      subjectId: current.subjectId,
      title: `${current.year}年 · ${QUESTION_TYPE_LABELS[current.questionType]}笔记`,
      content: noteText.trim(),
    });
    setNoteText('');
    setNoteOpen(false);
    showToast('已保存题目笔记');
  };

  const handleOpenVerify = () => {
    setEditStem(current.stem);
    setEditAnswer(current.answer);
    setEditAnalysis(current.detailedAnalysis);
    setEditStatus(current.verificationStatus);
    setVerifyOpen(true);
  };

  const handleSaveVerify = async () => {
    await updateQuestionVerification(current.id, {
      stem: editStem.trim(),
      answer: editAnswer.trim(),
      detailedAnalysis: editAnalysis.trim(),
      verificationStatus: editStatus,
      isRealExam: editStatus === 'verified',
      sourceType: editStatus === 'verified' ? 'past_exam_original' : current.sourceType,
    });
    setVerifyOpen(false);
    showToast('题目内容与核验状态已更新');
  };

  const answeredCount = Object.keys(submitted).length;

  return (
    <div className="liquid-canvas flex min-h-dvh flex-col">
      {/* 顶部栏 */}
      <header className="glass-surface pt-safe sticky top-0 z-30 flex items-center justify-between gap-2 px-3.5 py-2.5">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-black/5"
          aria-label="退出刷题"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>

        <div className="min-w-0 flex-1 text-center">
          <div className="truncate text-xs font-semibold text-[var(--text-primary)]">{title}</div>
          <div className="text-[10.5px] text-[var(--text-muted)] tabular-nums">
            第 {index + 1} / {questions.length} 题 · 已作答 {answeredCount}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setStudyMode((m) => (m === 'practice' ? 'recite' : 'practice'))}
          className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold glass-press ${
            studyMode === 'recite'
              ? 'bg-[var(--accent-teal)] text-white'
              : 'glass-subtle text-[var(--text-secondary)]'
          }`}
        >
          {studyMode === 'recite' ? '背题' : '练习'}
        </button>
      </header>

      {/* 进度条 */}
      <div className="h-1 w-full bg-slate-400/20">
        <div
          className="h-full bg-[var(--accent-primary)] transition-all"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* 主体 */}
      <main className="mx-auto w-full max-w-xl flex-1 space-y-3.5 px-4 pb-28 pt-3.5">
        <GlassCard variant="elevated" padding="md">
          {/* 元信息标签 */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--accent-primary)]">
                {current.year}年
              </span>
              <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[10.5px] font-medium text-[var(--text-secondary)]">
                {QUESTION_TYPE_LABELS[current.questionType]} · {current.score}分
              </span>
              <VerificationBadge
                status={current.verificationStatus}
                sourceType={current.sourceType}
                sourceRef={current.sourceRef}
                sourceNote={current.sourceNote}
                version={version}
                updatedAt={current.updatedAt}
                compact
                onGoVersionCenter={onOpenVersionCenter}
              />
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={async () => {
                  const added = await toggleBookmark('question', current.id, current.subjectId);
                  showToast(added ? '已收藏此题' : '已取消收藏');
                }}
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                  isBookmarked ? 'text-amber-500' : 'text-[var(--text-muted)]'
                }`}
                aria-label="收藏题目"
              >
                <BookmarkIcon className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => setNoteOpen((v) => !v)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)]"
                aria-label="记录笔记"
              >
                <FileText className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleOpenVerify}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)]"
                aria-label="编辑核验"
                title="替换真题原文或核验答案"
              >
                <Edit3 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* 题干 */}
          <div className="text-[14.5px] leading-relaxed text-[var(--text-primary)]">
            <MathContent text={current.stem} />
          </div>

          {/* 选择题选项 */}
          {(current.options && current.options.length > 0) && (
            <div className="mt-4 space-y-2">
              {current.options.map((opt) => {
                const selected =
                  current.questionType === 'multiple_choice'
                    ? userAns.includes(opt.key)
                    : userAns === opt.key;
                const isCorrectOpt = current.answer.toUpperCase().includes(opt.key.toUpperCase());

                let styleCls = 'glass-subtle border-transparent text-[var(--text-primary)]';
                if (isSubmitted) {
                  if (isCorrectOpt) {
                    styleCls = 'border-emerald-500/60 bg-emerald-500/15 text-[var(--text-primary)]';
                  } else if (selected && !isCorrectOpt) {
                    styleCls = 'border-rose-500/60 bg-rose-500/15 text-[var(--text-primary)]';
                  }
                } else if (selected) {
                  styleCls =
                    'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectOption(opt.key)}
                    className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-[13.5px] transition-all glass-press ${styleCls}`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        selected || (isSubmitted && isCorrectOpt)
                          ? isSubmitted && !isCorrectOpt
                            ? 'bg-rose-500 text-white'
                            : isSubmitted && isCorrectOpt
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[var(--accent-primary)] text-white'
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

          {/* 判断题 */}
          {current.questionType === 'true_false' && (
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {['正确', '错误'].map((opt) => {
                const selected = userAns === opt;
                const isAnswer = current.answer === opt;
                let cls = 'glass-subtle border-transparent';
                if (isSubmitted) {
                  if (isAnswer) cls = 'border-emerald-500/60 bg-emerald-500/15';
                  else if (selected && !isAnswer) cls = 'border-rose-500/60 bg-rose-500/15';
                } else if (selected) {
                  cls = 'border-[var(--accent-primary)] bg-[var(--accent-soft)]';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(opt)}
                    className={`rounded-xl border py-3 text-sm font-semibold glass-press ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {/* 填空/主观题作答框 */}
          {!isObj && (
            <div className="mt-4">
              <textarea
                rows={3}
                value={userAns}
                onChange={(e) => setAnswers((p) => ({ ...p, [current.id]: e.target.value }))}
                placeholder="可选：在此草稿作答，再点击下方查看参考答案并自评..."
                className="glass-input w-full rounded-xl p-3 text-xs"
              />
            </div>
          )}

          {/* 提交 / 自评按钮 */}
          {studyMode === 'practice' && !submitted[current.id] && (
            <div className="mt-4">
              {isObj ? (
                <button
                  type="button"
                  onClick={() => void handleSubmitObjective()}
                  className="btn-liquid-primary w-full rounded-xl py-2.5 text-sm font-semibold"
                >
                  提交答案
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubmitted((p) => ({ ...p, [current.id]: true }))}
                  className="btn-liquid-primary w-full rounded-xl py-2.5 text-sm font-semibold"
                >
                  查看参考答案与解析
                </button>
              )}
            </div>
          )}

          {/* 主观题自评栏 */}
          {studyMode === 'practice' && !isObj && submitted[current.id] && correctMap[current.id] === undefined && (
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => void handleSelfJudge(false)}
                className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-rose-500/40 bg-rose-500/10 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300"
              >
                <XCircle className="h-4 w-4" />
                有误 · 入错题本
              </button>
              <button
                type="button"
                onClick={() => void handleSelfJudge(true)}
                className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-emerald-500/40 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4" />
                我做对了
              </button>
            </div>
          )}
        </GlassCard>

        {/* 快速笔记面板 */}
        {noteOpen && (
          <GlassCard variant="elevated" padding="md">
            <textarea
              rows={3}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="写下你的解题思路、易错点或公式笔记..."
              className="glass-input w-full rounded-xl p-2.5 text-xs"
            />
            <button
              type="button"
              onClick={() => void handleSaveNote()}
              className="btn-liquid-primary mt-2 inline-flex w-full items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold"
            >
              <Save className="h-3.5 w-3.5" />
              保存笔记
            </button>
          </GlassCard>
        )}

        {/* 答案解析区 */}
        {isSubmitted && (
          <div className="animate-view-in space-y-3">
            <GlassCard padding="md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isRight === true && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
                  {isRight === false && <XCircle className="h-5 w-5 text-rose-500" />}
                  <span className="text-sm font-bold text-[var(--text-primary)]">
                    参考答案：<span className="text-[var(--accent-primary)]">{current.answer}</span>
                  </span>
                </div>
                {studyMode === 'practice' && isRight !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                      isRight ? 'badge-verified' : 'badge-danger'
                    }`}
                  >
                    {isRight ? '回答正确' : '已入错题本'}
                  </span>
                )}
              </div>

              {/* 错因标记 */}
              {isRight === false && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 rounded-xl bg-rose-500/[0.07] p-2">
                  <span className="text-[10.5px] font-medium text-[var(--status-danger-fg)]">错因标记：</span>
                  {(Object.keys(WRONG_REASON_LABELS) as WrongReason[]).map((rk) => (
                    <button
                      key={rk}
                      type="button"
                      onClick={async () => {
                        setReasonTag(rk);
                        await updateWrongReason(current.id, rk);
                      }}
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        reasonTag === rk
                          ? 'bg-rose-500 text-white'
                          : 'bg-white/60 text-[var(--text-secondary)] dark:bg-black/25'
                      }`}
                    >
                      {WRONG_REASON_LABELS[rk]}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-3">
                <div className="mb-1 text-xs font-semibold text-[var(--text-secondary)]">详尽解析</div>
                <MathContent text={current.detailedAnalysis} />
              </div>

              {/* 考点标签与直达 */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-400/15 pt-2.5">
                {chapter && (
                  <span className="rounded-full bg-black/[0.04] px-2 py-0.5 text-[10px] text-[var(--text-muted)]">
                    {chapter.title}
                  </span>
                )}
                {current.examTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-primary)]"
                  >
                    #{tag}
                  </span>
                ))}
                {matchedKps.map((kp) => (
                  <button
                    key={kp.id}
                    type="button"
                    onClick={() => onJumpKnowledge(kp.id)}
                    className="rounded-full border border-teal-500/35 bg-teal-500/10 px-2 py-0.5 text-[10px] font-medium text-[var(--accent-teal)]"
                  >
                    考点精讲：{kp.code} {kp.title} →
                  </button>
                ))}
              </div>
            </GlassCard>

            {/* 快捷秒杀法卡 */}
            {current.quickMethod && (
              <GlassCard variant="fast" padding="md">
                <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[var(--accent-teal)]">
                  <Zap className="h-4 w-4" />
                  <span>快捷高效解题法</span>
                </div>
                <MathContent text={current.quickMethod} />
              </GlassCard>
            )}
          </div>
        )}
      </main>

      {/* 底部切题控制栏 */}
      <footer className="glass-dock pb-safe fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-xl rounded-t-2xl px-4 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            className="glass-subtle inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            上一题
          </button>

          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="glass-subtle inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            <Grid className="h-3.5 w-3.5" />
            答题卡
          </button>

          {index < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="btn-liquid-primary inline-flex items-center gap-1 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              下一题
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="btn-liquid-teal inline-flex items-center gap-1 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              完成退出
            </button>
          )}
        </div>
      </footer>

      {/* 答题卡抽屉 */}
      {sheetOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="答题卡"
            className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/35 backdrop-blur-sm"
            onClick={() => setSheetOpen(false)}
          >
            <div
              className="glass-elevated animate-modal-in w-full max-w-xl rounded-t-3xl p-5 pb-safe"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  答题卡（{answeredCount}/{questions.length}）
                </h3>
                <button type="button" onClick={() => setSheetOpen(false)} className="text-[var(--text-muted)]" aria-label="关闭答题卡">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {questions.map((q, idx) => {
                  const done = submitted[q.id];
                  const ok = correctMap[q.id];
                  const active = idx === index;
                  let cls = 'glass-subtle text-[var(--text-secondary)]';
                  if (done && ok === true) cls = 'badge-verified';
                  else if (done && ok === false) cls = 'badge-danger';
                  else if (active) cls = 'bg-[var(--accent-primary)] text-white';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setIndex(idx);
                        setSheetOpen(false);
                      }}
                      className={`rounded-xl py-2 text-xs font-semibold ${cls} ${
                        active ? 'ring-2 ring-[var(--accent-primary)]' : ''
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

      {/* 在线核验弹窗 */}
      {verifyOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="核验或替换题目原文"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-sm"
            onClick={() => setVerifyOpen(false)}
          >
            <div
              className="glass-elevated animate-modal-in max-h-[85vh] w-full max-w-md overflow-y-auto rounded-3xl p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--text-primary)]">核验/替换题目原文</h3>
                <button type="button" onClick={() => setVerifyOpen(false)} aria-label="关闭弹窗">
                  <X className="h-4 w-4 text-[var(--text-muted)]" />
                </button>
              </div>
              <div className="space-y-3 text-xs">
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as VerificationStatus)}
                  className="glass-input w-full rounded-xl px-3 py-2"
                >
                  <option value="pending_update">待更新·示例数据</option>
                  <option value="pending_verification">待核验</option>
                  <option value="verified">已核验真题原文</option>
                </select>
                <textarea
                  rows={3}
                  value={editStem}
                  onChange={(e) => setEditStem(e.target.value)}
                  placeholder="题干"
                  className="glass-input w-full rounded-xl p-2.5"
                />
                <input
                  value={editAnswer}
                  onChange={(e) => setEditAnswer(e.target.value)}
                  placeholder="答案"
                  className="glass-input w-full rounded-xl px-3 py-2"
                />
                <textarea
                  rows={4}
                  value={editAnalysis}
                  onChange={(e) => setEditAnalysis(e.target.value)}
                  placeholder="详细解析"
                  className="glass-input w-full rounded-xl p-2.5"
                />
                <button
                  type="button"
                  onClick={() => void handleSaveVerify()}
                  className="btn-liquid-primary w-full rounded-xl py-2.5 font-semibold"
                >
                  保存核验结果
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {toast && (
        <div className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-slate-900/88 px-4 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-md">
          {toast}
        </div>
      )}
    </div>
  );
};
