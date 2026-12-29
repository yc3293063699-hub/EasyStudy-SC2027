import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark as BookmarkIcon,
  CheckCircle2,
  Edit3,
  FileText,
  PenTool,
  Save,
  Star,
  X,
  Zap,
} from 'lucide-react';
import {
  Chapter,
  DataVersion,
  KnowledgePoint,
  MasteryState,
  Question,
  StudyRecord,
  VerificationStatus,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { MathContent } from '../common/MathContent';
import { VerificationBadge } from '../common/VerificationBadge';
import {
  saveNote,
  toggleBookmark,
  updateKnowledgeMastery,
  updateKnowledgeVerification,
} from '../../db/repository';
import { computeKnowledgeMastery } from '../../utils/mastery';

interface KnowledgeDetailProps {
  kp: KnowledgePoint;
  chapter?: Chapter;
  version?: DataVersion;
  relatedQuestions: Question[];
  studyRecords: StudyRecord[];
  isBookmarked: boolean;
  onBack: () => void;
  onPracticeRelated: () => void;
  onOpenVersionCenter: () => void;
}

/** 知识点精讲页：官方考纲核验槽位 + 核心讲解 + 快捷高效秒杀法 + 易错警示 + 笔记/收藏 */
export const KnowledgeDetail: React.FC<KnowledgeDetailProps> = ({
  kp,
  chapter,
  version,
  relatedQuestions,
  studyRecords,
  isBookmarked,
  onBack,
  onPracticeRelated,
  onOpenVersionCenter,
}) => {
  const masteryInfo = computeKnowledgeMastery(kp, studyRecords);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [verifyOpen, setVerifyOpen] = useState(false);
  const [editClause, setEditClause] = useState(kp.officialClause);
  const [editSourceRef, setEditSourceRef] = useState(kp.sourceRef);
  const [editStatus, setEditStatus] = useState<VerificationStatus>(kp.verificationStatus);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!verifyOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVerifyOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [verifyOpen]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleSetMastery = async (state: MasteryState) => {
    await updateKnowledgeMastery(kp.id, state);
    showToast(
      state === 'mastered' ? '已标记为「已掌握」' : state === 'learning' ? '已标记为「巩固中」' : '已重置为「未学习」'
    );
  };

  const handleBookmark = async () => {
    const added = await toggleBookmark('knowledge', kp.id, kp.subjectId);
    showToast(added ? '已加入收藏夹' : '已取消收藏');
  };

  const handleSaveNote = async () => {
    if (!noteContent.trim()) return;
    await saveNote({
      targetType: 'knowledge',
      targetId: kp.id,
      subjectId: kp.subjectId,
      title: `${kp.code} ${kp.title}`,
      content: noteContent.trim(),
    });
    setNoteContent('');
    setNoteOpen(false);
    showToast('笔记已保存至「复习中心」');
  };

  const handleSaveVerify = async () => {
    await updateKnowledgeVerification(kp.id, {
      officialClause: editClause.trim(),
      sourceRef: editSourceRef.trim(),
      verificationStatus: editStatus,
      sourceType: editStatus === 'verified' ? 'official_syllabus' : kp.sourceType,
    });
    setVerifyOpen(false);
    showToast('考纲条款核验信息已更新');
  };

  return (
    <div className="animate-view-in space-y-3.5 px-4 pb-8 pt-2">
      {/* 顶部返回与操作条 */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="glass-subtle inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] glass-press"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          返回目录
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => void handleBookmark()}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full glass-press ${
              isBookmarked ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300' : 'glass-subtle text-[var(--text-secondary)]'
            }`}
            aria-label="收藏知识点"
            title="收藏知识点"
          >
            <BookmarkIcon className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => setNoteOpen((v) => !v)}
            className="glass-subtle inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] glass-press"
            aria-label="记笔记"
            title="记录学习笔记"
          >
            <FileText className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setEditClause(kp.officialClause);
              setEditSourceRef(kp.sourceRef);
              setEditStatus(kp.verificationStatus);
              setVerifyOpen(true);
            }}
            className="glass-subtle inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] glass-press"
          >
            <Edit3 className="h-3 w-3" />
            核验原文
          </button>
        </div>
      </div>

      {/* 标题卡片 */}
      <GlassCard variant="elevated" padding="md">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10.5px] font-bold text-[var(--accent-primary)]">
            {kp.code}
          </span>
          <span className="rounded-full bg-black/[0.05] px-2 py-0.5 text-[10.5px] font-medium text-[var(--text-secondary)]">
            要求：{kp.requirementLevel}
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10.5px] font-medium text-amber-700 dark:text-amber-300">
            {Array.from({ length: kp.examFrequency }).map((_, idx) => (
              <Star key={idx} className="h-2.5 w-2.5 fill-current" />
            ))}
          </span>
          <VerificationBadge
            status={kp.verificationStatus}
            sourceType={kp.sourceType}
            sourceRef={kp.sourceRef}
            version={version}
            updatedAt={kp.updatedAt}
            onGoVersionCenter={onOpenVersionCenter}
          />
        </div>

        <h1 className="mt-2.5 text-lg font-bold leading-snug text-[var(--text-primary)]">
          {kp.title}
        </h1>
        {chapter && (
          <p className="mt-1 text-[11.5px] text-[var(--text-muted)]">
            {chapter.title}
            {masteryInfo.attempts > 0
              ? ` · 已作答 ${masteryInfo.attempts} 次（正确率 ${Math.round((masteryInfo.correct / masteryInfo.attempts) * 100)}%）`
              : ''}
          </p>
        )}

        {/* 考纲原文槽位 */}
        <div
          className={`mt-3 rounded-xl border p-2.5 text-[11.5px] leading-relaxed ${
            kp.verificationStatus === 'verified'
              ? 'border-emerald-500/30 bg-emerald-500/[0.08] text-[var(--text-primary)]'
              : 'border-amber-500/30 bg-amber-500/[0.08] text-[var(--text-primary)]'
          }`}
        >
          <div className="mb-0.5 text-[10.5px] font-semibold text-[var(--text-secondary)]">
            2027 考纲原文要求条款
          </div>
          <p>{kp.officialClause}</p>
        </div>

        {/* 掌握状态切换 */}
        <div className="mt-3 flex gap-1.5">
          {(
            [
              { id: 'unlearned', label: '未学习' },
              { id: 'learning', label: '巩固中' },
              { id: 'mastered', label: '已掌握' },
            ] as { id: MasteryState; label: string }[]
          ).map((s) => {
            const active = kp.masteryState === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => void handleSetMastery(s.id)}
                className={`flex flex-1 items-center justify-center gap-1 rounded-xl py-1.5 text-[11.5px] font-medium transition-all glass-press ${
                  active
                    ? s.id === 'mastered'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-[var(--accent-primary)] text-white shadow-sm'
                    : 'glass-subtle text-[var(--text-secondary)]'
                }`}
              >
                {active && s.id === 'mastered' && <CheckCircle2 className="h-3.5 w-3.5" />}
                {s.label}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* 快速写笔记面板 */}
      {noteOpen && (
        <GlassCard variant="elevated" padding="md">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-primary)]">添加考点笔记（支持 $LaTeX$）</span>
            <button type="button" onClick={() => setNoteOpen(false)} className="text-[var(--text-muted)]">
              <X className="h-4 w-4" />
            </button>
          </div>
          <textarea
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            rows={3}
            placeholder="记录你的理解、易错公式或口诀..."
            className="glass-input w-full rounded-xl p-2.5 text-xs"
          />
          <button
            type="button"
            onClick={() => void handleSaveNote()}
            className="btn-liquid-primary mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium"
          >
            <Save className="h-3.5 w-3.5" />
            保存笔记
          </button>
        </GlassCard>
      )}

      {/* 核心讲解 */}
      <GlassCard padding="md">
        <h2 className="mb-2 text-sm font-semibold text-[var(--text-primary)]">核心考点精讲</h2>
        <MathContent text={kp.detailedExplanation} />
      </GlassCard>

      {/* 快捷高效方法 / 秒杀法 */}
      {kp.fastMethods.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-1.5 px-0.5">
            <Zap className="h-4 w-4 text-[var(--accent-teal)]" />
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">快捷高效方法 · 秒杀提速</h2>
          </div>
          {kp.fastMethods.map((method, idx) => (
            <GlassCard key={idx} variant="fast" padding="md">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[var(--accent-teal)] px-2 py-0.5 text-[10px] font-bold text-white">
                  方法 {idx + 1}
                </span>
                <h3 className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {method.title}
                </h3>
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-[var(--accent-teal)]">
                适用场景：<MathContent text={method.trigger} inline />
              </p>
              <div className="mt-2">
                <MathContent text={method.steps} />
              </div>
              {method.example && (
                <div className="mt-2.5 rounded-xl bg-white/55 px-3 py-2 text-xs dark:bg-black/25">
                  <span className="font-semibold text-[var(--accent-primary)]">速解示例：</span>
                  <MathContent text={method.example} inline />
                </div>
              )}
            </GlassCard>
          ))}
        </section>
      )}

      {/* 易错警示 */}
      {kp.commonTraps.length > 0 && (
        <GlassCard padding="md" className="border-amber-500/25">
          <div className="mb-2 flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4 text-[var(--status-warn-fg)]" />
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">易错避坑警示</h2>
          </div>
          <ul className="space-y-1.5 pl-4 text-[12.5px] leading-relaxed text-[var(--text-secondary)] list-disc">
            {kp.commonTraps.map((trap, i) => (
              <li key={i}>
                <MathContent text={trap} inline />
              </li>
            ))}
          </ul>
        </GlassCard>
      )}

      {/* 关联试题直练按钮 */}
      <GlassCard variant="elevated" padding="md">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[13px] font-semibold text-[var(--text-primary)]">
              关联练习题（{relatedQuestions.length} 道）
            </div>
            <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
              含可替换示例题，作答自动计入本考点掌握度
            </div>
          </div>
          <button
            type="button"
            disabled={relatedQuestions.length === 0}
            onClick={onPracticeRelated}
            className="btn-liquid-primary inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
          >
            <PenTool className="h-3.5 w-3.5" />
            立即刷题
          </button>
        </div>
      </GlassCard>

      {/* 在线核验弹窗 */}
      {verifyOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="核验并替换考纲原文"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-sm"
            onClick={() => setVerifyOpen(false)}
          >
            <div
              className="glass-elevated animate-modal-in w-full max-w-md rounded-3xl p-5"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">核验并替换考纲原文</h3>
              <button type="button" onClick={() => setVerifyOpen(false)} className="text-[var(--text-muted)]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-medium text-[var(--text-secondary)]">核验状态</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as VerificationStatus)}
                  className="glass-input w-full rounded-xl px-3 py-2 text-xs"
                >
                  <option value="pending_verification">待核验（框架参照）</option>
                  <option value="verified">已核验2027官方原文</option>
                  <option value="pending_update">待更新</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-medium text-[var(--text-secondary)]">考纲原文条款</label>
                <textarea
                  value={editClause}
                  onChange={(e) => setEditClause(e.target.value)}
                  rows={3}
                  className="glass-input w-full rounded-xl p-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block font-medium text-[var(--text-secondary)]">文件来源 / 文号说明</label>
                <input
                  value={editSourceRef}
                  onChange={(e) => setEditSourceRef(e.target.value)}
                  className="glass-input w-full rounded-xl px-3 py-2 text-xs"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setVerifyOpen(false)}
                  className="glass-subtle flex-1 rounded-xl py-2 font-medium text-[var(--text-secondary)]"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={() => void handleSaveVerify()}
                  className="btn-liquid-primary flex-1 rounded-xl py-2 font-semibold"
                >
                  保存核验结果
                </button>
              </div>
            </div>
          </div>
        </div>,
          document.body
        )}

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900/85 px-4 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md">
          {toast}
        </div>
      )}
    </div>
  );
};
