import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  DatabaseBackup,
  Download,
  ExternalLink,
  History,
  Lock,
  RotateCcw,
  ShieldAlert,
  Upload,
} from 'lucide-react';
import {
  DataVersion,
  ImportMode,
  KnowledgePoint,
  Question,
  SourceType,
  VERIFICATION_LABELS,
  VerificationStatus,
} from '../../types';
import { GlassCard } from '../common/GlassCard';
import { ConfirmDialog } from '../common/ConfirmDialog';
import {
  QUESTION_CSV_TEMPLATE,
  QUESTION_JSON_TEMPLATE,
  SYLLABUS_CSV_TEMPLATE,
  SYLLABUS_JSON_TEMPLATE,
} from '../../data/importTemplates';
import { downloadTextFile, stringifyCsv } from '../../utils/csv';
import {
  parseAndValidateKnowledgePoints,
  parseAndValidateQuestions,
} from '../../utils/importValidator';
import {
  exportFullBackupJson,
  importQuestionBatch,
  importSyllabusBatch,
  restoreFullBackupJson,
} from '../../db/repository';
import { resetToInitialSeed } from '../../db/database';

interface DataVersionCenterProps {
  versions: DataVersion[];
  knowledgePoints: KnowledgePoint[];
  questions: Question[];
}

