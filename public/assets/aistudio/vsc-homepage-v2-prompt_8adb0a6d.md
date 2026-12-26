Build a plain HTML + CSS + JS homepage, `indexv2.html`, for "Venture Studio Capital Partners" (VSC Partners), a Mumbai DSA loan partner for business owners. Keep every existing homepage section and redesign its UI: premium, scroll-driven, interactive, few words, large visuals, tight spacing. Do not change the layout of `index.html`. Match every detail exactly.

---

## GLOBAL RULES

**Stack:** HTML, CSS, vanilla JS. No React, no Tailwind. GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.18 from CDN. New files: `public/assets/css/v2.css`, `public/assets/js/v2.js`. Add `indexv2` to `vite.config.ts`. Keep the existing enquiry form markup, field names, validation and submit logic.

**Colours:** blue `#1B23A8`, deep blue `#10155F`, red `#E31E24` (buttons and small accents only), ink `#111111`, soft `#F2F4FF`, line `#DDE1F5`, white `#FFFFFF`.

**Type:** Urbanist 600/700 for headings, Inter 400/500 for body (Google Fonts).
- Hero h1: `clamp(3rem, 10vw, 8.5rem)`, line-height 0.95, letter-spacing -0.045em.
- Section h2: `clamp(2.25rem, 5.5vw, 4.5rem)`, line-height 1.02, letter-spacing -0.03em.
- Card title: 22–28px. Body: 16–18px, line-height 1.55.

**Spacing:** max width 1280px, centred. Side padding 20px mobile, 32px tablet, 48px desktop. Section padding 40px mobile, 64px desktop. Heading to content 28px.

**Shape:** panels and images 28px radius (20px mobile), inputs 12px, buttons full pill.

**Motion:** 500ms `cubic-bezier(0.25,0.1,0.25,1)` unless noted.

**Contrast:** blue full-width sections use white text. Never place two blue or full-bleed sections next to each other. Only the first marquee, "By the numbers" and "Enquiry" are blue.

**Buttons:** red pill, white 14px/600 text, padding 8px 8px 8px 24px. Label is duplicated in a 20px-high overflow-hidden column that rolls -50% on hover. 32px white circle with a red arrow that rotates -45deg. Secondary: transparent, 1px ink border (white border on blue).

---

## HEADER
Floating white pill, 12px from the top. New logo on the left; links "Loans" (dropdown with all six), "How it works", "About", "Team", "Banks", "Contact"; phone "+91 86577 16161"; "Apply Now" button. Hides on scroll down, returns on scroll up. 3px red scroll-progress bar at the very top. Below 1024px: "Menu" button opening a white bottom sheet (slides up, 500ms, `cubic-bezier(0.32,0.72,0,1)`) over a 60% black backdrop.

---

## SECTION 1: HERO (light, min-height 100svh)
- Centred h1 on two lines: "Need a business" / "loan?" (second line blue). Lines rise from a mask, 120ms apart.
- One-liner: "Bankers, CAs and lawyers. One team."
- Buttons: "Apply Now" (to `#enquiry-card`), "Call us" (`tel:+918657716161`).
- Small note: "Final approval is always by the bank."
- Visual: `/assets/images/hero/business-finance-consultation.webp`, starts at `clip-path: inset(0 16% round 28px)` and expands to `inset(0)` on scroll (scrubbed).
- Two floating white chips over the image with gentle parallax: "13+ banks", "11 specialists".

## SECTION 2: MARQUEE (blue strip, 56px)
"Business Loan ✦ Collateral-Free ✦ Working Capital ✦ Project Loan ✦ Equity Funding ✦ Loan Takeover", white Urbanist 24px, red stars. Loops in 30s, speeds up with scroll velocity, pauses on hover.

## SECTION 3: LOANS (white)
h2: "What do you need?"
Desktop: pin the section and scrub six tall cards (380px × 62vh) horizontally. Below 900px: swipe row with scroll-snap, cards 80vw.
Card: full photo, deep-blue bottom gradient, title, one-liner, round arrow. Whole card links to its page. Hover: image scale 1.08, arrow rotates -45deg.

| Title | One-liner | Image (`/assets/images/loans/`) | Link |
|---|---|---|---|
| Business Loan | Grow. | business-loan.webp | /business-loan.html |
| Collateral-Free | No property pledged. | collateral-free-loan.webp | /collateral-free-loan.html |
| Working Capital | Stock. Salaries. Bills. | working-capital.webp | /working-capital.html |
| Project Loan | Build the plant. | project-loan.webp | /project-loan.html |
| Equity Funding | No monthly EMI. | equity-funding.webp | /equity-funding.html |
| Loan Takeover | Move. Get better terms. | loan-takeover.webp | /loan-takeover.html |

## SECTION 4: ABOUT US (soft)
- h2: "About Us"
- Large statement, Urbanist `clamp(1.6rem,3.2vw,2.8rem)`: "A Mumbai team for loans, investment, tax and legal." Words turn from 15% to 100% opacity as you scroll.
- Grid 7/5: left, `/assets/images/about/01-experienced-team.webp` with slight parallax; right, four rows that expand on hover or tap to show one line each:
  - "Experienced people": Former bankers, CAs, lawyers and government officers.
  - "One team": Loans, tax, legal and paperwork.
  - "Strong network": 13+ banks and many investors.
  - "Clear advice": Simple words.
