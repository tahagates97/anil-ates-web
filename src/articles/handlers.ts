import { en } from "../data/en.ts";
import { tr } from "../data/tr.ts";

import { renderArticleContent } from "./content.ts";
import { escapeHtml } from "./html.ts";
import { allowsRead, htmlResponse, imageHeaders, methodNotAllowed, textHeaders } from "./http.ts";
import { mediaTypeForImage, readBoundedBody } from "./images.ts";
import {
  ARTICLE_PAGE_SIZE,
  absoluteUrl,
  articlePath,
  imagePathFromParts,
  isArticleSlug,
  listPath,
  otherLocale,
  parsePage,
  storageObjectUrl,
  type ArticleLocale,
} from "./paths.ts";
import {
  detailArticleQuery,
  listArticlesQuery,
  readSupabaseConfig,
  sitemapQuery,
  supabaseGet,
  translationQuery,
  type ArticleRuntimeEnv,
} from "./supabase.ts";
import { applyHead, fillById, renderAlternateLinks, setAttributeById, setHiddenById } from "./template.ts";
import {
  articleAlternates,
  articleCopy,
  articleJsonLd,
  buildSitemap,
  formatArticleDate,
  formatPageStatus,
  languageTargets,
  listAlternates,
  listLanguageTargets,
  pageTitle,
  parsePublicArticle,
  parseTranslation,
  renderArticleEntry,
  renderPagination,
  toSitemapArticle,
  type PublicArticle,
} from "./view.ts";

const copy = { tr, en };

function originOf(request: Request): string {
  return new URL(request.url).origin;
}

async function readAsset(env: ArticleRuntimeEnv, request: Request, pathname: string): Promise<string | null> {
  const response = await env.ASSETS.fetch(new Request(new URL(pathname, request.url)));
  return response.ok ? response.text() : null;
}

async function readShell(env: ArticleRuntimeEnv, request: Request, name: string): Promise<string | null> {
  const paths = [`/shells/${name}/`, `/shells/${name}/index.html`, `/shells/${name}.html`];

  for (const path of paths) {
    const html = await readAsset(env, request, path);

    if (html) {
      return html;
    }
  }

  return null;
}

function plainDocument(locale: ArticleLocale, title: string, body: string): string {
  return `<!doctype html><html lang="${locale}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(title)}</title><body><main><h1>${escapeHtml(title)}</h1><p>${escapeHtml(body)}</p></main></body></html>`;
}

async function notFoundResponse(env: ArticleRuntimeEnv, request: Request): Promise<Response> {
  const html = (await readAsset(env, request, "/404.html"))
    ?? plainDocument("tr", tr.notFoundHeading, tr.notFoundBody);
  return htmlResponse(html, 404);
}

async function unavailableResponse(
  env: ArticleRuntimeEnv,
  request: Request,
  locale: ArticleLocale,
): Promise<Response> {
  const articles = articleCopy(locale);
  const html = (await readShell(env, request, `unavailable-${locale}`))
    ?? plainDocument(locale, articles.unavailableHeading, articles.unavailableBody);
  return htmlResponse(html, 503, { "retry-after": "60" });
}

function totalPages(total: number): number {
  return Math.max(1, Math.ceil(total / ARTICLE_PAGE_SIZE));
}

