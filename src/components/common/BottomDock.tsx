import React from 'react';
import {
  BarChart3,
  BookOpenCheck,
  BookmarkCheck,
  Home,
  PenTool,
} from 'lucide-react';
import { MainTab } from '../../types';

interface BottomDockProps {
  activeTab: MainTab;
  onChange: (tab: MainTab) => void;
  dueWrongCount: number;
  wideMode?: boolean;
}

const NAV_ITEMS: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: '首页', icon: Home },
  { id: 'syllabus', label: '考纲', icon: BookOpenCheck },
  { id: 'practice', label: '刷题', icon: PenTool },
  { id: 'review', label: '复习', icon: BookmarkCheck },
  { id: 'stats', label: '统计', icon: BarChart3 },
];

/** 悬浮胶囊式液态玻璃底部导航栏（始终固定于视口底部） */
export const BottomDock: React.FC<BottomDockProps> = ({
  activeTab,
  onChange,
  dueWrongCount,
  wideMode = false,
}) => {
  return (
    <div
      className={`pointer-events-none fixed bottom-0 left-0 right-0 z-40 mx-auto px-3 pb-safe pt-2 ${
        wideMode ? 'max-w-4xl' : 'max-w-[460px]'
      }`}
    >
      <nav
        className="glass-dock pointer-events-auto flex items-center justify-around rounded-full px-1.5 py-1.5"
        aria-label="主导航"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`relative flex flex-1 flex-col items-center justify-center rounded-full py-1.5 transition-all glass-press ${
                active
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)] font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon className="h-[19px] w-[19px]" />
              <span className="mt-0.5 text-[10px] leading-none">{item.label}</span>
              {item.id === 'review' && dueWrongCount > 0 && (
                <span className="absolute right-2.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white shadow-sm">
                  {dueWrongCount > 99 ? '99+' : dueWrongCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
