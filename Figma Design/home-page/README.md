# Home page — design handoff for a coding agent

You are implementing this screen in code. **Everything you need is in this folder.**
You do not have access to Figma and you do not need it. Do not ask for the Figma file,
do not guess at values that are written down here, and do not invent anything that is not.

| | |
|---|---|
| Frame | `Home page` |
| Size | 1512 × 5114 px |
| Layers | 561 (max depth 9) |
| Text nodes | 136 |
| Components | 21 |
| Icons | 45 · Images 28 |
| Tokens | 0 variables · 0 shared styles |
| Fonts | 0 |
| Designer notes | 0 |
| Exact export | no — read `coverage.json` |

## 1. Read these in this order

1. **`outline.md`** — the map. One line per layer: role, name, size, layout, text preview.
   Read this first, always. It is cheap and it tells you what the screen *is* before you
   spend context on detail.
2. **`preview/frame.png`** — look at it. This is the target. Everything else in this
   bundle describes this image; if your code and this image disagree, your code is wrong.
3. **`design/structure.json`** — the full semantic tree. Exact values for every layer.
4. **`tokens/`** — design tokens. Wire these up *before* writing components.
5. **`coverage.json`** — everything this export could not represent exactly.
   Read it. It is short, and it is the list of places where you must not trust the JSON blindly.

## 2. What is in this bundle

| Path | What it is |
|---|---|
| `outline.md` | One line per layer. Start here. |
| `design/structure.json` | The semantic tree — layout, style, text, tokens, components. |
| `preview/frame.png` | 2× render of the frame. The visual target. |
| `tokens/tokens.json` | Design tokens in W3C DTCG format. |
| `tokens/tokens.css` | The same tokens as CSS custom properties. Paste into your stylesheet. |
| `tokens/tailwind.theme.js` | Tailwind `theme.extend` fragment pointing at those CSS variables. |
| `tokens/styles.json` | Shared Figma styles (fill / text / effect / grid). |
| `tokens/fonts.json` | Families, weights, sizes in use, plus a ready webfont URL. |
| `assets/icons/*.svg` | Every icon, already vectorised. Reference these files. |
| `assets/images/*` | Original image bytes at full resolution. |
| `coverage.json` | Everything that could not be represented exactly. |
| `design/raw-figma.json` | Unmodified Figma REST payload. The tie-breaker when `structure.json` looks wrong. |

## 3. The accuracy contract

These are not suggestions. Breaking any one of them produces a screen that looks
"about right" and is wrong.

1. **Never invent a number.** Every spacing, size, radius, weight and colour is in
   `structure.json`. If a value is not there, it is not in the design — do not add it.
2. **Never round a value to a "nicer" one.** `13` does not become `12`. `17.5` does not
   become `18`. If the design says 13, the code says 13.
3. **Never substitute a token.** If a node has `tokens.fill`, emit that token. Do not
   emit the hex it happens to resolve to today, and do not pick "the closest" token from
   your own system.
4. **Never skip a layer.** Every node in `structure.json` that is not `hidden` must exist
   in your output. If you decide a wrapper is unnecessary, its padding, gap and alignment
   still have to land somewhere.
5. **Never redraw an icon.** The SVG files in `assets/icons/` are the icons. Reference
   them. Do not substitute an icon-font glyph or a lookalike from a library.
6. **Never invent copy.** Text is in `text.characters`, exactly as written, including
   capitalisation, punctuation and whitespace.
7. **Treat `annotations` as requirements.** A designer wrote them on purpose.
8. **When two sources disagree**, trust in this order: `preview/frame.png` (what it looks
   like) → `design/raw-figma.json` (ground truth) → `design/structure.json` (interpreted)
   → your own instinct (last).

## 4. How to read `structure.json`

Each node has these fields. Everything is optional except `id`, `name`, `type`, `role`, `box`.

