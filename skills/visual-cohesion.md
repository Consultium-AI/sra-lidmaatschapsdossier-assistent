---
name: visual-cohesion
description: General frontend design skill — how to make an entire website "match": token systems for color/type/spacing, one motion grammar, structural framing, and consistency rules that create a designed-as-one feel.
---

# Visual Cohesion — Making a Whole Website Match

A site feels professionally designed when every section looks like it came from the same hand. That isn't talent — it's **constraint**. Define a small system up front, then refuse to break it. This skill is the umbrella the other skills (hero, nav, transitions, footer, cursor) plug into.

## 1. Lock a tiny palette (and give every color a job)

5–6 colors maximum, each with a fixed role:

```css
:root {
  --bg:        #f7f1ed;  /* dominant surface (~60% of the page) */
  --ink:       #242424;  /* text + dark surfaces (~30%) */
  --accent:    #ffe862;  /* the one loud color (~10%) — CTAs, highlights, footer */
  --hairline:  #acacac;  /* borders, dividers, structural lines */
  --muted:     #636363;  /* secondary text, labels */
}
```

Rules:
- **60/30/10**: one dominant neutral, one contrast color, one accent. The accent gets its power from scarcity.
- Off-white + off-black (cream/charcoal) beats pure #fff/#000 — softer, more editorial.
- Invert, don't introduce: a "dark section" uses `--ink` as background and `--bg` as text. Same palette, new mood, zero new colors.
- Every border on the site uses the same hairline color and weight (1px). This single rule does enormous cohesion work.

## 2. Two typefaces, strict roles, one scale

- **Display face**: headlines, section titles, big numbers. Distinctive is good here.
- **Body face**: everything else. Neutral and readable.
- Never let them swap jobs. No third font.

Consistent treatment matters more than the fonts themselves:

```css
.display { line-height: 1; letter-spacing: -0.03em; text-transform: uppercase; }
.body    { line-height: 1.2–1.5; letter-spacing: -0.02em; }
```

Use a fluid, *reused* size scale — a handful of clamp() steps, not per-section ad-hoc sizes:

```css
--text-hero:    clamp(64px, 12vw, 240px);
--text-section: clamp(32px, 5vw, 56px);
--text-body:    clamp(16px, 1.5vw, 24px);
--text-label:   clamp(12px, 1vw, 18px);
```

If two things are almost the same size, make them exactly the same size.

## 3. One motion grammar

Motion is a brand asset. Define it once:

- **One signature ease** for everything: e.g. `cubic-bezier(0.22, 1, 0.36, 1)`. Store it in a token (`--ease`), never hand-type variants.
- **One reveal grammar**: pick a way content enters (e.g. masked `translateY(100%)` rise inside `overflow: hidden`) and use it for *every* text entrance — hero headline, section titles, card labels, footer CTA. Same for lines (scaleX draw) and media (clip-path wipe).
- **One duration scale**: ~0.3–0.4s micro-interactions, ~0.6–0.9s reveals, ~1.2s max for hero moments.
- **One stagger convention**: 20–40ms per character, 60–100ms per sibling block.

The user subconsciously learns the grammar in the hero; every later section paying it off is what "polished" actually is.

## 4. A persistent structural frame

Give the page fixed skeletal elements that survive across all sections:

```css
.frame-line {
  position: fixed; top: 0; bottom: 0; width: 1px;
  background: var(--hairline); z-index: 50;
}
.frame-line.left  { left: 5%; }
.frame-line.right { right: 5%; }
```

- Fixed margin lines / rules that content aligns to.
- One global content gutter (e.g. 5% desktop, 16px mobile) used by **every** section.
- Consistent decorative details (crosshair "+" marks at grid intersections, tick labels, numbered sections).

Sections may change color, layout, and mood — the constant frame stitches them into one document.

## 5. Repeat components, vary content

Build a small kit and reuse it everywhere instead of designing each section from scratch:

- one pill/button style (same radius, padding, hover),
- one card/list-item structure (same border, same label placement),
- one label style (small caps, muted color, same tracking),
- one image treatment (same radius, same 1px border, same hover scale).

Grid cells sharing exact borders (collapse doubles: `border-t` on the container + `border-b border-r` on cells) make collections look engineered rather than assembled.

## 6. Spacing and radius tokens

- Spacing on a scale (4/8-based or a fluid `clamp()` set). Section padding identical across sections (e.g. `10vh` top / `8vh` bottom everywhere).
- Radii: pick two (e.g. `999px` for pills, `16px` for cards). Nothing else.
- Vertical rhythm: big sections get consistent breathing room; never let one section feel cramped while another floats.

## 7. The audit pass

Before shipping, sweep the page and hunt inconsistencies:

- [ ] Any hex value used once? Replace with a token or delete.
- [ ] Any font size used once? Snap it to the scale.
- [ ] Any easing/duration that differs from the system? Unify.
- [ ] Do all borders share one color/weight? All radii from the token set?
- [ ] Does every text entrance use the same reveal grammar?
- [ ] Same gutter in every section? Same section padding?
- [ ] Dark sections = inverted palette, not new colors?
- [ ] Do hover states across nav, cards, and footer feel like siblings?

Cohesion is mostly subtraction. When in doubt, remove the exception.
