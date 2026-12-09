import { en } from "../data/en.ts";
import { identity } from "../data/identity.ts";
import { tr } from "../data/tr.ts";
import type { PageContent } from "../data/types.ts";

import { escapeHtml, safeJsonLd } from "./html.ts";
import {
  absoluteUrl,
  articlePath,
  imagePublicPath,
  isArticleImagePath,
  isArticleSlug,
  isUuid,
  listPath,
  otherLocale,
  type ArticleLocale,
} from "./paths.ts";

export interface PublicArticle {
  id: string;
  groupId: string | null;
  locale: ArticleLocale;
  title: string;
  slug: string;
  excerpt: string | null;
  category: string | null;
  coverPath: string | null;
  coverAlt: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
  content: unknown;
}

export interface PublishedTranslation {
  locale: ArticleLocale;
  slug: string;
}

const copy = { tr, en } satisfies Record<ArticleLocale, PageContent>;

export function articleCopy(locale: ArticleLocale): PageContent["articles"] {
  return copy[locale].articles;
}

export function pageTitle(heading: string): string {
  return `${heading} — ${identity.name}`;
}

function cleanText(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function validTimestamp(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function localeOf(value: unknown): ArticleLocale | null {
  return value === "tr" || value === "en" ? value : null;
}

export function parsePublicArticle(value: unknown, expectedLocale?: ArticleLocale): PublicArticle | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const row = value as Record<string, unknown>;
  const locale = localeOf(row.locale);
  const title = cleanText(row.title);
  const slug = typeof row.slug === "string" ? row.slug : "";

  const publishedAt = validTimestamp(row.published_at);

  if (
    row.status !== "published" ||
    !publishedAt ||
    new Date(publishedAt).getTime() > Date.now() ||
    !locale ||
    (expectedLocale && locale !== expectedLocale) ||
    !title ||
    !isArticleSlug(slug)
  ) {
    return null;
  }

  const coverPath = typeof row.cover_image_path === "string" && isArticleImagePath(row.cover_image_path)
    ? row.cover_image_path
    : null;
  const groupId = typeof row.translation_group_id === "string" && isUuid(row.translation_group_id)
    ? row.translation_group_id
    : null;

  return {
    id: typeof row.id === "string" ? row.id : "",
    groupId,
    locale,
    title,
    slug,
    excerpt: cleanText(row.excerpt),
    category: cleanText(row.category),
    coverPath,
    coverAlt: coverPath ? cleanText(row.cover_image_alt) : null,
    publishedAt,
    updatedAt: validTimestamp(row.updated_at),
    content: row.content,
  };
}

export function parseTranslation(value: unknown, locale: ArticleLocale): PublishedTranslation | null {
  const article = parsePublicArticle(value, locale);
  return article ? { locale: article.locale, slug: article.slug } : null;
}

export function formatArticleDate(iso: string, locale: ArticleLocale): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  }).format(new Date(iso));
}

export function formatPageStatus(template: string, current: number, total: number): string {
  return template.replaceAll("{current}", String(current)).replaceAll("{total}", String(total));
}

export function languageTargets(
  article: PublicArticle,
  translation: PublishedTranslation | null,
): { tr: string; en: string } {
  const other = otherLocale(article.locale);
  const otherHref = translation ? articlePath(other, translation.slug) : listPath(other);
  const currentHref = articlePath(article.locale, article.slug);

  return article.locale === "tr"
    ? { tr: currentHref, en: otherHref }
    : { tr: otherHref, en: currentHref };
}

export function listLanguageTargets(locale: ArticleLocale, page: number): { tr: string; en: string } {
  return {
    tr: locale === "tr" ? listPath("tr", page) : listPath("tr"),
    en: locale === "en" ? listPath("en", page) : listPath("en"),
  };
}

export interface AlternateLink {
  hreflang: string;
  href: string;
}

export function articleAlternates(
  origin: string,
  article: PublicArticle,
  translation: PublishedTranslation | null,
): AlternateLink[] {
  const self = absoluteUrl(origin, articlePath(article.locale, article.slug));
  const links: AlternateLink[] = [{ hreflang: article.locale, href: self }];

  if (translation) {
    links.push({
      hreflang: translation.locale,
      href: absoluteUrl(origin, articlePath(translation.locale, translation.slug)),
    });
  }

  const turkish = links.find((link) => link.hreflang === "tr") ?? links[0];

  if (turkish) {
    links.push({ hreflang: "x-default", href: turkish.href });
  }

  return links;
}

export function listAlternates(origin: string): AlternateLink[] {
  const turkish = absoluteUrl(origin, listPath("tr"));
  return [
    { hreflang: "tr", href: turkish },
    { hreflang: "en", href: absoluteUrl(origin, listPath("en")) },
    { hreflang: "x-default", href: turkish },
  ];
}

function coverImg(path: string, alt: string | null, loading: "eager" | "lazy"): string {
  const src = imagePublicPath(path);

  if (!src) {
    return "";
  }

  return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt ?? "")}" decoding="async" loading="${loading}" onerror="this.remove()" />`;
}

