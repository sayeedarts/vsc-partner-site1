# INNER PAGES PROMPT — VSC Partners (Venture Studio Capital)
## About · Team · Loans hub · 6 loan pages · How it works · Banking partners · Contact · Legal · 404

Repository: `https://github.com/sayeedarts/vsc-partner-site1` (static HTML + CSS + vanilla JS, built with Vite).
Reference material supplied: (1) an **inner-page header** (a centred banner with a breadcrumb/tag pill, a big headline, a grey sub-line, two buttons, and soft vertical gradient columns with thin grid lines at the bottom); (2) an **About page** layout (tag pill, big left headline with a small inset photo, a three-column row with a paragraph + progress line + giant statistic, a large photo, an accordion, a portrait carousel, three outlined expertise cards with images, a partner-logo grid with dotted corner nodes); (3) a **Team grid** (three-column portrait cards with a white caption plate at the bottom).
Build **real, finished inner pages with their content**, in the existing brand and component system.

---

## 0. SCOPE AND HARD RULES

1. **Stack stays the same:** static HTML5, CSS3, vanilla JS. Bootstrap 5.3.3 CSS (grid/utilities only), Font Awesome 6.5.2, Google Fonts Urbanist + Inter, GSAP 3.12.5 + ScrollTrigger 3.12.5, Lenis 1.1.18 (same pinned CDN URLs as `index.html`). No React, Vue, jQuery, Tailwind in the pages. No inline `style=""`, no inline `<script>` or `onclick=""`.
2. **Existing CSS and JS files are not edited** (`tokens.css`, `style.css`, `animations.css`, `responsive.css`, `hero-*.css`, `main.js`, `animations.js`, `interactions.js`, `marquee.js`, `components.js`, `vsc-logic.js`, `hero-styles.js`). All inner-page styling goes in **one new stylesheet** `public/assets/css/inner-pages.css` and all inner-page behaviour in **one new script** `public/assets/js/inner-pages.js`.
3. **Files that may be edited:** `vite.config.ts` (to register the new pages), and the four existing stub pages that are being rebuilt (`about.html`, `services.html`, `contact.html`, `privacy-policy.html`). `index.html` and the six `hero-styled-*.html` pages are **not** modified by this task (an optional follow-up to mirror the new header and footer on `index.html` is listed in §11).
4. **Use design tokens only.** All colours, radii, shadows, type sizes, spacing and durations come from the existing `public/assets/css/tokens.css` (for example `--color-brand-blue`, `--color-brand-red-600`, `--color-surface-soft`, `--color-border`, `--color-ink-900`, `--radius-lg`, `--fs-h2`, `--space-6`, `--dur-normal`, `--ease-out`). **Note:** the repo's `--color-brand-blue` is now `#1925aa` (a deeper indigo blue than the original brief); never hard-code a blue. Anything not in `tokens.css` is defined in `inner-pages.css` under the prefix `--ip-` and derived with `color-mix()` from existing tokens (with a plain fallback).
5. **Content rules:** use the supplied site copy verbatim. Never invent interest rates, fees, tenures, loan amounts, eligibility criteria, document lists, approval times, statistics, ratings, testimonials, awards, case studies, client names or legal text. Where a fact is not supplied, write nothing on the live page and leave an HTML comment `<!-- PLACEHOLDER: … -->` (see §10). Sentences that are lightly derived from supplied facts carry `<!-- DERIVED from: … -->`. Never promise approval, disbursement or rates; final approval is always by the bank, NBFC or investor.
6. **Every page is complete without JavaScript** (content visible, links work); JS adds motion and enhancements only. Respect `prefers-reduced-motion`.
7. **Accessibility target:** WCAG 2.2 AA. One `<h1>` per page, breadcrumb navigation, skip link, visible focus (3px), contrast ≥ 4.5:1, touch targets ≥ 44px.

---

## 1. REPO AUDIT (what already exists; reuse it, do not duplicate it)

| Item | Finding |
|---|---|
| Build | Vite multi-page. `vite.config.ts` lists inputs `index`, `about`, `services`, `contact`, `privacy`. **Every new page must be added to `rollupOptions.input`.** `public/` is served from `/`. |
| Asset paths | Inner stubs use **absolute** `/assets/...` paths (Vite public dir); `index.html` uses relative `assets/...`. **Use the stubs' absolute convention** on all inner pages; keep page-to-page links relative (`about.html`). |
| Shared chrome in `index.html` | Top bar (`.topbar`), sticky header (`.site-header`, `.site-nav__link`, `.header-phone`, `.btn-vsc` markup with the duplicated roll label), mobile sheet (`#mobile-menu-sheet`), full footer (`.site-footer`, columns, disclaimer), mobile bottom bar (`#mobile-bottom-bar`), back-to-top (`#back-to-top`). **Copy these blocks verbatim from `index.html`** and apply only the edits in §3. |
| Existing stubs | `about.html`, `services.html` (Loans), `contact.html`, `privacy-policy.html` use a simplified footer, **no mobile menu, no scripts** and the placeholder classes `.subpage-hero`, `.subpage-card`. They are replaced by the full templates below. |
| Components available (classes in `style.css`) | `.vsc-container`, `.vsc-section(--soft)`, `.vsc-tag`, `.section-header`, `.section-heading`, `.section-lead`, `.btn-vsc` (+ `-primary`, `-dark`, `-outline`, `-light`, `-outline-light`, `--sm`, `--lg`, `--full`), `.btn-sq`, `.link-arrow`, `.link-underline`, `.faq-item/.faq-trigger/.faq-panel`, `.form-*` and `.enquiry-card`, `.cta-band`, `.vsc-media-frame` (+ `data-media-frame`, `data-fallback-img`, `.img-placeholder`, `.avatar-placeholder`), `.stat-numeral`, `.number-stat`, `.sr-only-focusable`, `.on-dark`, `.on-blue`. **Reuse them.** New classes use the prefix `ip-`. |
| JS behaviour to rely on | `main.js`: header scroll state, mobile menu (`#mobile-menu-toggle`, `#mobile-menu-sheet`), back-to-top, footer accordions (`[data-footer-accordion]`), image fallback binding for `img[data-fallback-img]`. `components.js` + `vsc-logic.js`: enquiry form validation/submit for `#enquiry-form` (Indian mobile regex, honeypot, consent). Keep the same ids and `data-*` hooks. |
| Images in `public/assets/images/` | `loans/{collateral-free-loan,working-capital,project-loan}.webp`, `about/01-experienced-team.webp`, `banks/banker.webp`, `hero/*.webp`. Bank logos and the site logo are in `public/assets/aistudio/` (`sbi_…`, `bob_…`, `pnb_…`, `hdfc_…`, `icici_…`, `axis_…`, `idbi_…`, `cosmos_…`, `utkarsh_…`, `lakshmi-villas_…`, `infometric_…`, `jkjs_…`, `vsc-partner-logo_cda767df.jpg`). **No team portraits exist yet.** |
| Tests | `tests/` holds Node tests for `vsc-logic`; do not break them. Run `npm run build` to confirm all pages build. |

---

## 2. DESIGN LANGUAGE FOR INNER PAGES (analysis of the references, translated to the brand)

