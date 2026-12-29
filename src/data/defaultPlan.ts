import { PlanTask, StudyPlan } from '../types';

const nowIso = '2026-12-29T12:00:00.000Z';

/** 默认2027四川专升本工科类四阶段复习计划 */
export const DEFAULT_STUDY_PLAN: StudyPlan = {
  id: 'plan-2027-sc',
  targetExamDate: '2027-04-17',
  targetDateNote: '预计考期 · 实际日期以四川省教育考试院2027年官方通知为准',
  dailyQuestionGoal: 30,
  dailyMinutesGoal: 120,
  phases: [
    {
      id: 'phase-1',
      name: '阶段一：考纲核验与基础夯实',
      dateRange: '2026.12 - 2027.01',
      goal: '关注四川省教育考试院2027年最新官方考纲文件并导入核验；过完高数一元微积分、英语核心词汇与语法、计算机前三大模块。',
    },
    {
      id: 'phase-2',
      name: '阶段二：专题强化与快捷提速',
      dateRange: '2027.02',
      goal: '攻克线代方程组、微分方程与二重积分；强化阅读同义替换与Excel函数/流程图；熟练掌握各科秒杀速算方法。',
    },
    {
      id: 'phase-3',
      name: '阶段三：真题演练与错题清零',
      dateRange: '2027.03',
      goal: '导入近十年真题原文（2017–2026，优先精刷2024–2026全省统考卷），按套计时并集中清除错题本高频错因。',
    },
    {
      id: 'phase-4',
      name: '阶段四：全真模考与考前稳分',
      dateRange: '2027.04 考前',
      goal: '完成三科120分钟全真模考校准时间分配；回归考纲高频公式、作文模板、易错警示与个人笔记。',
    },
  ],
  updatedAt: nowIso,
};

/** 初始默认今日及阶段任务列表 */
export function buildInitialPlanTasks(): PlanTask[] {
  const today = new Date().toISOString().slice(0, 10);
  return [
    {
      id: 'task-init-1',
      phaseId: 'phase-1',
      subjectId: 'all',
      date: today,
      title: '核对2027四川专升本官方文件发布动态',
      description: '前往四川省教育考试院官网检查是否已发布2027年实施规定及考纲，拿到原文后在「统计与版本」中一键导入更新。',
      completed: false,
      createdAt: nowIso,
    },
    {
      id: 'task-init-2',
      phaseId: 'phase-1',
      subjectId: 'math',
      date: today,
      title: '精读高等数学「两个重要极限与等价无穷小」',
      description: '掌握1^∞型极限公式化秒算及加减法泰勒展开避坑，完成本章至少5道练习题。',
      targetCount: 5,
      completed: false,
      createdAt: nowIso,
    },
    {
      id: 'task-init-3',
      phaseId: 'phase-1',
      subjectId: 'english',
      date: today,
      title: '梳理大学英语「非谓语动词与三大从句」',
      description: '背熟非谓语“逻辑主语+时间先后”三步秒判口诀，练习相关语法选择题。',
      targetCount: 5,
      completed: false,
      createdAt: nowIso,
    },
    {
      id: 'task-init-4',
      phaseId: 'phase-1',
      subjectId: 'computer',
      date: today,
      title: '攻克计算机「进制转换与Excel核心函数」',
      description: '重点练习8421快速互转及IF/VLOOKUP/COUNTIF函数与绝对引用$规则。',
      targetCount: 5,
      completed: false,
      createdAt: nowIso,
    },
  ];
}
