---
name: hero-section
description: How to design and build an award-quality hero section — layered composition, oversized typography, choreographed entrance animation, and a clear scroll invitation. Framework-agnostic.
---

# Building a Great Hero Section

A hero is not "a big heading with a background image." A great hero is a **choreographed scene**: it has layers, an entrance sequence, one dominant element, and a reason to scroll. These principles apply to any site — portfolio, SaaS, e-commerce, editorial.

## 1. Compose in layers, not in a flat stack

Think of the hero as a stage with depth. A typical strong layering (back → front):

1. **Backdrop layer** — a texture, gradient, subtle grid, or an interactive canvas. Keep it low-contrast so it never competes with the message.
2. **Decorative mid layer** — an illustration, scribble, product shot, or portrait. Often `pointer-events: none` so it's purely visual.
3. **Content layer** — the headline, subline, and CTA. Highest z-index, always readable.
4. **Frame layer** — optional fixed structural elements (thin vertical/horizontal rules, margins) that persist across the whole page and make the hero feel part of a system.

Practical tip: fade a textured backdrop out before the section ends with a mask so it never hard-clips:

```css
.hero-texture {
  background-image: url(/texture.webp);
  background-size: 80%;
  mask-image: linear-gradient(to bottom, black 0%, black 85%, transparent 100%);
}
```

## 2. Make one element unmistakably dominant

Pick a single hero element — usually the headline — and size it with **viewport units** so it dominates at every screen size:

```css
.hero-title {
  font-size: 12vw;          /* scales with the viewport, always huge */
  line-height: 1;
  letter-spacing: -0.03em;  /* tighten large display type */
}
```

Rules of thumb:
- Display type above ~64px almost always benefits from negative letter-spacing (-2% to -4%) and `line-height: 1`.
- Everything else (subline, labels, CTA) should be dramatically smaller — a 10:1 size ratio between headline and supporting text creates hierarchy for free.
- Clamp for sanity on extreme screens: `font-size: clamp(48px, 12vw, 220px)`.

## 3. Choreograph the entrance (don't animate everything at once)

An entrance sequence should read like a sentence: elements appear in a deliberate order with overlapping timing (stagger), not simultaneously and not one-fully-after-another.

A proven order:
1. Structural lines draw in (scaleX/scaleY from 0).
2. Headline reveals.
3. Supporting text / labels follow.
4. Decorative elements (scribble, badge) pop last.

### The masked line reveal (the workhorse technique)

Wrap each line (or each character for more drama) in an `overflow: hidden` parent and translate the inner element up from 100%:

```html
<span class="reveal-mask">
  <span class="reveal-inner">Your headline</span>
</span>
```

```css
.reveal-mask  { display: inline-block; overflow: hidden; }
.reveal-inner {
  display: inline-block;
  transform: translateY(100%);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.is-loaded .reveal-inner { transform: translateY(0); }
```

For per-character reveals, split text into spans (preserve spaces with `white-space: pre`) and stagger each character by ~20–40ms. In GSAP: `stagger: 0.03`; in Framer Motion: `transition={{ delay: i * 0.03 }}`; in CSS: `transition-delay: calc(var(--i) * 30ms)`.

### Drawing lines

Structural hairlines animate with `transform: scaleX(0) → scaleX(1)` and an explicit `transform-origin` (left, right, or center) — never animate `width`, which causes layout thrash.

### Wipe reveals for graphics

Reveal an image/SVG left-to-right with clip-path instead of opacity:

```css
.wipe { clip-path: inset(0 100% 0 0); transition: clip-path 1.2s ease; }
.is-loaded .wipe { clip-path: inset(0 0 0 0); }
```

## 4. Give the hero a "second act" on scroll

The best heroes don't just sit there — the first scroll gesture transforms them:

- Parallax the backdrop (background moves slower than content).
- Let follow-up elements (role tags, badges, value props) rise into view pinned to the viewport (`position: sticky`) as the user scrolls past.
- Transition the background color/theme into the next section rather than hard-cutting.

Reserve extra scroll length for this (a wrapper taller than 100vh with sticky content inside) — see the `section-transitions` skill.

## 5. Use one easing curve and commit to it

Pick a single "signature" ease for all hero motion, e.g. `cubic-bezier(0.22, 1, 0.36, 1)` (a strong ease-out, similar to `easeOutQuint`). Fast start, long soft landing — it feels premium and calm. Durations: 0.6–1.2s for reveals, never longer than ~1.5s or the site feels sluggish.

## 6. Checklist

- [ ] One dominant element, sized in vw with clamp()
- [ ] 3–4 distinct layers with clear z-index roles
- [ ] Entrance sequence with intentional order and stagger (30–80ms between items)
- [ ] All reveals use transform/opacity/clip-path only (GPU-friendly, no layout properties)
- [ ] Decorative layers have `pointer-events: none`
- [ ] Background texture masked/faded, never hard-clipped
- [ ] The hero changes on first scroll (parallax, pin, or color transition)
- [ ] Fonts preloaded (`<link rel="preload" as="font">`) so the headline never flashes
- [ ] Works at mobile sizes: simplify layers, keep the reveal, reduce font to ~14–18vw single-column
- [ ] Respect `prefers-reduced-motion`: skip transforms, keep a simple fade