### 2.1 Inner-page header = "Gradient Columns Banner" (from the Montera-style header)
What the reference does: white page; a small rounded **pill** (with an icon) above the title; a very large, tightly-tracked two-line black headline; a soft grey sub-line; **two buttons** (solid dark + outlined, each with an arrow); and at the bottom of the banner a band of **soft vertical gradient columns** of different widths with **thin white grid lines**, fading upward into white.
VSC translation (`.ip-banner`):
- Background: white at the top, fading to a **brand-blue tint** at the bottom. Columns are built from `color-mix(in srgb, var(--color-brand-blue) 6–26%, #fff)`; grid lines `rgba(255,255,255,.7)` 1px. Not flat white and no photo in the banner itself.
- Content (centred): **breadcrumb pill** (replaces the emoji pill: icon + "Home / About Us"), **H1** (Urbanist 700, `clamp(2.5rem, 5.6vw, 5rem)`, line-height 1.05, letter-spacing `--ls-hero`, max 2 lines, `--color-ink-900`, optional accent words in `--color-brand-blue`), **lead** (`--fs-lead`, `--color-text-secondary`, max 58ch), **two buttons** (`.btn-vsc-primary` red + `.btn-vsc-outline`).
- The existing sticky white header sits above it (always solid on inner pages).
- Variants: `.ip-banner` (default, centred); `.ip-banner--media` (loan pages: a rounded photo card overlaps the banner's bottom edge by 96px); `.ip-banner--compact` (legal and 404: no buttons, shorter).

### 2.2 Content styles (from the About and Team references), in brand tokens
| Pattern | Reference traits | VSC rule |
|---|---|---|
| **Section header** | small outlined tag pill; very large bold tightly-tracked headline; headline left, small paragraph/button right | reuse `.vsc-tag` + `.section-heading`; headings Urbanist 700 `--fs-h2`, letter-spacing `--ls-h2`, ink; accent words `--color-brand-blue` |
| **Intro row** | 3 columns: paragraph + two-tone progress line + giant statistic with a small caption; large rounded photo in the centre; accordion on the right | `.ip-intro` (below) |
| **Giant statistic** | oversized numeral (≈ 10M) with a small caption | `.ip-stat` Urbanist 700 `clamp(4.5rem, 11vw, 9rem)`, tabular numerals; the "+" and units in `--color-brand-blue` |
| **Progress line** | thin line, first third accent, rest dark | 3px line: 33% `--color-brand-blue`, remainder `--color-ink-900`; fills with scroll |
| **Accordion** | rows separated by hairlines, `+` that becomes `×` when open | `.ip-accordion` using the existing `.faq-*` behaviour pattern with a plus/cross icon |
| **Portrait carousel** | portrait cards with a coloured outline, partially cropped at both edges, prev/next square buttons top right | `.ip-carousel` (scroll-snap + buttons + drag), card outline 2px `--color-brand-blue` |
| **Outlined feature cards** | rounded cards with a thin border, a title, a short paragraph and a rounded image at the bottom | `.ip-card` (radius `--radius-lg`, border `--color-border`, padding 28px, image 3:2 radius `--radius-md`) |
| **Partner grid** | 3-column grid of logos in cells with hairlines and **small dots at the grid intersections**, on a pale grey section | `.ip-logo-grid` (cells `--color-border` hairlines, 8px `--color-brand-blue` dots via pseudo-elements at corners), on `--color-surface-soft` |
| **Team card** | tall portrait with rounded corners and a **white caption plate** bottom-left/right (name, role, icons) | `.ip-team-card` (portrait 4:5, plate white, radius 12px, shadow `--shadow-card`, inset 16px) |
| **Section rhythm** | alternates white and very light grey | `.vsc-section` / `.vsc-section--soft` |
| **Motion style** | calm: fades and slides, no heavy effects | see §6 |

---

## 3. SITE MAP, NAVIGATION AND SHARED CHROME

### 3.1 Pages (file names are flat, in the repo root, so Vite and relative links stay simple)
| Page | File | Type |
|---|---|---|
| About Us | `about.html` | rebuild |
| Our Team | `team.html` | new |
| Loans hub | `services.html` (keep the existing name so current links keep working) | rebuild |
| Business Loan | `business-loan.html` | new |
| Collateral-Free Loan | `collateral-free-loan.html` | new |
| Working Capital | `working-capital.html` | new |
| Project Loan | `project-loan.html` | new |
| Equity Funding | `equity-funding.html` | new |
| Loan Takeover | `loan-takeover.html` | new |
| How it works | `how-it-works.html` | new |
| Banking partners | `banking-partners.html` | new |
| Contact (holds the enquiry form) | `contact.html` | rebuild |
| Privacy Policy | `privacy-policy.html` | restyle (content placeholder) |
| Not found | `404.html` | new |
Register all of them in `vite.config.ts`:
```ts
input: {
  main: path.resolve(__dirname, 'index.html'),
  about: path.resolve(__dirname, 'about.html'),
  team: path.resolve(__dirname, 'team.html'),
  services: path.resolve(__dirname, 'services.html'),
  businessLoan: path.resolve(__dirname, 'business-loan.html'),
  collateralFree: path.resolve(__dirname, 'collateral-free-loan.html'),
  workingCapital: path.resolve(__dirname, 'working-capital.html'),
  projectLoan: path.resolve(__dirname, 'project-loan.html'),
  equityFunding: path.resolve(__dirname, 'equity-funding.html'),
  loanTakeover: path.resolve(__dirname, 'loan-takeover.html'),
  howItWorks: path.resolve(__dirname, 'how-it-works.html'),
  banks: path.resolve(__dirname, 'banking-partners.html'),
  contact: path.resolve(__dirname, 'contact.html'),
  privacy: path.resolve(__dirname, 'privacy-policy.html'),
  notFound: path.resolve(__dirname, '404.html'),
}
```
(Keep the `hero-styled-*.html` pages out of the production inputs only if they are not meant to ship; leave that decision unchanged.)

### 3.2 Header v2 (all inner pages)
Copy the header from `index.html` and change only the nav:
`Loans ▾` (dropdown) · `How it works` (`how-it-works.html`) · `About Us` (`about.html`) · `Our Team` (`team.html`) · `Banks` (`banking-partners.html`) · `Contact` (`contact.html`). Keep the phone link and the **Apply Now** button (`contact.html#enquiry`). Keep `class="site-header is-scrolled"` so the bar is solid on inner pages. Mark the current page's link with `is-active` and `aria-current="page"` (for loan pages, mark **Loans**). Remove `data-spy-link` attributes on inner pages. At 992–1199px hide the phone link.
**Loans dropdown (`.nav-drop`):** a `<button class="site-nav__link nav-drop__btn" aria-expanded="false" aria-controls="nav-loans-panel">Loans <i class="fa-solid fa-chevron-down"></i></button>` and a panel `#nav-loans-panel` (white, `--radius-md`, `--shadow-float`, width 560px, 2-column list) containing the six loans (each: FA icon in a tinted square, title, one-line supplied description) and a footer link "All loans →" (`services.html`). Behaviour (in `inner-pages.js`): opens on click/Enter/Space and on hover with 120ms intent; closes on Esc (focus returns to the button), outside click or focus leaving; Arrow Down moves into the list; `aria-expanded` kept in sync; panel fades/slides 8px (0.25s). On touch and in the mobile sheet it is a simple accordion. The button also navigates to `services.html` on a second click if JS is off: provide a real `<a href="services.html">` fallback inside the panel.
**Mobile sheet:** same links as big words; "Loans" expands to the six loan links; phone, email and a full-width Apply Now at the bottom (copy structure from `index.html`).

### 3.3 Footer v2 (all inner pages)
Copy the full footer from `index.html` and update the links: **Loans** column lists the six loan pages; **Company** column: About Us, Our Team, How it works, Banking Partners, Contact, Privacy Policy; **Contact** column unchanged (phone, email, address with the existing `VERIFY` comment). Keep the **always-visible disclaimer** exactly: "Venture Studio Capital is a DSA and advisory firm. Loans and investment are given by banks, NBFCs and investors, based on their own checks and rules. We do not guarantee approval or any interest rates." Keep the copyright line, the mobile bottom bar and the back-to-top button (copy from `index.html`).

### 3.4 `<head>` template and script order (every page)
Same fonts, Bootstrap and Font Awesome links as the stubs, then `/assets/css/tokens.css`, `style.css`, `animations.css`, `responsive.css`, and **last** `/assets/css/inner-pages.css`. Each page sets its own `<title>`, meta description, canonical (`https://venturestudiocapital.com/<file>`), Open Graph and Twitter tags, plus JSON-LD (§9). `boot.js` stays blocking in `<head>`.
End of `<body>`, in this order (pinned CDN versions copied from `index.html`): Lenis, GSAP, ScrollTrigger, `/assets/js/vsc-logic.js`, `/assets/js/main.js`, `/assets/js/components.js` (**only on pages that contain `#enquiry-form`**: contact and the six loan pages), `/assets/js/inner-pages.js`. Do **not** load `animations.js`, `interactions.js`, `marquee.js` or any `hero-*` file on inner pages. Open each page's console: warnings are acceptable, thrown errors are not (if an existing script throws on an inner page, report it; do not edit the script).

### 3.5 Shared markup skeleton (every page)
```html
<body data-page="about">
  <a class="sr-only-focusable" href="#main-content">Skip to main content</a>
  <!-- top bar, header v2, mobile sheet: copied from index.html with §3.2 edits -->
  <main id="main-content">
    <section class="ip-banner" aria-labelledby="page-title">…§4.1…</section>
    …page sections…
    <section class="ip-cta">…§4.9…</section>   <!-- omitted on contact and the 6 loan pages, which use the form block -->
  </main>
  <!-- footer v2, mobile bottom bar, back-to-top -->
  <!-- scripts §3.4 -->
</body>
```
Loan pages also set `data-loan="<exact option value>"` on `<body>` (for example `Working Capital`) so the form preselects it.

---

## 4. SHARED COMPONENTS (`inner-pages.css` + markup patterns)

All states (default, hover, focus-visible, active, disabled where relevant) must be defined; focus ring `3px solid var(--color-focus)` with offset (white ring on dark/blue surfaces).

### 4.1 Banner (`.ip-banner`)
```html
<section class="ip-banner" aria-labelledby="page-title">
  <div class="ip-banner__cols" aria-hidden="true"><i></i>…×9</div>
  <div class="vsc-container ip-banner__inner">
    <nav class="ip-crumbs" aria-label="Breadcrumb"><ol>
      <li><a href="index.html"><i class="fa-solid fa-house" aria-hidden="true"></i> Home</a></li>
      <li><a href="services.html">Loans</a></li>
      <li aria-current="page">Working Capital</li>
    </ol></nav>
    <h1 class="ip-banner__title" id="page-title">…</h1>
    <p class="ip-banner__lead">…</p>
    <div class="ip-banner__ctas"> <a class="btn-vsc btn-vsc-primary">…</a> <a class="btn-vsc btn-vsc-outline">…</a> </div>
  </div>
</section>
```
- Layout: `padding: calc(var(--space-9)) 0 calc(var(--space-10))`, min-height 520px (desktop) / auto (mobile), `position: relative; overflow: clip; isolation: isolate`.
- **Columns layer:** 9 `<i>` bars across the bottom 58% of the banner, widths 8–16% (varied with nth-child), `align-self: end`, backgrounds `linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--color-brand-blue) 8%, #fff) 45%, color-mix(in srgb, var(--color-brand-blue) 24%, #fff) 100%)` (alternate bars one step lighter), 1px white right edge; two thin horizontal white lines at 62% and 88% of the layer height. 6 bars on tablet, 4 on mobile. Decorative only.
- **Breadcrumb pill:** inline-flex, `border: 1px solid var(--color-border)`, `--radius-pill`, white bg, padding 8px 16px, Inter 500 13px; separators `/` in `--color-text-secondary`; current item `--color-ink-900`; links underline-slide on hover. On loan pages show 3 levels, on others 2.
- Banner on mobile: title `clamp(2.25rem, 9vw, 3rem)`, buttons stacked and full width, columns reduced, padding 56px 0 72px.
- `.ip-banner--media`: below the buttons place `.ip-banner__media` (a rounded photo card, `max-width: 1120px`, aspect 16:7, radius `--radius-xl`, 1px `--color-border`, `--shadow-float`) with `margin-bottom: -96px` and `position: relative; z-index: 2`; the following section gets `padding-top: calc(var(--space-9) + 96px)`.
- `.ip-banner--compact`: no buttons, padding 64px 0 80px, min-height 320px.

### 4.2 Section header (`.ip-head`)
Reuse `.vsc-tag` + `.section-heading` (+ `.section-lead`). Variants: split (heading left, paragraph and button right at ≥992px) and centred. Headings use two or three deliberate lines; accent words in a `<span class="ip-accent">` (`--color-brand-blue`).

### 4.3 Intro row (`.ip-intro`, About)
Desktop grid `4fr 5fr 3fr`, gap 48px, align stretch. Col 1: paragraph (Inter 400 17px, secondary, max 34ch), the **progress line** (`.ip-progress`: height 3px; `::before` 33% `--color-brand-blue`, rest `--color-ink-900`; the accent part scrubs from 0 to 33% on scroll), and `.ip-stat` (giant numeral + two-line caption left of it). Col 2: large photo (aspect 4:5, `--radius-lg`, overflow hidden, `.vsc-media-frame`). Col 3: `.ip-accordion` and a `.btn-vsc-primary`. Tablet: two columns (photo spans), mobile: stacked in the order paragraph → stat → photo → accordion.

### 4.4 Accordion (`.ip-accordion`)
`<h3><button aria-expanded aria-controls>` Urbanist 600 22px, hairline rows (`border-bottom: 1px solid var(--color-border)`), icon `fa-plus` that rotates 45° to read as `×` when open, panel text Inter 400 16px (`--color-text-secondary`). One open at a time (the first open by default); Enter/Space toggles; Arrow Up/Down move between triggers; Home/End jump; height animates 0.35s (instant under reduced motion). Hover: title `--color-brand-blue`.

### 4.5 Portrait carousel (`.ip-carousel`)
A header row (tag, H2 left; prev/next `.btn-sq` right) and a track (`display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding-inline: var(--gutter-x)`) with partially cropped cards at the edges. Card: width `clamp(220px, 22vw, 300px)`, aspect 4:5, `--radius-lg`, **2px `--color-brand-blue` outline**, portrait photo, a bottom scrim with name and role in white (Urbanist 600 18px / Inter 13px). Buttons scroll by one card (0.6s), are disabled at the ends (`aria-disabled`); pointer drag (threshold 8px, `cursor: grab`) and keyboard (←/→ when the track has focus). Semantics: `role="region" aria-roledescription="carousel" aria-label="…"`; cards are `role="group" aria-label="3 of 11"`. No autoplay.

### 4.6 Outlined card (`.ip-card`)
Bg white, 1px `--color-border`, `--radius-lg`, padding 28px, flex column: icon square (48px, tint, brand-blue icon) or none, title (Urbanist 600 24px), text (Inter 400 16px, secondary), then an image (3:2, `--radius-md`) pinned to the bottom. Hover (pointer only): `translateY(-6px)`, `--shadow-card`, image `scale(1.04)`. Whole-card links use one stretched `<a>`.

### 4.7 Team card (`.ip-team-card`)
Portrait (aspect 4:5, `--radius-lg`, overflow hidden, soft light-grey studio background) with a **caption plate** inset 16px from the bottom/left/right: white, `--radius-sm`, padding 14px 16px, `--shadow-card`; name (Urbanist 600 18px), role (Inter 500 13px, secondary), and the supplied bio (Inter 400 13px, secondary, **clamped to 2 lines; expands to full on hover/focus-within**, always fully readable on touch by tapping the plate). **Social icons are not rendered** (no profiles supplied): `<!-- PLACEHOLDER: LinkedIn / X links once supplied -->`. Hover: portrait `scale(1.04)`; focus-within: ring on the card.

### 4.8 Partner logo grid (`.ip-logo-grid`)
3 columns (2 on mobile), each cell min-height 132px, centred logo (`max-height: 56px; width: auto; filter: none`), cell borders 1px `--color-border`; at every grid **intersection** an 8px circle `--color-brand-blue` (pseudo-element dots on the cell corners, outer corners included). Cells are non-interactive; the logo `<img>` has `alt="State Bank of India logo"` etc. and `loading="lazy"`. Hover (pointer): the cell background becomes white and the logo `scale(1.05)`.

### 4.9 CTA band (`.ip-cta`) and enquiry block
- **CTA band** (all pages except contact and loan pages): full-width rounded container (`--radius-xl`, inset by `--gutter-x`, bg `--color-brand-blue`, `.on-blue` text), left: tag "Start your journey", H2 "Need a loan? Talk to us today.", text "Tell us what you need and how much. Our team will call you back."; right: `.btn-vsc-light` **Apply Now** (→ `contact.html#enquiry`) and `.btn-vsc-outline-light` **+91 86577 16161** (`tel:`); a faint four-point star watermark (decorative, `star4.svg`). White buttons only on blue (never red on blue).
- **Enquiry block** (contact and the six loan pages): copy the `#enquiry` section markup from `index.html` **unchanged** (blue band with the form card `#enquiry-card`, `#enquiry-form`, fields, honeypot, consent, success and error states, same ids and `data-endpoint=""` placeholder). `components.js` drives it. Loan pages place it at the end; the contact page uses it as the main content.

### 4.10 Loan card (`.ip-loan-card`, hub and related loans)
Photo (aspect 4:3, radius `--radius-md`) with a small white chip showing the icon; title (Urbanist 700 24px); the supplied one-line description; footer row: `.link-arrow` "Learn more" (→ the loan page) and `.btn-vsc-primary btn-vsc--sm` "Apply now" (→ `contact.html?loan=<encoded>#enquiry`). Whole card clickable to the loan page via a stretched link; the Apply button sits above it (`z-index`).

### 4.11 Sticky aside (`.ip-aside`, loan pages)
Desktop only: `position: sticky; top: calc(var(--header-h-scrolled) + 24px)`; white card, 1px border, `--radius-lg`, padding 28px: title "Ready to apply?", text "Tell us what you need and how much. Our team will call you back.", `.btn-vsc-primary btn-vsc--full` **Apply now** (scrolls to the form on the same page), `.btn-vsc-outline btn-vsc--full` **Call +91 86577 16161**, and a muted line "Final approval is always by the bank." On mobile the aside becomes a full-width card after the intro text, and the existing mobile bottom bar provides Call/Apply.

---

## 5. PAGE SPECIFICATIONS AND CONTENT

Image ids (`IP-xx`) refer to the manifest in §8. All copy below is verbatim from the supplied site copy unless marked DERIVED. Titles and meta descriptions never promise approval or rates.

### 5.1 About Us (`about.html`)
**SEO:** title `About Us | Venture Studio Capital`; description `Venture Studio Capital is a Mumbai company. We help business owners with loans, investment, and bank, tax or legal problems.`
1. **Banner (default):** breadcrumb Home / About Us · H1 `About Venture Studio Capital` · lead `Venture Studio Capital is a Mumbai company. We help business owners with loans, investment, and bank, tax or legal problems.` · CTAs `Check my eligibility` (→ `contact.html#enquiry`) and `Meet our team` (→ `team.html`).
2. **Intro (`.ip-head` split + `.ip-intro`):** tag `Who we are`; H2 (3 lines) `One team for loans, tax, legal and paperwork.` (from "One team for everything"); a small inset photo (IP-03, 260×190 at the top right of the header on desktop) with a pill link `Meet the team →` overlapping it. Intro row: paragraph `We help business owners with loans, investment, and bank, tax or legal problems. Our team brings together former bankers, CAs, lawyers and government officers.` · progress line · `.ip-stat` **13+** with caption `Banks in our network` `<!-- VERIFY -->` · centre photo IP-04 · accordion (first open), the four supplied points:
   - **Experienced people** — Former bankers, CAs, lawyers and government officers.
   - **One team for everything** — Loans, tax, legal and paperwork, all in one place.
   - **Strong bank network** — We work with 13+ banks and many investors.
   - **Clear advice** — We explain everything in simple words.
   Button `More about how we work` (→ `how-it-works.html`).
3. **Who we help** (chip row under the intro, soft section): tag `Who we help`; seven chips (supplied): Small & Medium Businesses (MSMEs) · Factories · Traders & shops · Builders · Startups · Sugar mills · Schools & institutions.
4. **By the numbers** (white): four statistics in a hairline row (`.number-stat` pattern): **13+** Banks in our network · **11** Specialists on the team · **35 yrs** Banking experience of our lead Managing Partner · **20+** Years in banking, audit or finance for several senior partners `<!-- VERIFY all four -->`.
5. **Expertise you can trust** (centred header, heading **[PLACEHOLDER for approval]** `Expertise under one roof`): three `.ip-card`s with images:
   1. **Banking** (IP-05) — `We work with 13+ banks and many investors.`
   2. **Accounts and filings** (IP-06) — `CAs and a Company Secretary prepare the numbers, project reports and filings your loan needs.` `<!-- DERIVED from team bios: CA Bhushan Chhajed, CS Madhu Tyagi -->`
   3. **Legal support** (IP-07) — `Lawyers who work on loans every day, so the legal paperwork stays in one place.` `<!-- DERIVED from "Bankers, CAs and lawyers who work on loans every day" and "Loan, tax, legal and paperwork" -->`
6. **The people behind your loan** (soft section, `.ip-carousel`): tag `Our team`; H2 `The people behind your loan`; the 11 portrait cards from §5.2 (name + role overlay); button `See the full team` (→ `team.html`).
7. **Banks we work with** (white, `.ip-logo-grid`): tag `Banking partners`; H2 `Banks we work with`; note `We help you apply to these lenders. Final approval is always by the bank.`; the 12 logos currently in the repo (see §5.9 for the list and the mismatch flag); link `See all banking partners →` (→ `banking-partners.html`).
8. **CTA band** (§4.9).
**Motion:** banner columns rise; H2 line-mask; progress line and numerals scrub/count; accordion; carousel; cards stagger.

### 5.2 Our Team (`team.html`)
**SEO:** title `Our Team | Venture Studio Capital`; description `The people who will work on your loan: bankers, chartered accountants, company secretaries and advisors.` (DERIVED from supplied roles)
1. **Banner:** breadcrumb Home / Our Team · H1 `Our Team` · lead `The people who will work on your loan.` · CTAs `Check my eligibility` (→ `contact.html#enquiry`) and `Call +91 86577 16161` (`tel:`).
2. **Filter + grid (white):** a row of filter chips (`role="group" aria-label="Filter team by function"`, `aria-pressed`): `All` · `Leadership` · `CA & Compliance` · `Strategy & Growth` `<!-- DERIVED grouping: confirm with client -->`. Below, a 3-column grid (2 on tablet, 1 on mobile) of 11 `.ip-team-card`s in this order, each with portrait (IP-10 to IP-20), name, role, bio (all supplied; `<!-- VERIFY against the live site -->`):
   | # | Name | Role | Bio | Group |
   |---|---|---|---|---|
   | 1 | Ravi Anjankar | Managing Partner | Ex-banker with 35 years of experience across top banks. | Leadership |
   | 2 | Prince Tyagi | Managing Partner | Leads Venture Studio Capital and helps business owners raise loans and investment. | Leadership |
   | 3 | CS Madhu Tyagi | Managing Partner | Company Secretary who keeps company papers and filings correct. | Leadership |
   | 4 | Sandeep Maheshwari | President | More than 20 years in banking and finance. | Leadership |
   | 5 | CA Rajeshri Mundra | FCA · CA · CS · CWA · FADP | Chartered Accountant and Company Secretary with over 20 years of experience. | CA & Compliance |
   | 6 | CA Sameer Malishe | Project & Compliance | Over 20 years of bank audit experience. | CA & Compliance |
   | 7 | CA Nishad Katkar | Branch In-Charge, Pune | Chartered Accountant and forensic auditor who has done more than 100 stock audits. | CA & Compliance |
   | 8 | CA Bhushan Chhajed | Senior Advisor | 12+ years in tax and finance. Prepares the numbers and project reports your loan needs. | CA & Compliance |
   | 9 | Ravindra Kumar | Technology & Strategy | IIT Delhi and IIM Ahmedabad alumnus, former CTO of Ola. | Strategy & Growth |
   | 10 | Rohit K Hobsaar | Global Business Development | 22+ years building business across Europe, Asia and the USA. | Strategy & Growth |
   | 11 | Akshat Shastri | Market Expansion | Helps small businesses, startups and MSMEs grow into new markets. | Strategy & Growth |
   Filtering shows a live count (`aria-live="polite"`: "Showing 4 people") and animates with a hand-written FLIP (0.5s); "All" is the default so all 11 are visible without JS. If a filter has zero results show `No team members in this group.`
3. **Why this team** (soft section, optional, 3 short points, supplied): `Experienced team` — Bankers, CAs and lawyers who work on loans every day. · `Everything in one place` — Loan, tax, legal and paperwork. No need to go anywhere else. · `Clear advice` — We explain everything in simple words.
4. **CTA band** (§4.9).
**Motion:** cards stagger in with a portrait clip reveal; hover scale; filter FLIP.

### 5.3 Loans hub (`services.html`)
**SEO:** title `Loan Solutions | Venture Studio Capital`; description `Collateral-free loans, working capital, project loans, equity funding and loan takeover through Venture Studio Capital. Final approval is always by the bank.`
1. **Banner:** breadcrumb Home / Loans · H1 `Loan Solutions` · lead `Pick one. We will call you back. Final approval is always by the bank.` · CTAs `Check my eligibility` and `Call +91 86577 16161`.
2. **Loan cards:** tag `Loans`; H2 `What do you need?`; a 3-column grid of six `.ip-loan-card`s, in this order, with the supplied one-liners:
   | Loan | Page | One-liner | Photo |
   |---|---|---|---|
   | Business Loan | `business-loan.html` | Financial support for business development, expansion and operational needs. | IP-21 |
   | Collateral-Free Loan | `collateral-free-loan.html` | Loan without giving your house or property as security. | existing `loans/collateral-free-loan.webp` |
   | Working Capital | `working-capital.html` | Money for daily business: stock, salaries and bills. | existing `loans/working-capital.webp` |
   | Project Loan | `project-loan.html` | Big loan for a new factory, plant or project. | existing `loans/project-loan.webp` |
   | Equity Funding | `equity-funding.html` | Money from investors for a share in your company. No monthly EMI. | IP-22 |
   | Loan Takeover | `loan-takeover.html` | Move your existing loan to another bank on better terms. | IP-23 |
3. **Find your funding** (soft section; small interactive selector): tag `Not sure?`; H2 `Find your funding` **[PLACEHOLDER heading]**; a `role="radiogroup"` of five options built from supplied wording, the first preselected, and a result card (photo, title, description, `Learn more` + `Apply now`): `Money for daily business: stock, salaries and bills` → Working Capital · `A big loan for a new factory, plant or project` → Project Loan · `A loan without giving my house or property as security` → Collateral-Free Loan · `Money from investors, with no monthly EMI` → Equity Funding · `Move my existing loan to another bank on better terms` → Loan Takeover. Note under the card: `Final approval is always by the bank. We do not guarantee approval or any interest rates.` The result swap animates (0.5s), announces via `aria-live="polite"`, and never evaluates eligibility.
4. **How it works** (white): three compact steps (supplied): `01 Call or apply — Tell us the loan you need and the amount.` · `02 Share your papers — We tell you which documents to send and check them for you.` · `03 Loan approved and disbursement — Once the documents are verified, we help you get the money disbursed.` Link `See the full process →` (→ `how-it-works.html`).
5. **FAQ** (soft): the four supplied questions with the supplied answers (the fee answer is the placeholder line `[PLACEHOLDER: client to confirm fee policy]` and is **not** included in FAQPage JSON-LD).
6. **CTA band.**

### 5.4 Loan detail pages (six, one template)
**Template sections (in order):**
1. **Banner `.ip-banner--media`:** breadcrumb Home / Loans / {Loan}; H1 = loan name; lead = the supplied one-liner + the document's extended line (§5.4 data); CTAs `Apply now` (smooth scroll to `#enquiry` on the same page) and `Call +91 86577 16161`; overlapping photo card with the loan photo.
2. **Main + aside layout:** `row g-5`; main `col-lg-8`, aside `col-lg-4` (`.ip-aside`, §4.11).
3. **What it is:** H2 `What is a {loan}?` hmm use `About this loan` (neutral); the extended description (§5.4 data), max 2 short paragraphs.
4. **Good to know:** a 3-item list of `.ip-fact` rows (icon `fa-circle-check`, bold lead, supporting text); items are the supplied facts in the data table; the last item is always `Final approval is always by the bank.`
5. **How we help:** the three supplied steps as a horizontal stepper (numbers 01–03, titles, supplied text).
6. **Documents:** a single supplied sentence card: `We tell you which documents to send and check them for you.` (**no document list is shown**; `<!-- PLACEHOLDER: loan-specific document checklist, awaiting client -->`).
7. **Who we help:** the seven supplied business chips, with the line `Tell us your business type and we will call you back.` `<!-- DERIVED -->` (**no mapping of loans to business types is claimed**).
8. **FAQ:** the loan-specific question (§5.4 data), `Do you guarantee approval?` (supplied answer), `What documents will I need?` (supplied answer) and `Do you charge a fee?` (placeholder line).
9. **Related loans:** three other loans as `.ip-loan-card`s.
10. **Disclaimer strip (always visible, above the form):** `Loans and investment are given by banks, NBFCs and investors, based on their own checks and rules. We do not guarantee approval or any interest rates.` and `Loan approval and disbursement are subject to the respective bank's policies and eligibility criteria.`
11. **Enquiry block (§4.9)** with the loan preselected from `<body data-loan>`.
**Data per loan:**
| Slug / name | Meta title | Meta description | Extended description | Good to know (supplied facts) | Loan-specific FAQ | Icon | Photo |
|---|---|---|---|---|---|---|---|
| `business-loan` · Business Loan | Business Loan in Mumbai \| Venture Studio Capital | Financial support for business development, expansion and operational needs. Apply through Venture Studio Capital. | Whether you're managing cash flow, purchasing machinery, expanding operations or funding a new project, we help you explore suitable financing options. | **Common reasons businesses apply:** Business Expansion · Working Capital Requirements · Machinery & Infrastructure · New Projects (as chips); `Our team tells you which documents to send and checks them for you.` | **What is a business loan for?** — Financial support for business development, expansion and operational needs. | `fa-briefcase` | IP-21 |
| `collateral-free-loan` · Collateral-Free Loan | Collateral-Free Loan in Mumbai \| Venture Studio Capital | Loan without giving your house or property as security, subject to lender eligibility. Final approval is always by the bank. | Explore business financing options without pledging property as collateral, subject to lender eligibility. | `No house or property given as security.` · `Subject to lender eligibility.` | **Do I have to give my house or property as security?** — This is a loan without giving your house or property as security, subject to lender eligibility. | `fa-unlock` | existing collateral-free image |
| `working-capital` · Working Capital | Working Capital for Your Business \| Venture Studio Capital | Money for daily business: stock, salaries and bills. Final approval is always by the bank. | Maintain cash flow and manage day-to-day business requirements. | `Money for stock.` · `Money for salaries.` · `Money for bills.` (as three short facts) | **What can I use it for?** — Daily business: stock, salaries and bills. | `fa-coins` | existing working-capital image |
| `project-loan` · Project Loan | Project Loan for Factories and Plants \| Venture Studio Capital | Big loan for a new factory, plant or project. Final approval is always by the bank. | Financing solutions for business projects, infrastructure and expansion initiatives. | `For a new factory, plant or project.` · `Our CAs prepare the numbers and project reports your loan needs.` (from CA Bhushan Chhajed's bio) | **What is a project loan for?** — A big loan for a new factory, plant or project. | `fa-building` | existing project-loan image |
| `equity-funding` · Equity Funding | Equity Funding for Growing Businesses \| Venture Studio Capital | Money from investors for a share in your company. No monthly EMI. | Explore capital-raising opportunities to support business growth. | `Money from investors.` · `Investors receive a share in your company.` · `No monthly EMI.` · `We work with many investors.` | **Is there a monthly EMI?** — Equity funding is money from investors for a share in your company. There is no monthly EMI. | `fa-chart-pie` | IP-22 |
| `loan-takeover` · Loan Takeover | Loan Takeover \| Move Your Loan to Another Bank \| Venture Studio Capital | Move your existing loan to another bank on better terms. Final approval is always by the bank. | Move your existing loan to another bank on better terms. The new bank decides the terms based on its own checks and rules. `<!-- DERIVED -->` | `Your existing loan moves to another bank.` · `The new bank decides the terms.` `<!-- DERIVED -->` | **What is a loan takeover?** — Moving your existing loan to another bank on better terms. | `fa-right-left` | IP-23 |
Each page's meta description must stay within 160 characters. Related loans exclude the current loan (choose the next three in the table order, wrapping).

### 5.5 How it works (`how-it-works.html`)
**SEO:** title `How It Works | Venture Studio Capital`; description `3 simple steps: call or apply, share your papers, loan approved and disbursement.`
1. **Banner:** breadcrumb Home / How it works · H1 `How it works` · lead `3 simple steps.` · CTAs `Start now` (→ `contact.html#enquiry`) and `Call +91 86577 16161`.
2. **Steps (white):** three alternating rows (photo + text, ratio 6/6, rows swap sides, hairline between), each with a big outlined numeral (`01`, `02`, `03`, Urbanist 700 `--fs-numeral`, stroke `--color-brand-blue` 1.5px, fills with scroll), title, supplied text and a 2-item checklist (`.ip-check`, icon `fa-circle-check`):
   - **01 Call or apply** (IP-24) — Tell us the loan you need and the amount. ✓ The loan you need ✓ The amount
   - **02 Share your papers** (IP-25) — We tell you which documents to send and check them for you. ✓ We tell you which documents to send ✓ We check them for you
   - **03 Loan approved and disbursement** (IP-26) — Once the documents are verified, we help you get the money disbursed. ✓ Documents are verified ✓ We help you get the money disbursed
3. **Easy and digital (soft):** icon `fa-mobile-screen-button`, H2 `Everything is easy and digital`, text `Send papers, track your file and get updates from your phone.` (supplied).
4. **What we do / What the bank does (white):** two outlined cards: `We help you` — tell you which documents to send · check them for you · help you get the money disbursed; `The bank decides` — final approval is always by the bank · based on its own checks and rules · we do not guarantee approval or any interest rates. (all supplied).
5. **CTA band.**

### 5.6 Banking partners (`banking-partners.html`)
**SEO:** title `Banking Partners | Venture Studio Capital`; description `We help you apply to these lenders. Final approval is always by the bank.`
1. **Banner:** breadcrumb Home / Banking partners · H1 `Banks we work with` · lead `We help you apply to these lenders. Final approval is always by the bank.` · CTAs `Check my eligibility` and `Call +91 86577 16161`.
2. **Logo grid (soft):** `.ip-logo-grid` with the 12 logos present in the repo (§5.9).
3. **Numbers strip (white):** `13+ Banks in our network` `<!-- VERIFY -->` and `many investors` text (`We work with 13+ banks and many investors.`).
4. **Disclaimer card:** the supplied lender-decision sentences: `Banks, NBFCs and investors decide on every application based on their own checks and rules.`
5. **CTA band.**

### 5.7 Contact (`contact.html`)
**SEO:** title `Contact Us | Venture Studio Capital`; description `Tell us what you need and how much. Our team will call you back. Call +91 86577 16161.`
1. **Banner:** breadcrumb Home / Contact · H1 `Talk to us today` · lead `Tell us what you need and how much. Our team will call you back.` · CTAs `Call +91 86577 16161` (`tel:`) and `Email us` (`mailto:`).
2. **Contact cards (white):** three `.ip-card`s (no images): **Call us** `+91 86577 16161`; **Email** `project@venturestudiocapital.com`; **Office** `Rautra Karia Complex (name unclear in source), Mumbai, Maharashtra, India` `<!-- VERIFY building name -->`. **No opening hours, map or social links** (not supplied): `<!-- PLACEHOLDER: hours, map, socials -->`.
3. **Enquiry block (§4.9)** with `id="enquiry"`; reads `?loan=` and `?business=` query parameters to preselect the selects (and pulses a highlight ring on the field).
4. **FAQ (soft):** the four supplied questions.
5. No separate CTA band (the form is the CTA).

### 5.8 Privacy Policy (`privacy-policy.html`) and 404
- **Privacy:** `.ip-banner--compact` (H1 `Privacy Policy`, lead `How Venture Studio Capital handles your information.`); a two-column legal layout (sticky table of contents + content). Headings only, bodies are `[PLACEHOLDER: legal text to be supplied by the client]`: Information we collect · How we use it · Sharing · Your choices · Contact. **Do not draft legal copy.** Keep the disclaimer in the footer.
- **404:** `.ip-banner--compact`, H1 `Page not found`, lead `The page you are looking for does not exist.`, buttons `Go to homepage` and `View loans`, plus a link list to the main pages.

### 5.9 Logo list for the partner grid (use the files that exist; flag the mismatch)
State Bank of India · Bank of Baroda · Punjab National Bank · HDFC Bank · ICICI Bank · Axis Bank · IDBI Bank · Cosmos Bank · Utkarsh Small Finance Bank · Lakshmi Vilas Bank · Infomerics Ratings · JKJS & Co. LLP (files in `public/assets/aistudio/`). **Flag for the client:** the supplied content lists *Bank of India* and *J&K Bank* but the repo has no logos for them, and it includes *Lakshmi Vilas Bank*, *Infomerics Ratings* and *JKJS & Co. LLP* (a rating agency and a CA firm, not banks). Keep the heading "Banks we work with" accurate: split the grid into **Banks** and **Associates** (Infomerics, JKJS) with a small sub-label, or remove non-banks until the client confirms. Never add a logo without permission.

---

## 6. MOTION AND INTERACTION (`inner-pages.js`)

Single `DOMContentLoaded` initialiser; every feature is feature-detected so a missing element never throws. Use `gsap.matchMedia()` with conditions `motion` (`prefers-reduced-motion: no-preference`), `reduce`, `fine` (`(hover:hover) and (pointer:fine)`), `desktop` (`min-width: 992px`). Under `reduce`: no transforms, no parallax, instant accordion/carousel/filter changes, counters and progress show final values. No pinning anywhere on inner pages.
- **Banner (load):** columns `scaleY 0 → 1` (origin bottom), stagger `{ each: 0.05, from: "center" }`, `power4.out`, 1.1s; breadcrumb `y 12`; H1 lines mask-rise (`.ip-line` pre-split in HTML, `yPercent 110 → 0`, stagger 0.1); lead and buttons `y 20`, stagger 0.1. **Scroll:** columns `yPercent 0 → 8`, `scrub: 0.5`; the banner content `y 0 → -20`. **Pointer (`fine`):** columns shift `x ±8px` by depth (`quickTo`).
- **Reveals:** `[data-ip-reveal]` `y 28, autoAlpha 0 → 1`, 0.8s `power3.out`, `start: "top 85%"`, `once`; `[data-ip-stagger]` children stagger 0.1. Images reveal with `clip-path inset(0 0 100% 0) → inset(0)` (1.0s) and inner `scale 1.1 → 1`.
- **Counters:** `[data-ip-count]` `0 → target` (`snap: 1`, 1.6s `power2.out`, once); the final text is already in the HTML.
- **Progress line / outlined numerals:** `scrub` on scroll (`start: "top 80%"`, `end: "top 40%"`).
- **Accordion, carousel, filter, selector, dropdown:** as specified in §3.2, §4.4, §4.5, §5.2, §5.3.
- **Sticky aside:** pure CSS sticky; the Apply button scrolls to `#enquiry` with Lenis if present (offset = header height + 8) else native.
- **Prefill:** `[data-loan]` and `[data-business]` links point to `contact.html?loan=<encoded>#enquiry` (or `?business=`). On any page with `#enquiry-form`, `inner-pages.js` reads `URLSearchParams` (and `<body data-loan>`) and sets `#field-loan` / `#field-business`, then pulses the field (0.6s ring).
- **Hover rules:** all hover effects live in `@media (hover:hover)`; each has a focus-visible equivalent.
- **Lenis:** only if `window.Lenis` exists and motion is allowed, same wiring as `index.html` (`lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(...)`); if `main.js` already creates an instance, reuse `window.__lenis` if exposed, otherwise do not create a second one (check by reading `main.js`; do not edit it).

---

## 7. RESPONSIVE RULES

Breakpoints: mobile <768, tablet 768–991, desktop ≥992, wide ≥1200. Grids: 3 → 2 → 1 columns; `.ip-intro` 3 → 2 → 1; banner columns 9 → 6 → 4; the aside is sticky only ≥992px; carousels are native scroll-snap on touch; no horizontal page scroll; the mobile bottom bar (Call / Apply) is present on every page and hidden while `#enquiry` is in view. Test 360, 390, 768, 1024, 1280, 1440, 1920.

---

## 8. IMAGES AND ICONS (create placeholders now; swap real photos later)

**Principle:** create real placeholder files at the final paths and sizes, so every `<img>` is final and swapping photos needs no code change. Use the existing fallback pattern (`.vsc-media-frame[data-media-frame] > img[data-fallback-img]` + `.img-placeholder` or `.avatar-placeholder`) so a missing file shows a labelled placeholder, never a broken icon. Every photographic `<img>` has the final `src`, `width`, `height`, meaningful `alt` (or `alt=""` if decorative), `loading="lazy"` and `decoding="async"` (only a visible first-screen image would be eager; inner pages have none), and `data-placeholder="true"` **until** the real photo is installed.
**Photography brief:** authentic Indian business context (Mumbai/Maharashtra where possible); natural light; candid, natural expressions; **no handshake clichés, no stacks of cash, no 3D finance icons, no cartoons, no readable documents or logos, no distorted hands**; do not present stock subjects as VSC staff. Team portraits must be **the real people**, shot in one consistent style (head-and-shoulders, **light-grey studio background**, soft key light, same crop and colour grade as the reference team grid); until supplied, `.avatar-placeholder` shows initials. Document consent and licensing for every identifiable person.
**Existing files to reuse** (do not recreate): `loans/collateral-free-loan.webp`, `loans/working-capital.webp`, `loans/project-loan.webp`, `about/01-experienced-team.webp` (can serve IP-04 until a better image exists), `banks/banker.webp`, plus all bank logos and the site logo in `assets/aistudio/`.
| ID | Used on | File (under `public/assets/images/`) | W×H | Ratio | Subject / art direction | Alt |
|---|---|---|---|---|---|---|
| IP-03 | About intro inset | `about/intro-inset.webp` | 800×600 | 4:3 | Two professionals reviewing documents on a laptop at a desk, candid | "Advisors reviewing business documents together" |
| IP-04 | About centre photo | `about/intro-main.webp` | 1200×1500 | 4:5 | A business owner and an advisor seated across a desk discussing a plan (Indian context), natural light | "Business owner and advisor discussing a funding plan" |
| IP-05 | About card 1 | `about/expertise-banking.webp` | 1200×800 | 3:2 | A banker at a service desk in a bank branch, no readable branding | "Banker at a service desk in a bank branch" |
| IP-06 | About card 2 | `about/expertise-accounts.webp` | 1200×800 | 3:2 | A CA preparing numbers and a project report, calculator and papers (unreadable) | "Chartered accountant preparing a project report" |
| IP-07 | About card 3 | `about/expertise-legal.webp` | 1200×800 | 3:2 | A lawyer reviewing loan paperwork at a desk with law books | "Lawyer reviewing loan paperwork" |
| IP-10 to IP-20 | Team | `team/01-ravi-anjankar.webp` … `team/11-akshat-shastri.webp` (slugs: ravi-anjankar, prince-tyagi, madhu-tyagi, sandeep-maheshwari, rajeshri-mundra, sameer-malishe, nishad-katkar, bhushan-chhajed, ravindra-kumar, rohit-hobsaar, akshat-shastri) | 800×1000 | 4:5 | Studio portraits (see brief) | "{Name}, {Role}" |
| IP-21 | Business Loan hero + cards | `loans/business-loan.webp` | 1600×900 | 16:9 | Business owner and a finance consultant reviewing expansion plans at a desk, documents and a laptop natural in frame | "Business owner reviewing expansion plans with a finance consultant" |
| IP-22 | Equity Funding | `loans/equity-funding.webp` | 1600×900 | 16:9 | Founders presenting to investors in a bright boardroom (no text on screens) | "Founders meeting investors in a boardroom" |
| IP-23 | Loan Takeover | `loans/loan-takeover.webp` | 1600×900 | 16:9 | An advisor comparing two sets of loan papers with a business owner (unreadable pages) | "Advisor comparing loan papers with a business owner" |
| IP-24 | How it works 01 | `how-it-works/01-call-or-apply.webp` | 1200×900 | 4:3 | Owner on a phone call at their counter, noting something on paper | "Business owner on the phone telling us the loan they need" |
| IP-25 | How it works 02 | `how-it-works/02-share-papers.webp` | 1200×900 | 4:3 | A CA and an owner checking a folder of papers | "Advisor checking a business owner's documents" |
| IP-26 | How it works 03 | `how-it-works/03-disbursement.webp` | 1200×900 | 4:3 | Owner smiling with quiet relief, looking at a phone at a workshop counter; no balances or logos | "Business owner receiving confirmation that the loan is disbursed" |
| IP-30 | Social sharing | `og/og-inner.jpg` | 1200×630 | 1.91:1 | Brand card on a soft blue banner-columns background with the logo and "Talk to us today." (JPEG) | n/a |
**Icons (Font Awesome 6.5.2, no extra files):** loans `fa-briefcase`, `fa-unlock`, `fa-coins`, `fa-building`, `fa-chart-pie`, `fa-right-left`; trust `fa-building-columns`, `fa-user-tie`, `fa-layer-group`, `fa-comments`; contact `fa-phone`, `fa-envelope`, `fa-location-dot`; UI `fa-house`, `fa-circle-check`, `fa-plus`, `fa-chevron-down`, `fa-arrow-right`, `fa-arrow-left`. **In-house SVGs to create:** `assets/icons/star4.svg` (already exists, reuse for the CTA watermark) and, if the client wants distinctive loan icons later, six simple line pictograms in the same stroke style (not required for launch).
**Placeholder generator (`tools/make-placeholders.py`, optional, needs Pillow ≥ 10.1):** read `tools/image-manifest.json` (fields `path`, `w`, `h`, `subject`, optional `initials`) and write a dark neutral WebP at each path under `public/assets/images/` with a faint diagonal pattern and a centred label (`PLACEHOLDER`, the path, `w x h`, the subject; initials on a circle for portraits). Do not overwrite files that already exist.

---

## 9. SEO, ACCESSIBILITY, PERFORMANCE, COMPLIANCE

- **SEO:** unique `<title>` and meta description per page (≤ 160 chars), canonical, Open Graph and Twitter tags (`og/og-inner.jpg` until better exists). JSON-LD: `BreadcrumbList` on every inner page; `Organization`/`FinancialService` (reuse the verified block from `index.html`) on About and Contact; `Service` on loan pages (name and description only, **no price or rate**); `FAQPage` only for FAQ items with real answers (exclude the fee placeholder). Add `public/sitemap.xml` with all pages and `public/robots.txt` pointing to it (optional but recommended). Internal linking: loans hub ↔ loan pages ↔ contact; every page links to Contact.
- **Accessibility:** skip link; one `<h1>`; ordered headings; breadcrumb `nav` with `aria-current`; dropdown, accordion, carousel, filter chips and radio group follow correct ARIA patterns; visible 3px focus; all photos have alt text (or `alt=""` when decorative); decorative banner columns and dots are `aria-hidden`; touch targets ≥ 44×44; no hover-only information (team bios readable on touch); reduced motion respected; forms keep labels, error association and live announcements from `components.js`.
- **Performance:** the banner is CSS only; images lazy with explicit size; only `inner-pages.css` (≈ 20–30 KB) and `inner-pages.js` (≈ 15–20 KB) are new; no new web fonts; CLS < 0.05; Lighthouse mobile Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 on every page.
- **Compliance:** no guarantees; no invented figures or legal text; `13+ banks`, `11 specialists`, `35 yrs`, `20+` carry `VERIFY` comments; the footer disclaimer and the loan-page disclaimer strip are always visible; product names are used consistently (`Working Capital` as on the site; the SEO titles may say "Working Capital Loan": confirm one name site-wide).

---

## 10. PLACEHOLDER POLICY (what to write when content is missing)

Never show empty or "coming soon" blocks on the live page. For each missing fact leave a comment in the HTML and omit the element: team social links; loan-specific document checklists; fee policy answer (show the single placeholder sentence only inside the FAQ item, as the current homepage does); privacy policy text; opening hours; map; interest rates, tenures, loan amounts and eligibility criteria (never shown); testimonials, case studies and awards (not supplied). Derived sentences keep a `DERIVED` comment so the client can approve them.

---

## 11. WORKING METHOD (git, order of work, optional follow-ups)

1. Create a branch `feat/inner-pages`. 2. Add `inner-pages.css` and `inner-pages.js` (components first: banner, header dropdown, accordion, carousel, cards, logo grid, CTA band). 3. Build the shared chrome once in `about.html`, verify it, then copy it to the other pages. 4. Build pages in this order: About → Team → Loans hub → Business Loan (as the template) → the other five loan pages → How it works → Banking partners → Contact → Privacy → 404. 5. Register pages in `vite.config.ts`; run `npm run build` and `npm run dev`; fix any 404 asset path. 6. Generate placeholder images and mark `data-placeholder`. 7. Run the QA checklist. 8. Open a pull request with screenshots at 360, 768 and 1440.
**Optional follow-ups (not part of this task):** apply the same header v2 and footer v2 to `index.html` so navigation is identical everywhere; reduce duplication of header/footer with a build-time include (for example a small Vite HTML-include plugin) instead of copy-paste; update the README page list.

---

## 12. QA CHECKLIST

- [ ] Only these files were added or changed: the 14 page files, `vite.config.ts`, `inner-pages.css`, `inner-pages.js`, new images, optional `sitemap.xml`/`robots.txt`/`tools/`. **No existing CSS or JS file was edited.** `index.html` and the `hero-styled-*` pages are unchanged.
- [ ] `npm run build` succeeds with every page registered; no broken asset paths; existing tests still pass.
- [ ] Header v2 identical on all inner pages; Loans dropdown works by mouse, keyboard and touch (accordion in the mobile sheet); the current page is marked `aria-current="page"`; phone and Apply Now work.
- [ ] Footer v2 identical on all inner pages; the disclaimer is always visible; all footer links resolve.
- [ ] Banner on every page: breadcrumb pill, two-line H1, lead, two CTAs, gradient columns with grid lines (not flat white), correct variants (`--media`, `--compact`).
- [ ] About: intro row (paragraph, progress line, **13+** statistic, photo, four-item accordion), expertise cards, carousel, logo grid, CTA band.
- [ ] Team: 11 cards with name, role and the supplied bio (no invented text), filter chips with live count, no social icons rendered, readable on touch.
- [ ] Loans hub: six cards link to the six loan pages and to the prefilled form; the selector works by mouse, touch and keyboard and never evaluates eligibility.
- [ ] Each loan page: correct H1, lead, photo, good-to-know facts (only supplied facts), three steps, documents sentence (no list), loan-specific FAQ, related loans, disclaimer strip, form with the loan preselected; no rates, fees or eligibility invented.
- [ ] How it works, Banking partners (logo grid with dotted nodes; mismatch flag handled), Contact (form works, `?loan=`/`?business=` prefill), Privacy (placeholders only), 404.
- [ ] Copy matches the supplied text word for word; every `DERIVED` and `VERIFY` comment is present.
- [ ] Every image has width/height/alt/lazy/`data-placeholder`; missing images show labelled placeholders; no layout shift.
- [ ] Contrast ≥ 4.5:1 (check the new `--color-brand-blue` `#1925aa` and red-600 buttons), focus rings visible, reduced motion honoured, no-JS fallback readable, no thrown console errors.
- [ ] Lighthouse mobile on each page: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.

---

## 13. OPEN ITEMS FOR THE CLIENT

1. Real team portraits (consistent studio style) and consent. 2. Photography for the 20 new images (§8). 3. Loan-specific facts: eligibility criteria, document checklists, tenure, amounts, fee policy (none will be shown until supplied). 4. Confirm the partner list (Bank of India and J&K Bank logos missing; non-bank logos present) and permission for logos. 5. Verify 13+ banks, 11 specialists, 35 yrs, 20+. 6. Confirm the team grouping (Leadership, CA & Compliance, Strategy & Growth). 7. Confirm the office building name and add opening hours and a map if wanted. 8. Privacy policy text. 9. Decide product naming ("Working Capital" vs "Working Capital Loan"). 10. Approve the derived headings: "Expertise under one roof", "Find your funding", and the derived sentences marked in the HTML. 11. Confirm whether `index.html` should adopt the new header and footer.
