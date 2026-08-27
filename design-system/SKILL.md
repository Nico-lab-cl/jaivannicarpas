---
name: carpas-jaivanni-design
description: Use this skill to generate well-branded interfaces and assets for Carpas Jaivanni, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for protoyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## The one rule to never break

Coral `#EA6852` belongs to the primary action and nothing else. No coral links, no coral
decorative icons, no coral headline words. If coral appears anywhere that is not the single
conversion CTA, the design is wrong.

## Fast orientation

- `readme.md` — brand context, content fundamentals, visual foundations, iconography, full index
- `styles.css` — link this one file; it imports everything in `tokens/`
- `components/*/` — React primitives, each with a `.d.ts` contract and a `.prompt.md` usage note
- `ui_kits/sitio-web/` — the website recreation: home, quote form, size configurator, error states
- `guidelines/*.card.html` — foundation specimens
- `assets/logo/`, `assets/photos/` — real brand files. Never retype the wordmark

Copy is Chilean Spanish, formal *usted*, concrete, no emoji. Unknown figures stay as visible
`[[CONFIRMAR: …]]` markers rather than invented numbers.