- Button: "Meet our team" (`/team.html`).

## SECTION 5: WHO WE HELP (white)
h2: "Built for your business."
Desktop: seven image panels in one 480px row (accordion). Each is a narrow strip with a vertical label; hover or focus expands it to 4× width (600ms). Below 900px: two-column grid.
Images `/assets/images/businesses/busi-1.webp` to `busi-7.webp`, in order: MSMEs, Factories, Traders & shops, Builders, Startups, Sugar mills, Schools & institutions.

## SECTION 6: WHY US (soft, contained bento, not full-bleed)
h2: "Why apply through us?"
Bento, 4 columns:
- 2×2 blue rounded card: "Experienced team." with two portraits, Ravi Anjankar (35 yrs banking) and Sandeep Maheshwari (20+ yrs banking and finance), from `/assets/images/team/01-ravi-anjankar.webp` and `04-sandeep-maheshwari.webp`. Portraits tilt apart on hover.
- White card: "One place." Loan, tax, legal, paperwork.
- White card: "All digital." Track your file from your phone.
- 2×1 white card: "Fast processing." We help move your file without delay.
Cards tilt up to 4deg toward the cursor with a soft spotlight following it.

## SECTION 7: BY THE NUMBERS (blue, full-bleed, white text)
h2: "People who work on loans."
Four columns (2×2 on mobile), digits `clamp(4.5rem,10vw,9rem)`, count up once in view:
13+ Banks | 11 Specialists | 35+ Years, lead Managing Partner | 20+ Years, several senior partners.
Buttons: "Apply Now", "Call +91 86577 16161".

## SECTION 8: HOW IT WORKS (white)
h2: "Three steps."
Three sticky cards that stack (top 100px, 120px, 140px). The card underneath scales to 0.96. Each: huge step word on the left, photo on the right.
1. "Call." Tell us the loan and amount. `/assets/images/how-it-works/01-call-or-apply.webp`
2. "Share." Send papers. We check them. `02-share-papers.webp`
3. "Funded." We help you get it disbursed. `03-disbursement.webp`

## SECTION 9: BANKS (soft)
h2: "Banks we work with."
Two logo rows moving in opposite directions, white tiles 200×100px, grayscale to colour on hover. Use the existing `class="bank-card__logo"` images from `index.html`.
One line: "Final approval is always by the bank."

## SECTION 10: TEAM (white)
h2: "Your people."
Draggable rail with momentum, portraits 280×360px, previous and next buttons, counter. Grayscale; colour on hover. Name and role below; a one-line bio slides up on hover or tap. Take names, roles and photos from `team.html`, bios from `index.html`, shortened to one line.

## SECTION 11: FAQ (soft)
h2: "Questions?"
Two columns: h2 and "Call us" button on the left, sticky; accordion on the right, one open at a time, plus icon rotates 45deg.
- Do you guarantee approval? No. Banks, NBFCs and investors decide. We do not guarantee approval or rates.
- Who gives the loan? Banks, NBFCs and investors. We prepare your file.
- What documents do I need? We tell you after you apply, and check them.
- Do you charge a fee? Please call +91 86577 16161 for current details.

## SECTION 12: ENQUIRY (blue, full-bleed)
h2: "Need a loan? Talk to us."
Left: one line "We call you back.", phone, project@venturestudiocapital.com. Right: white form card with all existing fields (name, mobile, loan type, business type, amount, city, consent), "Request a call back" button, success and error states, and "We do not guarantee approval or interest rates."

## SECTION 13: MARQUEE (white)
Outlined blue text: "Apply now ✦ Bankers, CAs and lawyers ✦ +91 86577 16161", moving opposite to Section 2.

## FOOTER (soft)
Logo, one-line description, loan links (all six), company links, contact, "© 2026 Venture Studio Capital."

---

## CURSOR (mouse devices only)
8px red dot plus a 38px blue ring trailing with lerp 0.16. Ring grows to 64px over links, and shows "Open" on loan cards, "View" on business panels, "Drag" on the team rail. Main buttons pull toward the cursor (magnetic, max 8px).

## LOGO
Replace the old logo on every page with the attached VSC PARTNERS logo. Export a transparent version and a white version for dark backgrounds. Never show a white box. Also add it to the favicon or social image only if it stays legible.

## QUALITY BAR
- Check 375, 768, 1024 and 1440px. No sideways page scroll.
- `prefers-reduced-motion`: no pinning, stacking, marquees, counting or custom cursor; all content visible.
- Content stays readable if a script or CDN fails.
- Keyboard access, visible focus, alt text, readable contrast. Lazy-load images below the hero.
- Do not invent statistics, testimonials, rates or approval promises.
- Do not edit other pages beyond the logo swap.

## WHEN DONE
Run the build, fix errors, test desktop and mobile, then list anything incomplete or any missing image.
