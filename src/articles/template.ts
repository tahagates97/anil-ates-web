import { escapeHtml } from "./html.ts";

export class TemplateContractError extends Error {
  constructor(slot: string) {
    super(`Missing template slot: ${slot}`);
    this.name = "TemplateContractError";
  }
}

interface OpenTag {
  openStart: number;
  openEnd: number;
  tag: string;
  selfClosing: boolean;
}

function locateById(html: string, id: string): OpenTag {
  const attr = html.indexOf(`id="${id}"`);

  if (attr < 0) {
    throw new TemplateContractError(id);
  }

  const openStart = html.lastIndexOf("<", attr);
  const openEnd = html.indexOf(">", attr);

  if (openStart < 0 || openEnd < 0) {
    throw new TemplateContractError(id);
  }

  const open = html.slice(openStart, openEnd + 1);
  const tagMatch = /^<([A-Za-z][\w:-]*)/.exec(open);

  if (!tagMatch?.[1]) {
    throw new TemplateContractError(id);
  }

  return {
    openStart,
    openEnd,
    tag: tagMatch[1],
    selfClosing: open.endsWith("/>"),
  };
}

function updateOpenTag(html: string, id: string, update: (open: string) => string): string {
  const located = locateById(html, id);
  const current = html.slice(located.openStart, located.openEnd + 1);
  return html.slice(0, located.openStart) + update(current) + html.slice(located.openEnd + 1);
}

export function fillById(html: string, id: string, inner: string): string {
  const located = locateById(html, id);

  if (located.selfClosing) {
    const open = html.slice(located.openStart, located.openEnd + 1);
    const replaced = open.replace(/\/>$/, `>${inner}</${located.tag}>`);
    return html.slice(0, located.openStart) + replaced + html.slice(located.openEnd + 1);
  }

  const close = `</${located.tag}>`;
  const closeAt = html.indexOf(close, located.openEnd + 1);

  if (closeAt < 0) {
    throw new TemplateContractError(id);
  }

  return html.slice(0, located.openEnd + 1) + inner + html.slice(closeAt);
}

export function setHiddenById(html: string, id: string, hidden: boolean): string {
  return updateOpenTag(html, id, (open) => {
    const cleaned = open.replace(/\s+hidden(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g, "");

    if (!hidden) {
      return cleaned;
    }

    return cleaned.endsWith("/>")
      ? cleaned.replace(/\/>$/, " hidden />")
      : cleaned.replace(/>$/, " hidden>");
  });
}

export function setAttributeById(html: string, id: string, name: string, value: string): string {
  const escaped = escapeHtml(value);
  const attributePattern = new RegExp(`\\s+${name}\\s*=\\s*(?:"[^"]*"|'[^']*')`);

  return updateOpenTag(html, id, (open) => {
    const without = open.replace(attributePattern, "");
    return without.endsWith("/>")
      ? without.replace(/\/>$/, ` ${name}="${escaped}" />`)
      : without.replace(/>$/, ` ${name}="${escaped}">`);
  });
}

export function replaceToken(html: string, token: string, value: string): string {
  if (!html.includes(token)) {
    throw new TemplateContractError(token);
  }

  return html.replaceAll(token, value);
}

export function replaceDataSeo(html: string, name: string, replacement: string): string {
  const marker = `data-seo="${name}"`;
  const attr = html.indexOf(marker);

  if (attr < 0) {
    throw new TemplateContractError(name);
  }

  const openStart = html.lastIndexOf("<", attr);
  const openEnd = html.indexOf(">", attr);

  if (openStart < 0 || openEnd < 0) {
    throw new TemplateContractError(name);
  }

  return html.slice(0, openStart) + replacement + html.slice(openEnd + 1);
}

export interface HeadFields {
  title: string;
  description: string | null;
  canonical: string;
  ogType: "website" | "article";
  languages: { tr: string; en: string };
  alternatesHtml: string;
  jsonLd: string | null;
  imageUrl: string | null;
}

export function applyHead(html: string, head: HeadFields): string {
  let next = replaceToken(html, "__SEO_TITLE__", escapeHtml(head.title));
  next = replaceToken(next, "__SEO_CANONICAL__", escapeHtml(head.canonical));
  next = replaceToken(next, "__SEO_TYPE__", escapeHtml(head.ogType));
  next = replaceToken(next, "__LANG_TR__", escapeHtml(head.languages.tr));
  next = replaceToken(next, "__LANG_EN__", escapeHtml(head.languages.en));

  if (head.description) {
    next = replaceToken(next, "__SEO_DESCRIPTION__", escapeHtml(head.description));
  } else {
    next = replaceDataSeo(next, "description", "");
    next = replaceDataSeo(next, "og-description", "");
  }

  next = replaceDataSeo(next, "alternates", head.alternatesHtml);
  next = replaceDataSeo(
    next,
    "jsonld",
    head.jsonLd ? `<script type="application/ld+json">${head.jsonLd}</script>` : "",
  );
  next = replaceDataSeo(
    next,
    "og-image",
    head.imageUrl ? `<meta property="og:image" content="${escapeHtml(head.imageUrl)}" />` : "",
  );

  return next;
}

export function renderAlternateLinks(
  links: readonly { hreflang: string; href: string }[],
  related: readonly { rel: string; href: string }[] = [],
): string {
  const alternates = links
    .map((link) => `<link rel="alternate" hreflang="${escapeHtml(link.hreflang)}" href="${escapeHtml(link.href)}" />`)
    .join("");
  const extras = related
    .map((link) => `<link rel="${escapeHtml(link.rel)}" href="${escapeHtml(link.href)}" />`)
    .join("");
  return alternates + extras;
}
