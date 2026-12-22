# VSC Partners: hero section build prompt

Six styled hero variants · 22 December 2026

## 1. Role and task

You are a senior front-end designer and developer. Build **six visually distinct hero sections** for VSC Partners, a DSA loan partner in Mumbai offering business funding solutions. Each hero lives on its own new HTML page. All six share **one new CSS file**. The goal is a premium, trustworthy hero that gets business owners to enquire about funding.

## 2. Before writing code

1. Read `index.html`, its linked CSS and JS, and `vsc-partners-hero-section-concepts.md`.
2. Note where the hero starts and ends, the brand blue and red (exact hex), fonts, logo, header, contact details, CTA destinations, and any JS that targets hero classes or IDs.
3. Study any reference screenshots provided. Borrow their composition and energy only. Do not copy their text, logos, images, ratings or brand colours.
4. If `index.html` or its CSS is missing, stop and ask for it. Do not invent the header, links or brand colours.

## 3. File rules

- **Never edit** `index.html` or any existing CSS, JS, image or HTML file.
- Create `hero-styled-1.html` to `hero-styled-6.html` beside `index.html`. Each starts as an exact copy of `index.html`.
- In each copy, change only: the hero section markup, the `<title>`, a `<link>` to the new CSS (after the existing stylesheets), and `<meta name="robots" content="noindex">`.
- Every other section, the header, footer and scripts stay identical.
- Create **one** stylesheet, `css/hero-styled.css` (follow the project’s folder convention). No inline styles or `<style>` blocks.
- Prefix all new classes with `hs-`. Scope variants as `.hs-hero.hs-v1` to `.hs-v6`. Do not write global element selectors, and do not reuse old hero classes.
- New images go in `assets/images/hero/`, new icons in `assets/icons/hero/`.
- Use plain HTML and CSS, matching the project’s stack. Add no framework or build step. If motion needs JS, stop and ask first.

## 4. Global design rules

- **Full bleed:** the hero background spans 100% of the viewport width, with no side gaps or horizontal scroll. Use `width: 100%`, not `100vw`.
- **Container:** content sits in `.hs-container { width: min(1400px, 100% - 48px); margin-inline: auto; }`.
- **Height:** `min-height: clamp(640px, calc(100svh - var(--hs-header-h)), 860px)`. Content may grow taller. Never clip it.
- **Background:** no variant may use a plain white or flat single-colour background. Each must look clearly different in background, layout and image treatment.
- **Tokens:** define `--hs-blue` and `--hs-red` from the existing brand values. Blue is the headline accent. Red is reserved for the primary CTA.
- **Type:** use the existing fonts. H1 `clamp(2.25rem, 4.6vw, 4.5rem)`, line height 1.08, two or three deliberate lines. Body 17 to 18px.
- **One `<h1>` per page.**
- Where this prompt and the concepts file differ (it prefers white, minimal backgrounds), **this prompt wins** on visual style. The file still governs content and trust rules.

## 5. Content required on every variant

- Eyebrow: **DSA LOAN PARTNER · MUMBAI**
- Headline, supporting text and two CTAs from section 6
- All five services as real text, as chips, a compact grid or a panel beside the photograph:
  1. Business Loan
  2. Collateral-Free Loan
  3. Working Capital Loan
  4. Project Loan
  5. Equity Funding
- Trust indicators: **13+ Banking Partners · 11 Finance Specialists · 5 Funding Solutions**. Add an HTML comment `<!-- VERIFY before publishing -->`.
- Disclaimer, readable, at least 13px: “Loan approval and disbursement are subject to the respective bank’s policies and eligibility criteria.”

Use the existing CTA, phone and application destinations. No dead buttons or `href="#"`. If a destination does not exist, report it.

## 6. The six variants

### hero-styled-1: Midnight Arch

- **Background:** diagonal deep-navy to brand-blue gradient, with thin SVG contour lines in the top corners.
- **Layout:** centred headline on top. Below it, three columns: left has supporting text, service chips and CTAs; centre has the photograph inside a large arch rising from the bottom edge; right has the trust figures stacked with icons.
- **Headline:** The right funding can move your business forward.
- **Text:** From working capital to business expansion, we connect businesses with the right banking partners and funding solutions.
- **CTAs:** Explore Loan Options / Talk to Our Experts

### hero-styled-2: Fluted Glass

- **Background:** full-bleed photograph with a blue duotone, and vertical ribbed-glass strips over the left 55% (CSS `repeating-linear-gradient` plus light `backdrop-filter`).
- **Layout:** large white headline, text and two square-edged CTAs on the left. Along the bottom, the five services in five columns, each with an icon, name and one short line.
- **Headline:** Find the right loan for your next business move.
- **Text:** Whether you’re managing cash flow, purchasing machinery, expanding operations or funding a new project, we help you explore suitable financing options.
- **CTAs:** Explore Financing Options / Apply Now

### hero-styled-3: Ledger Grid

- **Background:** warm ivory to pale blue, with a faint CSS graph-paper grid that fades at the edges.
- **Layout:** centred headline with a blue accent on “take your business further”, pill CTAs, service chips below the text. Four small floating cards in the side margins: “Share your requirement”, “Organise documents”, “Explore bank options”, and a photo card saying “Let’s discuss your funding needs.” They show steps, never invented scores, amounts or approvals.
- **Headline:** Need funds to take your business further?
- **Text:** Don’t let financial constraints slow down your plans. Get expert assistance in exploring business loans and funding solutions through our banking network.
- **CTAs:** Check My Eligibility / Call Our Team

