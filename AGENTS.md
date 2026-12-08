# Agent notes

This repository is the bilingual website of individual attorney Talha Anıl Ateş. It is not a CV, portfolio, team, or partnership website. Keep all copy calm, factual, restrained, and compliant with Turkish attorney advertising rules.

## Architecture

Astro 7 builds static HTML into `dist/`. There is no adapter, server runtime, client framework, backend, form, CMS, analytics, or client-side router. Tailwind CSS 4 is attached with `@tailwindcss/vite`; TypeScript uses strict mode.

- `src/pages/index.astro` and `src/pages/en/index.astro` compose the Turkish and English pages.
- `src/data/tr.ts` and `src/data/en.ts` contain all language-specific visible copy.
- `src/data/identity.ts` contains the shared name, email, and portrait.
- `src/data/types.ts` defines the content model.
- `src/layouts/BaseLayout.astro` owns the document shell, metadata, header, and footer.
- `src/styles/global.css` owns local fonts, tokens, layout rules, and the hero entrance motion.

Keep `/` and `/en/` as static routes linked with canonical and `hreflang` metadata. The header uses wrapping links rather than a client-side mobile menu. Do not add a language redirect.

## Approved content scope

The page consists of hero, about, six practice areas, approach, email contact, and a legal-information footer. This content came from the owner-provided design reference and may be rendered in Turkish and English.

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