export function renderArticleEntry(article: PublicArticle, readLabel: string): string {
  const href = escapeHtml(articlePath(article.locale, article.slug));
  const image = article.coverPath ? coverImg(article.coverPath, article.coverAlt, "lazy") : "";
  const category = article.category ? `<p class="section-label">${escapeHtml(article.category)}</p>` : "";
  const excerpt = article.excerpt ? `<p class="article-excerpt">${escapeHtml(article.excerpt)}</p>` : "";
  const date = article.publishedAt
    ? `<time datetime="${escapeHtml(article.publishedAt)}">${escapeHtml(formatArticleDate(article.publishedAt, article.locale))}</time>`
    : "";

  return `<li class="article-entry"><a class="article-entry-link" href="${href}">${image}<span class="article-entry-copy">${category}<h2>${escapeHtml(article.title)}</h2>${excerpt}${date}<span class="article-read">${escapeHtml(readLabel)}</span></span></a></li>`;
}

export function renderPagination(options: {
  locale: ArticleLocale;
  page: number;
  totalPages: number;
  previous: string;
  next: string;
  status: string;
}): string {
  if (options.totalPages <= 1) {
    return "";
  }

  const prev = options.page > 1
    ? `<a href="${escapeHtml(listPath(options.locale, options.page - 1))}" rel="prev">${escapeHtml(options.previous)}</a>`
    : "";
  const next = options.page < options.totalPages
    ? `<a href="${escapeHtml(listPath(options.locale, options.page + 1))}" rel="next">${escapeHtml(options.next)}</a>`
    : "";

  return `${prev}<p class="article-page-status">${escapeHtml(options.status)}</p>${next}`;
}

export function articleJsonLd(origin: string, article: PublicArticle): string {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    inLanguage: article.locale,
    mainEntityOfPage: absoluteUrl(origin, articlePath(article.locale, article.slug)),
    author: {
      "@type": "Person",
      name: identity.name,
    },
  };

  if (article.excerpt) {
    data.description = article.excerpt;
  }

  if (article.publishedAt) {
    data.datePublished = article.publishedAt;
  }

  if (article.updatedAt) {
    data.dateModified = article.updatedAt;
  }

  if (article.coverPath) {
    const image = imagePublicPath(article.coverPath);

    if (image) {
      data.image = absoluteUrl(origin, image);
    }
  }

  return safeJsonLd(data);
}

export interface SitemapArticle {
  locale: ArticleLocale;
  slug: string;
  groupId: string | null;
  lastmod: string | null;
}

function xml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function lastmodDate(article: PublicArticle): string | null {
  const source = article.updatedAt ?? article.publishedAt;
  return source ? source.slice(0, 10) : null;
}

export function toSitemapArticle(article: PublicArticle): SitemapArticle {
  return {
    locale: article.locale,
    slug: article.slug,
    groupId: article.groupId,
    lastmod: lastmodDate(article),
  };
}

function urlEntry(loc: string, alternates: AlternateLink[] = [], lastmod: string | null = null): string {
  const links = alternates
    .map((alternate) => `<xhtml:link rel="alternate" hreflang="${xml(alternate.hreflang)}" href="${xml(alternate.href)}" />`)
    .join("");
  const modified = lastmod ? `<lastmod>${xml(lastmod)}</lastmod>` : "";
  return `<url><loc>${xml(loc)}</loc>${modified}${links}</url>`;
}

export function buildSitemap(origin: string, articles: readonly SitemapArticle[]): string {
  const staticPairs: Array<[string, string]> = [
    ["/", "/en/"],
    [listPath("tr"), listPath("en")],
  ];
  const staticEntries = staticPairs.flatMap(([turkishPath, englishPath]) => {
    const turkish = absoluteUrl(origin, turkishPath);
    const english = absoluteUrl(origin, englishPath);
    const alternates = [
      { hreflang: "tr", href: turkish },
      { hreflang: "en", href: english },
      { hreflang: "x-default", href: turkish },
    ];
    return [urlEntry(turkish, alternates), urlEntry(english, alternates)];
  });
  const groups = new Map<string, SitemapArticle[]>();

  for (const article of articles) {
    if (!article.groupId) {
      continue;
    }

    const group = groups.get(article.groupId) ?? [];
    group.push(article);
    groups.set(article.groupId, group);
  }

  const articleEntries = articles.map((article) => {
    const loc = absoluteUrl(origin, articlePath(article.locale, article.slug));
    const group = article.groupId ? groups.get(article.groupId) ?? [] : [];
    const alternates = group.length > 1
      ? [
          ...group.map((item) => ({
            hreflang: item.locale,
            href: absoluteUrl(origin, articlePath(item.locale, item.slug)),
          })),
          ...(() => {
            const turkish = group.find((item) => item.locale === "tr");
            return turkish
              ? [{
                  hreflang: "x-default",
                  href: absoluteUrl(origin, articlePath(turkish.locale, turkish.slug)),
                }]
              : [];
          })(),
        ]
      : [];

    return urlEntry(loc, alternates, article.lastmod);
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${staticEntries.join("")}${articleEntries.join("")}</urlset>\n`;
}
