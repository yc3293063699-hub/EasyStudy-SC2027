import React, { useMemo } from 'react';
import katex from 'katex';

interface MathContentProps {
  text: string;
  className?: string;
  inline?: boolean;
}

/** 转义 HTML 特殊字符，确保渲染安全 */
function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** 将 KaTeX 公式字符串安全渲染为 HTML */
function renderLatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
      maxExpand: 500,
    });
  } catch {
    return `<code class="text-xs">${escapeHtml(expr)}</code>`;
  }
}

/** 处理单行内联 Markdown 与 $...$ 公式 */
function renderInlineSegments(line: string): string {
  // 按 $$...$$、$...$、`...`、**...** 顺序保护并替换
  const tokens: string[] = [];
  const placeholder = (html: string) => {
    const idx = tokens.length;
    tokens.push(html);
    return `@@TK_${idx}@@`;
  };

  let working = line;
  // 行内代码块
  working = working.replace(/`([^`]+)`/g, (_, code: string) =>
    placeholder(`<code>${escapeHtml(code)}</code>`)
  );
  // 块级公式兜底
  working = working.replace(/\$\$([\s\S]+?)\$\$/g, (_, math: string) =>
    placeholder(renderLatex(math, true))
  );
  // 行内公式
  working = working.replace(/\$([^$\n]+?)\$/g, (_, math: string) =>
    placeholder(renderLatex(math, false))
  );

  // 转义普通文本
  working = escapeHtml(working);
  // 加粗
  working = working.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  // 还原占位符
  working = working.replace(/@@TK_(\d+)@@/g, (_, idx: string) => tokens[Number(idx)] ?? '');
  return working;
}

/** 将包含 Markdown 与 LaTeX 的多行文本转换为安全 HTML */
function compileRichMath(source: string): string {
  if (!source) return '';

  // 先提取跨行 $$...$$ 块级公式，避免被换行切割
  const blockTokens: string[] = [];
  const safeSrc = source.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr: string) => {
    const idx = blockTokens.length;
    blockTokens.push(renderLatex(expr, true));
    return `\n@@BLOCK_${idx}@@\n`;
  });

  const lines = safeSrc.split(/\r?\n/);
  const htmlParts: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    // 块级公式占位
    const blockMatch = line.match(/^@@BLOCK_(\d+)@@$/);
    if (blockMatch) {
      htmlParts.push(blockTokens[Number(blockMatch[1])] ?? '');
      i++;
      continue;
    }

    // Markdown 表格
    if (
      line.startsWith('|') &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())
    ) {
      const headers = line
        .split('|')
        .slice(1, -1)
        .map((c) => c.trim());
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        bodyRows.push(
          lines[i]
            .trim()
            .split('|')
            .slice(1, -1)
            .map((c) => c.trim())
        );
        i++;
      }
      const thead = `<thead><tr>${headers
        .map((h) => `<th>${renderInlineSegments(h)}</th>`)
        .join('')}</tr></thead>`;
      const tbody = `<tbody>${bodyRows
        .map(
          (r) =>
            `<tr>${r.map((cell) => `<td>${renderInlineSegments(cell)}</td>`).join('')}</tr>`
        )
        .join('')}</tbody>`;
      htmlParts.push(`<table>${thead}${tbody}</table>`);
      continue;
    }

    // 无序列表
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineSegments(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>`);
        i++;
      }
      htmlParts.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // 有序列表
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineSegments(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i++;
      }
      htmlParts.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // 普通段落
    htmlParts.push(`<p>${renderInlineSegments(line)}</p>`);
    i++;
  }

  return htmlParts.join('');
}

/** 支持 LaTeX 数学公式、代码块、表格与列表的安全富文本渲染器 */
export const MathContent: React.FC<MathContentProps> = ({ text, className = '', inline = false }) => {
  const html = useMemo(
    () => (inline ? renderInlineSegments(text) : compileRichMath(text)),
    [text, inline]
  );

  if (inline) {
    return (
      <span
        className={`math-inline ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div
      className={`math-content ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
