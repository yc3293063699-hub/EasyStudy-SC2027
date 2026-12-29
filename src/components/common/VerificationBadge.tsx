import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  DataVersion,
  SOURCE_TYPE_LABELS,
  SourceType,
  VERIFICATION_LABELS,
  VerificationStatus,
} from '../../types';

interface VerificationBadgeProps {
  status: VerificationStatus;
  sourceType?: SourceType;
  sourceRef?: string;
  sourceNote?: string;
  version?: DataVersion;
  updatedAt?: string;
  compact?: boolean;
  onGoVersionCenter?: () => void;
}

/** 核验状态醒目标签：点击弹出完整来源追溯信息卡片 */
export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  status,
  sourceType,
  sourceRef,
  sourceNote,
  version,
  updatedAt,
  compact = false,
  onGoVersionCenter,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const badgeStyle =
    status === 'verified'
      ? 'badge-verified'
      : status === 'pending_update'
        ? 'badge-sample'
        : 'badge-warn';

  const Icon =
    status === 'verified'
      ? CheckCircle2
      : status === 'pending_update'
        ? ShieldAlert
        : AlertTriangle;

  const shortLabel =
    status === 'verified'
      ? '已核验'
      : status === 'pending_update'
        ? compact
          ? '示例待更新'
          : '待更新·示例数据'
        : compact
          ? '待核验'
          : '待核验·框架参照';

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium leading-tight whitespace-nowrap glass-press ${badgeStyle}`}
        title="点击查看来源追溯与版本信息"
      >
        <Icon className="h-3 w-3 shrink-0" />
        <span>{shortLabel}</span>
      </button>

      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="来源追溯与核验信息"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
            }}
          >
            <div
              className="glass-elevated animate-modal-in max-h-[88vh] w-full max-w-sm overflow-y-auto rounded-3xl p-5"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Info className="h-5 w-5 text-[var(--accent-primary)]" />
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  来源追溯与核验信息
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 text-[var(--text-muted)] hover:bg-black/5"
                aria-label="关闭弹窗"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center justify-between gap-2 rounded-xl bg-black/[0.03] px-3 py-2">
                <span className="text-[var(--text-muted)]">核验状态</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium ${badgeStyle}`}>
                  <Icon className="h-3 w-3" />
                  {VERIFICATION_LABELS[status]}
                </span>
              </div>

              {sourceType && (
                <div className="flex items-center justify-between gap-2 rounded-xl bg-black/[0.03] px-3 py-2">
                  <span className="text-[var(--text-muted)]">来源类型</span>
                  <span className="font-medium text-[var(--text-primary)]">
                    {SOURCE_TYPE_LABELS[sourceType]}
                  </span>
                </div>
              )}

              {version && (
                <div className="rounded-xl bg-black/[0.03] px-3 py-2">
                  <div className="text-[var(--text-muted)]">所属版本</div>
                  <div className="mt-0.5 font-medium text-[var(--text-primary)]">
                    {version.versionTag} · {version.title}
                  </div>
                  {version.sourceDocumentNo && (
                    <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      文号/备注：{version.sourceDocumentNo}
                    </div>
                  )}
                </div>
              )}

              {sourceRef && (
                <div className="rounded-xl bg-black/[0.03] px-3 py-2">
                  <div className="text-[var(--text-muted)]">来源说明</div>
                  <div className="mt-0.5 leading-relaxed text-[var(--text-primary)]">{sourceRef}</div>
                </div>
              )}

              {sourceNote && (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 leading-relaxed text-[var(--status-warn-fg)]">
                  {sourceNote}
                </div>
              )}

              {updatedAt && (
                <div className="text-right text-[11px] text-[var(--text-muted)]">
                  更新时间：{new Date(updatedAt).toLocaleString('zh-CN')}
                </div>
              )}
            </div>

            <div className="mt-4 flex gap-2">
              {version?.sourceUrl && (
                <a
                  href={version.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="glass-subtle inline-flex flex-1 items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
                >
                  官方渠道
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {onGoVersionCenter && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onGoVersionCenter();
                  }}
                  className="btn-liquid-primary flex-1 rounded-xl px-3 py-2 text-xs font-medium"
                >
                  导入/替换原文
                </button>
              )}
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
};
