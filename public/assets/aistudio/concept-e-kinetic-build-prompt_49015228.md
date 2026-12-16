# CONCEPT E — "KINETIC" — IMPLEMENTATION PROMPT
## Venture Studio Capital Partners · Bold Banking-Template-Inspired, Fully Scroll-Driven Homepage

Build a **static HTML + CSS + vanilla JS** homepage for "Venture Studio Capital Partners" (public brand name on supplied content: "Venture Studio Capital"), a Mumbai-based DSA and advisory firm that helps businesses obtain loans and investment from banks, NBFCs and investors. Use **GSAP + ScrollTrigger** for motion, **Bootstrap 5.3** for grid and utilities only, **Font Awesome 6** for icons, and **Lenis** for smooth scrolling. The page has **15 sections plus a top bar**. Match every detail exactly.

**Layout source:** the supplied reference layout (a bold, high-energy banking template: announcement bar, hero with a cut-out person holding two big tilted cards, dark ticker bands with star separators, split photo + detail card, two opposing photo-card marquee rows over a colour band, centred story with cut-out photo and floating stat bubbles, a dark/colour split container with tilted overlapping cards, a dark container with huge outlined statistics, stacked tilted "paper" step cards, a heading + prev/next + card slider, a dark testimonial spotlight with vertical text, a two-column pill accordion, an image-card slider with an overlay card, a full-colour CTA band with ticker, and a cream footer with link columns). **Take its structure, rhythm, shapes and look-and-feel only.** Do not copy its content, imagery, ratings, figures, app-download, newsletter, login or logos. All content comes from the Venture Studio Capital supplied copy below.

**Interaction brief:** every section is interactive and scroll-driven: ticker bands, opposing marquees with scroll-velocity coupling, pinned explorer / stacked-card / horizontal-slider sections, tilted cards that spread on scroll, floating bubbles, outlined numerals that fill while counting, scrubbed text highlights, spotlight sliders, magnetic buttons. Interaction must remain **usable, accessible and performant** (fallbacks defined per section).

**Rules for the builder (non-negotiable):**
- Static HTML, CSS and vanilla JavaScript only. No React, Vue, Angular, jQuery, WordPress or PHP.
- No inline CSS (`style=""`) and no inline JavaScript (`onclick=""`, `<script>` blocks). All CSS and JS in external files.
- All colours, spacing, type sizes, radii, shadows and durations come from CSS variables. No raw hex inside component rules.
- Never invent statistics, ratings, reviews, certifications, awards, loan amounts, rates, approvals, client names or file data. Mark every gap **[PLACEHOLDER]** with an HTML comment `<!-- PLACEHOLDER: ... -->`. Decorative "illustrative" UI must be labelled "Illustrative" and contain no invented numbers.
- The financial disclaimer in the footer must always be visible.
- Semantic HTML5, one `<h1>`, keyboard-first, WCAG 2.2 AA. Every auto-moving element needs a pause control (§4.5).

---

## A. LAYOUT ANALYSIS (reference → this site)

**Look and feel to reproduce:** high-contrast and energetic. A **soft tinted gradient hero** that fades into a strong colour; **dark charcoal rounded containers** inset from the page edges (radius 32px); **one strong colour panel** (the reference uses lime; **here it is brand blue**); cream/soft-grey sections; small **pill tags** above every heading; heading left with a short paragraph and button on the right; **rounded-square arrow buttons** (prev/next); **dark ticker bands** with four-point-star separators; **cut-out people** (transparent photos) layered over shapes; **tilted cards**; huge **outlined numerals**; bold geometric sans headings (medium/semibold, tight tracking); generous radii (20–32px).

| # | Reference section | Reference structure | This site (our content) | Scroll-driven interaction |
|---|---|---|---|---|
| 00 | Top announcement bar | Dark strip: welcome text, phone, email | Dark strip: "Loans, tax, legal and paperwork, all in one place." + phone + email | Collapses on scroll |
| 01 | Header | Logo, nav with dropdowns, icons, login, dark pill | Logo, 5-link nav, phone link, **Apply Now** pill | Transparent → solid; hide on scroll down / show on up |
| 02 | Hero | H1 left; paragraph + 2 buttons top-right; award badges; cut-out man holding two tilted cards; dark ticker at the bottom | "Need a business loan?"; supporting line + CTAs; two stat badges; owner cut-out with **two tilted loan cards**; ticker of loan names | Cards fly in, float, pointer-parallax, spread on scroll; ticker velocity |
| 03 | Split photo + detail card (cream container) | Photo left, text card right with circular arrow | **Loan solutions explorer**: 5 loans, photo + detail card + tabs | **Pinned**, scroll steps through the loans (snap); click/keys |
| 04 | Photo-card marquee rows over a colour band | Two rows of photo cards, ticker band between | **Businesses we help**: 7 categories as photo cards, two opposing rows, blue ticker band between | Marquees, scroll-velocity, pause |
| 05 | Centred story + cut-out people + stat bubbles | Tag, H2, text, button, 3-person cut-out, 2 bubbles | **About Us**: statement, the 3 Managing Partners cut-out, bubbles "13+ / 11", 4 points | Word-highlight scrub, bubble parallax, cut-out reveal |
| 06 | Dark / colour split with tilted overlapping cards | Dark panel, 2 tilted review cards, lime panel | **Why apply through us**: 4 benefits across a dark and a blue panel + 2 tilted credential cards | Panels wipe in; cards spread/rotate with scroll |
| 07 | Dark container + 4 huge outlined stats | Tag, H2, text, 2 buttons, outlined numbers | **By the numbers**: 13+, 11, 35 yrs, 20+ | Counters + outline-to-fill scrub |
| 08 | "How it works" stacked paper cards | Text left, tilted card stack right | **How it works**: 3 steps as a stack of tilted cards | **Pinned**: top card flicks away to reveal the next |
| 09 | Heading + prev/next + card slider | Tall photo card + two product cards | **Banks we work with**: 11 bank cards | **Pinned horizontal slider**; buttons; mobile swipe |
| 10 | Dark testimonial spotlight | Vertical heading, portrait with arrows, quote | **Managing Partners spotlight** (3 people) | **Pinned** 3-step spotlight; arrows/keys/swipe |
| 11 | Two-column pill accordion | Heading + button, 2×5 rows | **FAQ** (placeholder, 2×2) | Staggered rows, accordion, category-free |
| 12 | Image-card slider with overlay card | Heading + arrows left, big image card right | **The wider team** (8 people) slider | Drag/swipe slider, parallax, counter |
| 13 | Full-colour CTA band + ticker | Heading, text, 2 buttons, cut-out woman, dark ticker | **Final CTA + enquiry form** on a blue band, then ticker | Staggered fields, magnetic buttons |
| 14 | Cream footer | Logo + tagline, newsletter, link columns, back-to-top | Logo + tagline, **Call us** block, link columns, **disclaimer** | Column stagger, back-to-top square |

