---
name: cursor-interactions
description: Cursor and mouse behavior per section — custom cursor followers, contextual cursor states over media, hover choreography, magnetic elements, and pointer-driven canvases. Reusable on any website.
---

# Cursor & Mouse Behavior Per Section

On a crafted site, the cursor is a **contextual instrument**: it changes meaning depending on what it's over. The core idea — hide the native cursor only where you replace it with something better, and let each section define its own pointer behavior.

## 1. The cursor follower (foundation)

One fixed element that tracks the mouse with lerp (linear interpolation) smoothing, giving the trailing, weighty feel:

```js
const cur = document.querySelector('.cursor');
let mx = 0, my = 0, x = 0, y = 0;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function loop() {
  x += (mx - x) * 0.15;                    // 0.1–0.2: lower = floatier
  y += (my - y) * 0.15;
  cur.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
  requestAnimationFrame(loop);
})();
```

```css
.cursor {
  position: fixed; top: 0; left: 0;
  pointer-events: none;          /* NEVER intercept events */
  z-index: 9999;
  will-change: transform;
}
```

Non-negotiables:
- `pointer-events: none` on the follower, always.
- Move it with `transform` in a rAF loop — never `top/left`.
- Scale from 0 when idle so it only exists where it has a job.
- Disable entirely on touch devices: gate on `matchMedia('(pointer: fine)')`.

## 2. Contextual states per zone (the real skill)

Define cursor states as data, then let each section/element request one via delegation:

```html
<div class="project-media" data-cursor="view">…</div>
<a data-cursor="link">…</a>
<section data-cursor="drag">…</section>
```

```js
addEventListener('mouseover', e => {
  const zone = e.target.closest('[data-cursor]');
  setCursorState(zone ? zone.dataset.cursor : 'default');
});
```

Typical vocabulary (pick 3–5, not 10):

| State  | Look                                | Used over            |
|--------|-------------------------------------|----------------------|
| default| hidden or small dot                 | plain content        |
| link   | small dot grows / inverts           | links, buttons       |
| view   | large labeled circle ("View", "↓")  | project media, cards |
| drag   | circle with ⟷ arrows                | carousels, sliders   |
| hide   | shrinks away                        | text-heavy zones     |

Hide the native cursor **only inside zones that show a replacement** (`cursor: none` on that element and its children) — not globally. Everywhere else the OS cursor stays, keeping the site usable.

The labeled-circle state transition: scale `0 → 1` plus a short fade of the label, with the site's signature ease. Because scale animates from the follower's center, no layout is involved.

## 3. Hover choreography on media (cursor + element together)

The premium feel comes from the hovered element responding *in concert* with the cursor:

```css
.card        { overflow: hidden; }
.card img    { transform: scale(1.15); transition: transform .8s var(--ease); }
.card:hover img { transform: scale(1); }        /* or 1 → 1.08, either direction */
.card .veil  {                                   /* colored overlay that slides away */
  position: absolute; inset: 0; background: var(--accent);
  transform: translateY(0); transition: transform .8s var(--ease);
}
.card:hover .veil { transform: translateY(100%); }
```

Pattern: image pre-scaled inside an `overflow: hidden` frame + an accent-colored veil that slides off + the cursor morphing to "view" — three coordinated movements, one hover. Reuse the identical treatment on every media element (see `visual-cohesion`).

## 4. Magnetic elements

Buttons/icons that lean toward the cursor within a radius:

```js
el.addEventListener('mousemove', e => {
  const r = el.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2);
  const dy = e.clientY - (r.top + r.height / 2);
  el.style.transform = `translate(${dx * 0.3}px, ${dy * 0.3}px)`;  // 0.2–0.4 strength
});
el.addEventListener('mouseleave', () =>
  el.style.transform = '');  // snap back with a spring/eased transition
```

Enlarge the trigger zone beyond the visual with `padding: 20px; margin: -20px` so the magnetism starts before the pointer touches the element. Reserve for a few key targets (CTA, menu pill, social icons) — everything magnetic = nothing magnetic.

## 5. Pointer-driven ambient layers

Sections can react to the mouse without any visible cursor change:

- **Interactive canvases** (particles, fluid, 3D object look-at): feed normalized pointer coords `(x/w - .5, y/h - .5)` into the effect. Set `pointer-events: all` on the canvas only if it must receive events directly; if content sits above it, listen on the section instead.
- **Parallax tilt**: shift decorative layers a few px opposite to pointer position (`translate(calc(var(--px) * -10px), …)`), lerped.
- Pause these loops when the section is off-screen (IntersectionObserver) — pointer effects are per-frame and add up.

## 6. Discipline rules

- The cursor must **never lie**: a "view" cursor only over things that open; a "drag" cursor only over things that drag.
- Every cursor-communicated affordance needs a redundant cue for keyboard/touch users (visible buttons, focus states, mobile-only "View project" pills).
- Keep one follower element and restyle it per state — don't stack multiple followers.
- All state changes use the site's signature ease and micro duration (~0.3–0.4s).
- `matchMedia('(pointer: fine)')` gates the whole system; `prefers-reduced-motion` kills lerp trailing (snap 1:1 instead).
- Decorative layers under content: `pointer-events: none` so they never eat clicks.
