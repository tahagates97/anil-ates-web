import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { handleArticleDetail, handleArticleList, handleImage, handleRobots, handleSitemap } from "./handlers.ts";
import type { ArticleRuntimeEnv } from "./supabase.ts";

const STORAGE_PATH =
  "articles/11111111-1111-4111-8111-111111111111/22222222-2222-4222-8222-222222222222.webp";
const GROUP_ID = "33333333-3333-4333-8333-333333333333";

const shell = `<!doctype html><html lang="tr"><head><title>__SEO_TITLE__</title><meta data-seo="description" name="description" content="__SEO_DESCRIPTION__" /><meta property="og:title" content="__SEO_TITLE__" /><meta data-seo="og-description" property="og:description" content="__SEO_DESCRIPTION__" /><meta property="og:type" content="__SEO_TYPE__" /><meta property="og:url" content="__SEO_CANONICAL__" /><link rel="canonical" href="__SEO_CANONICAL__" /><meta data-seo="og-image" content="__SEO_IMAGE__" /><meta data-seo="alternates" content="__SEO_ALTERNATES__" /><meta data-seo="jsonld" content="__SEO_JSONLD__" /></head><body><a data-language="tr" href="__LANG_TR__">TR</a><a data-language="en" href="__LANG_EN__">EN</a><ol id="article-list" hidden></ol><nav id="article-pagination" hidden></nav><p id="article-empty" hidden>Henüz yayımlanmış bir yazı yok.</p><p id="article-category" hidden></p><h1 id="article-title"></h1><time id="article-date" hidden datetime=""></time><figure id="article-cover" hidden></figure><div id="article-body"></div></body></html>`;

function jsonResponse(body: unknown, status: number, total?: number): Response {
  const headers = new Headers({ "content-type": "application/json" });

  if (total !== undefined) {
    const start = Array.isArray(body) && body.length > 0 ? 0 : 0;
    headers.set("content-range", `${start}-${Math.max(0, (Array.isArray(body) ? body.length : 1) - 1)}/${total}`);
  }

  return new Response(JSON.stringify(body), { status, headers });
}

function assetsFor(paths: Record<string, string> = {}): ArticleRuntimeEnv["ASSETS"] {
  return {
    fetch(input: Request | URL | string) {
      const url = new URL(typeof input === "string" ? input : input instanceof URL ? input : input.url);
      if (url.pathname.includes("unavailable")) {
        return Promise.resolve(new Response("<html><h1>Sayfa şu anda açılamıyor</h1><p>İçerik şu anda görüntülenemiyor.</p></html>", { status: 200 }));
      }
      if (url.pathname === "/404.html") {
        return Promise.resolve(new Response("<html>missing-page</html>", { status: 200 }));
      }
      if (url.pathname === "/robots.txt") {
        return Promise.resolve(new Response("User-agent: *\nDisallow: /\n", { status: 200 }));
      }
      const extra = paths[url.pathname];
      return Promise.resolve(new Response(extra ?? shell, { status: extra || url.pathname.includes("/shells/") ? 200 : 404 }));
    },
  };
}

function assertUncached(response: Response): void {
  assert.match(response.headers.get("cache-control") ?? "", /private/);
  assert.match(response.headers.get("cache-control") ?? "", /no-store/);
  assert.equal(response.headers.get("cdn-cache-control"), "no-store");
  assert.equal(response.headers.get("cloudflare-cdn-cache-control"), "no-store");
}

function env(overrides: Partial<ArticleRuntimeEnv> = {}): ArticleRuntimeEnv {
  return {
    SUPABASE_URL: "https://project.supabase.co",
    SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test",
    ASSETS: assetsFor(),
    ...overrides,
  };
}