| Field | Meaning | What to do with it |
|---|---|---|
| `role` | What the layer *is* (`button`, `card`, `nav`, `heading`…) | Choose the HTML element / component from this, not from the layer name |
| `box` | Position and size in the parent's space | Use as a fallback only — prefer `layout` |
| `layout` | Auto-layout: direction, gap, padding, alignment, sizing | This is your flexbox. See §5 |
| `inferredLayout` | Figma's guess for a frame with **no** auto-layout | Use it when `layout.mode` is `none`; it is what Figma's own Dev Mode uses |
| `style` | fills, stroke, radius, effects, opacity | Straight CSS. Values are already CSS-ready strings |
| `text` | Characters plus per-run typography | See §7 |
| `tokens` | field → design-token name | **Highest priority.** Emit the token, not the literal |
| `styles` | Linked shared Figma style names | A second token signal when `tokens` is absent |
| `component` | Main component, variant props, overrides | See §9 |
| `asset` | Path to an SVG or image file in this bundle | Reference the file |
| `css` | Figma's own Inspect-panel CSS for the node | Cross-check your output against it |
| `annotations` | Designer notes from Dev Mode | Requirements. Read every one |
| `reactions` | Prototype interactions | Routing, modals, theme switches |
| `scroll` | The frame scrolls on this axis | Add `overflow` and a height constraint |
| `truncated` | Subtree omitted by the depth budget | Re-export with a larger depth if you need it |

## 5. Layout translation

Figma auto-layout maps onto flexbox almost exactly. Use this table and nothing else.

| `layout` field | Value | CSS |
|---|---|---|
| `mode` | `row` | `display:flex; flex-direction:row` |
| `mode` | `column` | `display:flex; flex-direction:column` |
| `mode` | `grid` | `display:grid` with `gridColumns` / `gridRows` |
| `mode` | `none` | Not auto-laid-out — use `inferredLayout`, or absolute positioning with `constraints` |
| `gap` | number | `gap` (main axis) |
| `rowGap` | number | `row-gap` when `wrap` is true |
| `padding` | `[top, right, bottom, left]` | `padding` |
| `justify` | `flex-start` / `center` / `flex-end` / `space-between` | `justify-content` |
| `align` | `flex-start` / `center` / `flex-end` / `baseline` | `align-items` |
| `wrap` | `true` | `flex-wrap:wrap` |
| `widthMode` | `fixed` | `width: <box.width>px` |
| `widthMode` | `hug` | `width: fit-content` (or leave intrinsic) |
| `widthMode` | `fill` | `flex:1` / `align-self:stretch` — **never a hard-coded width** |
| `heightMode` | same three | as above on the block axis |
| `grow` | `1` | `flex-grow:1` |
| `selfAlign` | value | `align-self` |
| `minWidth` / `maxWidth` | number | `min-width` / `max-width` |
| `absolute` | `true` | `position:absolute` — parent needs `position:relative` |
| `constraints` | `{horizontal, vertical}` | Anchor: `MIN`→top/left, `MAX`→bottom/right, `CENTER`→centred, `STRETCH`→both edges, `SCALE`→percentage |
| `clipsContent` | `true` | `overflow:hidden` |
| `grids` | array | The responsive column grid. Build breakpoints against these, not against the frame width |

**The single most important line in this table is `widthMode: fill`.** A layer set to
fill is responsive by intent. Writing its current pixel width instead is the most common
way an otherwise-correct implementation ends up rigid and broken on other screen sizes.

## 6. Tokens

A `tokens` object on a node means that value came from a design system variable.
Emit the variable, not the value it resolves to.

```
"tokens": { "fills[0]": "color/brand/primary", "cornerRadius": "radius/md" }
```

→ `background: var(--color-brand-primary); border-radius: var(--radius-md);`

- `tokens/tokens.css` already declares every one of those custom properties. Import it
  before anything else and the variables resolve for free.
- Where a node has no `tokens` but does have `styles`, the shared style name is the token.
- Where it has neither, the literal in `style` is the design intent — use it as-is.

## 7. Text

