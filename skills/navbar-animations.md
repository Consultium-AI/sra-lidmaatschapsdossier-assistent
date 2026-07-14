---
name: navbar-animations
description: Navigation animation patterns — letter-roll link hovers, expanding pill/overlay menus, scroll-aware visibility, and hamburger morphs. Framework-agnostic techniques for any site.
---

# Navbar & Menu Animations

Navigation is touched on every page view, so its motion defines how "crafted" the whole site feels. These patterns work for a classic top bar, a floating pill, or a fullscreen overlay menu.

## 1. The letter-roll hover (signature link effect)

Each character exists **twice**, stacked vertically inside a 1em-tall clipping window. On hover the stack shifts up by one character height, so the text appears to roll upward and be replaced by itself.

```html
<a class="roll-link">
  <span class="char-window" style="--i: 0">
    <span class="char-stack">
      <span class="char">H</span>
      <span class="char" aria-hidden="true">H</span>
    </span>
  </span>
  <!-- one .char-window per character -->
</a>
```

```css
.roll-link   { display: inline-flex; overflow: hidden; height: 1em; line-height: 1; }
.char-window { display: inline-block; overflow: hidden; height: 1em; }
.char-stack {
  display: flex; flex-direction: column;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--i) * 25ms);   /* stagger left→right */
}
.char        { display: block; height: 1em; line-height: 1em; white-space: pre; }
.roll-link:hover .char-stack { transform: translateY(-100%); }
```

Key details that make it feel expensive:
- **Stagger per character** (~20–30ms) so the roll ripples across the word.
- Duplicate characters get `aria-hidden="true"`; screen readers see the text once.
- Preserve spaces with `white-space: pre`.
- Split text with JS at build/mount time — don't hand-write spans.

Variant: the second copy can be a different color or an italic/alternate style for a two-state effect.

## 2. The expanding pill menu

Instead of a permanent top bar, use a compact floating pill (e.g. fixed bottom-center or top-right) that expands into a menu. The expansion trick: a circular background element much larger than the pill, revealed by scaling.

```html
<nav class="pill">
  <div class="pill-bg"></div>      <!-- oversized disc -->
  <div class="pill-links">…</div>  <!-- hidden until open -->
  <button class="pill-toggle">Menu</button>
</nav>
```

```css
.pill {
  position: fixed; bottom: 40px; left: 50%;
  transform: translateX(-50%);
  overflow: hidden; border-radius: 999px;
}
.pill-bg {
  position: absolute; left: 50%; transform: translateX(-50%) scale(0);
  width: 200%; height: 200%; border-radius: 50%;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.pill.open .pill-bg { transform: translateX(-50%) scale(1); }
```

Animate the container's height/width with a spring or the same ease, and fade/stagger the links in *after* the container is ~60% expanded (sequencing matters: container first, content second; reverse order on close).

The same disc-reveal works for fullscreen overlay menus: scale a circle from the burger button's position until it covers the viewport (`clip-path: circle(150% at var(--x) var(--y))` is the modern way).

## 3. Scroll-aware behavior

A nav should react to scrolling:

- **Appear after the hero**: start hidden (`opacity: 0; translateY(20px)`), show once the user scrolls past ~80vh. Use an IntersectionObserver on a hero sentinel — not a scroll listener.
- **Hide on scroll down, show on scroll up** (classic pattern): compare `scrollY` against the last value with a small threshold (~10px) to avoid jitter.
- **Restyle on depth**: swap background/blur/border when `scrollY > 0` for a "condensed" state. Animate with a class toggle + CSS transition, never per-frame JS styles.

```js
const io = new IntersectionObserver(([e]) =>
  nav.classList.toggle('visible', !e.isIntersecting));
io.observe(document.querySelector('.hero-sentinel'));
```

## 4. Hamburger morph

Two bars (skip the middle bar — two reads cleaner) morphing to an X:

```css
.bar { transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.open .bar:first-child { transform: translateY(0) rotate(45deg); }
.open .bar:last-child  { transform: translateY(0) rotate(-45deg); }
/* closed state: translateY(±4px), no rotation */
```

Give the toggle `aria-expanded` and a real `<button>` element.

## 5. Active/underline indicators

- Underline that draws in: a pseudo-element with `transform: scaleX(0)`, `transform-origin: left`, scaling to 1 on hover — and origin `right` on mouse-out so it exits the opposite side (the "wipe through" feel).
- Shared active indicator that slides between items: measure the active link's offset/width and translate a single indicator element (or use Framer Motion `layoutId`).

## 6. Rules that keep it fast and accessible

- Animate only `transform` and `opacity`. Never `top/left/width/height` per-frame.
- All hover effects need a non-hover equivalent: focus-visible styles must trigger the same states (`:hover, :focus-visible { … }`).
- Menu open should trap focus and set `aria-expanded`/`aria-hidden` correctly; Escape closes.
- Keep hit areas ≥ 44px even when the visual element is small (padding + negative margin trick: `padding: 20px; margin: -20px`).
- Respect `prefers-reduced-motion`: replace rolls/expansions with simple opacity fades.
- One easing curve, one duration scale (e.g. 0.4s micro, 0.7s container) across all nav motion.