describe("article handlers", () => {
  it("lists only published articles in the initial html", async () => {
    const calls: string[] = [];
    const response = await handleArticleList(new Request("https://anil.example/yazilar/"), env(), "tr", async (input, init) => {
      calls.push(String(input));
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer sb_publishable_test");
      return jsonResponse([
        {
          id: "1",
          title: "Taslak başlık",
          slug: "taslak",
          locale: "tr",
          status: "draft",
          excerpt: "gizli",
          published_at: "2026-12-09T12:00:00Z",
          cover_image_path: "articles/eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee/ffffffff-ffff-4fff-8fff-ffffffffffff.webp",
        },
        {
          id: "2",
          title: "Yayımlanan",
          slug: "yayimlanan",
          locale: "tr",
          status: "published",
          excerpt: "Kısa açıklama",
          category: "Sözleşmeler",
          cover_image_path: null,
          published_at: "2026-12-09T14:00:00Z",
        },
        {
          id: "3",
          title: "İleri tarih",
          slug: "ileri",
          locale: "tr",
          status: "published",
          published_at: "2099-01-01T00:00:00.000Z",
          cover_image_path: "articles/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa/bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb.webp",
        },
        {
          id: "4",
          title: "Tarihsiz",
          slug: "tarihsiz",
          locale: "tr",
          status: "published",
          published_at: null,
          cover_image_path: "articles/cccccccc-cccc-4ccc-8ccc-cccccccccccc/dddddddd-dddd-4ddd-8ddd-dddddddddddd.webp",
        },
      ], 200, 4);
    });
    const html = await response.text();
    const query = new URL(calls[0] ?? "");
    assert.equal(response.status, 200);
    assertUncached(response);
    assert.equal(query.searchParams.get("status"), "eq.published");
    assert.match(query.searchParams.get("published_at") ?? "", /^lte\./);
    assert.match(html, /Yayımlanan/);
    assert.match(html, /Kısa açıklama/);
    assert.match(html, /Sözleşmeler/);
    assert.match(html, /Yazıyı oku/);
    assert.match(html, /href="\/yazilar\/yayimlanan\/"/);
    assert.equal(html.includes("Taslak"), false);
    assert.equal(html.includes("gizli"), false);
    assert.equal(html.includes("eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee"), false);
    assert.equal(html.includes("İleri tarih"), false);
    assert.equal(html.includes("Tarihsiz"), false);
    assert.equal(html.includes("aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa"), false);
    assert.equal(html.includes("cccccccc-cccc-4ccc-8ccc-cccccccccccc"), false);
    assert.equal(html.includes("<img"), false);
  });

  it("shows a language-specific empty state without inventing articles", async () => {
    const response = await handleArticleList(new Request("https://anil.example/en/articles/"), env(), "en", async () => jsonResponse([], 200, 0));
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, /<title>Articles — Talha Anıl Ateş<\/title>/);
    assert.match(html, /id="article-empty"/);
    assert.equal(/id="article-empty"[^>]*hidden/.test(html), false);
    assert.match(html, /href="\/en\/articles\/"/);
    assert.match(html, /hreflang="tr" href="https:\/\/anil\.example\/yazilar\/"/);
  });

  it("returns 404 when a later page is outside the published range", async () => {
    const response = await handleArticleList(
      new Request("https://anil.example/yazilar/?page=2"),
      env(),
      "tr",
      async () => new Response(JSON.stringify([]), {
        status: 416,
        headers: { "content-range": "*/2" },
      }),
    );
    assert.equal(response.status, 404);
    assert.match(await response.text(), /missing-page/);
  });

  it("returns 404 for a scheduled or undated article and omits its image", async () => {
    const rows = [
      {
        slug: "ileri",
        published_at: "2099-01-01T00:00:00.000Z",
        cover: "articles/aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa/bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb.webp",
      },
      {
        slug: "tarihsiz",
        published_at: null,
        cover: "articles/cccccccc-cccc-4ccc-8ccc-cccccccccccc/dddddddd-dddd-4ddd-8ddd-dddddddddddd.webp",
      },
    ];

    for (const row of rows) {
      const response = await handleArticleDetail(
        new Request(`https://anil.example/yazilar/${row.slug}/`),
        env(),
        "tr",
        row.slug,
        async () => jsonResponse([{
          title: row.slug,
          slug: row.slug,
          locale: "tr",
          status: "published",
          published_at: row.published_at,
          cover_image_path: row.cover,
          content: {
            type: "doc",
            content: [{ type: "image", attrs: { storagePath: row.cover, alt: "gizli" } }],
          },
        }], 200, 1),
      );
      const html = await response.text();
      assert.equal(response.status, 404);
      assert.equal(html.includes(row.cover), false);
      assert.equal(html.includes("gizli"), false);
    }
  });

  it("returns 404 for an invalid page and an unknown slug", async () => {
    const page = await handleArticleList(new Request("https://anil.example/yazilar/?page=0"), env(), "tr", async () => {
      throw new Error("should not query");
    });
    const missing = await handleArticleDetail(new Request("https://anil.example/yazilar/yok/"), env(), "tr", "yok", async () => jsonResponse([], 200, 0));
    const invalid = await handleArticleDetail(new Request("https://anil.example/yazilar/BAD/"), env(), "tr", "BAD", async () => {
      throw new Error("should not query");
    });
    assert.equal(page.status, 404);
    assert.equal(missing.status, 404);
    assert.equal(invalid.status, 404);
    assertUncached(page);
    assertUncached(missing);
    assertUncached(invalid);
    assert.match(await missing.text(), /missing-page/);
  });

  it("renders a published article and falls back when the other language is not published", async () => {
    const response = await handleArticleDetail(
      new Request("https://anil.example/yazilar/test/"),
      env(),
      "tr",
      "test",
      async (input) => {
        const url = String(input);
        if (url.includes("translation_group_id=eq.")) {
          return jsonResponse([{ title: "Hidden", slug: "hidden", locale: "en", status: "draft" }], 200, 1);
        }
        return jsonResponse([{
          id: "2",
          translation_group_id: GROUP_ID,
          title: "<script>alert(1)</script>",
          slug: "test",
          locale: "tr",
          status: "published",
          excerpt: "Kısa",
          category: null,
          cover_image_path: STORAGE_PATH,
          cover_image_alt: "\"><img onerror=alert(1)>",
          published_at: "2026-12-09T14:13:02.653Z",
          updated_at: "2026-12-09T15:00:00.000Z",
          content: {
            type: "doc",
            content: [
              {
                type: "paragraph",
                content: [
                  { type: "text", text: "Metin", marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }] },
                ],
              },
              { type: "image", attrs: { storagePath: STORAGE_PATH, alt: "Kapı", src: "https://evil.test/x.png" } },
            ],
          },
        }], 200, 1);
      },
    );
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /\\u003cscript\\u003ealert\(1\)\\u003c\/script\\u003e/);
    assert.match(html, /href="\/en\/articles\/"/);
    assert.equal(html.includes("hreflang=\"en\""), false);
    assert.match(html, /src="\/gorseller\/articles\/11111111-1111-4111-8111-111111111111\/22222222-2222-4222-8222-222222222222\.webp"/);
    assert.match(html, /alt="&quot;&gt;&lt;img onerror=alert\(1\)&gt;"/);
    assert.equal(html.includes("javascript:"), false);
    assert.equal(html.includes("https://evil.test"), false);
    assert.equal(html.includes("<script>alert"), false);
    assert.match(html, /9 Aralık 2026/);
  });

  it("opens the published translation from the language switch", async () => {
    const response = await handleArticleDetail(
      new Request("https://anil.example/yazilar/test/"),
      env(),
      "tr",
      "test",
      async (input) => {
        if (String(input).includes("translation_group_id=eq.")) {
          return jsonResponse([{
            title: "English",
            slug: "english-note",
            locale: "en",
            status: "published",
            published_at: "2026-12-09T14:13:02.653Z",
          }], 200, 1);
        }
        return jsonResponse([{
          title: "Türkçe",
          slug: "test",
          locale: "tr",
          status: "published",
          translation_group_id: GROUP_ID,
          excerpt: "Kısa",
          published_at: "2026-12-09T14:13:02.653Z",
          content: { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Metin" }] }] },
        }], 200, 1);
      },
    );
    const html = await response.text();
    assert.match(html, /hreflang="en" href="https:\/\/anil\.example\/en\/articles\/english-note\/"/);
    assert.match(html, /data-language="en" href="\/en\/articles\/english-note\/"/);
    const scheduled = await handleArticleDetail(
      new Request("https://anil.example/yazilar/test/"),
      env(),
      "tr",
      "test",
      async (input) => {
        if (String(input).includes("translation_group_id=eq.")) {
          return jsonResponse([{
            title: "Later",
            slug: "later-note",
            locale: "en",
            status: "published",
            published_at: "2099-01-01T00:00:00.000Z",
          }], 200, 1);
        }
        return jsonResponse([{
          title: "Türkçe",
          slug: "test",
          locale: "tr",
          status: "published",
          translation_group_id: GROUP_ID,
          published_at: "2026-12-09T14:13:02.653Z",
          content: { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Metin" }] }] },
        }], 200, 1);
      },
    );
    const scheduledHtml = await scheduled.text();
    assert.equal(scheduledHtml.includes("later-note"), false);
    assert.match(scheduledHtml, /data-language="en" href="\/en\/articles\/"/);
  });

  it("does not describe a database failure as an empty article", async () => {
    const response = await handleArticleList(new Request("https://anil.example/yazilar/"), env(), "tr", async () => jsonResponse({ message: "database timeout supabase", code: "PGRST000" }, 500));
    const html = await response.text();
    assert.equal(response.status, 503);
    assert.match(html, /Sayfa şu anda açılamıyor/);
    assert.equal(html.includes("supabase"), false);
    assert.equal(html.includes("PGRST"), false);
    assert.equal(html.includes("Henüz yayımlanmış"), false);
  });

  it("serves only a validated storage object and ignores redirects", async () => {
    const calls: string[] = [];
    const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const ok = await handleImage(
      new Request("https://anil.example/gorseller/articles/11111111-1111-4111-8111-111111111111/22222222-2222-4222-8222-222222222222.webp"),
      env(),
      "11111111-1111-4111-8111-111111111111",
      "22222222-2222-4222-8222-222222222222.png",
      async (input) => {
        calls.push(String(input));
        return new Response(png, { status: 200, headers: { "content-type": "text/html" } });
      },
    );
    assert.equal(ok.status, 200);
    assert.equal(ok.headers.get("content-type"), "image/png");
    assertUncached(ok);
    assert.match(calls[0] ?? "", /^https:\/\/project\.supabase\.co\/storage\/v1\/object\/article-images\/articles\//);
    const blocked = await handleImage(new Request("https://anil.example/gorseller/articles/x/y"), env(), "..", "passwd", async () => {
      throw new Error("proxy");
    });
    assert.equal(blocked.status, 404);
    assertUncached(blocked);
    const redirected = await handleImage(
      new Request("https://anil.example/image"),
      env(),
      "11111111-1111-4111-8111-111111111111",
      "22222222-2222-4222-8222-222222222222.jpg",
      async () => new Response(null, { status: 302, headers: { location: "https://evil.test/secret" } }),
    );
    assert.equal(redirected.status, 404);
    const hostile = await handleImage(
      new Request("https://anil.example/image"),
      env(),
      "11111111-1111-4111-8111-111111111111",
      "22222222-2222-4222-8222-222222222222.jpg",
      async () => new Response("<script>alert(1)</script>", { status: 200, headers: { "content-type": "image/jpeg" } }),
    );
    assert.equal(hostile.status, 404);
  });

  it("refuses a secret key before calling Supabase", async () => {
    let called = false;
    const response = await handleArticleList(
      new Request("https://anil.example/yazilar/"),
      env({ SUPABASE_PUBLISHABLE_KEY: "sb_secret_nope" }),
      "tr",
      async () => {
        called = true;
        return jsonResponse([], 200, 0);
      },
    );
    assert.equal(called, false);
    assert.equal(response.status, 503);
  });

  it("builds a sitemap from published rows and keeps robots closed", async () => {
    const sitemap = await handleSitemap(new Request("https://anil.example/sitemap.xml"), env(), async () => jsonResponse([
      { title: "Taslak", slug: "taslak", locale: "tr", status: "draft", published_at: "2026-12-09T14:13:02.653Z" },
      { title: "İleri", slug: "ileri", locale: "tr", status: "published", published_at: "2099-01-01T00:00:00.000Z" },
      { title: "Tarihsiz", slug: "tarihsiz", locale: "tr", status: "published", published_at: null },
      {
        title: "Test",
        slug: "test",
        locale: "tr",
        status: "published",
        translation_group_id: GROUP_ID,
        published_at: "2026-12-09T14:13:02.653Z",
        updated_at: "2026-12-09T14:13:02.653Z",
      },
    ], 200, 2));
    const xml = await sitemap.text();
    assert.equal(sitemap.status, 200);
    assertUncached(sitemap);
    assert.match(xml, /\/yazilar\/test\//);
    assert.equal(xml.includes("taslak"), false);
    assert.equal(xml.includes("ileri"), false);
    assert.equal(xml.includes("tarihsiz"), false);
    const robots = await handleRobots(new Request("https://anil.example/robots.txt"), env());
    const text = await robots.text();
    assert.match(text, /Disallow: \//);
    assert.match(text, /Sitemap: https:\/\/anil\.example\/sitemap\.xml/);
  });
});
