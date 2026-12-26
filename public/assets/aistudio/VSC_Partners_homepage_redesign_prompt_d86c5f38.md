# VSC Partners: homepage redesign prompt

## 1. Task

You are a senior front-end designer. Redesign the homepage of for **minimum content, maximum impact and a premium interactive feel**. Also apply a new logo across the site, add a Google map to the contact page and improve the loan detail pages.

**One audience:** business owners seeking funding. **One primary action:** Apply now.

## 2. Inputs

- Logo: `VSC-Partners-Logo-Bold.png` (attached)
- Design rules: `ai-design-skills.md` (attached). Follow it. Where this prompt differs, this prompt wins.
- Office address or Google Maps link: `{{OFFICE_ADDRESS}}`

## 3. Ground rules

- Create a new HTMl file to update the Homepage and work on new HTML page Only.
- The stack is static HTML with Vite, Bootstrap, GSAP and Lenis. Files under `public/` are served from the root. Add no framework, and reuse the one existing Lenis instance.
- Keep the enquiry form, its validation in `vsc-logic.js`, all `tel:` and `mailto:` links, SEO tags and structured data working.
- Never invent statistics, testimonials, rates, approvals or FAQ answers. Use a `{{placeholder}}` in an HTML comment and report it.
- Keep the line that final approval is always by the bank.

## 4. Visual system

- **Font:** Manrope only, on every page. Remove Inter and Urbanist. No italics, weight 700 at most.
- **Type and spacing:** use the skill’s named text styles and spacing tokens. Hero heading 60px desktop, 36px mobile.
- **Tight spacing:** section padding 64px desktop and 48px mobile. Content width up to 1400px.
- **Colour:** brand blue `#1925AA`, tint `#E3ECF7`, button red `#D91E24`, near black text.
- **Flat backgrounds.** Remove background gradients, including the hero and inner page banners. Hero heading uses the skill’s black to grey text gradient, with one accent word in blue.
- **Icons:** Phosphor on the homepage, contact page, loan pages, header and footer.
- **Cards:** no one sided borders. Follow the nested radius formula.
- **Copy:** one word or one line wherever possible. Headline plus at most one line per section. No hyphens in text, except the product name “Collateral-Free Loan”.

## 5. Homepage, in this order

| # | Section | Background | Content and visual |
| --- | --- | --- | --- |
| 1 | Hero | Tint | “Need a business **loan?**” · “Bankers, CAs and lawyers. One team.” · Apply now button, small call link · “13+ banks in our network” · one large photo (`vsc-hero-1-consultation.webp`) |
| 2 | Loan ticker | White | Slim moving strip of loan names |
| 3 | Loans: “Pick your loan” | White | Six image tiles: Business, Collateral-Free, Working Capital, Project, Equity Funding, Loan Takeover. Name plus a line of up to 6 words. Each links to its page |
| 4 | Numbers | **Blue, full bleed, white text** | 13+ banks · 11 specialists · 35+ years banking (lead Managing Partner) · 20+ years (several senior partners). Below: Experienced · One place · Digital · Fast processing |
| 5 | How it works | Tint | Apply. Share papers. Bank decides. Three images, one line each |
| 6 | Tagline | White | “Big plans need funding. / Start with one call.” Words darken one by one on scroll |
| 7 | Banks | Tint | Logo marquee, no paragraph |
| 8 | FAQ | White | Existing questions, short answers. The skill asks for at least six, so list the missing ones for me and do not write their answers |
| 9 | Enquiry: “Talk to us today.” | **Blue, full bleed, white text** | Existing form |
| 10 | Footer | White | Compact |

**Contrast rule:** never place two blue sections next to each other. Every blue section has a light section before and after it. Text on blue is pure white, or white at 85% opacity or higher.

**Remove from the homepage:** About, businesses carousel, Why apply (merged into Numbers), team slider, closing red ticker, floating hero cards and laurel badges. Keep the separate pages. Repoint any navigation or footer anchors to removed sections (for example to `about.html` or `team.html`).

## 6. Interaction

- **Trailing cursor:** a small dot plus a ring that lags behind it. Over links the ring grows. Over loan tiles it shows “View”, and over apply buttons “Apply”. It is blue on light sections and white on blue. Keep the native cursor visible. Enable only for mouse pointers, never on touch or reduced motion.
- **Hover:** tiles lift and their image zooms slightly, primary buttons pull gently toward the pointer, logos gain colour. Every control also has focus and active states.
- **Scroll:** each section rises 32px and fades in once. Numbers count up. How it works steps light up in turn. The tagline reveals word by word.
- **Navigation:** compact floating bar with blur. The mobile menu is a full height panel with staggered links.
- **Motion rules:** `cubic-bezier(0.22, 1, 0.36, 1)`, animate only `transform` and `opacity` (colour on hover is fine), use IntersectionObserver or ScrollTrigger, respect `prefers-reduced-motion`. Content stays visible if JavaScript fails.

## 7. Logo, on all pages

- Save the attached file as `public/assets/images/brand/vsc-partners-logo.png` without redrawing, recolouring or cropping the lettering.
- Replace the old logo in every header, footer and mobile menu, including `404.html` and the `hero-styled` pages. Update `og:image` and structured data logo references.
- Its red text is weak on blue, so on blue or dark areas place it on a white rounded patch.
- Keep its proportions, set `width`, `height` and `alt="VSC Partners"`, and confirm no old logo references remain.

## 8. Contact page map

- Add a full width Google Maps embed below the contact cards, using an `iframe` with no API key, `loading="lazy"`, a descriptive `title`, 420px high on desktop and 300px on mobile.
- Add an “Open in Google Maps” button.
- The current address reads “Rautra Karia Complex (name unclear in source)”. Replace it everywhere, including structured data, with `{{OFFICE_ADDRESS}}`. **If that placeholder has not been filled in, stop and ask.** Never guess a location.

## 9. Loan detail pages

Apply one layout to all six: business, collateral free, working capital, project, equity funding and loan takeover.

1. Hero (tint): breadcrumb, loan name, one line, Apply now, and the matching image from `public/assets/images/loans/`.
2. Good to know (white): three icon tiles replacing the bullet list.
3. How we help (blue): three steps across, a few words each.
4. Documents and who we help (white): a short note and icon chips that respond on hover. Do not invent a document list.
5. FAQ (tint): compact accordion.
6. Related loans (white): image cards.
7. Enquiry (blue): this page’s loan type already selected.

Replace the sidebar with an apply bar that appears after the hero and never covers the form or footer. Cut repeated sentences.

## 10. Order of work

Commit after each step and report what changed:

1. Logo and font across the site
2. Homepage, then **stop and show me screenshots at 1440px and 390px**
3. After my approval: loan pages
4. Contact map

## 11. Done when

- [ ] Homepage follows the table, with no two blue sections touching
- [ ] New logo on every page
- [ ] Map shows the correct office
- [ ] All six loan pages share the new layout
- [ ] No sideways scroll at 390px, and the Apply button is visible on the first screen
- [ ] Keyboard navigation works and text contrast is at least 4.5:1
- [ ] `npm run build` and `npx tsx --test tests/vsc-logic.test.ts` pass
- [ ] No console errors or broken links
- [ ] All placeholders and unverified claims are listed for me