/** 版本标注、批量导入向导、模板下载、全量备份与来源追溯时间线 */
export const DataVersionCenter: React.FC<DataVersionCenterProps> = ({
  versions,
  knowledgePoints,
  questions,
}) => {
  const [target, setTarget] = useState<'question_bank' | 'syllabus'>('question_bank');
  const [mode, setMode] = useState<ImportMode>('upsert');
  const [versionTag, setVersionTag] = useState('v1.0-official');
  const [title, setTitle] = useState('');
  const [sourceName, setSourceName] = useState('四川省教育考试院官方发布文件');
  const [sourceUrl, setSourceUrl] = useState('https://www.sceea.cn');
  const [sourceDocNo, setSourceDocNo] = useState('');
  const [defaultStatus, setDefaultStatus] = useState<VerificationStatus>('verified');
  const [changelog, setChangelog] = useState('');
  const [rawText, setRawText] = useState('');
  const [previewMsg, setPreviewMsg] = useState<{ ok: boolean; text: string; count?: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const kpVerified = knowledgePoints.filter((k) => k.verificationStatus === 'verified').length;
  const qVerified = questions.filter((q) => q.verificationStatus === 'verified').length;

  const sortedVersions = useMemo(
    () => [...versions].sort((a, b) => b.importedAt.localeCompare(a.importedAt)),
    [versions]
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setRawText(text);
    setPreviewMsg({ ok: true, text: `已载入文件：${file.name}（${text.length} 字符），请点击“校验并预览”。` });
  };

  const handleValidate = () => {
    const meta = {
      versionId: 'preview',
      sourceRef: sourceName,
      defaultStatus,
      defaultSourceType: (target === 'question_bank' ? 'past_exam_original' : 'official_syllabus') as SourceType,
    };
    if (target === 'question_bank') {
      const res = parseAndValidateQuestions(rawText, meta);
      if (res.errors.length > 0 && res.items.length === 0) {
        setPreviewMsg({ ok: false, text: res.errors.slice(0, 3).join('\n') });
      } else {
        setPreviewMsg({
          ok: true,
          count: res.items.length,
          text: `校验通过 ${res.items.length} 条试题（${res.format.toUpperCase()}）${
            res.errors.length > 0 ? `，另有 ${res.errors.length} 条被跳过：${res.errors[0]}` : ''
          }`,
        });
      }
    } else {
      const res = parseAndValidateKnowledgePoints(rawText, meta);
      if (res.errors.length > 0 && res.items.length === 0) {
        setPreviewMsg({ ok: false, text: res.errors.slice(0, 3).join('\n') });
      } else {
        setPreviewMsg({
          ok: true,
          count: res.items.length,
          text: `校验通过 ${res.items.length} 条知识点（${res.format.toUpperCase()}）${
            res.errors.length > 0 ? `，另有 ${res.errors.length} 条被跳过：${res.errors[0]}` : ''
          }`,
        });
      }
    }
  };

  const handleExecuteImport = async () => {
    setBusy(true);
    try {
      const meta = {
        versionId: 'temp',
        sourceRef: sourceName,
        defaultStatus,
        defaultSourceType: (target === 'question_bank' ? 'past_exam_original' : 'official_syllabus') as SourceType,
      };
      if (target === 'question_bank') {
        const res = parseAndValidateQuestions(rawText, meta);
        if (res.items.length === 0) {
          setPreviewMsg({ ok: false, text: res.errors[0] || '无有效数据可导入' });
          return;
        }
        const ver = await importQuestionBatch({
          items: res.items,
          mode,
          versionTag,
          title: title || `题库批量导入 (${res.items.length}题)`,
          sourceName,
          sourceUrl,
          sourceDocumentNo: sourceDocNo,
          status: defaultStatus,
          sourceType: defaultStatus === 'verified' ? 'past_exam_original' : 'user_imported',
          changelog,
        });
        setPreviewMsg({ ok: true, text: `已成功导入版本 ${ver.versionTag}（共 ${ver.itemCount} 道试题）并写入来源追溯记录！` });
        setRawText('');
      } else {
        const res = parseAndValidateKnowledgePoints(rawText, meta);
        if (res.items.length === 0) {
          setPreviewMsg({ ok: false, text: res.errors[0] || '无有效知识点可导入' });
          return;
        }
        const ver = await importSyllabusBatch({
          items: res.items,
          mode,
          versionTag,
          title: title || `考纲批量导入 (${res.items.length}条)`,
          sourceName,
          sourceUrl,
          sourceDocumentNo: sourceDocNo,
          status: defaultStatus,
          changelog,
        });
        setPreviewMsg({ ok: true, text: `已成功导入考纲版本 ${ver.versionTag}（共 ${ver.itemCount} 条知识点）！` });
        setRawText('');
      }
    } finally {
      setBusy(false);
    }
  };

  const handleExportBackup = async () => {
    const json = await exportFullBackupJson();
    downloadTextFile(`EasyStudy-SC2027-backup-${new Date().toISOString().slice(0, 10)}.json`, json, 'application/json');
  };

  const handleExportQuestionsCsv = () => {
    const headers = [
      'id',
      'year',
      'subjectId',
      'questionType',
      'chapterId',
      'knowledgePointIds',
      'stem',
      'optionsJson',
      'answer',
      'detailedAnalysis',
      'quickMethod',
      'examTags',
      'difficulty',
      'score',
      'isRealExam',
      'verificationStatus',
      'sourceRef',
    ];
    const rows = questions.map((q) => ({
      id: q.id,
      year: q.year,
      subjectId: q.subjectId,
      questionType: q.questionType,
      chapterId: q.chapterId,
      knowledgePointIds: q.knowledgePointIds.join(';'),
      stem: q.stem,
      optionsJson: q.options ? JSON.stringify(q.options) : '',
      answer: q.answer,
      detailedAnalysis: q.detailedAnalysis,
      quickMethod: q.quickMethod ?? '',
      examTags: q.examTags.join(';'),
      difficulty: q.difficulty,
      score: q.score,
      isRealExam: q.isRealExam,
      verificationStatus: q.verificationStatus,
      sourceRef: q.sourceRef,
    }));
    const csv = stringifyCsv(headers, rows);
    downloadTextFile(
      `EasyStudy-SC2027-questions-${new Date().toISOString().slice(0, 10)}.csv`,
      csv,
      'text/csv;charset=utf-8'
    );
    setPreviewMsg({ ok: true, text: `已导出当前题库 ${rows.length} 道试题至 CSV 文件（含公式注入防护）。` });
  };

  const handleRestoreBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await restoreFullBackupJson(text);
      setPreviewMsg({ ok: true, text: '全量备份恢复成功！' });
    } catch (err) {
      setPreviewMsg({ ok: false, text: `恢复失败：${err instanceof Error ? err.message : String(err)}` });
    }
  };

  return (
    <div className="space-y-3.5">
      {/* 核验状态总览 */}
      <GlassCard variant="elevated" padding="md" className="space-y-3">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4.5 w-4.5 text-[var(--status-warn-fg)]" />
          <h3 className="text-sm font-bold text-[var(--text-primary)]">数据核验与版本概览</h3>
        </div>

        <div className="space-y-2 text-xs">
          <div>
            <div className="mb-1 flex justify-between">
              <span className="text-[var(--text-secondary)]">考纲知识点已核验原文</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {kpVerified} / {knowledgePoints.length}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-amber-500/20">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{
                  width: `${Math.round((kpVerified / Math.max(1, knowledgePoints.length)) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between">
              <span className="text-[var(--text-secondary)]">题库试题已核验真题原文</span>
              <span className="font-semibold text-[var(--text-primary)]">
                {qVerified} / {questions.length}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-orange-500/20">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{
                  width: `${Math.round((qVerified / Math.max(1, questions.length)) * 100)}%`,
                }}
              />
            </div>
          </div>
        </div>

        <p className="rounded-xl bg-amber-500/[0.08] p-2.5 text-[11px] leading-relaxed text-[var(--status-warn-fg)]">
          说明：本应用默认不虚构2027年官方考试文件及近十年真题原题。拿到官方PDF/真题后，可整理为下方标准 JSON/CSV 模板一键导入替换，系统会自动保留版本标签与来源追溯。
        </p>
      </GlassCard>

      {/* 标准导入模板下载 */}
      <GlassCard padding="md" className="space-y-2.5">
        <div className="text-xs font-semibold text-[var(--text-primary)]">下载标准导入模板</div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <button
            type="button"
            onClick={() =>
              downloadTextFile('sc2027-questions-template.json', QUESTION_JSON_TEMPLATE, 'application/json')
            }
            className="glass-subtle inline-flex items-center justify-center gap-1 rounded-xl py-2 font-medium"
          >
            <Download className="h-3.5 w-3.5" /> 题库 JSON 模板
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile('sc2027-questions-template.csv', QUESTION_CSV_TEMPLATE, 'text/csv')
            }
            className="glass-subtle inline-flex items-center justify-center gap-1 rounded-xl py-2 font-medium"
          >
            <Download className="h-3.5 w-3.5" /> 题库 CSV 模板
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile('sc2027-syllabus-template.json', SYLLABUS_JSON_TEMPLATE, 'application/json')
            }
            className="glass-subtle inline-flex items-center justify-center gap-1 rounded-xl py-2 font-medium"
          >
            <Download className="h-3.5 w-3.5" /> 考纲 JSON 模板
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile('sc2027-syllabus-template.csv', SYLLABUS_CSV_TEMPLATE, 'text/csv')
            }
            className="glass-subtle inline-flex items-center justify-center gap-1 rounded-xl py-2 font-medium"
          >
            <Download className="h-3.5 w-3.5" /> 考纲 CSV 模板
          </button>
        </div>
      </GlassCard>

      {/* 批量导入向导 */}
      <GlassCard variant="elevated" padding="md" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
            <Upload className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>批量导入与版本更新</span>
          </div>
          <button
            type="button"
            onClick={() =>
              setRawText(target === 'question_bank' ? QUESTION_JSON_TEMPLATE : SYLLABUS_JSON_TEMPLATE)
            }
            className="text-[11px] font-medium text-[var(--accent-primary)] hover:underline"
          >
            填入模板示例
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <label className="mb-1 block text-[10.5px] text-[var(--text-muted)]">导入目标</label>
            <select
              value={target}
              onChange={(e) => setTarget(e.target.value as 'question_bank' | 'syllabus')}
              className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
            >
              <option value="question_bank">题库试题</option>
              <option value="syllabus">考纲知识点</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-[10.5px] text-[var(--text-muted)]">更新模式</label>
            <select
              value={mode}
              onChange={(e) => setMode(e.target.value as ImportMode)}
              className="glass-input w-full rounded-xl px-2.5 py-1.5 text-xs"
            >
              <option value="upsert">按ID覆盖更新</option>
              <option value="append">仅追加新条目</option>
              <option value="replace_target">替换全部旧数据</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <input
            value={versionTag}
            onChange={(e) => setVersionTag(e.target.value)}
            placeholder="版本号如 v2027.1"
            className="glass-input rounded-xl px-2.5 py-1.5 text-xs"
          />
          <select
            value={defaultStatus}
            onChange={(e) => setDefaultStatus(e.target.value as VerificationStatus)}
            className="glass-input rounded-xl px-2.5 py-1.5 text-xs"
          >
            <option value="verified">标注为：已核验原文</option>
            <option value="pending_verification">标注为：待核验</option>
            <option value="pending_update">标注为：示例待更新</option>
          </select>
        </div>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="批次标题（如：2026高数统考真题原文）"
          className="glass-input w-full rounded-xl px-3 py-1.5 text-xs"
        />

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <input
            value={sourceName}
            onChange={(e) => setSourceName(e.target.value)}
            placeholder="来源名称"
            className="glass-input rounded-xl px-2.5 py-1.5 text-xs"
          />
          <input
            value={sourceDocNo}
            onChange={(e) => setSourceDocNo(e.target.value)}
            placeholder="文件文号/备注（可选）"
            className="glass-input rounded-xl px-2.5 py-1.5 text-xs"
          />
        </div>

        <input
          value={sourceUrl}
          onChange={(e) => setSourceUrl(e.target.value)}
          placeholder="来源 URL（可选）"
          className="glass-input w-full rounded-xl px-3 py-1.5 text-xs"
        />

        <input
          value={changelog}
          onChange={(e) => setChangelog(e.target.value)}
          placeholder="本次变更说明（可选）"
          className="glass-input w-full rounded-xl px-3 py-1.5 text-xs"
        />

        <div>
          <label className="mb-1 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
            <span>粘贴 JSON / CSV 内容，或上传本地文件</span>
            <label className="cursor-pointer font-medium text-[var(--accent-primary)]">
              选择文件
              <input type="file" accept=".json,.csv,.txt" onChange={handleFileUpload} className="hidden" />
            </label>
          </label>
          <textarea
            rows={5}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder='支持 JSON 数组或带表头 CSV，可先点击右上角“填入模板示例”测试导入流程。'
            className="glass-input w-full rounded-xl p-2.5 font-mono text-[11px]"
          />
        </div>

        {previewMsg && (
          <div
            className={`whitespace-pre-wrap rounded-xl p-2.5 text-[11px] ${
              previewMsg.ok ? 'badge-verified' : 'badge-danger'
            }`}
          >
            {previewMsg.text}
          </div>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleValidate}
            className="glass-subtle flex-1 rounded-xl py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            校验并预览
          </button>
          <button
            type="button"
            disabled={busy || !rawText.trim()}
            onClick={() => void handleExecuteImport()}
            className="btn-liquid-primary flex-1 rounded-xl py-2 text-xs font-semibold"
          >
            {busy ? '导入中...' : '确认导入并建版本'}
          </button>
        </div>
      </GlassCard>

      {/* 全量备份与恢复 */}
      <GlassCard padding="md" className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
          <DatabaseBackup className="h-4 w-4 text-[var(--accent-teal)]" />
          <span>全量数据备份 / 导出 CSV / 重置</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <button
            type="button"
            onClick={() => void handleExportBackup()}
            className="glass-subtle rounded-xl py-2 font-medium"
          >
            导出全量备份 JSON
          </button>
          <button
            type="button"
            onClick={handleExportQuestionsCsv}
            className="glass-subtle rounded-xl py-2 font-medium"
          >
            导出当前题库 CSV
          </button>
          <label className="glass-subtle cursor-pointer rounded-xl py-2 text-center font-medium">
            导入备份恢复
            <input type="file" accept=".json" onChange={handleRestoreBackup} className="hidden" />
          </label>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="glass-subtle inline-flex items-center justify-center gap-1 rounded-xl px-3 py-2 font-medium text-rose-600 dark:text-rose-300"
          >
            <RotateCcw className="h-3.5 w-3.5" /> 重置演示数据
          </button>
        </div>
      </GlassCard>

      {/* 版本历史与来源追溯时间线 */}
      <GlassCard padding="md" className="space-y-3">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
          <History className="h-4 w-4 text-[var(--accent-primary)]" />
          <span>版本记录与来源追溯（{sortedVersions.length}）</span>
        </div>
        <div className="space-y-2.5">
          {sortedVersions.map((ver) => (
            <div key={ver.id} className="rounded-xl border border-slate-400/20 bg-black/[0.02] p-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-primary)]">
                    {ver.versionTag}
                  </span>
                  <span className="text-[10.5px] font-medium text-[var(--text-muted)]">
                    {ver.target === 'syllabus' ? '考纲' : '题库'}
                  </span>
                  {ver.isActive && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600">
                      <CheckCircle2 className="h-3 w-3" /> 当前使用
                    </span>
                  )}
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    ver.status === 'verified'
                      ? 'badge-verified'
                      : ver.status === 'pending_update'
                        ? 'badge-sample'
                        : 'badge-warn'
                  }`}
                >
                  {VERIFICATION_LABELS[ver.status]}
                </span>
              </div>
              <div className="mt-1 font-semibold text-[var(--text-primary)]">{ver.title}</div>
              <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                来源：{ver.sourceName}
              </div>
              {ver.sourceDocumentNo && (
                <div className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
                  文号/备注：{ver.sourceDocumentNo}
                </div>
              )}
              <div className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
                {ver.changelog}（共 {ver.itemCount} 条）
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                <span>{new Date(ver.importedAt).toLocaleString('zh-CN')}</span>
                {ver.sourceUrl && (
                  <a
                    href={ver.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 text-[var(--accent-primary)] hover:underline"
                  >
                    来源链接 <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* 合规声明与隐私保护 */}
      <GlassCard variant="subtle" padding="md" className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
          <Lock className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
          <span>合规声明与隐私保护</span>
        </div>
        <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
          本应用为面向 2027 年四川省专升本工科类考生的独立学习与复习工具，<strong>非四川省教育考试院或任何高校官方出品</strong>。考试政策、正式考纲及真题原文请以四川省教育考试院（sceea.cn）当年正式公告为准。
        </p>
        <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
          隐私说明：您的刷题记录、错题本、笔记、复习计划及导入的题库文件 <strong>100% 存储在当前浏览器本地 IndexedDB</strong>，不会上传至任何第三方服务器，也不会收集或追踪任何个人信息。
        </p>
      </GlassCard>

      <ConfirmDialog
        open={confirmResetOpen}
        title="重置为初始演示数据？"
        description="此操作将清空您当前的作答记录、错题本、收藏笔记、复习计划及所有自定义导入内容，恢复至内置初始考纲与 48 道示例题。建议先导出全量备份 JSON。"
        confirmText="确认重置"
        cancelText="取消"
        variant="danger"
        onConfirm={async () => {
          setConfirmResetOpen(false);
          await resetToInitialSeed();
          setPreviewMsg({ ok: true, text: '已重置为初始演示数据。' });
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
