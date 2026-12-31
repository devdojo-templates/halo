# Halo — design system

## Atmosphere

A pastel-washed personal portfolio in the mold of the calmest Framer
designer sites: a persistent identity hero — avatar, name, one-line bio,
two pill actions — pinned above every page while floating tab-pills swap
the content beneath it. A soft aurora of lavender, sky, and blush glows in
the top corner of every page; everything else is near-monochrome ink on
paper. Projects live in pastel artwork cards, writings in a quiet hairline
list. The site should read like one person's profile card, not a website.

## Colors

Every color is a semantic token defined once in `src/css/site.css`
via `@theme`. Markup only ever uses the token utilities — never a raw
`bg-zinc-*` or hex.

| Role | Token | Value |
|---|---|---|
| Page ground | `canvas` | `#fafafa` |
| Cards, pills, chips | `surface` | `#ffffff` |
| Headings, primary text | `ink` | `#0a1420` |
| Secondary text | `muted` | `#5b6672` |
| Tertiary text, meta | `faint` | mix of muted → canvas (kept ≥3:1 on canvas) |
| Hairlines | `line` | `rgba(10,20,32,0.08)` |
| Solid pill buttons | `accent` | `#0a1420` |
| Text on accent | `accent-ink` | `#fafafa` |
| Aurora tints (decor only) | `aurora-lavender/sky/blush/mint/peach` | pastels |

The aurora tints are decoration — the page wash and the project-card
grounds — and never carry text. The template is deliberately light-only:
the pastel-on-paper calm IS the design. Do not add a dark mode or introduce
any new hue when editing; emphasis comes from scale, weight, and whitespace.

## Typography

**Manrope** carries the whole site (loaded once in the layout head).

- Display (`font-display`, weight 600–700, `tracking-tight`): the hero
  name, section headings, project and writing titles.
- Body (`font-sans`, weight 400–500): paragraphs and UI. Body text is
  `text-base` at line-height ~1.65; meta and captions are `text-sm` in
  `muted` or `faint`.
- Scale: hero name `text-4xl sm:text-5xl`; section headings `text-2xl`;
  card titles `text-base font-medium`; prose h2 `text-xl`.

## Spacing & Radius

- Sections run `py-10 sm:py-14` for stacked blocks and `py-14 sm:py-20` for
  the writing list; the hero clears the floating tab nav with `pt-28`. One
  container everywhere: `max-w-5xl px-5 sm:px-8` — including the 68ch reading
  columns, which cap their width but stay on the page's left edge so posts
  line up with the back pill and the footer.
- Pills (buttons, tabs, chips) are `rounded-full`. Project artwork and the
  case-study hero are `rounded-3xl`; the polaroid frame is `rounded-xl` with
  its photo one step tighter at `rounded-lg`.
- Hairlines (`border-line`) separate list rows and footer; no heavy
  shadows — cards float on their artwork, the polaroid gets one soft
  layered shadow.

## Components

- **Tab nav** — a floating centered pill container (`bg-surface/70`,
  backdrop blur, hairline ring). The active tab is a soft ink-tinted pill;
  weight never changes between states. It scrolls horizontally rather than
  wrapping when the labels outgrow a narrow screen.
- **Hero** — left-aligned identity block on every top-level page: 56px
  avatar in a spinning halo ring, name, bio capped at ~44ch, one solid
  `accent` pill + one ghost action.
- **Project card** — full-bleed pastel artwork in a `rounded-3xl` frame,
  caption below the card in `muted`. It stacks (title, then client · year)
  and only becomes a title-left / meta-right row at `lg`, where the
  half-width column is wide enough that a long title cannot collide.
- **Writing row** — hairline-divided list row: title, date, read time, an
  arrow that nudges on hover.
- **Footer** — identity block, link column, contact column with a
  copy-email button (flips to "Copied!") and a schedule link.

## Voice

First person, quiet confidence, specific nouns, no hype. Sentences carry
their own weight — no exclamation marks, no "passionate about". Project
copy names the problem before the craft.

## Anti-patterns

- No dark mode, no new hues, no gradients on text.
- Never set `border-radius` inside the global `:focus-visible` rule — the
  outline already follows each element's own radius, and overriding it
  squares off every `rounded-full` pill the moment it takes focus.
- No card grids of icon + heading + blurb; the two card shapes above are
  the only cards.
- No uppercase eyebrows, no section numbers, no emoji as icons.
- Never bury the hero: the identity block stays first on every top-level
  page.

## Tokens

```css
@theme {
    --color-canvas: #fafafa;
    --color-surface: #ffffff;
    --color-line: rgb(10 20 32 / 0.08);
    --color-ink: #0a1420;
    --color-muted: #5b6672;
    --color-faint: color-mix(in oklab, #5b6672 78%, #fafafa);
    --color-accent: #0a1420;
    --color-accent-ink: #fafafa;
    --color-aurora-lavender: #c9b8f4;
    --color-aurora-sky: #b7d3f3;
    --color-aurora-blush: #f4c6de;
    --color-aurora-mint: #c9ead9;
    --color-aurora-peach: #f7ddc0;
    --font-display: "Manrope", ui-sans-serif, system-ui, sans-serif;
    --font-sans: "Manrope", ui-sans-serif, system-ui, sans-serif;
    --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
}
```
