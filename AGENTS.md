# Agent notes

This repository is the bilingual website of individual attorney Talha Anıl Ateş. It is not a CV, portfolio, team, or partnership website. Keep all copy calm, factual, restrained, and compliant with Turkish attorney advertising rules.

## Architecture

Astro 7 builds the public homepage into static HTML in `dist/`. There is no Astro adapter, client framework, form, CMS, analytics, or client-side router. Tailwind CSS 4 is attached with `@tailwindcss/vite`; TypeScript uses strict mode. Do not install an SSR adapter or move the site to the Cloudflare Workers platform.

Published articles are rendered per request by Cloudflare Pages Functions in `/functions`. The functions read published rows from the existing Supabase project with the publishable key, then fill Astro-built HTML shells from `dist/shells/`. Article titles, text, and SEO metadata are in the first HTML response. Publishing or unpublishing does not require a GitHub push or a new build.

- `src/pages/index.astro` and `src/pages/en/index.astro` compose the Turkish and English homepages.
- `src/pages/shells/` builds the article list, article detail, and unavailable-page shells. Direct visits are answered with 404 by `functions/shells/[[path]].ts`.
- `src/data/tr.ts` and `src/data/en.ts` contain all language-specific visible copy.
- `src/data/identity.ts` contains the shared name, email, and portrait.
- `src/data/types.ts` defines the content model.
- `src/articles/` validates paths, renders Tiptap JSON, and builds the function responses.
- `src/layouts/BaseLayout.astro` owns the document shell, metadata, header, and footer.
- `src/styles/global.css` owns local fonts, tokens, layout rules, and the hero entrance motion.

Keep `/` and `/en/` as static routes linked with canonical and `hreflang` metadata. Article routes follow the same language split: `/yazilar/` and `/yazilar/{slug}/` in Turkish, `/en/articles/` and `/en/articles/{slug}/` in English. The header uses wrapping links rather than a client-side mobile menu. Do not add a language redirect.

The language switch on an article opens the other published version in the same `translation_group_id`. A missing or unpublished translation goes to that language’s article list. Draft translations are not linked or advertised with `hreflang`.

## Approved content scope

The homepage consists of hero, about, six practice areas, approach, email contact, and a legal-information footer. Published articles are an additional section. Homepage and footer copy came from the owner-provided design reference and may be rendered in Turkish and English. Article text is stored by the owner and must be rendered as written; do not invent excerpts, dates, categories, descriptions, or promotional lines.

Do not reintroduce named employers, office names, a career timeline, certificates, awards, clients, testimonials, case outcomes, bar registration details, a telephone number, or current-employment details. Do not make claims of specialization, superiority, results, rankings, constant availability, or guarantees. Do not imply a team or partnership.

New visible strings belong in `src/data`, not components. The email meeting-request subject must remain language-specific.

## Design

Follow the approved letterhead-inspired reference: `#F3EFE6` background, `#F8F5EE` paper, `#1F332C` ink, restrained gold details, Cormorant Garamond headings, Manrope text, wide negative space, double hero frames, and thin gold gradient rules.

Do not add large shadows, neon colors, legal cliché imagery, repeated cards, excessive rounding, or generic landing-page patterns. The only animation is the subtle hero entrance and it must respect reduced motion.

The about portrait is `public/images/portrait-reference.webp`, extracted from the owner-provided reference. It is temporary and should later be replaceable by changing the single portrait entry in `src/data/identity.ts`. Do not generate or reconstruct the person.

The local font set currently contains Cormorant Garamond 500 normal and Manrope 400–500 normal. Italic Cormorant text uses browser synthesis until an approved local italic file is supplied.

## Accessibility and publishing

- Keep one `h1`; use `h2` for section titles and semantic lists/description lists.
- Type component props with interfaces; do not use `any`.
- Preserve the skip link, visible focus states, 44px navigation targets, keyboard access, and reduced-motion behavior.
- Prevent horizontal overflow from 320px upward and meet WCAG 2.2 AA contrast.
- Use CSS `hyphens: auto` on language-tagged prose. Do not inject soft hyphens into text, names, headings, email addresses, or URLs.
- Keep the approval build `noindex` in metadata, `robots.txt`, and `public/_headers`.

Before public launch, approve the portrait and all legal/advertising-rule language, then reconsider `noindex`.

## Articles and Supabase

The existing `public.articles` table is the only article source. Do not create a new database. Visible rows require `status = published`, `published_at <= now()`, a valid `tr` or `en` locale, a title, and a slug of lowercase letters, digits, and single hyphens. Drafts, future dates, and a missing publication time stay private, including images referenced only by those rows. List order is `published_at` descending. `translation_group_id` relates language versions; it is not the image folder id.

Tiptap content is JSON, never a stored HTML string. The public renderer allows `doc`, `paragraph`, `heading` levels 2 and 3, `bulletList`, `orderedList`, `listItem`, `blockquote`, `image`, `horizontalRule`, `hardBreak`, and the marks `bold`, `italic`, `underline`, and `link`. Any other heading level is rendered as `h2`, never as a second `h1`. Unknown nodes are unwrapped to their children. Unknown marks are ignored. Text and attributes are escaped. Links allow only `http`, `https`, `mailto`, `tel`, a single-slash path, or a hash. `javascript:`, `data:`, protocol-relative URLs, and embedded credentials are dropped. Images render only when `attrs.storagePath` matches `articles/{uuid}/{uuid}.webp|png|jpg`; their public URL is `/gorseller/...`.

`article-images` stays private. Apply the SQL manually in this order, never from the app or a build:

1. Read `supabase/checks/20261209190000_public_published_articles_precheck.sql`. If `storage.allow_only_operation(text)` is absent, stop. Do not create a SELECT policy without the operation check.
2. `supabase/migrations/20261209190000_public_published_articles.sql` adds anon SELECT for published articles and for storage objects referenced by a published cover path or image node.
3. `supabase/migrations/20261209223000_article_image_download_operation.sql` grants anon execute on `storage.operation()` and replaces the storage operation check. Anon may only directly download a referenced published file, including the object-info read that accompanies that download. Listing, signed URLs, and writes stay closed.

Neither migration grants anon writes, alters admin policies, or makes the bucket public. Both files are already applied to the existing Supabase project in this order.

Function responses, including article HTML, sitemap, robots, 404, and 503, use `Cache-Control: private, no-store` plus CDN no-store headers. Image responses use the same cache directives, so an unpublished article or image is not served from a later cache hit. A missing image does not prevent the article HTML from being returned. A Supabase failure returns HTTP 503 with the calm unavailable shell. An unknown, unpublished, or invalid article returns the real HTTP 404 page. Do not present either failure as an empty list.

Only `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` may be configured, as Pages Function variables or local `.dev.vars`. The key must be an `sb_publishable_` key or an anon JWT. Secret and `service_role` keys are rejected and must never be placed in frontend code, `dist/`, or a public variable. `public/_routes.json` invokes functions only for article, image, sitemap, robots, and shell paths; the homepage remains static.

`/sitemap.xml` is generated per request from published articles plus `/`, `/en/`, `/yazilar/`, and `/en/articles/`. `robots.txt` still disallows crawling while the approval `noindex` policy is in force, and appends the current host’s sitemap URL.
