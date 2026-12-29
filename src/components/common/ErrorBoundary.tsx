import React from 'react';
import { AlertTriangle, RefreshCw, RotateCcw } from 'lucide-react';
import { resetToInitialSeed } from '../../db/database';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/** 全局 React 错误边界：防止未捕获渲染异常导致白屏 */
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || '发生了未知的界面渲染错误',
    };
  }

  componentDidCatch(error: Error): void {
    // 保留简洁的运行时异常记录便于排查
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error('[ErrorBoundary]', error);
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = async () => {
    try {
      await resetToInitialSeed();
    } catch {
      // 若数据库损坏，直接尝试删除整个 IndexedDB 后刷新
      indexedDB.deleteDatabase('EasyStudySC2027DB');
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="liquid-canvas flex min-h-dvh items-center justify-center p-5">
          <div className="glass-elevated w-full max-w-sm rounded-3xl p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-300">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="mt-3 text-base font-bold text-[var(--text-primary)]">
              界面遇到了意外错误
            </h1>
            <p className="mt-1.5 break-words text-xs leading-relaxed text-[var(--text-secondary)]">
              {this.state.errorMessage}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="btn-liquid-primary inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                刷新页面重试
              </button>
              <button
                type="button"
                onClick={() => void this.handleResetAndReload()}
                className="glass-subtle inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-medium text-rose-600 dark:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                重置本地数据并恢复
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
