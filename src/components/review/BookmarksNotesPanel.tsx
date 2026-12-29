import React, { useState } from 'react';
import {
  Bookmark as BookmarkIcon,
  Download,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import {
  Bookmark,
  KnowledgePoint,
  Note,
  QUESTION_TYPE_LABELS,
  Question,
  Subject,
  SubjectId,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { MathContent } from '../common/MathContent';
import { deleteNote, saveNote, toggleBookmark } from '../../db/repository';
import { downloadTextFile } from '../../utils/csv';

interface BookmarksNotesPanelProps {
  subjects: Subject[];
  questions: Question[];
  knowledgePoints: KnowledgePoint[];
  bookmarks: Bookmark[];
  notes: Note[];
  onPracticeSingle: (qId: string, title: string) => void;
  onJumpKnowledge: (kpId: string) => void;
}

/** 收藏夹与个人笔记（支持公式预览、新建编辑与导出 Markdown） */
export const BookmarksNotesPanel: React.FC<BookmarksNotesPanelProps> = ({
  subjects,
  questions,
  knowledgePoints,
  bookmarks,
  notes,
  onPracticeSingle,
  onJumpKnowledge,
}) => {
  const [innerTab, setInnerTab] = useState<'bookmarks' | 'notes'>('bookmarks');
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [subjectId, setSubjectId] = useState<SubjectId>('math');

  const handleExportNotes = () => {
    const md = notes
      .map(
        (n) =>
          `## ${n.title}\n- 科目：${subjects.find((s) => s.id === n.subjectId)?.name ?? n.subjectId}\n- 更新时间：${new Date(n.updatedAt).toLocaleString('zh-CN')}\n\n${n.content}\n`
      )
      .join('\n---\n\n');
    downloadTextFile('川升工科-复习笔记.md', `# 2027四川专升本工科复习笔记\n\n${md}`, 'text/markdown;charset=utf-8');
  };

  const handleCreateNote = async () => {
    if (!title.trim() || !content.trim()) return;
    await saveNote({
      targetType: 'general',
      subjectId,
      title: title.trim(),
      content: content.trim(),
    });
    setTitle('');
    setContent('');
    setShowNew(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setInnerTab('bookmarks')}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              innerTab === 'bookmarks'
                ? 'bg-[var(--accent-primary)] text-white'
                : 'glass-subtle text-[var(--text-secondary)]'
            }`}
          >
            收藏 ({bookmarks.length})
          </button>
          <button
            type="button"
            onClick={() => setInnerTab('notes')}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              innerTab === 'notes'
                ? 'bg-[var(--accent-primary)] text-white'
                : 'glass-subtle text-[var(--text-secondary)]'
            }`}
          >
            笔记 ({notes.length})
          </button>
        </div>

        {innerTab === 'notes' && (
          <div className="flex gap-1.5">
            {notes.length > 0 && (
              <button
                type="button"
                onClick={handleExportNotes}
                className="glass-subtle inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
              >
                <Download className="h-3 w-3" /> 导出MD
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowNew((v) => !v)}
              className="btn-liquid-primary inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            >
              <Plus className="h-3 w-3" /> 新建
            </button>
          </div>
        )}
      </div>

      {/* 收藏列表 */}
      {innerTab === 'bookmarks' && (
        <div className="space-y-2.5">
          {bookmarks.length === 0 ? (
            <GlassCard padding="lg" className="text-center text-xs text-[var(--text-muted)]">
              还没有收藏内容。在考纲精讲或刷题时点击右上角书签即可收藏。
            </GlassCard>
          ) : (
            bookmarks.map((bm) => {
              if (bm.targetType === 'knowledge') {
                const kp = knowledgePoints.find((k) => k.id === bm.targetId);
                if (!kp) return null;
                return (
                  <GlassCard key={bm.id} padding="md" className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpKnowledge(kp.id)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <span className="text-[10px] font-semibold text-[var(--accent-teal)]">
                        考点精讲 · {kp.code}
                      </span>
                      <div className="mt-0.5 text-[13px] font-semibold text-[var(--text-primary)]">
                        {kp.title}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => void toggleBookmark('knowledge', kp.id, kp.subjectId)}
                      className="text-amber-500"
                      aria-label="取消收藏"
                    >
                      <BookmarkIcon className="h-4 w-4 fill-current" />
                    </button>
                  </GlassCard>
                );
              }
              const q = questions.find((item) => item.id === bm.targetId);
              if (!q) return null;
              return (
                <GlassCard key={bm.id} padding="md" className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onPracticeSingle(q.id, '收藏题重练')}
                    className="min-w-0 flex-1 text-left"
                  >
                    <span className="text-[10px] font-semibold text-[var(--accent-primary)]">
                      试题 · {q.year}年 · {QUESTION_TYPE_LABELS[q.questionType]}
                    </span>
                    <div className="mt-0.5 line-clamp-2 text-[12.5px] text-[var(--text-primary)]">
                      <MathContent text={q.stem} />
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleBookmark('question', q.id, q.subjectId)}
                    className="text-amber-500"
                    aria-label="取消收藏"
                  >
                    <BookmarkIcon className="h-4 w-4 fill-current" />
                  </button>
                </GlassCard>
              );
            })
          )}
        </div>
      )}

      {/* 笔记区 */}
      {innerTab === 'notes' && (
        <div className="space-y-2.5">
          {showNew && (
            <GlassCard variant="elevated" padding="md" className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">新建复习笔记（支持 $LaTeX$）</span>
                <button type="button" onClick={() => setShowNew(false)}>
                  <X className="h-4 w-4 text-[var(--text-muted)]" />
                </button>
              </div>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                className="glass-input w-full rounded-xl px-3 py-1.5 text-xs"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="笔记标题，如：泰勒三阶速展备忘"
                className="glass-input w-full rounded-xl px-3 py-1.5 text-xs"
              />
              <textarea
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="笔记正文（可使用 $\sin x = x - \frac{x^3}{6}$）"
                className="glass-input w-full rounded-xl p-2.5 text-xs"
              />
              <button
                type="button"
                onClick={() => void handleCreateNote()}
                className="btn-liquid-primary inline-flex w-full items-center justify-center gap-1 rounded-xl py-2 text-xs font-semibold"
              >
                <Save className="h-3.5 w-3.5" /> 保存笔记
              </button>
            </GlassCard>
          )}

          {notes.length === 0 ? (
            <GlassCard padding="lg" className="text-center text-xs text-[var(--text-muted)]">
              暂无学习笔记，点击右上角「新建」或在考点/试题中随时记录。
            </GlassCard>
          ) : (
            notes.map((n) => (
              <GlassCard key={n.id} padding="md" className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[13px] font-semibold text-[var(--text-primary)]">{n.title}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {subjects.find((s) => s.id === n.subjectId)?.name} ·{' '}
                      {new Date(n.updatedAt).toLocaleString('zh-CN')}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void deleteNote(n.id)}
                    className="text-[var(--text-muted)] hover:text-rose-500"
                    aria-label="删除笔记"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="rounded-xl bg-black/[0.025] p-2.5">
                  <MathContent text={n.content} />
                </div>
              </GlassCard>
            ))
          )}
        </div>
      )}
    </div>
  );
};
