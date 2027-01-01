"use client";

import React from "react";

interface BlogContentRendererProps {
  content: string;
  className?: string;
}

const BLOCK_HTML_REGEX =
  /<(p|h[1-6]|ul|ol|li|blockquote|div|table|thead|tbody|tr|td|th|pre|section|article|hr)\b/i;

function formatInlineMarkdown(line: string): string {
  return line
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
}

/**
 * Normalizes blog content so plain text with line breaks, bullet/numbered lists,
 * Markdown syntax, or raw HTML all render consistently in both Preview and Live modes.
 */
export function formatBlogContent(raw: string): string {
  if (!raw || !raw.trim()) return "";

  const normalized = raw.replace(/\r\n/g, "\n");

  // If the author wrote block-level HTML, keep it as-is
  if (BLOCK_HTML_REGEX.test(normalized)) {
    return normalized;
  }

  const lines = normalized.split("\n");
  const htmlParts: string[] = [];
  let inUl = false;
  let inOl = false;
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      htmlParts.push(`<p>${paragraphLines.map(formatInlineMarkdown).join("<br />")}</p>`);
      paragraphLines = [];
    }
  };

  const closeLists = () => {
    if (inUl) {
      htmlParts.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      htmlParts.push("</ol>");
      inOl = false;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    // Blank line ends current paragraph or list
    if (!trimmed) {
      flushParagraph();
      closeLists();
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      flushParagraph();
      closeLists();
      htmlParts.push("<hr />");
      continue;
    }

    // Headings (# to ######)
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      closeLists();
      const level = headingMatch[1].length;
      htmlParts.push(`<h${level}>${formatInlineMarkdown(headingMatch[2])}</h${level}>`);
      continue;
    }

    // Blockquote (> ...)
    const quoteMatch = trimmed.match(/^>\s?(.*)$/);
    if (quoteMatch) {
      flushParagraph();
      closeLists();
      htmlParts.push(`<blockquote><p>${formatInlineMarkdown(quoteMatch[1])}</p></blockquote>`);
      continue;
    }

    // Unordered list (- , * , • )
    const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
    if (ulMatch) {
      flushParagraph();
      if (inOl) {
        htmlParts.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        htmlParts.push("<ul>");
        inUl = true;
      }
      htmlParts.push(`<li>${formatInlineMarkdown(ulMatch[1])}</li>`);
      continue;
    }

    // Ordered list (1. , 2) )
    const olMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);
    if (olMatch) {
      flushParagraph();
      if (inUl) {
        htmlParts.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        htmlParts.push("<ol>");
        inOl = true;
      }
      htmlParts.push(`<li>${formatInlineMarkdown(olMatch[1])}</li>`);
      continue;
    }

    // Regular text line inside a paragraph
    closeLists();
    paragraphLines.push(line);
  }

  flushParagraph();
  closeLists();

  return htmlParts.join("\n");
}

export default function BlogContentRenderer({
  content,
  className = "",
}: BlogContentRendererProps) {
  const html = formatBlogContent(content);

  if (!html) {
    return <p className="text-gray-500">Preview will appear here...</p>;
  }

  return (
    <div
      className={`blog-content ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