### hero-styled-4: Expertise Bento

- **Background:** cool mist-blue gradient with a subtle dot pattern and one soft glow.
- **Layout:** two columns. Left: copy, CTAs, trust figures. Right: a bento grid with one wide advisory photograph, a services panel listing all five with icons, and a dark navy tile labelled Banking, Financial Advisory and Legal Support.
- **Headline:** More than loan assistance. A team that understands business finance.
- **Text:** Our team brings together banking, accounting and legal expertise to help businesses navigate financing requirements from the first conversation to disbursement.
- **CTAs:** Meet Our Experts / Start Your Application

### hero-styled-5: Light Streak

- **Background:** diagonal blue and soft violet light streaks fading into a pale blue-grey, built with layered CSS gradients.
- **Layout:** centred headline, text and CTAs. Along the bottom, a staggered row of six rounded tiles: one photograph, then one tile per service with a relevant icon, alternating white, brand blue and dark navy.
- **Headline:** Big business goals deserve the right financial partner.
- **Text:** We bring bankers, chartered accountants and legal experts together to help you navigate business financing with confidence.
- **CTAs:** Get Funding Assistance / Speak to an Expert

### hero-styled-6: Growth Floor

- **Background:** full-bleed photograph of an entrepreneur in an operating factory, with a dark navy gradient from the left and a warm highlight on the right.
- **Layout:** left-aligned white copy and CTAs, trust figures in a thin divided row. One frosted-glass panel on the right lists the five services as linked rows with icons. It must not cover the person’s face.
- **Headline:** Build. Expand. Grow. We’ll help you explore the funding.
- **Text:** Every business has a next milestone. Get access to business financing guidance and a network of banking partners to help you move forward.
- **CTAs:** Find Your Funding Solution / Talk to VSC Partners

## 7. Images and icons

**Generate and add every image and icon the heroes need.** Each must relate to business finance and to its variant.

| File | Subject | Ratio |
| --- | --- | --- |
| `vsc-hero-1-consultation.webp` | Indian business owner and financial advisor reviewing a laptop | 4:5 |
| `vsc-hero-2-boardroom.webp` | Two people discussing papers by large office windows, subjects on the right | 16:9 |
| `vsc-hero-3-owner.webp` | Indian small-business owner checking documents | 1:1 |
| `vsc-hero-4-advisory.webp` | Indian advisory team working on a project at a table | 16:9 |
| `vsc-hero-5-planning.webp` | Indian entrepreneur planning expansion with a consultant | 4:5 |
| `vsc-hero-6-factory.webp` | Indian manufacturing business owner on a factory floor, on the right with clear space on the left | 16:9 |

- **Style for every photo:** photorealistic editorial photography, natural daylight, believable expressions and hands, authentic Indian setting. No text, logos, watermarks, bank branding, staged handshakes or cartoon or 3D artwork.
- **Arch image (variant 1):** frame it with the arch mask. A transparent cut-out is optional.
- **Export:** WebP, about 250 KB or less (400 KB for full-width), with `width`, `height` and descriptive `alt`. Load the hero image with `fetchpriority="high"`, not lazy.
- **Icons:** one consistent set of inline SVGs, 24px grid, 1.75px stroke, `currentColor`. Business Loan: briefcase. Collateral-Free: open padlock. Working Capital: circular cash-flow arrows. Project Loan: crane or blueprint. Equity Funding: pie chart with rising arrow. Also banking, team and legal icons.
- **If you cannot generate images:** use only images whose licence allows this use and record the source. Otherwise add a labelled placeholder at the correct ratio, and give me the generation prompt for each. Never hotlink, and never claim a placeholder is a finished image.
- Do not present generated or stock people as VSC staff or clients.

## 8. Responsive, accessibility and motion

- Test at 1920, 1440, 1024, 768, 390 and 360px.
- Below 1024px, stack in this order: eyebrow, headline, text, CTAs, services, photograph, trust figures, disclaimer.
- Below 640px: CTAs full width, service chips wrap, bento and tiles become one or two columns, decorative floating cards are hidden. All five services stay visible.
- Full-bleed photo variants need a per-breakpoint `object-position` so faces stay visible.
- Text contrast at least 4.5:1 (3:1 for large text), visible focus states, tap targets at least 44px, decorative graphics `aria-hidden`.
- Motion is subtle and CSS only: a short entrance fade and gentle card float, both disabled under `prefers-reduced-motion`.

## 9. Do not

- Do not add ratings, review counts, client avatars, loan amounts or interest rates.
- Do not promise guaranteed approval or disbursement.
- Do not change anything outside the files allowed in section 3.

## 10. Order of work and done criteria

Build `hero-styled-1.html`, check it, then build the other five.

Done means:

- [ ] Six new pages open with working header, footer, links and scripts
- [ ] Existing files are unchanged (confirm with `git status` or a file comparison)
- [ ] One new CSS file styles all six heroes
- [ ] Backgrounds are full bleed and content is capped at 1400px
- [ ] Every page shows all five services, both CTAs and the disclaimer
- [ ] No console errors, broken images or sideways scroll

Finish with a list of files created, image sources, any missing link destinations, and claims I need to verify.
