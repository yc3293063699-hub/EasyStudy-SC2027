import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, HelpCircle, X } from 'lucide-react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'danger';
  onConfirm: () => void;
  onCancel: () => void;
}

/** 液态玻璃确认对话框（顶层 Portal，替代原生 window.confirm） */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmText = '确认',
  cancelText = '取消',
  variant = 'default',
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  const isDanger = variant === 'danger';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="glass-elevated animate-modal-in w-full max-w-sm rounded-3xl p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-2.5 flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                isDanger
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                  : 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
              }`}
            >
              {isDanger ? <AlertTriangle className="h-4 w-4" /> : <HelpCircle className="h-4 w-4" />}
            </div>
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full p-1 text-[var(--text-muted)] hover:bg-black/5"
            aria-label="关闭对话框"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{description}</p>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="glass-subtle flex-1 rounded-xl py-2 text-xs font-medium text-[var(--text-secondary)] glass-press"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold text-white glass-press ${
              isDanger
                ? 'bg-rose-600 shadow-md shadow-rose-600/25 hover:bg-rose-500'
                : 'btn-liquid-primary'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
