import React, { useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
} from 'lucide-react';
import { PlanTask, StudyPlan, Subject, SubjectId } from '../../types';
import { GlassCard } from '../common/GlassCard';
import { addPlanTask, deletePlanTask, togglePlanTask, updateStudyPlan } from '../../db/repository';

interface StudyPlanPanelProps {
  subjects: Subject[];
  plan?: StudyPlan;
  tasks: PlanTask[];
}

/** 复习计划：四阶段路线、考期与每日目标自定义、任务增删改查打卡 */
export const StudyPlanPanel: React.FC<StudyPlanPanelProps> = ({ subjects, plan, tasks }) => {
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState<SubjectId | 'all'>('math');
  const [newPhase, setNewPhase] = useState('phase-1');
  const [editingGoal, setEditingGoal] = useState(false);
  const [examDate, setExamDate] = useState(plan?.targetExamDate || '2027-04-17');
  const [dailyGoal, setDailyGoal] = useState(plan?.dailyQuestionGoal || 30);

  const handleAdd = async () => {
    if (!newTitle.trim()) return;
    await addPlanTask({
      phaseId: newPhase,
      subjectId: newSubject,
      date: new Date().toISOString().slice(0, 10),
      title: newTitle.trim(),
    });
    setNewTitle('');
  };

  const handleSaveGoal = async () => {
    await updateStudyPlan({
      targetExamDate: examDate,
      dailyQuestionGoal: Math.max(5, Math.min(200, Number(dailyGoal) || 30)),
    });
    setEditingGoal(false);
  };

  return (
    <div className="space-y-3.5">
      {/* 目标设置 */}
      <GlassCard variant="elevated" padding="md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
            <CalendarDays className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>备考目标参数</span>
          </div>
          <button
            type="button"
            onClick={() => setEditingGoal((v) => !v)}
            className="text-xs font-medium text-[var(--accent-primary)]"
          >
            {editingGoal ? '收起' : '调整目标'}
          </button>
        </div>
        {!editingGoal ? (
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-black/[0.03] px-3 py-2">
              <div className="text-[10.5px] text-[var(--text-muted)]">预计考试日期</div>
              <div className="font-semibold text-[var(--text-primary)]">{plan?.targetExamDate || '2027-04-17'}</div>
            </div>
            <div className="rounded-xl bg-black/[0.03] px-3 py-2">
              <div className="text-[10.5px] text-[var(--text-muted)]">每日刷题目标</div>
              <div className="font-semibold text-[var(--text-primary)]">{plan?.dailyQuestionGoal || 30} 题 / 天</div>
            </div>
          </div>
        ) : (
          <div className="mt-2.5 space-y-2 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-[10.5px] text-[var(--text-muted)]">考试日期</label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[10.5px] text-[var(--text-muted)]">每日目标题数</label>
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={dailyGoal}
                  onChange={(e) => setDailyGoal(Number(e.target.value))}
                  className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => void handleSaveGoal()}
              className="btn-liquid-primary w-full rounded-xl py-2 font-semibold"
            >
              保存目标设置
            </button>
          </div>
        )}
      </GlassCard>

      {/* 快速新增任务 */}
      <GlassCard padding="sm" className="space-y-2">
        <div className="flex gap-2">
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="新增复习任务，如：刷完极限章节 10 题..."
            className="glass-input flex-1 rounded-xl px-3 py-1.5 text-xs"
          />
          <button
            type="button"
            onClick={() => void handleAdd()}
            className="btn-liquid-primary inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold"
          >
            <Plus className="h-3.5 w-3.5" /> 添加
          </button>
        </div>
        <div className="flex gap-2">
          <select
            value={newPhase}
            onChange={(e) => setNewPhase(e.target.value)}
            className="glass-input flex-1 rounded-xl px-2.5 py-1 text-[11px]"
          >
            {(plan?.phases ?? []).map((ph) => (
              <option key={ph.id} value={ph.id}>
                {ph.name}
              </option>
            ))}
          </select>
          <select
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value as SubjectId | 'all')}
            className="glass-input rounded-xl px-2.5 py-1 text-[11px]"
          >
            <option value="all">通用</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortName}
              </option>
            ))}
          </select>
        </div>
      </GlassCard>

      {/* 四阶段计划列表 */}
      <div className="space-y-3">
        {(plan?.phases ?? []).map((phase) => {
          const phTasks = tasks.filter((t) => t.phaseId === phase.id);
          const doneCount = phTasks.filter((t) => t.completed).length;
          return (
            <GlassCard key={phase.id} padding="md">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-[var(--text-primary)]">{phase.name}</div>
                  <div className="text-[10.5px] font-medium text-[var(--accent-teal)]">{phase.dateRange}</div>
                </div>
                <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-primary)]">
                  {doneCount}/{phTasks.length}
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">{phase.goal}</p>

              {phTasks.length > 0 && (
                <div className="mt-2.5 divide-y divide-slate-400/15 border-t border-slate-400/15">
                  {phTasks.map((t) => (
                    <div key={t.id} className="flex items-start justify-between gap-2 py-2">
                      <button
                        type="button"
                        onClick={() => void togglePlanTask(t.id, !t.completed)}
                        className="flex min-w-0 flex-1 items-start gap-2 text-left"
                      >
                        {t.completed ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                        )}
                        <div className="min-w-0">
                          <div
                            className={`text-xs font-medium ${
                              t.completed ? 'line-through text-[var(--text-muted)]' : 'text-[var(--text-primary)]'
                            }`}
                          >
                            {t.title}
                          </div>
                          {t.description && (
                            <div className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">{t.description}</div>
                          )}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => void deletePlanTask(t.id)}
                        className="mt-0.5 text-[var(--text-muted)] hover:text-rose-500"
                        aria-label="删除任务"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
