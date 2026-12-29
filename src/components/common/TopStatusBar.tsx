import React from 'react';
import { Monitor, Moon, ShieldAlert, Smartphone, Sun } from 'lucide-react';
import { MainTab } from '../../types';

interface TopStatusBarProps {
  activeTab: MainTab;
  theme: 'light' | 'dark';
  wideMode: boolean;
  onToggleTheme: () => void;
  onToggleWideMode: () => void;
  onOpenVersionCenter: () => void;
  pendingCount: number;
}

const TAB_TITLES: Record<MainTab, { title: string; subtitle: string }> = {
  home: { title: '川升工科', subtitle: '2027四川专升本 · 理工农医类' },
  syllabus: { title: '考纲梳理', subtitle: '三科核心精讲与快捷秒杀法' },
  practice: { title: '刷题演练', subtitle: '十年真题槽位 · 多维筛题 · 模考' },
  review: { title: '复习中心', subtitle: '错题本 · 收藏笔记 · 复习计划' },
  stats: { title: '统计与版本', subtitle: '三级掌握度 · 导入更新 · 来源追溯' },
};

/** 顶部液态玻璃状态栏 */
export const TopStatusBar: React.FC<TopStatusBarProps> = ({
  activeTab,
  theme,
  wideMode,
  onToggleTheme,
  onToggleWideMode,
  onOpenVersionCenter,
  pendingCount,
}) => {
  const info = TAB_TITLES[activeTab];

  return (
    <header className="glass-surface pt-safe sticky top-0 z-30 flex items-center justify-between gap-2 rounded-b-2xl px-4 py-2.5">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate text-[17px] font-bold tracking-tight text-[var(--text-primary)]">
            {info.title}
          </span>
          {pendingCount > 0 && (
            <button
              type="button"
              onClick={onOpenVersionCenter}
              className="badge-sample inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium glass-press shrink-0"
              title="部分考纲或题库尚为待核验/示例数据，点击前往管理"
            >
              <ShieldAlert className="h-3 w-3" />
              <span>待核验</span>
            </button>
          )}
        </div>
        <p className="truncate text-[11px] text-[var(--text-muted)]">{info.subtitle}</p>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onToggleWideMode}
          className="glass-subtle hidden h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] md:inline-flex glass-press"
          title={wideMode ? '切换手机预览宽度' : '切换宽屏平板视图'}
          aria-label={wideMode ? '切换手机预览宽度' : '切换宽屏平板视图'}
        >
          {wideMode ? <Smartphone className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          className="glass-subtle inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] glass-press"
          title={theme === 'light' ? '切换深海曜石夜间模式' : '切换冰川瓷白浅色模式'}
          aria-label="切换深浅主题"
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
};