export async function handleArticleList(
  request: Request,
  env: ArticleRuntimeEnv,
  locale: ArticleLocale,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  if (!allowsRead(request.method)) {
    return methodNotAllowed();
  }

  const url = new URL(request.url);
  const page = parsePage(url);

  if (!page) {
    return notFoundResponse(env, request);
  }

  const config = readSupabaseConfig(env);

  if (!config) {
    return unavailableResponse(env, request, locale);
  }

  try {
    const result = await supabaseGet(
      config,
      listArticlesQuery(locale, ARTICLE_PAGE_SIZE, (page - 1) * ARTICLE_PAGE_SIZE),
      fetchImpl,
    );
    const articles = result.rows
      .map((row) => parsePublicArticle(row, locale))
      .filter((article): article is PublicArticle => article !== null);
    const total = result.total ?? (page - 1) * ARTICLE_PAGE_SIZE + articles.length;
    const pages = total === 0 ? 1 : totalPages(total);

    if (page > 1 && (articles.length === 0 || page > pages)) {
      return notFoundResponse(env, request);
    }

    const shell = await readShell(env, request, `list-${locale}`);

    if (!shell) {
      return unavailableResponse(env, request, locale);
    }

    const articlesCopy = copy[locale].articles;
    const origin = originOf(request);
    const canonical = absoluteUrl(origin, listPath(locale, page));
    const heading = page > 1
      ? `${articlesCopy.heading} — ${formatPageStatus(articlesCopy.pageStatus, page, pages)}`
      : articlesCopy.heading;
    const pagination = renderPagination({
      locale,
      page,
      totalPages: pages,
      previous: articlesCopy.previous,
      next: articlesCopy.next,
      status: formatPageStatus(articlesCopy.pageStatus, page, pages),
    });
    const related = [
      ...(page > 1 ? [{ rel: "prev", href: absoluteUrl(origin, listPath(locale, page - 1)) }] : []),
      ...(page < pages ? [{ rel: "next", href: absoluteUrl(origin, listPath(locale, page + 1)) }] : []),
    ];
    let html = applyHead(shell, {
      title: pageTitle(heading),
      description: articlesCopy.description,
      canonical,
      ogType: "website",
      languages: listLanguageTargets(locale, page),
      alternatesHtml: renderAlternateLinks(listAlternates(origin), related),
      jsonLd: null,
      imageUrl: null,
    });
    html = fillById(html, "article-list", articles.map((article) => renderArticleEntry(article, articlesCopy.read)).join(""));
    html = setHiddenById(html, "article-list", articles.length === 0);
    html = fillById(html, "article-pagination", pagination);
    html = setHiddenById(html, "article-pagination", pagination.length === 0);
    html = setHiddenById(html, "article-empty", articles.length > 0);
    return htmlResponse(html, 200);
  } catch {
    return unavailableResponse(env, request, locale);
  }
}

export async function handleArticleDetail(
  request: Request,
  env: ArticleRuntimeEnv,
  locale: ArticleLocale,
  slug: string,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  if (!allowsRead(request.method)) {
    return methodNotAllowed();
  }

  if (!isArticleSlug(slug)) {
    return notFoundResponse(env, request);
  }

  const config = readSupabaseConfig(env);

  if (!config) {
    return unavailableResponse(env, request, locale);
  }

  try {
    const result = await supabaseGet(config, detailArticleQuery(locale, slug), fetchImpl);
    const article = parsePublicArticle(result.rows[0], locale);

    if (!article || article.slug !== slug || result.rows.length !== 1) {
      return notFoundResponse(env, request);
    }

    let translation = null;

    if (article.groupId) {
      try {
        const translated = await supabaseGet(
          config,
          translationQuery(article.groupId, otherLocale(locale)),
          fetchImpl,
        );
        translation = parseTranslation(translated.rows[0], otherLocale(locale));
      } catch {
        translation = null;
      }
    }

    const shell = await readShell(env, request, `article-${locale}`);

    if (!shell) {
      return unavailableResponse(env, request, locale);
    }

    const origin = originOf(request);
    const canonicalPath = articlePath(locale, article.slug);
    const canonical = absoluteUrl(origin, canonicalPath);
    const imagePath = article.coverPath ? `/gorseller/${article.coverPath.split("/").map(encodeURIComponent).join("/")}` : null;
    let html = applyHead(shell, {
      title: pageTitle(article.title),
      description: article.excerpt,
      canonical,
      ogType: "article",
      languages: languageTargets(article, translation),
      alternatesHtml: renderAlternateLinks(articleAlternates(origin, article, translation)),
      jsonLd: articleJsonLd(origin, article),
      imageUrl: imagePath ? absoluteUrl(origin, imagePath) : null,
    });
    html = fillById(html, "article-title", escapeHtml(article.title));
    html = fillById(html, "article-category", article.category ? escapeHtml(article.category) : "");
    html = setHiddenById(html, "article-category", !article.category);

    if (article.publishedAt) {
      html = setAttributeById(html, "article-date", "datetime", article.publishedAt);
      html = fillById(html, "article-date", escapeHtml(formatArticleDate(article.publishedAt, locale)));
      html = setHiddenById(html, "article-date", false);
    }

    const cover = article.coverPath
      ? `<img src="${escapeHtml(imagePath ?? "")}" alt="${escapeHtml(article.coverAlt ?? "")}" decoding="async" />`
      : "";
    html = fillById(html, "article-cover", cover);
    html = setHiddenById(html, "article-cover", cover.length === 0);
    html = fillById(html, "article-body", renderArticleContent(article.content));
    return htmlResponse(html, 200);
  } catch {
    return unavailableResponse(env, request, locale);
  }
}

