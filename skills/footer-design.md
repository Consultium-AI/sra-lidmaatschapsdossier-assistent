---
name: footer-design
description: How to design a footer as a finale — reveal-from-under entrances, giant watermark typography, interactive centerpieces, animated contact links, and a structured meta row. Applicable to any website.
---

# Designing a Footer That Feels Like a Finale

On most sites the footer is an afterthought — a grey slab of links. On great sites it's the **closing scene**: the last impression, the strongest call to action, and often the most playful moment of the page. These patterns generalize to any site.

## 1. Treat the footer as a full scene

Give it room: `min-height: 100vh` (or at least 70vh). A footer that fills the viewport reads as a destination, not an appendix. Structure it in three bands:

1. **Stage** (flex-1): the emotional payload — big CTA, watermark type, an interactive element.
2. **Divider**: an animated hairline separating stage from meta.
3. **Meta row**: contact, social links, credits, copyright — small, quiet, organized.

Change the background color decisively at the footer (e.g. jump to the brand accent color). Arriving somewhere chromatically new signals "this is the end."

## 2. Enter with a reveal, not a scroll-in

The strongest footer entrance is the **reveal-from-under**: the footer sits behind the page content (sticky/fixed, lower z-index) and is uncovered as the last section scrolls away — like lifting a sheet of paper off it.

```css
.footer { position: sticky; bottom: 0; height: 100vh; z-index: 0; }
main    { position: relative; z-index: 10; background: var(--page-bg); }
```

Enhance it with an internal parallax: start the footer's content at `translateY(-60%)` and ease it to `0` as the reveal progresses, so the content "settles" as it appears. A stepped column curtain at the footer's top edge (see `section-transitions`) makes the seam playful instead of a straight line.

## 3. The giant watermark

Oversized brand text — the company/person's name at 15–20vw — placed at very low opacity (10–20%) behind the stage content:

```css
.watermark {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  opacity: 0.15; pointer-events: none;
  font-size: clamp(120px, 18vw, 300px);
  line-height: 1; letter-spacing: -0.03em;
}
```

It fills space, reinforces the brand, and creates depth for whatever sits in front of it (a 3D object, a portrait, the CTA). Always `pointer-events: none` and low contrast — it's texture, not content.

## 4. One interactive centerpiece

Reward the user for reaching the end with a single playful element in the stage band:

- an interactive canvas (3D model that follows the cursor, particles, fluid sim)
- a draggable/physics element
- a portrait or mascot that reacts to hover

One is enough. Fence its size (`width: clamp(260px, 32vw, 620px)`) so it scales with the viewport, keep decorative canvases `pointer-events: none` unless interaction is the point, and lazy-init it (IntersectionObserver) so it costs nothing until the footer is near.

## 5. Contact links that invite the click

The footer CTA (usually email) deserves its own micro-interaction. Reliable patterns:

- **Expanding email**: show only an icon or "@" mark; on hover the address unfolds around it by animating `max-width: 0 → auto-ish` on the two text halves inside `overflow: hidden` spans:

```css
.email-part {
  display: inline-block; overflow: hidden; white-space: nowrap;
  max-width: 0; opacity: 0;
  transition: max-width .8s cubic-bezier(0.22,1,0.36,1), opacity .6s;
}
.email:hover .email-part { max-width: 300px; opacity: 1; }
```

- **Letter-roll hover** on social links (see `navbar-animations`) — reusing the nav's hover grammar here makes the site feel coherent.
- **Enlarged hit areas**: `padding: 20px; margin: -20px` so small text is easy to hit without changing layout.

Use real `mailto:`/URLs and visible focus states — the footer is where users actually need the links to work.

## 6. The animated divider and meta row

- Divider: two half-width hairlines scaling out from the center (`transform-origin: left` and `right`, `scaleX(0) → 1`) when the footer becomes visible — a subtle "opening" gesture.
- Meta row: a simple flex row (`justify-content: space-between`) with 2–4 quiet items — location/time, credits, copyright, back-to-top. Small type (12–14px), reduced opacity (~0.6), fade-in last with a slight `translateY(8px)` rise.
- Stagger the whole footer entrance: divider → headline chars → links → meta row, 80–150ms apart, all with one shared easing curve.

## 7. Checklist

- [ ] Footer height ≥ 70vh; distinct background color
- [ ] Reveal-from-under entrance (or at minimum a staggered fade-up sequence)
- [ ] One dominant CTA (email/contact) with a hover micro-interaction
- [ ] Watermark or oversized brand element as backdrop texture (`pointer-events: none`)
- [ ] At most one interactive toy, lazy-initialized
- [ ] Animated divider + quiet, organized meta row
- [ ] All links keyboard-focusable with visible focus states
- [ ] Motion uses the same easing/reveal grammar as the rest of the site
- [ ] Mobile: stack bands vertically, shrink watermark, keep the CTA thumb-reachable
