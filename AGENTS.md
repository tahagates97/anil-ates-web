# Agent notes

This repository is the personal site of Anıl Ateş, a lawyer registered with the İstanbul Barosu. The current version is a design-approval static site. Keep it calm, factual, and free of advertising.

## Architecture

Astro 7 builds static HTML into `dist/`. There is no adapter, no server runtime, and no client framework. Tailwind CSS 4 is attached with `@tailwindcss/vite`. TypeScript runs in strict mode (`astro/tsconfigs/strict`).

```
public/          fonts, portrait, favicon, robots.txt, Cloudflare _headers
src/components/  one Astro file per region of the page
src/layouts/     BaseLayout.astro — document shell
src/pages/       index.astro, 404.astro
src/data/        all visible copy and navigation
src/styles/      global.css — tokens, fonts, base rules
```

`index.astro` only composes the layout and sections. Copy does not live in components.

- `profile.ts` — identity, portrait, about facts, contact channels
- `navigation.ts` — section ids and in-page links
- `practice-areas.ts` — sample practice list
- `site.ts` — document title, description, robots directive

The page language is Turkish. Code identifiers and these notes are English. Do not add an i18n framework. When a second language is needed later, the strings are already outside the components.

The only client script closes the mobile disclosure on link activation and Escape. Do not add view transitions, analytics, or a client router.

## Coding standards

- Prefer semantic elements: `header`, `nav`, `main`, `section`, `footer`, `dl`, `address`, `figure`.
- One `h1` per page. Section titles are `h2`. Practice entries are `h3`.
- Type component props with an `interface`. Do not use `any`.
- Import values normally. `verbatimModuleSyntax` is on; use `import type` only for types.
- Keep sections visually distinct. Do not introduce a shared card grid.
- A new visible string belongs in `src/data`, not in a component.
- Icons come from `lucide-static` through `Icon.astro`, inlined at build time. Do not load the Lucide runtime script.

## Design principles

The site should feel like a printed monograph: warm paper, a large serif name, hairline rules, and one dark closing band. It must not look like a law-firm WordPress theme.

Use wide margins, an asymmetric two-column hero from the `md` breakpoint up, and a stacked mobile order (kicker, name, statement, link, then the portrait). Do not simply scale the desktop layout down.

Motion is limited to color, border, and a short arrow shift. `prefers-reduced-motion` removes it. Anchor scrolling is smooth and turns off for that preference.

Do not use scales of justice, gavels, courthouse columns, gold legal emblems, heavy gradients, glassmorphism, large shadows, pill cards, stock photography of other people, or scroll-jacking.

## Color and type

Tokens live in `@theme` inside `src/styles/global.css`.

| Token | Hex | Use |
| --- | --- | --- |
| `forest` | `#20332E` | Headings, header wordmark, footer ground |
| `ivory` | `#F5F3ED` | Page background |
| `ivory-deep` | `#EBE6DC` | Practice band |
| `stone` | `#B5A58E` | Rules, and text on `forest` only |
| `stone-ink` | `#5C564C` | Secondary text on ivory |
| `charcoal` | `#272B29` | Body text |
| `white` | `#FFFFFF` | Reserved |
| `mount` | `#D7CFC3` | Portrait mat |

`stone` on ivory fails WCAG text contrast. Use it for rules and for text on `forest`. Secondary text on ivory uses `stone-ink` or `charcoal`.

Headings use Cormorant Garamond 500. Navigation and body use Manrope 400 and 500. Both are self-hosted WOFF2 files with Latin and Latin Extended subsets so Turkish letters render. Do not add unused weights. Licenses are in `public/fonts/`.

## Components

- `BaseLayout` owns the document head, skip link target, header, and footer.
- `Header` is sticky, opaque ivory, with a disclosure menu below `md`.
- `Hero` carries the only `h1`.
- `SectionHeading` keeps the index and title scale consistent. The body of each section is allowed to differ.
- `TextLink` is the quiet underlined link with an arrow.
- `Icon` accepts `menu`, `x`, and `arrow-right`.

Placeholders stay visibly labeled. `placeholder: true` renders “Yer tutucu”. Real contact links exist only when `placeholder` is false and `href` is set.

## Performance and accessibility

- Static HTML, one small menu script, no layout framework on the client.
- Preload the four critical font files. `font-display: swap`.
- Hero image: `fetchpriority="high"`, explicit width and height, not lazy.
- No horizontal scroll from 320px upward. Shell padding is the page gutter.
- `lang="tr"` on the document. Names that must not be translated use `translate="no"`.
- Skip link, visible `:focus-visible` outlines, 44px menu target, and section `scroll-margin` under the sticky header.
- Contrast target is WCAG 2.2 AA. Do not fade text with opacity.
- The approval build is `noindex` via the meta tag, `robots.txt`, and `public/_headers`.

## Scope and constraints

Do not add a backend, database, API, authentication, admin, CMS, React, contact form, WhatsApp, booking flow, or analytics.

Do not invent a bar registration number, education, start date, languages, address, phone, or email. Do not claim expertise, superiority, outcomes, or client results. The Turkey Bar Association advertising rules apply: no testimonials, win statistics, guarantees, or slogans aimed at obtaining work.

Sample practice areas must stay obviously marked as samples until real areas are supplied.

Before a public launch, replace placeholders, review the copy against professional rules, and only then reconsider the noindex configuration.
