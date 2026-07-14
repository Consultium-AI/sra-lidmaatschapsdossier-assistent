---
name: section-transitions
description: Smooth section-to-section scroll transitions — sticky pinned scenes, stepped curtain wipes, parallax reveals, color continuity, and smooth scrolling. Works for any long-scroll website.
---

# Smooth Section-to-Section Transitions

The difference between a page that feels like "divs stacked on top of each other" and one that feels like a continuous film is how sections **hand off** to each other. Five techniques cover almost every award-site transition.

## 0. Foundation: smooth scrolling + scroll-driven values

Native wheel scrolling is stepped; interpolated (lerped) scrolling makes every scroll-linked animation feel fluid. Use a library like **Lenis** (or GSAP ScrollSmoother):

```js
import Lenis from 'lenis';
const lenis = new Lenis({ lerp: 0.1 });        // 0.08–0.12 feels premium
function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
requestAnimationFrame(raf);
```

Then drive animations from scroll progress (GSAP ScrollTrigger, Framer Motion `useScroll` + `useTransform`, or a manual `scrollY / sectionHeight` calculation). Rule: scroll-linked values should be **scrubbed** (tied 1:1 to scroll position), while entrances can be **triggered** (play once when visible).

## 1. Sticky pinning: give a section "scroll time"

To make a scene play out while the user scrolls, wrap a `100vh` sticky section in a taller container. The extra height is the animation's timeline:

```html
<div class="pin-space" style="height: 300vh">   <!-- 2 extra viewports of "time" -->
  <section class="pinned">…scene content…</section>
</div>
```

```css
.pinned { position: sticky; top: 0; height: 100vh; overflow: hidden; }
```

Progress = how far the wrapper has scrolled: `(-rect.top) / (wrapperHeight - viewportHeight)`, clamped 0–1. Map that 0–1 to any animation (text reveals, image scale, canvas params). More important content → taller wrapper (250vh–450vh is typical).

Because the next sibling section simply scrolls up **over** the pinned one (give it a higher z-index and an opaque background), the unpin itself is a free, natural transition.

## 2. The stepped curtain wipe (columns transition)

Instead of a flat edge between two background colors, split the seam into N vertical columns that retract at different rates — a jagged, playful wipe:

```html
<div class="curtain">
  <div class="col" style="--i:0"></div>
  <div class="col" style="--i:1"></div>
  <div class="col" style="--i:2"></div>
  <div class="col" style="--i:3"></div>
  <div class="col" style="--i:4"></div>
</div>
```

```css
.curtain { display: flex; overflow: hidden; height: 200px; }
.col { flex: 1; background: var(--prev-section-bg); will-change: transform; }
```

Drive each column's `translateY` (or `scaleY` with `transform-origin: top`) from scroll progress with a per-column offset — e.g. column i completes at `progress + i * 0.1`, or use a center-out/random order. The columns are colored like the **previous** section and sit on top of the **next** section, so retracting them "unzips" the new section into view. Also works inverted at the top of a section (strips covering the new section that lift away).

## 3. Reveal-from-under (parallax cover)

Fix a section (hero or footer) behind the page and let the scrolling content act as a curtain over it:

**Footer reveal** — the classic:
```css
.footer-stage { position: sticky; bottom: 0; height: 100vh; z-index: 0; }
main          { position: relative; z-index: 10; background: var(--bg); }
```
As `main` scrolls past its end, the footer is already there, revealed underneath. Add a small `translateY(-60% → 0)` parallax on the footer's inner content, driven by reveal progress, so it "settles" into place.

**Hero variant**: the hero is `position: fixed; inset: 0; z-index: 0` and the rest of the page (z-index above it, opaque background) slides up over it. Optionally translate the hero down slightly as it's covered — content escaping upward while the backdrop sinks reads as depth.

## 4. Color & element continuity

Transitions feel smooth when something **carries over** the seam:

- **Background continuity**: end section A and start section B with the same color, or animate `background-color` on a shared parent as the boundary crosses mid-viewport (scrub, ~0.3 progress span).
- **Soft edges**: fade a section's texture/canvas out with a mask so nothing hard-clips:
  `mask-image: linear-gradient(to bottom, black 80%, transparent 100%)`
- **Organic seams**: an irregular graphic (brush stroke, torn edge, wave SVG) sitting on the boundary hides the straight line entirely.
- **Persistent frame**: fixed hairlines/margins/nav that live across all sections stitch the page together — the frame stays still while the world changes behind it.

## 5. Per-section entrances (the rhythm layer)

Every section's content should enter with the *same grammar* (see the `visual-cohesion` skill): masked `translateY(100%)` line/char reveals, hairlines drawing via scaleX, media unwiping via clip-path. Trigger via IntersectionObserver at ~20–30% visibility, play once, stagger children 30–80ms. Uniform grammar + varied composition = rhythm without monotony.

## Performance & UX rules

- Animate **only** `transform`, `opacity`, `clip-path`, `mask`. Never `height/top/margin` per frame.
- Add `will-change: transform` to curtain columns and pinned layers (sparingly — only elements that actually animate).
- Scrub with `requestAnimationFrame`; never do heavy work in the raw scroll event.
- Pinned wrappers must use real document height (not JS-hijacked scroll) so the scrollbar stays honest.
- Test with keyboard scrolling (space/PageDown) and at extreme viewport heights.
- `prefers-reduced-motion`: drop pinning to normal flow, keep content readable with simple fades.
- Mobile: shorten pin durations (e.g. `svh` units, 150vh instead of 400vh) — long pins feel broken with touch flick-scrolling.
