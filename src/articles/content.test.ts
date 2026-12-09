import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { renderArticleContent, safeHref } from "./content.ts";

const STORAGE_PATH =
  "articles/11111111-1111-4111-8111-111111111111/22222222-2222-4222-8222-222222222222.webp";

describe("safe article content", () => {
  it("renders the editor's nodes and marks", () => {
    const html = renderArticleContent({
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 2 },
          content: [{ type: "text", text: "Bölüm" }],
        },
        {
          type: "heading",
          attrs: { level: 3 },
          content: [{ type: "text", text: "Alt başlık" }],
        },
        {
          type: "paragraph",
          content: [
            { type: "text", text: "Kalın", marks: [{ type: "bold" }] },
            { type: "text", text: " ve " },
            { type: "text", text: "italik", marks: [{ type: "italic" }] },
            { type: "text", text: " " },
            { type: "text", text: "çizili", marks: [{ type: "underline" }] },
            { type: "hardBreak" },
            {
              type: "text",
              text: "bağlantı",
              marks: [{ type: "link", attrs: { href: "https://example.com/a?b=1&c=2", target: "_blank", rel: "evil", onclick: "alert(1)" } }],
            },
          ],
        },
        {
          type: "bulletList",
          content: [{ type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "Madde" }] }] }],
        },
        {
          type: "orderedList",
          attrs: { start: 3, type: "a\" onclick=\"alert(1)" },
          content: [{ type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "Sıra" }] }] }],
        },
        {
          type: "blockquote",
          content: [
            {
              type: "image",
              attrs: { storagePath: STORAGE_PATH, alt: "Adliye binası", src: "javascript:alert(1)", title: "ignored" },
            },
          ],
        },
        { type: "horizontalRule" },
      ],
    });

    assert.match(html, /<h2>Bölüm<\/h2>/);
    assert.match(html, /<h3>Alt başlık<\/h3>/);
    assert.match(html, /<strong>Kalın<\/strong>/);
    assert.match(html, /<em>italik<\/em>/);
    assert.match(html, /<u>çizili<\/u>/);
    assert.match(html, /<br \/>/);
    assert.match(html, /href="https:\/\/example\.com\/a\?b=1&amp;c=2"/);
    assert.match(html, /rel="noopener noreferrer"/);
    assert.match(html, /<ul><li><p>Madde<\/p><\/li><\/ul>/);
    assert.match(html, /<ol start="3"><li><p>Sıra<\/p><\/li><\/ol>/);
    assert.match(html, /<blockquote><figure class="article-figure"><img src="\/gorseller\/articles\/11111111-1111-4111-8111-111111111111\/22222222-2222-4222-8222-222222222222\.webp" alt="Adliye binası"/);
    assert.match(html, /<hr class="gold-rule article-rule" \/>/);
    assert.equal(html.includes("onclick"), false);
    assert.equal(html.includes("javascript:"), false);
    assert.equal(html.includes("src=\"javascript:"), false);
    assert.equal(html.includes("<h1"), false);
  });

  it("escapes hostile text and drops unsafe urls and images", () => {
    const html = renderArticleContent({
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "<script>alert(1)</script>",
              marks: [
                { type: "link", attrs: { href: "javascript:alert(1)" } },
                { type: "bold" },
                { type: "code" },
              ],
            },
          ],
        },
        { type: "image", attrs: { src: "https://evil.test/a.png", storagePath: "../secret.webp", alt: "\" onload=\"alert(1)" } },
        { type: "iframe", attrs: { src: "javascript:alert(1)" } },
        { type: "paragraph", content: [{ type: "text", text: "güvenli", marks: [{ type: "link", attrs: { href: "javascript:alert(1)" } }] }] },
        { type: "paragraph", content: [{ type: "text", text: "iç", marks: [{ type: "link", attrs: { href: "/yazilar/test/" } }] }] },
        { type: "paragraph", content: [{ type: "text", text: "mail", marks: [{ type: "link", attrs: { href: "mailto:talhaanilates@gmail.com" } }] }] },
        { type: "custom", attrs: { onclick: "alert(1)" }, content: [{ type: "text", text: "<b>düz</b>" }] },
      ],
    });

    assert.match(html, /<strong>&lt;script&gt;alert\(1\)&lt;\/script&gt;<\/strong>/);
    assert.equal(html.includes("<script"), false);
    assert.equal(html.includes("javascript:"), false);
    assert.equal(html.includes("onload"), false);
    assert.equal(html.includes("<iframe"), false);
    assert.equal(html.includes("<img"), false);
    assert.equal(html.includes("<code>"), false);
    assert.match(html, /href="\/yazilar\/test\/"/);
    assert.match(html, /href="mailto:talhaanilates@gmail.com"/);
    assert.match(html, /&lt;b&gt;düz&lt;\/b&gt;/);
  });

  it("rejects unsafe href schemes", () => {
    assert.equal(safeHref("javascript:alert(1)"), null);
    assert.equal(safeHref("data:text/html,hi"), null);
    assert.equal(safeHref("//evil.test"), null);
    assert.equal(safeHref(" javascript:alert(1)"), null);
    assert.equal(safeHref("vbscript:msg"), null);
    assert.equal(safeHref("file:///etc/passwd"), null);
    assert.equal(safeHref("https://user:pass@example.com"), null);
    assert.equal(safeHref("https://example.com/yazi"), "https://example.com/yazi");
    assert.equal(safeHref("tel:+902120000000"), "tel:+902120000000");
  });

  it("returns nothing for a non-document", () => {
    assert.equal(renderArticleContent("<script>alert(1)</script>"), "");
    assert.equal(renderArticleContent({ type: "paragraph", content: [{ type: "text", text: "x" }] }), "");
  });
});
