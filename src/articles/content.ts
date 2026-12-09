import { escapeHtml, neutralizeMarkers } from "./html.ts";
import { imagePublicPath, isArticleImagePath } from "./paths.ts";

const MAX_DEPTH = 30;
const MAX_NODES = 4000;
const ALT_MAX_LENGTH = 300;
const HREF_MAX_LENGTH = 2000;

interface RenderState {
  nodes: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function childrenOf(value: Record<string, unknown>): unknown[] {
  return Array.isArray(value.content) ? value.content : [];
}

function normalizeAlt(value: string): string {
  let normalized = "";

  for (const character of neutralizeMarkers(value)) {
    const code = character.codePointAt(0) ?? 0;

    if (code < 32 || code === 127) {
      continue;
    }

    normalized += character;

    if (normalized.length >= ALT_MAX_LENGTH) {
      break;
    }
  }

  return normalized.slice(0, ALT_MAX_LENGTH);
}

export function safeHref(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();

  if (!trimmed || trimmed.length > HREF_MAX_LENGTH || /[\u0000-\u001F\u007F\s]/.test(trimmed)) {
    return null;
  }

  if (trimmed.startsWith("#")) {
    return /[\\<>"`]/.test(trimmed) ? null : trimmed;
  }

  if (trimmed.startsWith("/")) {
    if (trimmed.startsWith("//") || trimmed.startsWith("/\\") || trimmed.includes("\\")) {
      return null;
    }

    return /[<>"`]/.test(trimmed) ? null : trimmed;
  }

  try {
    const url = new URL(trimmed);

    if (!["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) {
      return null;
    }

    if (url.username || url.password) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

function renderMarks(node: Record<string, unknown>, text: string): string {
  if (!Array.isArray(node.marks)) {
    return text;
  }

  return node.marks.reduce<string>((marked, mark) => {
    if (!isRecord(mark) || typeof mark.type !== "string") {
      return marked;
    }

    switch (mark.type) {
      case "bold":
        return `<strong>${marked}</strong>`;
      case "italic":
        return `<em>${marked}</em>`;
      case "underline":
        return `<u>${marked}</u>`;
      case "link": {
        const href = safeHref(isRecord(mark.attrs) ? mark.attrs.href : undefined);

        if (!href) {
          return marked;
        }

        const escapedHref = escapeHtml(href);
        const external = href.startsWith("http://") || href.startsWith("https://");
        const extra = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a href="${escapedHref}"${extra}>${marked}</a>`;
      }
      default:
        return marked;
    }
  }, text);
}

function renderChildren(node: Record<string, unknown>, depth: number, state: RenderState): string {
  return childrenOf(node)
    .map((child) => renderNode(child, depth + 1, state))
    .join("");
}

function headingTag(node: Record<string, unknown>): "h2" | "h3" {
  const level = isRecord(node.attrs) ? node.attrs.level : undefined;
  return level === 3 ? "h3" : "h2";
}

function orderedStart(node: Record<string, unknown>): string {
  const start = isRecord(node.attrs) ? node.attrs.start : undefined;

  if (typeof start !== "number" || !Number.isInteger(start) || start <= 1 || start > 1000) {
    return "";
  }

  return ` start="${start}"`;
}

function renderImage(node: Record<string, unknown>): string {
  const attributes = isRecord(node.attrs) ? node.attrs : {};
  const storagePath = attributes.storagePath;

  if (typeof storagePath !== "string" || !isArticleImagePath(storagePath)) {
    return "";
  }

  const src = imagePublicPath(storagePath);

  if (!src) {
    return "";
  }

  const alt = typeof attributes.alt === "string" ? normalizeAlt(attributes.alt) : "";
  return `<figure class="article-figure"><img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" decoding="async" /></figure>`;
}

function renderNode(value: unknown, depth: number, state: RenderState): string {
  if (depth > MAX_DEPTH || state.nodes >= MAX_NODES || !isRecord(value)) {
    return "";
  }

  state.nodes += 1;
  const type = typeof value.type === "string" ? value.type : "";

  if (type === "text") {
    return typeof value.text === "string" ? renderMarks(value, escapeHtml(value.text)) : "";
  }

  if (type === "image") {
    return renderImage(value);
  }

  if (type === "hardBreak") {
    return "<br />";
  }

  if (type === "horizontalRule") {
    return '<hr class="gold-rule article-rule" />';
  }

  const children = renderChildren(value, depth, state);

  switch (type) {
    case "doc":
    case "listItem":
      return type === "listItem" ? `<li>${children}</li>` : children;
    case "paragraph":
      return `<p>${children}</p>`;
    case "heading": {
      const tag = headingTag(value);
      return `<${tag}>${children}</${tag}>`;
    }
    case "bulletList":
      return `<ul>${children}</ul>`;
    case "orderedList":
      return `<ol${orderedStart(value)}>${children}</ol>`;
    case "blockquote":
      return `<blockquote>${children}</blockquote>`;
    default:
      return children;
  }
}

export function renderArticleContent(value: unknown): string {
  if (!isRecord(value) || value.type !== "doc" || !Array.isArray(value.content)) {
    return "";
  }

  return renderChildren(value, 0, { nodes: 0 });
}
