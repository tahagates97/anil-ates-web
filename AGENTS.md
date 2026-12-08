# Agent notes

This repository is the bilingual website of individual attorney Talha Anıl Ateş. It is not a CV, portfolio, law-firm team, or partnership website. Keep all copy calm, factual, restrained, and compliant with Turkish attorney advertising rules.

## Architecture

Astro 7 builds static HTML into `dist/`. There is no adapter, server runtime, client framework, backend, form, CMS, analytics, or client-side router. Tailwind CSS 4 is attached with `@tailwindcss/vite`; TypeScript uses strict mode.

- `src/pages/index.astro` and `src/pages/en/index.astro` compose the Turkish and English pages.
- `src/data/tr.ts` and `src/data/en.ts` contain all language-specific visible copy.
- `src/data/identity.ts` contains the verified shared name, email, phone, and portrait.
- `src/data/types.ts` defines the content model.
- `src/layouts/BaseLayout.astro` owns the document shell, metadata, header, and footer.
- `src/styles/global.css` owns fonts, tokens, base rules, and the minimal entrance motion.

Keep `/` and `/en` as static routes linked with `hreflang`. The only client script closes the mobile navigation on activation and Escape.

## Content

The page consists of hero, practice areas, approach, and contact. Do not add CV timelines, employers, internships, education, certificates, volunteering, skills, language lists, bar registration details, or current employment information.

Practice areas are awaiting owner approval. Do not publish inferred or proposed areas as current services. Keep the typed `practice.areas` array easy to update once approved.

Do not make claims of expertise, specialization, superiority, results, availability, rankings, awards, or guarantees. Do not add clients, testimonials, case outcomes, advertising slogans, or facts not supplied by the owner. Do not imply a team or partnership. New visible strings belong in `src/data`, not components.

## Design

The visual direction is an editorial European boutique-law aesthetic: warm ivory paper, dark forest green, restrained bronze rules, large Cormorant Garamond headings, Manrope text, wide margins, asymmetric composition, and generous negative space.

Do not add gradients, large shadows, glass effects, neon colors, legal cliché imagery, repeated cards, excessive rounding, stock portraits, or landing-page patterns. Bronze is for hairlines and small accents, not low-contrast body text.

The portrait is `public/images/portrait.jpg`. No separate original background photograph is currently available. Do not generate or reconstruct the person or background. Preserve explicit dimensions and eager loading in the hero.

## Coding and accessibility

- Prefer semantic HTML; keep one `h1` and use `h2` for section titles.
- Type component props with interfaces; do not use `any`.
- Use `import type` for types.
- Keep static output and avoid new dependencies and unnecessary JavaScript.
- Preserve the skip link, visible focus states, 44px menu targets, keyboard behavior, and reduced-motion behavior.
- Prevent horizontal overflow from 320px upward and meet WCAG 2.2 AA contrast.
- Keep the approval build `noindex` in metadata, `robots.txt`, and `public/_headers`.

Before public launch, obtain an original portrait with its natural background, approve practice-area and approach copy, review professional-rule compliance, and only then reconsider `noindex`.