- `text.characters` is the copy. Reproduce it exactly.
- `text.segments` is the list of styled runs. **One segment means one uniform style** —
  render it as a single element. **More than one segment means mixed formatting inside
  one paragraph** — you need nested `<span>`s, not separate blocks.
- `lineHeight` is already a CSS string (`24px` or `140%`). Do not convert it.
- `letterSpacing` in `%` is relative to font size: `em` is the correct CSS unit
  (`2%` → `0.02em`).
- `textCase: UPPER` is `text-transform:uppercase` — do **not** uppercase the characters
  themselves; screen readers and copy-paste both suffer.
- `truncation: ENDING` with `maxLines` is `-webkit-line-clamp` (or `text-overflow:ellipsis`
  for a single line).
- `direction: rtl` means the copy is right-to-left. Set `dir="rtl"` and use logical
  properties (`padding-inline-start`, not `padding-left`).
- Text with `widthMode: hug` must not be given a fixed width; it sizes to its content.

## 8. Icons and images

- Every `asset.file` path is a real file in this bundle. Copy it into your project and
  reference it. Inline the SVG only when you need to recolour it with `currentColor`.
- Identical icons were written once and shared, so two nodes may point at the same file.
  That is not a mistake.
- Image fills carry `scaleMode`: `FILL` → `object-fit:cover`, `FIT` → `object-fit:contain`,
  `CROP` → cover plus the crop offset, `TILE` → `background-repeat`.
- An icon's colour usually comes from its fill token, not from the SVG. If the SVG has a
  hard-coded fill and the node has a `tokens.fills` entry, the token wins.

## 9. Components

A node with `component.isInstance: true` is a reusable component, not one-off markup.

1. **Check your codebase first.** If a component with that name (or an obvious equivalent)
   already exists, use it. Do not build a second one.
2. `variantProperties` are the variant axes (`{ "Size": "Large", "State": "Default" }`).
   `variantOptions` lists every value each axis accepts — that is the full prop API, even
   though this screen only shows one combination.
3. `componentProperties` are the instance's own props — text, booleans, swaps. These are
   your component's inputs. Everything else is internal.
4. `overriddenFields` lists what this instance changed from the stock component. Anything
   in that list is instance-specific; everything else belongs in the component's defaults.
5. Build the component with the full variant API, then use it here with these values.
   Do not hard-code this one appearance.

## 10. Responsiveness

The frame is one fixed width. That is a canvas artefact, not a requirement.

- `widthMode: fill` → the layer stretches. `hug` → it shrinks to content. `fixed` → and
  only then does a hard width belong in the code.
- `constraints` tell you what happens when the parent resizes. `STRETCH` means both edges
  are pinned; `SCALE` means proportional.
- `layout.grids` is the column grid the design was drawn on. Breakpoints belong on those
  column counts.
- `minWidth` / `maxWidth` are real constraints the designer set. Carry them over.
- Do not wrap the whole screen in a fixed-width container just because the frame has one.

## 11. States, interaction and accessibility

- `reactions` describe the prototype: `trigger` (`ON_CLICK`, `ON_HOVER`…), `action`, and
  where it goes. Wire these to real routes and handlers.
- A static frame shows one state. Anything interactive still needs `:hover`, `:focus-visible`,
  `:active` and `:disabled`. If the design does not specify them, derive them from the
  tokens (a darker shade of the same token, not a new colour).
- `focus-visible` must be visible. Never `outline: none` without a replacement.
- Use the `role` field to pick semantic elements: `nav`→`<nav>`, `header`→`<header>`,
  `button`→`<button>`, `list`→`<ul>`/`<ol>`, `listItem`→`<li>`, `heading`→`<h1>`–`<h6>`.
  A `role: button` that is a `<div>` with an onclick is a bug.
- Every icon that carries meaning needs an accessible label; every decorative one needs
  `aria-hidden="true"`.
- Every image needs `alt`. Use the layer name as the starting point.

## 12. Coverage — where this export is not exact

