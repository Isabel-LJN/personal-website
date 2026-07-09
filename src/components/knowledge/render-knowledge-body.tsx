"use client";

import { Fragment, useCallback } from "react";
import { localizedPath } from "@/i18n/config";
import { useLocale } from "@/i18n/locale-context";
import type { KnowledgeCategorySlug } from "@/lib/knowledge";

const INTERNAL_LINK_RE = /\[\[([^/[\]]+)\/([^|[\]]+)\|([^[\]]+)\]\]/g;

interface KnowledgeBodyProps {
  text: string;
  onArticleLink?: (category: KnowledgeCategorySlug, article: string) => void;
}

function renderBold(text: string, keyPrefix: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong
        key={`${keyPrefix}-b-${i}`}
        className="font-semibold text-[var(--color-foreground)]"
      >
        {part}
      </strong>
    ) : (
      <Fragment key={`${keyPrefix}-t-${i}`}>{part}</Fragment>
    )
  );
}

function KnowledgeArticleLink({
  category,
  article,
  label,
  onNavigate,
}: {
  category: KnowledgeCategorySlug;
  article: string;
  label: string;
  onNavigate?: (category: KnowledgeCategorySlug, article: string) => void;
}) {
  const { locale } = useLocale();

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (!onNavigate) return;
      e.preventDefault();
      onNavigate(category, article);
    },
    [category, article, onNavigate]
  );

  const href = `${localizedPath(locale, "/knowledge")}?category=${category}&article=${article}`;

  if (onNavigate) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className="knowledge-doc-inline-link"
      >
        {label}
      </a>
    );
  }

  return (
    <a href={href} className="knowledge-doc-inline-link">
      {label}
    </a>
  );
}

function renderInline(
  text: string,
  keyPrefix: string,
  onArticleLink?: (category: KnowledgeCategorySlug, article: string) => void
) {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  const re = new RegExp(INTERNAL_LINK_RE);
  let match: RegExpExecArray | null;

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <Fragment key={`${keyPrefix}-pre-${lastIndex}`}>
          {renderBold(text.slice(lastIndex, match.index), `${keyPrefix}-pre-${lastIndex}`)}
        </Fragment>
      );
    }

    const category = match[1] as KnowledgeCategorySlug;
    const article = match[2];
    const label = match[3];

    nodes.push(
      <KnowledgeArticleLink
        key={`${keyPrefix}-link-${match.index}`}
        category={category}
        article={article}
        label={label}
        onNavigate={onArticleLink}
      />
    );

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <Fragment key={`${keyPrefix}-tail`}>
        {renderBold(text.slice(lastIndex), `${keyPrefix}-tail`)}
      </Fragment>
    );
  }

  return nodes.length > 0 ? nodes : renderBold(text, keyPrefix);
}

type Block =
  | { type: "p"; text: string }
  | { type: "h4"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: { title: string; body: string }[] };

function parseListItem(line: string): { title: string; body: string } {
  const stripped = line.replace(/^\d+\.\s+/, "");
  const boldMatch = stripped.match(/^\*\*(.+?)\*\*(.*)$/);
  if (boldMatch) {
    return {
      title: boldMatch[1].trim(),
      body: boldMatch[2].trim(),
    };
  }
  return { title: stripped, body: "" };
}

function parseBody(body: string): Block[] {
  const lines = body.split("\n").map((l) => l.trim());
  const blocks: Block[] = [];
  let i = 0;

  const isOlStart = (l: string) => /^\d+\.\s/.test(l);
  const isUlStart = (l: string) => /^[-•]\s/.test(l);
  const isH4 = (l: string) =>
    /^\*\*.+\*\*$/.test(l) && l.startsWith("**") && l.endsWith("**");

  while (i < lines.length) {
    const line = lines[i];
    if (!line) {
      i++;
      continue;
    }

    if (isOlStart(line)) {
      const items: { title: string; body: string }[] = [];
      while (i < lines.length && lines[i] && isOlStart(lines[i])) {
        const { title, body: inlineBody } = parseListItem(lines[i]);
        i++;
        const bodyLines: string[] = inlineBody ? [inlineBody] : [];
        while (
          i < lines.length &&
          lines[i] &&
          !isOlStart(lines[i]) &&
          !isUlStart(lines[i]) &&
          !isH4(lines[i])
        ) {
          bodyLines.push(lines[i]);
          i++;
        }
        items.push({ title, body: bodyLines.join(" ") });
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    if (isUlStart(line)) {
      const items: string[] = [];
      while (i < lines.length && lines[i] && isUlStart(lines[i])) {
        items.push(lines[i].replace(/^[-•]\s+/, ""));
        i++;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (isH4(line)) {
      blocks.push({ type: "h4", text: line.slice(2, -2) });
      i++;
      continue;
    }

    const paraLines = [line];
    i++;
    while (
      i < lines.length &&
      lines[i] &&
      !isOlStart(lines[i]) &&
      !isUlStart(lines[i]) &&
      !isH4(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    blocks.push({ type: "p", text: paraLines.join(" ") });
  }

  return blocks;
}

export function KnowledgeBody({ text, onArticleLink }: KnowledgeBodyProps) {
  const blocks = parseBody(text);

  return (
    <div className="knowledge-doc-body">
      {blocks.map((block, index) => {
        const key = `block-${index}`;

        if (block.type === "h4") {
          return (
            <p key={key} className="knowledge-doc-subheading">
              {block.text}
            </p>
          );
        }

        if (block.type === "p") {
          return (
            <p key={key} className="knowledge-doc-paragraph">
              {renderInline(block.text, key, onArticleLink)}
            </p>
          );
        }

        if (block.type === "ul") {
          return (
            <ul key={key} className="knowledge-doc-ul">
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>
                  {renderInline(item, `${key}-${itemIndex}`, onArticleLink)}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <ol key={key} className="knowledge-doc-ol">
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-${itemIndex}`} className="knowledge-doc-ol-item">
                <p className="knowledge-doc-ol-title">
                  {renderInline(item.title, `${key}-t-${itemIndex}`, onArticleLink)}
                </p>
                {item.body ? (
                  <p className="knowledge-doc-ol-body">
                    {renderInline(item.body, `${key}-b-${itemIndex}`, onArticleLink)}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        );
      })}
    </div>
  );
}
