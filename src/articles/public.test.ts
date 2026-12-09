import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import { imagePathFromParts, isArticleImagePath, isArticleSlug, parsePage } from "./paths.ts";
import { detailArticleQuery, isAllowedSupabaseKey, listArticlesQuery, sitemapQuery, translationQuery } from "./supabase.ts";
import { applyHead, fillById } from "./template.ts";
import { buildSitemap, parsePublicArticle } from "./view.ts";

const root = new URL("../../", import.meta.url);

describe("public article boundaries", () => {
  it("accepts only publishable keys", () => {
    assert.equal(isAllowedSupabaseKey("sb_publishable_example"), true);
    assert.equal(isAllowedSupabaseKey("sb_secret_example"), false);
    assert.equal(isAllowedSupabaseKey(""), false);
    const header = Buffer.from(JSON.stringify({ alg: "none" })).toString("base64url");
    const anon = Buffer.from(JSON.stringify({ role: "anon" })).toString("base64url");
    const secret = Buffer.from(JSON.stringify({ role: "service_role" })).toString("base64url");
    assert.equal(isAllowedSupabaseKey(`${header}.${anon}.sig`), true);
    assert.equal(isAllowedSupabaseKey(`${header}.${secret}.sig`), false);
  });

  it("keeps list queries on published rows", () => {
    const queries = [
      listArticlesQuery("tr", 9, 0),
      detailArticleQuery("tr", "test"),
      translationQuery("33333333-3333-4333-8333-333333333333", "en"),
      sitemapQuery(100, 0),
    ];

    for (const value of queries) {
      const query = new URL(`https://project.supabase.co/rest/v1/${value}`);
      assert.equal(query.searchParams.get("status"), "eq.published");
      const publishedAt = query.searchParams.get("published_at") ?? "";
      assert.match(publishedAt, /^lte\.\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
      const instant = new Date(publishedAt.slice(4)).getTime();
      assert.ok(Math.abs(Date.now() - instant) < 5000);
    }

    const list = new URL(`https://project.supabase.co/rest/v1/${queries[0]}`);
    assert.equal(list.searchParams.get("locale"), "eq.tr");
    assert.equal(list.searchParams.get("select")?.includes("content"), false);
    const translation = new URL(`https://project.supabase.co/rest/v1/${queries[2]}`);
    const translationSelect = translation.searchParams.get("select") ?? "";
    assert.match(translationSelect, /published_at/);
    assert.match(translationSelect, /(^|,)title(,|$)/);
    const downloadSql = readFileSync(new URL("supabase/migrations/20261209223000_article_image_download_operation.sql", root), "utf8");
    assert.match(downloadSql, /grant execute on function storage\.operation\(\) to anon/);
    assert.equal(downloadSql.includes("object.list"), false);
    assert.equal(downloadSql.includes("object.sign"), false);
    const sql = readFileSync(new URL("supabase/migrations/20261209190000_public_published_articles.sql", root), "utf8");
    assert.equal(sql.match(/status = 'published' and published_at <= now\(\)/g)?.length, 2);
    assert.match(sql, /article\.status = 'published'\s+and article\.published_at <= now\(\)/);
  });

  it("rejects traversal and unsafe image names", () => {
    assert.equal(imagePathFromParts("..", ".."), null);
    assert.equal(imagePathFromParts("11111111-1111-4111-8111-111111111111", "..%2Fsecret.webp"), null);
    assert.equal(imagePathFromParts("11111111-1111-4111-8111-111111111111", "file.svg"), null);
    const file = "22222222-2222-4222-8222-222222222222.webp";
    const owner = "11111111-1111-4111-8111-111111111111";
    const path = imagePathFromParts(owner, file);
    assert.equal(path, `articles/${owner}/${file}`);
    assert.equal(isArticleImagePath(path ?? ""), true);
    assert.equal(isArticleSlug("Test"), false);
    assert.equal(isArticleSlug("geçerli"), false);
    assert.equal(isArticleSlug("gecerli-yazi"), true);
    assert.equal(parsePage(new URL("https://site.example/yazilar/?page=0")), null);
    assert.equal(parsePage(new URL("https://site.example/yazilar/?page=2")), 2);
  });

  it("drops drafts before they can reach a sitemap", () => {
    const draft = parsePublicArticle({
      title: "Taslak",
      slug: "taslak",
      locale: "tr",
      status: "draft",
    });
    const published = parsePublicArticle({
      title: "Test",
      slug: "test",
      locale: "tr",
      status: "published",
      translation_group_id: "33333333-3333-4333-8333-333333333333",
      published_at: "2026-12-09T14:13:02.653Z",
      updated_at: "2026-12-09T14:13:02.653Z",
    });
    const scheduled = parsePublicArticle({
      title: "İleri",
      slug: "ileri",
      locale: "tr",
      status: "published",
      published_at: "2099-01-01T00:00:00.000Z",
      cover_image_path: "articles/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa/bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb.webp",
    });
    const undated = parsePublicArticle({
      title: "Tarihsiz",
      slug: "tarihsiz",
      locale: "tr",
      status: "published",
      published_at: null,
      cover_image_path: "articles/cccccccc-cccc-4ccc-8ccc-cccccccccccc/dddddddd-dddd-4ddd-8ddd-dddddddddddd.webp",
    });
    assert.equal(draft, null);
    assert.equal(scheduled, null);
    assert.equal(undated, null);
    assert.ok(published);
    const xml = buildSitemap("https://anil.example", published ? [{
      locale: published.locale,
      slug: published.slug,
      groupId: published.groupId,
      lastmod: "2026-12-09",
    }] : []);
    assert.match(xml, /https:\/\/anil\.example\/yazilar\/test\//);
    assert.match(xml, /https:\/\/anil\.example\/en\/articles\//);
    assert.equal(xml.includes("taslak"), false);
    assert.equal(xml.includes("Taslak"), false);
  });

  it("fills only the marked template slots", () => {
    const html = applyHead(
      `<title>__SEO_TITLE__</title><meta data-seo="description" content="__SEO_DESCRIPTION__" /><meta data-seo="og-description" content="__SEO_DESCRIPTION__" /><meta property="og:type" content="__SEO_TYPE__" /><link rel="canonical" href="__SEO_CANONICAL__" /><meta property="og:url" content="__SEO_CANONICAL__" /><a href="__LANG_TR__"></a><a href="__LANG_EN__"></a><meta data-seo="alternates" content="__SEO_ALTERNATES__" /><meta data-seo="jsonld" content="__SEO_JSONLD__" /><meta data-seo="og-image" content="__SEO_IMAGE__" /><h1 id="article-title"></h1>`,
      {
        title: "<script>",
        description: null,
        canonical: "https://anil.example/yazilar/test/",
        ogType: "article",
        languages: { tr: "/yazilar/test/", en: "/en/articles/" },
        alternatesHtml: `<link rel="alternate" hreflang="tr" href="https://anil.example/yazilar/test/" />`,
        jsonLd: "{\"headline\":\"<script>\"}",
        imageUrl: null,
      },
    );
    const filled = fillById(html, "article-title", "&lt;script&gt;");
    assert.equal(filled.includes("__SEO_"), false);
    assert.equal(filled.includes("name=\"description\""), false);
    assert.match(filled, /<title>&lt;script&gt;<\/title>/);
    assert.match(filled, /<h1 id="article-title">&lt;script&gt;<\/h1>/);
    assert.match(filled, /href="\/en\/articles\/"/);
  });

  it("keeps the shell contract in the Astro sources", () => {
    const layout = readFileSync(new URL("src/layouts/BaseLayout.astro", root), "utf8");
    const list = readFileSync(new URL("src/components/ArticleList.astro", root), "utf8");
    const detail = readFileSync(new URL("src/components/ArticleDetail.astro", root), "utf8");
    const header = readFileSync(new URL("src/components/Header.astro", root), "utf8");
    assert.match(layout, /__SEO_TITLE__/);
    assert.match(layout, /data-seo="alternates"/);
    assert.match(layout, /data-seo="jsonld"/);
    assert.match(layout, /data-seo="og-image"/);
    assert.match(list, /id="article-list"/);
    assert.match(list, /id="article-pagination"/);
    assert.match(list, /id="article-empty"/);
    assert.match(detail, /id="article-title"/);
    assert.match(detail, /id="article-body"/);
    assert.match(detail, /id="article-cover"/);
    assert.match(header, /data-language=/);
    assert.match(header, /data-nav=/);
  });
});