**Intentional changes from the reference (flag to client):**
1. **No ratings, awards, app download, loan amounts, newsletter, login/cart, blog or social links:** no content supplied, none invented. Their layouts are reused for Banks, Team and Numbers.
2. **Section order follows the reference's rhythm, not the original content order.** Loans appear third (conversion-critical) and the Banks slider sits later; a reorder to the supplied order is easy if preferred.
3. **Gradient:** the reference hero uses a colour gradient. Here it is limited to **one soft white → pale-blue tint gradient behind the hero only** (token `--hero-gradient`); set it to a flat `--color-surface-soft` if the client prefers no gradients.
4. **Red/blue:** red (#EE2329) is never small text and never touches blue surfaces. Red-600 pill CTAs appear on white, soft-grey, charcoal and inside white cards only; on blue panels use white buttons.

---

## 1. TECH STACK AND PROJECT STRUCTURE

| Item | Spec |
|---|---|
| Markup | HTML5 semantic landmarks |
| Grid | Bootstrap 5.3.3 CSS only (`container`, `row`, `col-*`, `g-*`, `d-*`, `order-*`), pinned CDN version. No Bootstrap JS. |
| Icons | Font Awesome Free 6.5.x, pinned |
| Motion | GSAP 3.12.x + ScrollTrigger, pinned, `defer`. No premium plugins; no Flip, MotionPath, Draggable or SplitText dependency (drag is hand-written with pointer events). |
| Smooth scroll | Lenis 1.1.x, pinned, `defer` |
| Fonts | Google Fonts, `display=swap`, `preconnect`: **Urbanist** (500, 600, 700) for headings, figures, buttons, tickers; **Inter** (400, 500, 600) for body |

Pin every CDN version and verify current stable versions. No `@latest`.

```text
venture-studio-capital/
├── index.html
├── about.html · services.html · contact.html · privacy-policy.html   (stubs, same header/footer)
├── assets/
│   ├── css/
│   │   ├── tokens.css        (all CSS variables)
│   │   ├── style.css         (base, layout, components)
│   │   ├── responsive.css    (breakpoint overrides only)
│   │   └── animations.css    (initial states, ticker base, reduced-motion)
│   ├── js/
│   │   ├── boot.js           (tiny, blocking, in <head>)
│   │   ├── main.js           (init, Lenis, top bar, header, back-to-top, mobile menu)
│   │   ├── animations.js     (all GSAP / ScrollTrigger: hero, pins, scrubs, counters)
│   │   ├── marquee.js        (tickers + photo-card marquees, pause control, velocity)
│   │   ├── interactions.js   (tilt, magnetic, parallax, accordion, sliders, tabs)
│   │   └── components.js     (enquiry form, validation, success state)
│   ├── images/   (hero/, loans/, businesses/, about/, why/, banks/, team/, cta/)
│   ├── icons/    (favicon, logo-light-bg.svg, logo-dark-bg.svg, laurel.svg, star4.svg)
│   └── fonts/
└── README.md
```
**Script order:** `boot.js` in `<head>` (blocking, <1 KB: adds `js` to `<html>`; adds `reduced-motion` when `prefers-reduced-motion: reduce`). End of `<body>`, deferred: Lenis → GSAP → ScrollTrigger → `main.js` → `marquee.js` → `animations.js` → `interactions.js` → `components.js`.

---

## 2. DESIGN TOKENS (`tokens.css`)

```css
:root {
  /* Brand (supplied) */
  --color-brand-blue: #024F9F;
  --color-brand-red: #EE2329;
  --color-surface-base: #FFFFFF;
  --color-text-primary: #171C24;
  --color-text-secondary: #687386;
  --color-surface-soft: #F5F7FA;
  --color-border: #E5E9EF;

  /* Derived (flag to client for approval) */
  --color-brand-blue-700: #013A75;
  --color-blue-tint: rgba(2,79,159,0.08);
  --color-blue-tint-light: #E3ECF7;          /* hero gradient end */
  --color-blue-on-dark: #6FA8E8;             /* accessible blue text/lines on charcoal (≈6.9:1) */
  --color-brand-red-600: #D91E24;            /* pill CTA fill with white text (5.0:1) */
  --color-brand-red-700: #B5171C;
  --color-ink-900: #171C24;                  /* dark containers, tickers = supplied charcoal */
  --color-ink-800: #232B38;                  /* raised surface on dark */
  --color-on-dark: #FFFFFF;
  --color-on-dark-muted: rgba(255,255,255,0.74);
  --color-line-on-dark: rgba(255,255,255,0.18);
  --color-outline-numeral: rgba(255,255,255,0.38);
  --color-overlay-photo: rgba(23,28,36,0.5);
  --color-focus: #024F9F;
  --color-focus-on-dark: #FFFFFF;
  --color-error: #B42318;
  --color-success: #067647;
  --hero-gradient: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 42%, var(--color-blue-tint-light) 100%);

  /* Typography */
  --font-display: "Urbanist", system-ui, sans-serif;
  --font-body: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --fs-hero: clamp(2.875rem, 6vw, 5.5rem);        /* 46 → 88px */
  --fs-h2: clamp(2.125rem, 4.2vw, 3.75rem);       /* 34 → 60px */
  --fs-h3: clamp(1.5rem, 2.2vw, 2rem);
  --fs-card-title: 1.5rem;
  --fs-lead: clamp(1.0625rem, 1.3vw, 1.25rem);
  --fs-body: 1rem; --fs-small: 0.875rem; --fs-tag: 0.8125rem;
  --fs-ticker: clamp(1.125rem, 1.6vw, 1.5rem);
  --fs-numeral: clamp(4rem, 9vw, 8rem);           /* outlined statistics */
  --lh-tight: 1.04; --lh-heading: 1.1; --lh-body: 1.65;
  --ls-hero: -0.035em; --ls-h2: -0.03em;

  /* Spacing (4px base) */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 24px;
  --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px; --space-10: 128px;

  /* Layout */
  --container-max: 1280px;
  --gutter-x: 20px;                  /* ≥768: 32px, ≥1200: 40px */
  --section-pad-y: 72px;             /* ≥768: 96px, ≥1200: 120px */
  --topbar-h: 40px;
  --header-h: 80px;                  /* scrolled: 68px */
  --mobile-bar-h: 60px;
  --panel-inset: 12px;               /* dark/blue rounded containers sit inset from the viewport edge (≥768: 24px) */

  /* Radius / shadow / motion */
  --radius-sm: 12px; --radius-md: 20px; --radius-lg: 28px; --radius-xl: 32px; --radius-pill: 999px; --radius-btn-sq: 14px;
  --shadow-card: 0 1px 2px rgba(23,28,36,0.05), 0 8px 24px rgba(23,28,36,0.07);
  --shadow-float: 0 24px 60px rgba(23,28,36,0.22);
  --dur-fast: 250ms; --dur-normal: 450ms; --dur-reveal: 900ms;
  --ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
  --ease-inout: cubic-bezier(0.65, 0, 0.35, 1);
}
@media (min-width: 768px)  { :root { --gutter-x: 32px; --section-pad-y: 96px; --panel-inset: 24px; } }
@media (min-width: 1200px) { :root { --gutter-x: 40px; --section-pad-y: 120px; } }
```

### Contrast and colour-use rules (testable)
- **Colour roles:** reference "lime" panels = **brand blue** panels (white text, 8:1); reference "dark" = `--color-ink-900`; reference "cream" = `--color-surface-soft`.
- `--color-brand-red` (#EE2329) ≈ 4.3:1 on white / ≈ 4.0:1 on charcoal: allowed only for **non-text** shapes (the ticker stars, 8px dots, thin accents) and display text ≥ 52px. **Never** small text, never a fill behind white text (use `--color-brand-red-600`), never touching a blue surface.
- On blue panels the star separators, buttons and accents are **white**.
- `--color-brand-blue` as text/lines on charcoal is forbidden (≈2.1:1): use `--color-blue-on-dark`.
- Text over photos sits on a `--color-overlay-photo` scrim or inside a white card, never directly on a busy image.
- Outlined numerals (decorative, with the label as real text) must use a stroke ≥ 3:1 against the dark container.

### Section background rhythm (fixed)
| # | Section | Background |
|---|---|---|
| 00 | Top bar | `--color-ink-900` |
| 01 | Header | transparent over hero → white |
| 02 | Hero | `--hero-gradient`; ticker band `--color-ink-900` |
| 03 | Loans explorer | `--color-surface-base` (stage container: `--color-surface-soft`) |
| 04 | Businesses we help | `--color-surface-base`, with a full-bleed `--color-brand-blue` ticker band between the rows |
| 05 | About Us | `--color-surface-soft` |
| 06 | Why apply through us | `--color-surface-base`; split container dark + blue |
| 07 | By the numbers | `--color-surface-base`; inset dark container |
| 08 | How it works | `--color-surface-soft` |
| 09 | Banks slider | `--color-surface-base` |
| 10 | Managing Partners spotlight | `--color-surface-base`; inset dark container |
| 11 | FAQ | `--color-surface-soft` |
| 12 | The wider team slider | `--color-surface-base` |
| 13 | Final CTA + enquiry | `--color-brand-blue` band; ticker `--color-ink-900` |
| 14 | Footer | `--color-surface-soft` |

---

## 3. GLOBAL COMPONENT RULES

Every interactive component defines **default, hover, focus-visible, active, disabled, loading, error**; mark non-applicable states "n/a" in a CSS comment.

### 3.1 Layout, tags and section headers
`.vsc-container`: `max-width: var(--container-max)`, centred, `padding-inline: var(--gutter-x)`. Every `<section>` has `padding-block: var(--section-pad-y)` and an anchor `id`. Dark/blue **panels** (`.panel`) are inset: `margin-inline: var(--panel-inset)`, `--radius-xl`, padding `clamp(28px, 5vw, 72px)`, `overflow: hidden`.
**Tag pill:** inline-flex, gap 8px, padding 8px 16px, bg white (on dark: `rgba(255,255,255,0.08)` with 1px `--color-line-on-dark`), 1px `--color-border`, `--radius-pill`, Inter 500 `--fs-tag`, text `--color-text-primary` (on dark: white), preceded by an 8px `--color-brand-blue` rounded-square (on dark: `--color-blue-on-dark`).
**Section header (reference style):** tag pill above; **H2** (Urbanist 600, `--fs-h2`, `--lh-heading`, `--ls-h2`, left-aligned, max 14ch per visual line); on the same row at the right (desktop): a short paragraph (`--fs-lead`, secondary, max 38ch) and the section button. Centred variant (Sections 04, 05, 06) puts tag → H2 → paragraph → button on the centre axis. Gap tag→H2 20px, header→content 56px (mobile 36px).

### 3.2 Buttons
Shared: Urbanist 600, 16px, height 54px, padding-inline 28px, `--radius-pill`, inline-flex, gap 12px, min target 44×44.
| Variant | Default | Hover | Active | Focus-visible | Disabled | Loading |
|---|---|---|---|---|---|---|
| `.btn-vsc-primary` | bg `--color-brand-red-600`, white; trailing 28px white circle with red-600 `fa-arrow-right` | bg `--color-brand-red-700`; arrow circle rotates `-45deg → 0` (0.45s `--ease-out`); **text roll** | scale .98 | 3px outline `--color-focus` (white on blue/dark), 3px offset | bg `--color-border`, text secondary | spinner replaces label, `aria-busy` |
| `.btn-vsc-dark` | bg `--color-ink-900`, white, same arrow circle (white bg, ink icon) | bg `--color-ink-800` | scale .98 | outline | n/a | spinner |
| `.btn-vsc-outline` | transparent, 1.5px border `--color-ink-900`, text ink | bg ink, white text | ink-800 | outline | n/a | spinner |
| `.btn-vsc-light` (on blue/dark) | bg white, text ink; arrow circle blue | bg `--color-surface-soft` | scale .98 | white outline | n/a | spinner |
| `.btn-vsc-outline-light` | transparent, 1.5px white border, white text | bg white, text ink | n/a | white outline | n/a | n/a |
| `.btn-sq` (prev/next, 56×56) | `--radius-btn-sq`, bg `--color-brand-blue`, white `fa-arrow-left/right` | bg `--color-brand-blue-700`, icon nudges 4px in its direction | scale .94 | outline | opacity .4, not-allowed | n/a |
| `.btn-sq--light` (on dark/blue) | bg white, ink icon | bg `--color-surface-soft` | scale .94 | white outline | opacity .4 | n/a |
**Text roll (pointer, motion allowed):** label duplicated in a clipped flex column (`overflow:hidden; height:1.2em`); on hover/focus-visible both translate `-50%` over 0.45s `--ease-out`; duplicate `aria-hidden`. **Magnetic hover** (`(hover:hover) and (pointer:fine)`, motion allowed): primary buttons in Sections 02, 13 only; `gsap.quickTo` x/y, strength 0.25, max 8px, 0.4s `power3.out`; reset on leave; disabled on keyboard focus. Phone CTAs are `<a href="tel:+918657716161">`.

### 3.3 Ticker band component (`.ticker`)
A full-bleed band: height 72px (mobile 56px), bg `--color-ink-900` (variant `--blue`: `--color-brand-blue`), overflow hidden. Items: Urbanist 600 `--fs-ticker`, white, uppercase off (sentence case), separated by a **four-point star** (`star4.svg` inline, 18px; `--color-brand-red` on charcoal; **white on the blue variant**), gap 40px. A 36px **Pause/Play** button (§4.5) sits at the right end on a solid backing so it never overlaps text. Behaviour in §4.5 and Section 02.

### 3.4 Cards, panels and forms
- **Soft card:** bg `--color-surface-soft`, `--radius-lg`, padding 32px (mobile 24px). **White card:** bg white, `--radius-md`, `--shadow-card`. Hover (only `@media (hover:hover)`): `translateY(-6px)`, shadow `--shadow-float`, 0.35s. Whole-card links use one stretched `<a>` (`::after` inset 0): one tab stop per card.
- **Form fields:** label above (Inter 500 14px); required marked `*` plus `aria-required`. Field: height 54px, bg white, 1px `--color-border`, `--radius-sm`, padding-inline 16px, Inter 400 **16px minimum**. Hover: border `--color-text-secondary`. Focus-visible: border `--color-brand-blue` + 3px ring `rgba(2,79,159,0.25)`. Error: border + message in `--color-error` with `fa-circle-exclamation`, `aria-describedby`, `aria-invalid`. Disabled: bg `--color-surface-soft`. Fields only sit on white surfaces.

### 3.5 Imagery
Reference style: **cut-out people** (transparent WebP/PNG) layered on shapes, plus warm, real photography. Direction: Indian business owners at work (factory, shop, construction, sugar mill, school office), bankers/CAs at work, the Venture Studio Capital team. **Authentic, licensed or commissioned; no handshake stock; no 3D finance icons; no cartoons.** Rounded corners (`--radius-lg`, `--radius-md` inside cards). Cut-outs have soft contact shadows (`drop-shadow(0 20px 30px rgba(23,28,36,0.18))`) and are used only where specified (Sections 02, 05). All images have `width`/`height`. Until photos exist, use `.img-placeholder` blocks (bg `--color-border`, `fa-image`, intended filename; cut-outs show a neutral silhouette block) at final ratios.

---

## 4. GLOBAL MOTION SYSTEM

### 4.1 Setup (`animations.js`)
```js
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const mm = gsap.matchMedia();

mm.add({
  motion:  "(prefers-reduced-motion: no-preference)",
  reduce:  "(prefers-reduced-motion: reduce)",
  pinOK:   "(min-width: 1100px) and (min-height: 700px)",
  fine:    "(hover: hover) and (pointer: fine)"
}, (ctx) => {
  const { reduce, pinOK, fine } = ctx.conditions;
  if (reduce) { /* final states only; no transforms, pins, marquees, floats */ return; }
  initTopBar(); initHeader(); initHero(fine);
  pinOK ? initLoansPin() : initLoansTabs();
  initBusinesses(); initAbout(fine); initWhy(fine); initNumbers();
  pinOK ? initStepsPin() : initStepsSticky();
  pinOK ? initBanksPin() : initBanksSwipe();
  pinOK ? initSpotlightPin() : initSpotlightSwipe();
  initFaq(); initTeamSlider(); initFinalCta(); initFooter();
  /* marquee.js initialises all tickers and the Section 04 rows independently */
});
window.addEventListener("load", () => ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
```

### 4.2 Global rules
- Animate only `transform`, `opacity`, `clip-path`, `stroke-dashoffset`, `color` (outlined numerals), and (accordion only) `height`.
- Default reveal: `gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%", once: true } })`. Default stagger group: `[data-stagger-item]` of `[data-stagger]`: `y 40, autoAlpha 0, duration 0.9, stagger 0.1`, `start: "top 80%"`.
- Line-mask reveals: headings pre-split in HTML as `<span class="line"><span class="line__inner">…</span></span>`; animate `.line__inner` `yPercent 110 → 0`. No SplitText. Word-highlight text is **hand-wrapped** (`<span class="word">`) in HTML.
- Image reveal: wrapper `clip-path: inset(0 0 100% 0) → inset(0)` 1.2s `power4.inOut`; inner `<img>` `scale 1.15 → 1` 1.4s.
- `will-change` only during tweens. Initial hidden states live in CSS under `html.js:not(.reduced-motion)` so content is visible with JS off or reduced motion.
- **Pins** (`pin: true`, `pinSpacing: true`, `anticipatePin: 1`, `invalidateOnRefresh: true`, `scrub: 0.5`) run **only** when `pinOK` (≥1100px wide AND ≥700px tall) and motion is allowed. Everything else uses the stated fallback (tabs, sticky, native scroll-snap).
- After any layout-changing action call `ScrollTrigger.refresh()` once on the next frame.
- Floating loops, marquees and velocity listeners pause offscreen (`ScrollTrigger` `onToggle`) and when the tab is hidden (`visibilitychange`).

### 4.3 Lenis
Enabled only when motion is allowed. `{ lerp: 0.1, smoothWheel: true, syncTouch: false }`. Wire exactly: `lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);`. Anchors: `lenis.scrollTo(target, { offset: -(headerHeight + 8), duration: 1.1 })`. Without Lenis: CSS `scroll-padding-top: calc(var(--header-h) + 8px)`. `lenis.stop()/start()` while the mobile menu is open.

### 4.4 Pinned-section accessibility (required)
1. DOM order = reading order; all pinned content is real, readable text (non-active items use `hidden`/`aria-hidden` **only while pinned**, and only inside a proper tab/slider pattern).
2. A visually-hidden-until-focused **skip link** before each pinned block ("Skip loan explorer", "Skip process steps", "Skip banks slider", "Skip partner spotlight").
3. `focusin` / tab selection inside a pinned timeline scrolls to that item's progress position: `target = st.start + (index / (count - 1)) * (st.end - st.start)` via `lenis.scrollTo(target, { immediate: true })`.
4. Pins disabled on <1100px wide, <700px tall, landscape phones, and under reduced motion.

### 4.5 Tickers, marquees and moving content (WCAG 2.2.2)
Every continuously moving element (hero floats, all tickers, Section 04 rows) has a **visible Pause / Play button** (`<button aria-pressed>` with `fa-pause`/`fa-play`, ≥36×36, on a solid backing). Pausing stops the animation **and** switches the track to **manual mode**: transform removed, wrapper `overflow-x: auto; scroll-snap-type: x proximity`, so keyboard and touch users can scroll natively. Focus entering a link inside a moving track pauses it. Hover pauses the hovered row (pointer devices). Reduced motion: tickers and rows render in manual mode by default.
**Ticker/marquee engine (`marquee.js`):** the real list appears once; an `aria-hidden="true"` duplicate follows in the same track so the loop is seamless (`gsap.to(track, { xPercent: -50, duration: D, ease: "none", repeat: -1 })`; reversed rows use `fromTo(-50 → 0)`). **Scroll-velocity coupling:** `ScrollTrigger.create({ onUpdate: self => … })` reads `self.getVelocity()`; `timeScale = dir × (1 + clamp(|v| / 800, 0, 3))`, where `dir` follows scroll direction for rows set to "follow" and stays fixed otherwise; then ease back to base with `gsap.to(tween, { timeScale: dir, duration: 0.8 })`. Edge fade masks via CSS `mask-image`.

### 4.6 Other global rules
Skip link ("Skip to main content") first in DOM. **No preloader.** **Back-to-top:** 52×52 `.btn-sq` fixed bottom-right (above the mobile bar), appears after 600px, `scale 0 → 1` (0.3s `back.out(1.7)`); click scrolls to top (Lenis). Link hover: 1px underline `scaleX 0→1`. Hover-only styling lives in `@media (hover:hover)` and every hover effect has a focus-visible equivalent.

---

## SECTION 00 — TOP BAR (charcoal)

Height `--topbar-h`, bg `--color-ink-900`, inside `.vsc-container`, flex between, Inter 400 13px, white at 90%. Left: "Loans, tax, legal and paperwork, all in one place." (supplied copy). Right: `fa-phone` +91 86577 16161 (`tel:`), divider, `fa-envelope` project@venturestudiocapital.com (`mailto:`). Links hover: underline slide, 3px white focus outline.
**Scroll:** collapses after 40px (`height 40 → 0`, 0.3s, `overflow:hidden`; the header moves up with it). **Mobile (<768px):** only the phone link, centred. **Reduced motion:** collapse instantly.

---

## SECTION 01 — HEADER (sticky)

**Structure:** `<header>` sticky below the top bar, height `--header-h`, inside `.vsc-container`: logo left, nav centre, actions right.
- **Logo:** `logo-light-bg.svg`, height 42px (mobile 34px). **[PLACEHOLDER: logo not supplied → text wordmark "Venture Studio Capital" in Urbanist 700 22px, `--color-text-primary`.]** Preserve proportions; clear space = half logo height.
- **Nav (≥992px):** `Loans`, `How it works`, `About Us`, `Our Team`, `Banks`. Urbanist 600 16px, `--color-text-primary`, gap 36px. Hover: text blue + a 6px blue dot under the label (`scale 0 → 1`, 0.25s). **Active (scroll-spy):** blue text + dot. (No dropdowns: the reference's dropdown carets are not used.)
- **Actions:** phone link (`fa-phone` + "+91 86577 16161", Urbanist 600 16px; ≥1200px) and **Apply Now** `.btn-vsc-primary` (height 48px).
**Scroll behaviour:** transparent over the hero; after 60px: bg white, 1px bottom border `--color-border`, shadow `0 8px 24px rgba(23,28,36,0.06)`, height `80 → 68`. **Hide on scroll down** (`yPercent -100`, 0.35s `power2.inOut`) and **show on scroll up**; never hidden while the mobile menu is open or within 120px of the top; always shown while a header element has focus.
**Mobile (<992px):** logo + 44px `Call` circle + 44px menu button (bars → X). Menu sheet: fixed below the header, white, padding 24px; links Urbanist 600 30px with 1px separators; items stagger `y 16 → 0, 0.05`; bottom: phone, email, full-width Apply Now. Focus trap, Esc closes, Lenis stopped. **Bottom bar (<768px):** fixed, `--mobile-bar-h` + safe-area, white, top hairline; `Call` (`.btn-vsc-outline`) + `Apply` (`.btn-vsc-primary`); appears after the hero CTAs leave the viewport; hidden while `#enquiry` is in view.

---

## SECTION 02 — HERO (gradient, cut-out owner with two tilted cards, ticker)

**Background:** `--hero-gradient`. Min-height `calc(100svh - var(--topbar-h))` (min 760px) including the ticker band at the bottom.
**Layout (≥992px):** 12-col grid inside `.vsc-container`, padding-top 56px.
- **Top-left (cols 1–7):** tag pill `DSA loan partner · Mumbai` *(derived from supplied footer copy)*; **H1** (`<h1>`, Urbanist 600, `--fs-hero`, `--lh-tight`, `--ls-hero`): "Need a business" / "loan?" (the word **"loan?"** is `--color-brand-blue`).
- **Top-right (cols 9–12):** supporting line **[PLACEHOLDER, awaiting approval]** "Bankers, CAs and lawyers on one team, taking your business loan from first call to disbursement." (Inter 400 16px, secondary, max 38ch) and two buttons: **Check my eligibility** (`.btn-vsc-primary`, magnetic, → `#enquiry`) and **Call +91 86577 16161** (`.btn-vsc-outline`, `tel:`); micro-line (13px, secondary) "Final approval is always by the bank."
- **Left-middle badges** (stacked, gap 24px, in a column at cols 1–3): two **laurel badges**: decorative laurel SVG wreath (`laurel.svg`, `aria-hidden`, blue stroke) around a figure (Urbanist 700, 44px) + label (Inter 500 14px, secondary): **13+** "Banks in our network" · **11** "Specialists on the team". `<!-- VERIFY 13+ vs 11 banks listed -->`. No "Awards" badge (none supplied).
- **Centre-right stage** (cols 5–12, bottom-aligned, height ≈ 62% of the hero): the **owner cut-out** (`hero/owner-cutout.webp`, transparent, **[PLACEHOLDER silhouette block]**, height 100% of the stage, centred) with **two tilted loan cards** overlapping it, positioned as HTML elements (never baked into the photo):
  - **Card L (blue)**, left of the figure, `rotate(-12deg)`, 300×200, `--radius-md`, bg `--color-brand-blue`, white text: `AVAILABLE NOW` (with a white 8px dot) + five items with `fa-check`: Business Loan · Collateral-Free Loan · Working Capital Loan · Project Loan · Equity Funding.
  - **Card R (charcoal)**, right of the figure, `rotate(10deg)`, 300×200, bg `--color-ink-900`, white text: "Apply in 2 minutes" (Urbanist 600 26px), "Tell us what you need and how much. Our team will call you back." (supplied copy, 14px muted) and a pill button-looking link "Call +91 86577 16161" (a real `tel:` link).
  Cards have `--shadow-float`; legible at rest (max tilt as stated); straighten (`rotate 0`, `scale 1.04`) on hover/focus-within.
- **Ticker band (bottom of the hero, full-bleed):** `.ticker` (dark). Items: Business Loan · Collateral-Free Loan · Working Capital · Project Loan · Equity Funding · Loan Takeover, star separators (red on charcoal). Base duration 40s, direction left, velocity coupling "follow", Pause control.

**Load timeline** (`defaults: { ease: "power3.out" }`):
| t (s) | Target | Animation | Dur |
|---|---|---|---|
| 0.00 | Top bar, header | `autoAlpha 0, y -16 → 0` | 0.5 |
| 0.10 | Tag pill | `autoAlpha 0, y 16 → 0` | 0.6 |
| 0.20 | H1 `.line__inner` | `yPercent 110 → 0`, stagger 0.1 | 0.9 |
| 0.55 | Supporting line + buttons + micro-line | `autoAlpha 0, y 24 → 0`, stagger 0.1 | 0.7 |
| 0.60 | Badges | `autoAlpha 0, scale 0.85 → 1`, stagger 0.15; figures count `0 → target` (snap 1, 1.2s) | 0.7 |
| 0.40 | Owner cut-out | `clip-path inset(100% 0 0 0) → inset(0)`, `y 80 → 0` | 1.2 |
| 0.90 | Card L | `x -160, rotate -40 → -12, autoAlpha 0 → 1`, `back.out(1.3)` | 1.0 |
| 1.00 | Card R | `x 160, rotate 40 → 10, autoAlpha 0 → 1`, `back.out(1.3)` | 1.0 |
| 1.30 | Ticker band | `yPercent 100 → 0` | 0.7 |

**Float (after entrance):** card L loops `y ±10px, rotation -12 ±1.5°` (4.6s, `sine.inOut`, yoyo, repeat -1); card R `y ±10px, rotation 10 ±1.5°` (5.2s, offset phase); badges `y ±6px` (3.8s / 4.4s). Paused offscreen, when a card is hovered, and via the hero's Pause control.
**Pointer parallax (`fine` only):** pointer over the hero drives `gsap.quickTo` offsets (0.6s `power3.out`): cut-out `depth 0.03 × 40px`; card L `0.10`; card R `0.14`; badges `0.06`; reset on leave.
**Scroll behaviour (`scrub: 0.6`, `start: "top top"`, `end: "bottom top"`):** card L `x -80, rotate -12 → -24, y 40`; card R `x 80, rotate 10 → 22, y 60`; cut-out `y 60`; H1 `y -40`; supporting block `autoAlpha 1 → 0.3`.
**Responsive:**
- **Tablet (768–991px):** tag, H1, supporting line, buttons in one column; badges in a row; stage below (cut-out 70% height; cards scaled to 240×160 and tucked behind the figure at ±8°); ticker at the bottom.
- **Mobile (<768px):** tag → H1 (46px) → supporting line → **two full-width stacked CTAs** → badges in a row (2 columns) → stage (height 380px): cut-out centred, both cards scaled to 220×146 with tilt ±8°, floating off → ticker. Entrance: text lines + CTAs + cut-out clip + cards slide (no pointer effects). **Reduced motion:** static composition, tilt fixed, no ticker movement (manual mode).

---

## SECTION 03 — LOAN SOLUTIONS EXPLORER (white, pinned split card)

**Header:** tag "Loans" · H2 left "What do you need?" · right: paragraph "Pick one. We will call you back." + `.btn-vsc-dark` "Check my eligibility".
**Stage (≥992px, pinned when `pinOK`):** a cream container (`--color-surface-soft`, `--radius-xl`, padding 24px, height `min(600px, calc(100svh - var(--header-h) - var(--topbar-h) - 120px))`) with two columns. Left (`col-lg-6`): **photo stack** (rounded `--radius-lg`, five images **[PLACEHOLDER: loans/<slug>.webp]** crossfading) with a white chip at bottom-left showing the active loan name and a counter chip "01 / 05" at top-right. Right (`col-lg-6`): a **tab list** (five pills, wrap allowed: `01 Collateral-Free Loan` etc.; height 44px, padding 0 18px, 1px `--color-border`, white; active: bg `--color-brand-blue`, white) above the **detail card** (white, `--radius-lg`, padding 36px, flex column): icon square (64px, `--radius-md`, bg `--color-blue-tint`, blue icon 28px), title (Urbanist 600, `--fs-h3`×1.3), description (`--fs-lead`, secondary, max 34ch), spacer, bottom row: `.btn-vsc-primary` "Apply now" + a `.btn-sq` arrow (both set Loan type, then scroll to `#enquiry`). A 4px progress bar sits at the card's top edge (`--color-brand-blue`, scrubbed).
| # | Title | Icon | Description (supplied copy, verbatim) |
|---|---|---|---|
| 01 | Collateral-Free Loan | `fa-unlock` | Loan without giving your house or property as security. |
| 02 | Working Capital | `fa-coins` | Money for daily business: stock, salaries and bills. |
| 03 | Project Loan | `fa-building` | Big loan for a new factory, plant or project. |
| 04 | Equity Funding | `fa-chart-pie` | Money from investors for a share in your company. No monthly EMI. |
| 05 | Loan Takeover | `fa-right-left` | Move your existing loan to another bank on better terms. |
**Pin timeline:** `trigger: stage`, `start: "top top+=" + (headerHeight + 16)`, `end: "+=400%"`, `pin: true`, `scrub: 0.4`, `snap: { snapTo: 1/4, duration: { min: 0.2, max: 0.5 }, ease: "power1.inOut", delay: 0.05 }`. `onUpdate` computes `index = Math.round(progress × 4)`; on change: photo wipe (`clip-path inset(0 0 0 100%) → inset(0)`, 0.7s `power4.inOut`, inner `scale 1.12 → 1`), card title/description mask-roll (out 0.25s, in 0.45s, stagger 0.06), icon square `rotate -12 → 0` with `back.out(1.7)`, counter digit roll, active tab updates; progress bar `scaleX` scrubs 0 → 1 across the whole pin.
**A11y:** pattern `role="tablist"` with `role="tab"` buttons (`aria-selected`, `aria-controls`), five `role="tabpanel"` panels all present in the DOM (inactive ones `hidden`); Arrow Left/Right/Up/Down move between tabs, Home/End jump; selecting a tab sets scroll to `st.start + (i / 4) × (st.end − st.start)` (0.9s). "Skip loan explorer" link.
**Tablet/Mobile (unpinned):** same tab pattern, **no pin**: tabs become a horizontal scroll-snap chip row; photo (aspect 16:10) above the detail card; swapping runs the same wipe/roll animations on tap; the section reveals with `y 32`. **Reduced motion:** tabs work instantly, no wipe.

---

## SECTION 04 — BUSINESSES WE HELP (white, photo-card marquee rows + blue ticker)

**Header (centred):** tag "Who we help" · H2 "We help these businesses" (no paragraph or button).
**Structure (top to bottom):** Row 1 (photo cards, moves left) → **blue ticker band** (`.ticker--blue`, full-bleed, height 80px, items: Bankers · CAs · Lawyers · Loans · Tax · Legal · Paperwork, white text, white stars; moves right) → Row 2 (photo cards, moves right). Gaps 20px. The Pause control (§4.5) controls all three tracks together.
**Card** (width 300px, height 360px, `--radius-lg`, overflow hidden, photo full-bleed **[PLACEHOLDER: businesses/<slug>.webp]**, scrim at the bottom): **caption pill** at bottom-centre (white, `--radius-pill`, padding 10px 10px 10px 20px, Urbanist 600 18px, ink; contains the name and a 36px blue arrow circle). Cards alternate vertical offsets (`+0 / -24px` using classes) for the staggered look. The whole card is one stretched link to `#enquiry` (sets Business type via `data-business`); accessible name "Apply now as: <name>".
Cards: Small & Medium Businesses (MSMEs) · Factories · Traders & shops · Builders · Startups · Sugar mills · Schools & institutions. Row 2 uses the same 7 in reverse order.
**Motion:** engine per §4.5. Row 1 base 55s (left), Row 2 base 65s (right), ticker 35s (right); velocity "follow" on rows, fixed direction on the ticker. Hover on a card: card `translateY(-8px) rotate(-1.5deg)`, photo `scale 1.06`, arrow circle rotates; the hovered row's tween eases to `timeScale 0` (0.4s). Entrance: rows `y 60, autoAlpha 0`, stagger 0.15; band `scaleY 0 → 1` (origin centre, 0.6s).
**Responsive:** tablet: card 260×320; mobile: card 230×290, ticker 56px, base durations 40s / 48s / 28s. **Reduced motion / paused:** manual mode: three native scroll-snap strips.

---

## SECTION 05 — ABOUT US (soft grey, centred story)

**Header (centred, `col-lg-8`):** tag "About Us" · H2 "About Us" · statement paragraph (Urbanist 500, `clamp(1.5rem, 2.6vw, 2.25rem)`, `--lh-heading`, **every word hand-wrapped** in `<span class="word">`): "Venture Studio Capital is a Mumbai company. We help business owners with loans, investment, and bank, tax or legal problems." · button `.btn-vsc-dark` "Meet our team" (→ `#team`).
**Visual (mt 56px, centred, max-width 720px):** behind: a large soft rounded arch shape (white, `--radius-xl` top corners 360px, height 440px). In front: the **three Managing Partners cut-out** (`about/partners-cutout.webp`, transparent; alt "Ravi Anjankar, Prince Tyagi and CS Madhu Tyagi, Managing Partners"; **[PLACEHOLDER silhouette block]**) rising from the arch's base. Two **floating bubbles** (140px circles, bg `--color-brand-blue`, white text, Urbanist 700 40px figure + 13px label, `--shadow-float`): left **13+** "Banks in our network"; right **11** "Specialists on the team" (`<!-- VERIFY 13+ -->`).
**Four points** (mt 72px, row of four `col-md-6 col-lg-3` white cards, `--radius-md`, padding 28px): icon square (48px, blue-tint) + title (Urbanist 600 20px) + text (Inter 400 16px, secondary):
1. `fa-user-tie` **Experienced people** — Former bankers, CAs, lawyers and government officers.
2. `fa-layer-group` **One team for everything** — Loans, tax, legal and paperwork, all in one place.
3. `fa-building-columns` **Strong bank network** — We work with 13+ banks and many investors.
4. `fa-comments` **Clear advice** — We explain everything in simple words.
**Motion:** word-highlight scrub: words `opacity 0.2 → 1` sequentially (`scrub: 0.8`, stagger per word, `start: "top 75%"`, `end: "bottom 50%"`; transient dim only). Cut-out `clip-path inset(100% 0 0 0) → inset(0)` + `y 60 → 0` (1.2s). Bubbles pop (`scale 0 → 1`, `back.out(1.8)`, stagger 0.2) then drift: bubble L `y -50 → 50` and bubble R `y 50 → -50` (scrub 0.8, opposite directions), plus a gentle float loop (`y ±8`, 4s) and pointer parallax (`fine` only, depth 0.12). Four cards: stagger 0.12, `y 40`; hover lift.
**Responsive:** tablet: visual max-width 560px; cards 2×2. Mobile: statement 24px, visual 100% width with bubbles 104px overlapping the arch edges, cards single column; no pointer effects; the word scrub is replaced by a single line reveal. **Reduced motion:** all words at full opacity, static.

---

## SECTION 06 — WHY APPLY THROUGH US (white page, dark + blue split container)

**Header (centred):** tag "Why us" · H2 "Why apply through us?" (no paragraph).
**Container:** `.split-panel`, inset, `--radius-xl`, overflow hidden, min-height 520px, three columns at ≥992px: **left dark panel** (`--color-ink-900`, 38% width), **centre gap** (24%, where the cards overlap), **right blue panel** (`--color-brand-blue`, 38% width). On desktop the panels are one rounded container whose left half is dark and right half is blue, with the centre cards overlapping the seam.
- **Left (dark, white text):** two benefits stacked (each: 48px icon square `rgba(255,255,255,0.1)`, title Urbanist 600 26px, text Inter 400 16px muted):
  1. `fa-user-tie` **Experienced team** — Bankers, CAs and lawyers who work on loans every day.
  2. `fa-layer-group` **Everything in one place** — Loan, tax, legal and paperwork. No need to go anywhere else.
  Button `.btn-vsc-light` "Check my eligibility".
- **Right (blue, white text):** two benefits stacked:
  3. `fa-mobile-screen-button` **Everything is easy and digital** — Send papers, track your file and get updates from your phone.
  4. `fa-bolt` **Quick approval and disbursement** — Fast processing so your money reaches you on time.
  Button `.btn-vsc-outline-light` "Our team" (→ `#team`).
  (No "guaranteed" or time-promise wording; final approval is by the bank. **No red inside the blue panel.**)
- **Centre: two tilted white portrait cards** overlapping the seam: Card 1 `rotate(-8deg)`, Card 2 `rotate(7deg)` (each 220×300, `--radius-md`, `--shadow-float`): a portrait **[PLACEHOLDER: why/partner-1.webp, why/partner-2.webp]** with a caption at the bottom (white strip): Card 1 "**Ravi Anjankar**" + "35 yrs · banking experience" (from his supplied bio); Card 2 "**Sandeep Maheshwari**" + "20+ yrs · banking and finance" (from his supplied bio).
**Motion:** on entering (`start: "top 75%"`): left panel `clip-path inset(0 100% 0 0) → inset(0)`, right panel `inset(0 0 0 100%) → inset(0)` (1.2s `power4.inOut`), benefits stagger `y 24`, 0.1. **Scroll-linked (desktop, `scrub: 0.7`, `start: "top 70%"`, `end: "bottom 30%"`):** card 1 `x -30 → -70, rotate -8 → -14, y 40 → -20`; card 2 `x 30 → 70, rotate 7 → 13, y -20 → 40` (they spread apart as you scroll). Hover/focus-within on a card: `rotate 0`, `scale 1.05`, z-index above the other (0.4s). Pointer tilt (`fine`): cards follow the pointer ±6° (`quickTo`).
**Tablet (768–991px):** panels stack (dark over blue, each full width, radius per container), cards sit side by side centred at the seam (scale 0.85, tilt ±6°). **Mobile (<768px):** order: dark panel → the two tilted cards in a row (overlap 24px) → blue panel; benefits single column; no pointer tilt; spread effect replaced by a single entrance. **Reduced motion:** static, fixed tilt.

---

## SECTION 07 — BY THE NUMBERS (white page, inset dark container)

**Container:** `.panel` bg `--color-ink-900`, white text, padding `clamp(28px, 5vw, 72px)`.
**Header (on dark):** tag "By the numbers" · H2 (**[PLACEHOLDER heading for approval]**) "People who work on loans every day" · right: paragraph "Bankers, CAs and lawyers on one team." (derived from supplied copy) + buttons `.btn-vsc-light` "Check my eligibility" and `.btn-vsc-outline-light` "Call +91 86577 16161" (`tel:`).
**Stats row (mt 72px):** four columns separated by 1px `--color-line-on-dark` vertical rules (2×2 on mobile). Each: **outlined numeral** (Urbanist 700, `--fs-numeral`, `color: transparent; -webkit-text-stroke: 1.5px var(--color-outline-numeral)`, tabular) + label (Inter 500 16px, muted, max 24ch; real text).
| Figure | Label | Source |
|---|---|---|
| **13+** | Banks in our network | About Us copy |
| **11** | Specialists on the team | Team section |
| **35 yrs** | Banking experience of our lead Managing Partner | Ravi Anjankar |
| **20+** | Years in banking, audit or finance for several senior partners | Sandeep Maheshwari, CA Rajeshri Mundra, CA Sameer Malishe `<!-- VERIFY wording -->` |
**Motion:** each numeral counts `0 → target` (`snap: 1`, 1.8s `power2.out`, stagger 0.15, `start: "top 80%"`, `once: true`) **and** its fill scrubs from outlined to solid: `color transparent → #FFFFFF` (via a CSS variable class, `scrub: 0.6`, `start: "top 75%"`, `end: "top 35%"`) with the stroke fading to 0. Suffix ("+", " yrs") fades in on completion. Rules between columns draw (`scaleY`). The container itself `scale 0.96 → 1` (`scrub: true`, `start: "top 95%"`, `end: "top 60%"`). Hover (pointer): numeral `y -6`, stroke brightens.
**Responsive:** tablet 2×2; mobile single-column list with numerals 56px and horizontal hairlines. **Reduced motion:** final values, solid white numerals.

---

## SECTION 08 — HOW IT WORKS (soft grey, pinned tilted card stack)

**Layout (≥992px, pinned when `pinOK`):** stage `height: min(620px, calc(100svh - var(--header-h) - var(--topbar-h) - 32px))`, `row align-items-center`. Left `col-lg-5`: tag "Process" · H2 "How it works" · text "3 simple steps." (supplied) · `.btn-vsc-primary` "Start now" (→ `#enquiry`) · a vertical **step indicator** (three rows: number + step name; active row bold with a blue bar). Right `col-lg-7`: the **card stack** (stage 560×460): three paper cards absolutely stacked with a layered, tilted look (rest state: card 1 on top `rotate(-2deg)`, card 2 beneath `rotate(2deg) translate(18px, 14px)`, card 3 beneath `rotate(-1deg) translate(32px, 28px)`; each white, `--radius-lg`, `--shadow-card`, padding 36px).
**Card anatomy:** header row: `#1` badge (blue square 44px, white number) + "Process: <step name>" (Urbanist 600 26px) · text (Inter 400 17px, secondary, max 36ch) · **checklist box** (bg `--color-brand-blue`, white text, `--radius-md`, padding 20px): two ticked lines (`fa-circle-check` white) derived strictly from the supplied sentence · illustration strip (rounded image, aspect 16:6, **[PLACEHOLDER: steps/<n>.webp]**).
1. **#1 Process: Call or apply** — "Tell us the loan you need and the amount." Checklist: "The loan you need" · "The amount".
2. **#2 Process: Share your papers** — "We tell you which documents to send and check them for you." Checklist: "We tell you which documents to send" · "We check them for you".
3. **#3 Process: Loan approved and disbursement** — "Once the documents are verified, we help you get the money disbursed." Checklist: "Documents are verified" · "We help you get the money disbursed".
**Pin timeline:** `trigger: stage`, `start: "top top+=" + (headerHeight + 16)`, `end: "+=300%"`, `pin: true`, `scrub: 0.5`. Positions 0–1 (step 1 → 2) and 1–2 (step 2 → 3), each 1 long, `ease: "power2.inOut"`: the top card **flicks away**: `x -140%, rotate -16, autoAlpha 0, y -40`; the next card moves to the top (`rotate 2 → -2`, `translate → 0`, `scale 0.97 → 1`); the third card follows to the second position. The left indicator updates (active bar `scaleY`, text weight swap); the "Start now" button gets a one-time `scale 1.06 → 1` pulse when step 3 arrives. Step 3 stays on top until the pin ends.
**A11y:** three cards form an `<ol>` and all stay in the DOM (flicked cards `aria-hidden` only while pinned); "Skip process steps" link; `focusin` scrolls to the step's progress.
**Tablet/Mobile (unpinned):** vertical **CSS sticky stack**: cards `position: sticky; top: calc(var(--header-h) + 12px + var(--i) × 14px)`, tilt reduced to ±1°, padding 24px, min-height 420px; each previous card `scale 1 → 0.95` (scrub on the next card's arrival); the indicator is hidden; "Start now" below. **Reduced motion:** cards flow normally, no tilt, all visible.

---

## SECTION 09 — BANKS WE WORK WITH (white, pinned horizontal slider)

**Header:** tag "Banking partners" · H2 left "Banks we work with" · right: paragraph "We help you apply to these lenders. Final approval is always by the bank." + `.btn-sq` prev / `.btn-sq` next (aria-labelled "Previous banks", "Next banks").
**Slider track (desktop, pinned when `pinOK`):** a row beginning with a **tall photo card** (width 360px, height 460px, `--radius-lg`, photo **[PLACEHOLDER: banks/banker.webp]**, scrim, overlay text bottom-left white Urbanist 600 28px "Final approval is always by the bank.") followed by **11 bank cards** (width 320px, height 460px, gap 24px, `--radius-lg`): alternating bg: odd cards `--color-brand-blue` (white text), even cards white with 1px `--color-border`. Anatomy: number `01–11` (Urbanist 600 16px, 60% opacity) top-left; icon square top-right (`fa-building-columns`, 48px); **bank name** (Urbanist 600, 32px, `--lh-heading`, bottom-left area); a hairline; `.link-arrow` "Apply through us" (→ `#enquiry`, sets nothing). Names (supplied): State Bank of India · Bank of Baroda · Bank of India · Punjab National Bank · HDFC Bank · ICICI Bank · Axis Bank · IDBI Bank · Cosmos Bank · Utkarsh SFB · J&K Bank. **Names only**: no logos or "official partner" wording `<!-- PLACEHOLDER: logos pending permission -->`.
**Pin timeline:** `trigger: stage`, `start: "top top+=" + (headerHeight + 16)`, `end: () => "+=" + (track.scrollWidth - viewport.clientWidth + 120)`, `pin: true`, `scrub: 0.5`, `invalidateOnRefresh: true`. The track animates `x: -(scrollWidth − clientWidth)`, `ease: "none"`; each card additionally `scale 0.94 → 1` and `autoAlpha 0.6 → 1` as it enters the central 70% of the viewport (via `containerAnimation`), cards leaving the left edge `autoAlpha → 0.6`. A thin progress bar below the track (`scaleX`, blue). **Prev/next buttons** set the scroll to the previous/next card's position (0.8s `power3.inOut`).
**A11y:** all cards are real `<li>` in a `<ul>`; "Skip banks slider" link; keyboard focus on a card's link scrolls the pin to that card (`focusin` rule); buttons disable at the ends (`aria-disabled`).
**Tablet/Mobile (unpinned):** a **native scroll-snap carousel** (`scroll-snap-type: x mandatory`, cards 78% wide on mobile, 46% on tablet), prev/next `.btn-sq` scroll by one card, a dot indicator below; entrance `y 32`. **Reduced motion:** the carousel layout on all widths.

---

## SECTION 10 — MANAGING PARTNERS SPOTLIGHT (white page, inset dark container, pinned)

**Container:** `.panel` bg `--color-ink-900`, white text, min-height 560px. 
**Layout (≥992px):** left **vertical heading** (writing-mode vertical, rotated 180°, Urbanist 600 `clamp(3rem, 6vw, 5.5rem)`, **outlined** `-webkit-text-stroke: 1.5px var(--color-blue-on-dark)`, transparent fill) reading "Our Team" (decorative `aria-hidden`; the real heading is the H2 below). Centre-left: **portrait card** (aspect 4:5, 320px wide, `--radius-lg`, three stacked portraits **[PLACEHOLDER: initials avatars until supplied]**) with a white caption chip bottom-left (name + designation) and two `.btn-sq--light` prev/next at the card's bottom corners (reference style). Right: tag "Managing Partners" · H2 "Our Team" · subtitle "The people who will work on your loan." (supplied) · the **active person block**: designation chip (blue tint on dark: `rgba(111,168,232,0.16)`, text `--color-blue-on-dark`), name (Urbanist 600, `--fs-h3`×1.5), bio (Urbanist 500, 28px, `--lh-heading`, white, max 24ch lines) · counter "01 / 03" · `.btn-vsc-light` "Check my eligibility".
**People (supplied copy, verbatim; verify against live site):**
1. **Ravi Anjankar** — Managing Partner — Ex-banker with 35 years of experience across top banks.
2. **Prince Tyagi** — Managing Partner — Leads Venture Studio Capital and helps business owners raise loans and investment.
3. **CS Madhu Tyagi** — Managing Partner — Company Secretary who keeps company papers and filings correct.
**Pin timeline:** `trigger: container`, `start: "top top+=" + (headerHeight + 16)`, `end: "+=220%"`, `pin: true`, `scrub: 0.4`, `snap: { snapTo: 1/2, duration: { min: 0.2, max: 0.5 }, delay: 0.05 }`. On index change: portrait wipe (`clip-path inset(0 0 0 100%) → inset(0)`, 0.7s `power4.inOut`, inner `scale 1.12 → 1`), caption chip swap, bio lines mask-roll (out 0.25s, in 0.45s, stagger 0.06), counter roll, vertical outlined heading `yPercent ±6` nudge. Buttons and **←/→ keys** (while focus is within) move one person (set scroll position as in §4.4).
**A11y:** three `<article>` in an `<ol>` (non-active `aria-hidden`/`inert` only while pinned); `aria-live="polite"` announces "Person 2 of 3: Prince Tyagi, Managing Partner"; "Skip partner spotlight" link; buttons labelled "Previous partner"/"Next partner".
**Tablet/Mobile (unpinned):** a **native scroll-snap slider** (slides 88% wide): portrait (aspect 4:3) above designation, name, bio; prev/next `.btn-sq--light`; dots; the vertical outlined heading becomes a horizontal outlined word above the slider. Swipe works natively. **Reduced motion:** the slider layout, no wipes.

---

## SECTION 11 — FAQ (soft grey, two-column pill accordion) **[PLACEHOLDER CONTENT]**

**Header:** tag "Need help?" · H2 left (**[PLACEHOLDER]**) "Questions, answered simply" · right: paragraph "Not finding your answer? Call us." (derived) + `.btn-vsc-dark` "Call +91 86577 16161" (`tel:`).
**Layout:** two columns of accordion rows (`col-lg-6` each, 2 rows per column on desktop; single column on mobile). Row: white, 1px `--color-border`, `--radius-md`, padding 20px 24px, margin-bottom 16px; `<h3><button aria-expanded aria-controls>` Urbanist 600 18px, text-align left, with a 36px circle chevron (`fa-chevron-down`, bg `--color-surface-soft`) at the right.
1. **Do you guarantee approval?** — "No. Loans and investment are given by banks, NBFCs and investors based on their own checks and rules. We do not guarantee approval or any interest rates."
2. **Who gives the loan?** — "Banks, NBFCs and investors. We help you apply to them and prepare your file. Final approval is always by the bank."
3. **What documents will I need?** — "After you call or apply, we tell you which documents to send and check them for you."
4. **Do you charge a fee?** — **[PLACEHOLDER: client to supply fee policy; do not publish a guess.]**
**Behaviour:** one open per column group (default: all independent; optional `data-single`); Enter/Space toggles; Arrow Up/Down move between triggers; Home/End jump. Open: border `--color-brand-blue`, chevron circle fills blue with a white rotated (180°) chevron (0.35s), panel `height 0 → auto` (GSAP 0.4s `power2.inOut`) + inner text `autoAlpha`, then `ScrollTrigger.refresh()`. Hover: border blue. Focus-visible: 3px outline.
**Motion:** rows enter with a left/right split (left column `x -40`, right column `x 40`, `autoAlpha 0`, stagger 0.1, `start: "top 82%"`); header lines mask-rise. **Reduced motion:** instant toggles.

---

## SECTION 12 — THE WIDER TEAM (white, image-card slider with overlay card)

**Layout (≥992px):** `row g-5 align-items-center`. Left `col-lg-5`: tag "The wider team" · H2 (**[PLACEHOLDER heading]**) "Meet the rest of the team" · paragraph (**[PLACEHOLDER]**) "Bankers, CAs, advisors and specialists who work on your file." · `.btn-vsc-dark` "Check my eligibility" · prev/next `.btn-sq` and counter "01 / 08". Right `col-lg-7`: **slider viewport** (overflow hidden, `--radius-xl`): each slide = a large portrait image card (aspect 4:3, **[PLACEHOLDER: initials avatars until supplied]**) with a white **overlay card** (width 340px, `--radius-md`, padding 28px, `--shadow-float`) at bottom-right overlapping the image edge: designation chip (blue tint, blue text), name (Urbanist 600 26px), bio (Inter 400 16px, secondary), `.link-arrow` "Check my eligibility".
**People 4–11 (supplied copy, verbatim; verify):**
4. **Sandeep Maheshwari** — President — More than 20 years in banking and finance.
5. **CA Rajeshri Mundra** — FCA · CA · CS · CWA · FADP — Chartered Accountant and Company Secretary with over 20 years of experience.
6. **CA Sameer Malishe** — Project & Compliance — Over 20 years of bank audit experience.
7. **CA Nishad Katkar** — Branch In-Charge, Pune — Chartered Accountant and forensic auditor who has done more than 100 stock audits.
8. **CA Bhushan Chhajed** — Senior Advisor — 12+ years in tax and finance. Prepares the numbers and project reports your loan needs.
9. **Ravindra Kumar** — Technology & Strategy — IIT Delhi and IIM Ahmedabad alumnus, former CTO of Ola.
10. **Rohit K Hobsaar** — Global Business Development — 22+ years building business across Europe, Asia and the USA.
11. **Akshat Shastri** — Market Expansion — Helps small businesses, startups and MSMEs grow into new markets.
`<!-- VERIFY all names, designations and bios against the live site -->`.
**Interaction:** slides are laid out in a flex track; prev/next buttons and **pointer drag** (hand-written pointer events: `pointerdown`/`move`/`up`, threshold 8px, velocity-based snap to the nearest slide, 0.6s `power3.out`) and **keyboard ←/→** (while focus is in the slider) move one slide. Moving: current image `scale 1.08 → 1` and `x` parallax of the image inside its frame (`-6% → 6%`), overlay card `x 40 → 0`/`autoAlpha`, text mask-roll (0.4s), counter roll. `cursor: grab` on pointer devices. The next slide peeks 12% at the right edge to signal more. Scroll-linked: slider viewport `clip-path inset(8% 8% 8% 8% round 32px) → inset(0 round 32px)` and inner `scale 1.1 → 1` (`scrub: 0.6`, `start: "top 90%"`, `end: "top 40%"`).
**A11y:** `role="region" aria-roledescription="carousel"`, slides `role="group" aria-label="3 of 8"`; non-visible slides `aria-hidden` with their links `tabindex="-1"`; `aria-live="polite"` announces the active person; buttons disabled at the ends (`aria-disabled`). No autoplay.
**Tablet/Mobile:** a **native scroll-snap carousel** (slides 90% wide, overlay card below the image, stacked, full width), prev/next buttons, dots; drag logic only on `(pointer: fine)`. **Reduced motion:** no parallax or wipes; instant slide changes.

---

## SECTION 13 — FINAL CTA + ENQUIRY (blue band + dark ticker)

**Anchor:** `id="enquiry"`. **Band:** bg `--color-brand-blue`, white type, padding-block `--section-pad-y` (bottom padding 80px), a large faint outlined four-point star (460px, stroke `rgba(255,255,255,0.12)`, decorative, parallax `yPercent 10 → -10`) bottom-left. Directly below the band: `.ticker` (dark) with items: **Call +91 86577 16161 · Apply now · Bankers, CAs and lawyers · Loans, tax, legal and paperwork** (stars red on charcoal); the first item is a real `tel:` link.
**Layout (≥992px):** `row g-5`. Left `col-lg-5`: tag (on blue: `rgba(255,255,255,0.14)` bg, white text, white square) "Start your journey" · H2 (white, `--fs-h2`) "Need a loan? Talk to us today." · text "Tell us what you need and how much. Our team will call you back." (`--color-on-dark-muted`, `--fs-lead`) · **Apply Now** (`.btn-vsc-light`, magnetic; focuses the first field) and **+91 86577 16161** (`.btn-vsc-outline-light`, `tel:`) · `fa-envelope` project@venturestudiocapital.com. Right `col-lg-7`: **white form card** (`--radius-lg`, padding 36px).
**Form fields (only what is needed to qualify and call back):**
| Field | Type | Required | Notes |
|---|---|---|---|
| Full name | text, `autocomplete="name"` | Yes | min 2 chars |
| Mobile number | `type="tel"`, `inputmode="numeric"`, `autocomplete="tel-national"` | Yes | `^(\+91[\s-]?)?[6-9]\d{9}$`; helper "We will call you on this number." |
| Loan type | `<select>` | Yes | Collateral-Free Loan · Working Capital · Project Loan · Equity Funding · Loan Takeover · Business Loan · Not sure |
| Business type | `<select>` | No | the 7 categories |
| Loan amount needed | text, `inputmode="numeric"` | No | "Approx. amount (optional)" |
| City | text, `autocomplete="address-level2"` | No | |
| Consent | checkbox | Yes | "I agree that Venture Studio Capital may call me about my enquiry. Read our [Privacy Policy]." |
Submit: `.btn-vsc-primary` "Request a call back" (full width, 56px; **red-600 sits on the white card only, never on blue**). Under it (13px): "We do not guarantee approval or interest rates." Honeypot: hidden `website` field (`tabindex="-1"`, `autocomplete="off"`); reject if filled.
**Validation:** on blur and submit; errors per §3.4; on submit with errors focus moves to the first invalid field and an `aria-live="assertive"` summary announces "Please fix N fields". **Submit:** `fetch` POST to `data-endpoint` **[PLACEHOLDER: no backend supplied]**; loading spinner, fields `readonly`. **Success:** card content crossfades (0.4s) to `fa-circle-check` (`--color-success`, 48px), H3 "Thank you. We will call you back.", text "Our team will call you on the number you shared." + `tel:` link; focus moves to the heading (`tabindex="-1"`). **Error:** `role="alert"` banner "We could not send your request. Please call +91 86577 16161." with Retry. Nothing stored client-side.
**Prefill:** arriving from Section 03 (`data-loan`) or Section 04 (`data-business`) pre-selects the matching select and pulses a 0.6s highlight ring on it.
**Motion:** band `clip-path inset(6% 3% 0 3% round 32px 32px 0 0) → inset(0)` (`scrub: true`, `start: "top 95%"`, `end: "top 55%"`); heading lines mask-rise; text and buttons stagger 0.1; form card `y 48 → 0`; fields stagger 0.06; magnetic buttons; ticker per §4.5 (velocity "follow").
**Tablet:** stacked. **Mobile:** form card padding 24px, numeric keypad for mobile + amount, full-width buttons; the bottom bar hides while this section is in view.

---

## SECTION 14 — FOOTER (soft grey)

**Layout:** bg `--color-surface-soft`, padding-top 88px. Top row (`row g-5`, bottom hairline, padding-bottom 48px): left `col-lg-6`: logo `logo-light-bg.svg` **[PLACEHOLDER]** + tagline "DSA loan partner for business loans, collateral-free loans, working capital and funding. Based in Mumbai." Right `col-lg-6`: a **Call us** block (white, `--radius-lg`, padding 28px, flex between): "Call us" (Urbanist 600 22px) + `fa-phone` +91 86577 16161 (large, Urbanist 700 30px, `tel:`) and `.btn-vsc-primary` "Apply Now". (Replaces the reference's newsletter form: none supplied.)
Columns row (mt 56px): `col-6 col-lg-3` **Loans** (Collateral-Free Loan · Working Capital · Project Loan · Equity Funding); `col-6 col-lg-3` **Company** (Contact / Apply · About Us · Privacy Policy); `col-lg-6` **Contact** (`fa-envelope` project@venturestudiocapital.com · `fa-location-dot` "Rautra Karia Complex (name unclear in source), Mumbai, Maharashtra, India" **[VERIFY building name]**). Column headings Urbanist 600 18px.
- **Disclaimer** (full width, mt 56px, white `--radius-md` card, padding 24px, Inter 400 14px, **always visible**): "Venture Studio Capital is a DSA and advisory firm. Loans and investment are given by banks, NBFCs and investors, based on their own checks and rules. We do not guarantee approval or any interest rates."
- **Bottom row** (mt 32px, 1px top border): "© 2026 Venture Studio Capital. All rights reserved. Mumbai, India." No social links or map (not supplied): `<!-- PLACEHOLDER: social links once profiles are verified -->`. Back-to-top square (§4.6) sits at the right.
**Link states:** default `--color-text-secondary`; hover `--color-brand-blue` + underline slide; focus-visible 3px outline; active blue-700.
**Motion:** Call-us block `y 32`, columns stagger 0.1, `start: "top 92%"`. **Mobile:** brand block first; Loans/Company become accordions (§11 rules); contact and disclaimer always expanded.

---

## 5. RESPONSIVE BREAKPOINTS

| Name | Range | Notes |
|---|---|---|
| Mobile | <768px | bottom Call/Apply bar; swipe carousels (banks, spotlight, team); sticky step stack; tabs for loans; **no pins**; tickers/marquees kept (smaller, paused offscreen) |
| Tablet | 768–991px | 2-column layouts; no pins; carousels |
| Desktop | ≥992px | split layouts, pointer effects, header hide/show |
| Pin tier | ≥1100px wide **and** ≥700px tall | pins for Sections 03, 08, 09, 10 |
Test widths 360, 390, 768, 1024, 1100, 1280, 1440, 1920, plus 1366×650 and 812×375 (no pins there). Never allow horizontal page scroll (marquee/slider tracks are clipped by wrappers). Use `100svh`, not `100vh`.

---

## 6. ACCESSIBILITY ACCEPTANCE CRITERIA (pass/fail)

1. **Contrast:** text ≥ 4.5:1 (≥ 3:1 for ≥ 24px or ≥ 18.66px bold, and UI boundaries); text on photos only on scrim or inside white cards. *Fail* if red is small text or touches blue; if blue is text/lines on charcoal.
2. **Keyboard:** all controls reachable in DOM order; focus ring ≥ 3px and ≥ 3:1; menus, tabs, accordion, sliders and ticker controls fully keyboard-operable.
3. **Moving content (2.2.2):** every ticker/row/float has a visible pause control; pausing switches to native scroll; focus pauses moving tracks.
4. **Pinned sections:** skip links, `focusin` scroll-to-progress, no content hidden from AT beyond valid tab/slider patterns; pins disabled by size, height, orientation and reduced motion.
5. **Reduced motion:** no transforms, pins, parallax, tilt, marquees or smooth scroll; all content visible; counters final; numerals solid.
6. **Tabs/sliders:** correct roles, `aria-selected/current`, `aria-live` announcements, labelled prev/next buttons, scroll-snap works by touch and keyboard.
7. **Forms:** programmatic labels, `aria-describedby` errors, success announced via focus move/`aria-live`.
8. **Touch:** targets ≥ 44×44; no hover-only information; bios and card text always readable.
9. **Semantics:** one `<h1>`; no skipped levels; decorative vertical/outlined text and cut-outs `aria-hidden` or `alt=""` where redundant; landmarks; descriptive link names (visually-hidden suffixes where needed).
10. **No-JS:** all content visible; tickers, tabs and sliders show as native scroll lists/panels; `tel:`/`mailto:`/anchors work.

---

## 7. PERFORMANCE

LCP element is the H1 (≤ 2.5s on 4G mid-range Android); the cut-out is the only large hero image (WebP, ≤ 160 KB, `fetchpriority="high"`). Other images WebP, below-fold `loading="lazy"`, `decoding="async"`, explicit size, ≤ 140 KB each. Only listed font weights. App JS under ~85 KB excluding libraries. **Animation budget:** max ~12 concurrent tweens in view; floats, tickers and marquees stop offscreen and on hidden tabs; no layout reads in `onUpdate`; transform-only; `ScrollTrigger.batch` for repeated reveals; the horizontal slider uses `will-change: transform` only while scrolling. Low-end fallback: if `navigator.hardwareConcurrency <= 2` or `saveData` is on, disable pointer parallax, floats and velocity coupling, and keep pins off. Targets: CLS < 0.05, INP < 200ms, Lighthouse mobile Performance ≥ 80 (interactive-motion allowance), Accessibility ≥ 95, SEO ≥ 95.

---

## 8. SEO

`<title>` "Business Loans in Mumbai | Venture Studio Capital" **[PLACEHOLDER copy for approval]**; meta description 150–160 chars from supplied wording (no rate/approval claims); canonical; Open Graph + Twitter tags (image placeholder); JSON-LD `FinancialService`/`Organization` with only verified data. `<h1>` is the hero heading. Conversion tracking (recommendation): `tel:` clicks, Apply Now/Start now clicks, form start, submit, success, and which loan/business card started the enquiry.

---

## 9. CONTENT AND TONE

Plain words, short sentences, active voice (as in supplied copy). Bold look, simple language. Preferred CTAs: "Apply now", "Check my eligibility", "Call +91 86577 16161", "Start now", "Request a call back". **Never** use "guaranteed", "instant approval", "lowest rates", "100%", ratings, awards, amounts, unverified numbers or regulatory claims. Buttons and links describe actions; never "Submit", "Click here", "Learn more".

---

## 10. ANTI-PATTERNS (prohibited)

- Raw hex in component CSS; one-off spacing/type outside tokens; inline styles/scripts; jQuery.
- Copying the reference's content, ratings, awards, loan amounts, app-download, newsletter or imagery; inventing statistics, reviews or file data.
- Red small text, red fills behind white text other than `--color-brand-red-600`, red touching blue; blue text/lines on charcoal.
- Pins on mobile/tablet/short viewports; more than the four specified pins; scroll-jacking; autoplay sliders; auto-moving content without a pause control; hover-only information.
- Hiding the disclaimer, bios or CTAs; text over unscrimmed photos; handshake stock imagery; baking tilted cards into the cut-out photo.
- Gradients other than the single `--hero-gradient`; glow; motion that blocks content, stutters on low-end Android, or runs offscreen.

---

## 11. MISSING ASSETS / OPEN ITEMS (build with flagged placeholders)

1. Logo (light-background and dark-background versions). 2. **Photography:** owner cut-out (transparent), partners cut-out (transparent), loans ×5, businesses ×7, steps ×3, banker photo, 3 managing-partner portraits and 8 team portraits (all licensed or commissioned). 3. Laurel and four-point-star SVGs (can be drawn in-house). 4. Bank logos + permission (names only for now). 5. VERIFY: "13+ banks" vs 11 listed names; "20+" stat wording; office address; team designations; email. 6. FAQ answer on fees; any regulatory statement. 7. Form backend endpoint. 8. Privacy Policy and Terms content. 9. Approval of: hero supporting line, Section 07 and 12 headings, tags, derived tokens (`--color-blue-tint-light`, red-600/700, `--color-ink-800`), the hero gradient, the section order, and the omission of ratings/awards/app/newsletter/blog.

---

## 12. QA CHECKLIST

- [ ] All 15 sections plus top bar present in order with the specified backgrounds; reference structure honoured, content is ours only.
- [ ] Supplied copy matches the source exactly; every placeholder is flagged in code; no invented numbers, ratings or amounts anywhere.
- [ ] Tokens only; no hex outside `tokens.css`; no inline CSS/JS.
- [ ] Hero: load timeline order, cut-out clip, both cards fly in, floats, pointer parallax (fine only), scroll spread; ticker loops with velocity coupling and a working Pause control.
- [ ] Loans explorer pin: snaps per loan, tabs/keyboard sync, wipe + roll animations, skip link, mobile tab fallback.
- [ ] Businesses: three opposing tracks seamless; hover pauses the row; Pause switches to native scroll strips; focus pauses.
- [ ] About: word highlight returns to full opacity; bubbles drift in opposite directions; cut-out reveal.
- [ ] Why split container: panel wipes, tilted cards spread with scroll and straighten on hover; no red inside the blue panel.
- [ ] Numbers: counts run once with correct final values; outline-to-fill scrub completes.
- [ ] Steps pin: top card flicks away, indicator updates; mobile sticky stack works on iOS Safari.
- [ ] Banks pin: horizontal travel correct with `invalidateOnRefresh`, prev/next buttons, focus scroll-to-card, disabled states, mobile snap carousel.
- [ ] Partner spotlight pin: three states snap, buttons/keys/`aria-live` sync, mobile slider.
- [ ] FAQ accordion passes keyboard tests; team slider: drag, keys, buttons, peek, no autoplay, announcements.
- [ ] Form: validation, loading, success, error, honeypot, consent, prefill from loan/business cards.
- [ ] `tel:`/`mailto:` work on mobile; bottom bar never covers content or the form; back-to-top works.
- [ ] Disclaimer visible in the footer at every breakpoint; no horizontal scroll at 360px.
- [ ] Contrast, focus, moving-content and reduced-motion criteria (§6) pass.
- [ ] Tested on a low-end Android device: scrolling stays smooth with tickers, floats and pins.