export async function handleImage(
  request: Request,
  env: ArticleRuntimeEnv,
  owner: string | undefined,
  file: string | undefined,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  if (!allowsRead(request.method)) {
    return methodNotAllowed();
  }

  const storagePath = owner && file ? imagePathFromParts(owner, file) : null;

  if (!storagePath) {
    return new Response(null, { status: 404, headers: imageHeaders("text/plain") });
  }

  const config = readSupabaseConfig(env);
  const storageUrl = config ? storageObjectUrl(config.origin, storagePath) : null;

  if (!config || !storageUrl) {
    return new Response(null, { status: 503, headers: imageHeaders("text/plain") });
  }

  try {
    const response = await fetchImpl(storageUrl, {
      headers: {
        apikey: config.key,
        authorization: `Bearer ${config.key}`,
      },
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });

    if (response.status >= 300 && response.status < 400) {
      return new Response(null, { status: 404, headers: imageHeaders("text/plain") });
    }

    if (response.status === 400 || response.status === 403 || response.status === 404) {
      return new Response(null, { status: 404, headers: imageHeaders("text/plain") });
    }

    if (!response.ok) {
      return new Response(null, { status: 503, headers: imageHeaders("text/plain") });
    }

    const bytes = await readBoundedBody(response);
    const extension = storagePath.endsWith(".png") ? "png" : storagePath.endsWith(".webp") ? "webp" : "jpg";
    const mediaType = bytes ? mediaTypeForImage(bytes, extension) : null;

    if (!bytes || !mediaType) {
      return new Response(null, { status: 404, headers: imageHeaders("text/plain") });
    }

    const body = new ArrayBuffer(bytes.byteLength);
    const view = new Uint8Array(body);

    for (let index = 0; index < bytes.byteLength; index += 1) {
      view[index] = bytes[index] ?? 0;
    }

    return new Response(body, { status: 200, headers: imageHeaders(mediaType) });
  } catch {
    return new Response(null, { status: 503, headers: imageHeaders("text/plain") });
  }
}

export async function handleSitemap(
  request: Request,
  env: ArticleRuntimeEnv,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  if (!allowsRead(request.method)) {
    return methodNotAllowed();
  }

  const config = readSupabaseConfig(env);

  if (!config) {
    return new Response(null, { status: 503, headers: textHeaders("text/plain; charset=utf-8") });
  }

  try {
    const articles = [];
    const pageSize = 100;

    for (let offset = 0; offset < 2000; offset += pageSize) {
      const result = await supabaseGet(config, sitemapQuery(pageSize, offset), fetchImpl);
      const parsed = result.rows
        .map((row) => parsePublicArticle(row))
        .filter((article): article is PublicArticle => article !== null)
        .map(toSitemapArticle);
      articles.push(...parsed);

      if (result.rows.length < pageSize) {
        break;
      }
    }

    const xml = buildSitemap(originOf(request), articles);
    return new Response(xml, {
      status: 200,
      headers: textHeaders("application/xml; charset=utf-8"),
    });
  } catch {
    return new Response(null, { status: 503, headers: textHeaders("text/plain; charset=utf-8") });
  }
}

export async function handleRobots(request: Request, env: ArticleRuntimeEnv): Promise<Response> {
  if (!allowsRead(request.method)) {
    return methodNotAllowed();
  }

  try {
    const asset = await readAsset(env, request, "/robots.txt");
    const base = asset?.trim() || "User-agent: *\nDisallow: /";
    const sitemapLine = `Sitemap: ${originOf(request)}/sitemap.xml`;
    const body = base.includes("Sitemap:") ? base : `${base}\n\n${sitemapLine}\n`;
    return new Response(body, {
      status: 200,
      headers: textHeaders("text/plain; charset=utf-8", true),
    });
  } catch {
    return new Response(null, { status: 503, headers: textHeaders("text/plain; charset=utf-8") });
  }
}

export async function handleShell(request: Request, env: ArticleRuntimeEnv): Promise<Response> {
  if (!allowsRead(request.method)) {
    return methodNotAllowed();
  }

  return notFoundResponse(env, request);
}
