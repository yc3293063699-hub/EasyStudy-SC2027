import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock,
  FileSpreadsheet,
  Shuffle,
  ShieldAlert,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import {
  DataVersion,
  KnowledgePoint,
  PlanTask,
  Question,
  StudyPlan,
  StudyRecord,
  Subject,
  SubjectId,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { ProgressRing } from '../common/ProgressRing';
import { aggregateMastery, daysUntil } from '../../utils/mastery';
import { togglePlanTask } from '../../db/repository';

interface HomeViewProps {
  subjects: Subject[];
  knowledgePoints: KnowledgePoint[];
  questions: Question[];
  studyRecords: StudyRecord[];
  versions: DataVersion[];
  plan?: StudyPlan;
  tasks: PlanTask[];
  dueWrongCount: number;
  onSelectSubjectSyllabus: (subjectId: SubjectId) => void;
  onStartQuickMode: (mode: 'chapter' | 'real_exam' | 'mock' | 'random') => void;
  onOpenVersionCenter: () => void;
  onOpenReviewPlan: () => void;
  onOpenWrongBook: () => void;
}

/** 首页仪表盘：2027倒计时、数据核验提醒、三科掌握度、今日打卡与快捷练题 */
export const HomeView: React.FC<HomeViewProps> = ({
  subjects,
  knowledgePoints,
  questions,
  studyRecords,
  versions,
  plan,
  tasks,
  dueWrongCount,
  onSelectSubjectSyllabus,
  onStartQuickMode,
  onOpenVersionCenter,
  onOpenReviewPlan,
  onOpenWrongBook,
}) => {
  const daysLeft = daysUntil(plan?.targetExamDate || '2027-04-17');

  const todayKey = new Date().toISOString().slice(0, 10);
  const todayAnswered = useMemo(
    () => studyRecords.filter((r) => r.answeredAt.slice(0, 10) === todayKey).length,
    [studyRecords, todayKey]
  );
  const dailyGoal = plan?.dailyQuestionGoal ?? 30;
  const dailyPct = Math.min(100, Math.round((todayAnswered / Math.max(1, dailyGoal)) * 100));

  const sampleQuestionCount = useMemo(
    () => questions.filter((q) => q.verificationStatus !== 'verified').length,
    [questions]
  );
  const pendingKpCount = useMemo(
    () => knowledgePoints.filter((k) => k.verificationStatus !== 'verified').length,
    [knowledgePoints]
  );

  const activeSylVer = versions.find((v) => v.target === 'syllabus' && v.isActive);
  const activeQVer = versions.find((v) => v.target === 'question_bank' && v.isActive);

  const todayTasks = useMemo(
    () => tasks.slice(0, 5),
    [tasks]
  );

  return (
    <div className="animate-view-in space-y-4 px-4 pb-6 pt-3">
      {/* 2027考期倒计时主视觉卡 */}
      <GlassCard variant="elevated" padding="lg" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-40 blur-2xl"
          style={{ background: 'linear-gradient(135deg, #0E65B8, #0F8A88)' }}
        />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-primary)]">
              <Sparkles className="h-3 w-3" />
              <span>2027 四川省专升本 · 工科类</span>
            </div>
            <div className="mt-2.5 flex items-baseline gap-1.5">
              <span className="text-xs text-[var(--text-secondary)]">距预计考试</span>
              <span className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums">
                {daysLeft}
              </span>
              <span className="text-sm font-medium text-[var(--text-secondary)]">天</span>
            </div>
            <p className="mt-1 text-[11px] text-[var(--text-muted)]">
              {plan?.targetExamDate || '2027-04-17'}（{plan?.targetDateNote || '预计日期·以官方通知为准'}）
            </p>
          </div>
          <div className="shrink-0">
            <ProgressRing percent={dailyPct} size={64} strokeWidth={6} label="今日" />
          </div>
        </div>

        <div className="relative mt-4 flex items-center justify-between rounded-xl bg-black/[0.03] px-3 py-2 text-xs">
          <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
            <Target className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>
              今日已刷 <strong className="text-[var(--text-primary)]">{todayAnswered}</strong> / {dailyGoal} 题
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenWrongBook}
            className="font-medium text-[var(--accent-primary)] hover:underline"
          >
            {dueWrongCount > 0 ? `待复习错题 ${dueWrongCount} 道 →` : '错题本已清空'}
          </button>
        </div>
      </GlassCard>

      {/* 数据真实性与版本待核验醒目提醒条 */}
      {(sampleQuestionCount > 0 || pendingKpCount > 0) && (
        <GlassCard
          variant="subtle"
          interactive
          padding="sm"
          onClick={onOpenVersionCenter}
          className="border-amber-500/35 bg-amber-500/[0.09]"
        >
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-warn-fg)]" />
            <div className="min-w-0 flex-1 text-[11.5px] leading-relaxed">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[var(--status-warn-fg)]">
                  待更新 / 待核验提示
                </span>
                <span className="inline-flex items-center gap-0.5 font-medium text-[var(--status-warn-fg)]">
                  管理版本
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
              <p className="mt-0.5 text-[var(--text-secondary)]">
                考纲 <strong>{pendingKpCount}</strong> 条待2027官方文件原文核验（{activeSylVer?.versionTag ?? 'v0.1'}）；
                题库 <strong>{sampleQuestionCount}</strong> 道为可替换示例数据（{activeQVer?.versionTag ?? 'v0.1'}），非历年真题原文。
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* 四大快捷练题入口 */}
      <section>
        <div className="mb-2 flex items-center justify-between px-0.5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">快速开练</h2>
          <span className="text-[11px] text-[var(--text-muted)]">全站支持公式与秒杀法</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <GlassCard
            interactive
            padding="sm"
            onClick={() => onStartQuickMode('chapter')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-300">
              <BookOpen className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[var(--text-primary)]">章节练习</div>
              <div className="truncate text-[10.5px] text-[var(--text-muted)]">按考纲模块突破</div>
            </div>
          </GlassCard>

          <GlassCard
            interactive
            padding="sm"
            onClick={() => onStartQuickMode('real_exam')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-300">
              <CalendarClock className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[var(--text-primary)]">十年真题</div>
              <div className="truncate text-[10.5px] text-[var(--text-muted)]">2017–2026槽位</div>
            </div>
          </GlassCard>

          <GlassCard
            interactive
            padding="sm"
            onClick={() => onStartQuickMode('mock')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-300">
              <FileSpreadsheet className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[var(--text-primary)]">全真模考</div>
              <div className="truncate text-[10.5px] text-[var(--text-muted)]">限时答题与评分</div>
            </div>
          </GlassCard>

          <GlassCard
            interactive
            padding="sm"
            onClick={() => onStartQuickMode('random')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
              <Shuffle className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[var(--text-primary)]">随机刷题</div>
              <div className="truncate text-[10.5px] text-[var(--text-muted)]">自由组合题量</div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 三科掌握度总览 */}
      <section>
        <div className="mb-2 flex items-center justify-between px-0.5">
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">统考三科总览（总分450）</h2>
          <span className="text-[11px] text-[var(--text-muted)]">点击进入考纲精讲</span>
        </div>
        <div className="space-y-2.5">
          {subjects.map((subj) => {
            const kps = knowledgePoints.filter((k) => k.subjectId === subj.id);
            const agg = aggregateMastery(kps, studyRecords);
            const qCount = questions.filter((q) => q.subjectId === subj.id).length;
            return (
              <GlassCard
                key={subj.id}
                interactive
                padding="md"
                onClick={() => onSelectSubjectSyllabus(subj.id)}
                className="flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                      {subj.name}
                    </h3>
                    <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-primary)]">
                      {subj.fullScore}分 · {subj.durationMinutes}分
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11.5px] text-[var(--text-secondary)]">
                    {subj.description}
                  </p>
                  <div className="mt-1.5 flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
                    <span>已掌握 {agg.masteredCount}/{agg.total} 考点</span>
                    <span>题库 {qCount} 题</span>
                  </div>
                </div>
                <ProgressRing percent={agg.percent} size={54} strokeWidth={5.5} color={subj.accentColor} />
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* 今日复习计划打卡 */}
      <section>
        <div className="mb-2 flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[var(--accent-teal)]" />
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">今日复习计划</h2>
          </div>
          <button
            type="button"
            onClick={onOpenReviewPlan}
            className="text-[11px] font-medium text-[var(--accent-primary)] hover:underline"
          >
            全部计划 →
          </button>
        </div>
        <GlassCard padding="sm" className="divide-y divide-slate-400/15">
          {todayTasks.length === 0 ? (
            <div className="py-4 text-center text-xs text-[var(--text-muted)]">
              暂无任务，前往「复习 → 计划」添加今日目标。
            </div>
          ) : (
            todayTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => void togglePlanTask(task.id, !task.completed)}
                className="flex w-full items-start gap-2.5 py-2.5 text-left first:pt-1 last:pb-1"
              >
                {task.completed ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                )}
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-[12.5px] font-medium ${
                      task.completed
                        ? 'text-[var(--text-muted)] line-through'
                        : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {task.title}
                  </div>
                  {task.description && (
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--text-muted)]">
                      {task.description}
                    </p>
                  )}
                </div>
              </button>
            ))
          )}
        </GlassCard>
      </section>

      {/* 方法亮点小贴士 */}
      <GlassCard variant="fast" padding="sm">
        <div className="flex items-center gap-2 text-xs text-[var(--text-primary)]">
          <Zap className="h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
          <span className="leading-relaxed">
            每个核心考点都内置了<strong>快捷高效方法</strong>（如 1^∞ 极限秒杀、DI 表格分部积分、非谓语三步判、Excel `$` 锁死口诀），点击「考纲」即可精读。
          </span>
        </div>
      </GlassCard>
    </div>
  );
};