8 kind(s) of detail could not be represented exactly. Read each entry before assuming structure.json is complete; design/raw-figma.json holds the unmodified values.

| Kind | Nodes | What to do |
|---|---|---|
| `text-segments-failed` | 50 | Per-run text styles could not be read. Use the node's single style and check preview.png for mixed formatting. |
| `icon-export-failed` | 19 | This vector could not be exported as SVG. Recreate it from preview.png or ask the designer for an export. |
| `variant-properties` | 4 | Figma refused to report this instance's variant values because its component set has errors (duplicate or conflicting variants). Open the component set in Figma and resolve the conflict, or read the variant names off the layer name. |
| `component-properties` | 4 | This instance's component properties could not be read. Treat its visible content as the values and derive the prop names from the main component. |
| `variant-options` | 4 | The component set has existing errors in Figma, so the full list of variant options is unavailable. Build the variant API from the variants you can see, and expect it to be incomplete. |
| `unsupported-effect` | 3 | Effect "TEXTURE" has no CSS equivalent. Match it visually against preview.png or export the layer as an image. |
| `corner-smoothing` | 1 | Figma squircle corners have no CSS equivalent. border-radius is close but not identical; use an SVG mask if the shape must match exactly. |
| `mixed-fills` | 1 | Fills differ across this node's children. Read each child rather than the parent. |

These are the only places where you should second-guess `structure.json`. Everywhere
else, the JSON is the design.

## 13. Self-check before you call it done

Do not stop at "it compiles". Run this pass:

1. Render your screen at 1512px wide.
2. Open `preview/frame.png` next to it.
3. Compare, in this order: **overall proportions → spacing rhythm → type sizes and
   weights → colours → corner radii → shadows → icon shapes**.
4. For every difference, find the field in `structure.json` that governs it and fix the
   code to match. Do not adjust by eye until the JSON says you already match.

Then verify each of these explicitly:

- [ ] Every non-hidden layer in `outline.md` exists in the code.
- [ ] No hard-coded colour where the node had a `tokens` entry.
- [ ] No hard-coded width on a `widthMode: fill` layer.
- [ ] Every icon comes from `assets/icons/`, not from an icon library.
- [ ] Every string matches `text.characters` character for character.
- [ ] Every `annotations` note is satisfied.
- [ ] Resizing the viewport does not break the layout.
- [ ] Keyboard focus is visible and reaches every interactive element.

## 14. Known failure modes

These are the mistakes agents actually make on this kind of input. Check yourself against
each before finishing.

| Mistake | Why it happens | Instead |
|---|---|---|
| Absolute positioning everywhere | `box` is easier to read than `layout` | Use `layout` / `inferredLayout`; absolute only when `layout.absolute` is true |
| Hard-coded hex values | The literal is right there in `style` | Check `tokens` first, then `styles`, then the literal |
| Fixed widths on fluid layers | The frame has one width | Honour `widthMode` |
| Rounded spacing (`13`→`12`) | Numbers look like typos | Copy them exactly |
| Redrawn or substituted icons | Faster than wiring a file | Reference `assets/icons/*.svg` |
| One flat component | Instances read as ordinary frames | Build the `component` with its full variant API |
| Divs with onclick | Role ignored | Map `role` to real semantic elements |
| Missing states | Only one state is drawn | Derive hover/focus/active/disabled from tokens |
| Text baked into markup | Convenient | Keep copy where your project keeps copy |
| Silent gaps | `coverage.json` unread | Read it |

## 15. Before you write the first line

- Fonts in use: **none recorded**. Load these first; the wrong font changes every
  measurement on the screen.
- This file has no variables. The literals in `style` are the source of truth.
- Match the conventions of the codebase you are writing into — its framework, its styling
  approach, its file layout, its naming. This bundle describes *what* to build, never *how*
  your project builds things.
- If something here genuinely contradicts the codebase, follow the codebase and say so.

---

_Generated by the Agent Export tab of the HTML ↔ Figma plugin. Everything needed to build
this screen is in this folder; no Figma access is required._