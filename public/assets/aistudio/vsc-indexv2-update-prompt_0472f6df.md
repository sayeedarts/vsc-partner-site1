Update the existing `indexv2.html` (plain HTML + CSS + JS) for VSC Partners. Fewer elements, richer content. Read the current file first and reuse its fonts, colours, buttons, spacing, cursor and animation code. Change only what is listed below. Do not touch `index.html` or other pages. Use the four attached mockups for **layout only**: keep our brand colours, and do not copy their text, photos or illustration. Match every detail.

---

## SHARED STYLE
Blue `#1B23A8`, red `#E31E24`, ink `#111111`, grey text `#5E6272`, soft `#EAEEF8`, line `#DDE1F5`. Urbanist headings, Inter body. Max width 1280px. Section padding 40px mobile, 72px desktop. Section header: small label ("— Why us" style), then h2 `clamp(2rem,4.5vw,3.5rem)`, line-height 1.1. Body 16px, line-height 1.65. Motion 500ms `cubic-bezier(0.25,0.1,0.25,1)`.

---

## CHANGE 1: HERO (remove only)
- Delete the paragraph starting "Don’t let financial constraints slow down your plans."
- Delete the "Step 01", "Step 02", "Step 03" blocks.
- Delete the "Let’s discuss your funding needs." block.
- Also delete their unused CSS and JS. Rebalance the hero so no empty gap remains: headline, buttons and main visual only, centred vertically.

## CHANGE 2: ABOUT (mockup: "Trusted experts", illustration and three stats)
Three columns on desktop, `38% 37% 25%`, on a white background.
- **Left:** label "— About us". h2 "One team for your loan, start to finish." Paragraph 1: "Venture Studio Capital is a Mumbai company. We help business owners with loans, investment, and bank, tax or legal problems." Paragraph 2: "Bankers, CAs, lawyers and former government officers work on your file and explain each step in simple words." Underlined link "Meet our team" to `/team.html`.
- **Centre:** an original line illustration (inline SVG, black and blue) of a business owner carrying a laptop with a chart. It floats 8px up and down, and its lines draw in on first view. If you cannot make a good one, use `/assets/images/about/01-experienced-team.webp` in a 28px rounded frame.
- **Right:** three stats divided by 1px lines, each counting up once:
  - **13+** BANKS: "A network we take your file to."
  - **11** SPECIALISTS: "Bankers, CAs, lawyers and advisors."
  - **35+** YEARS: "Banking experience of our lead Managing Partner."

Remove the separate "By the numbers" section, since these stats replace it.

## CHANGE 3: WHY US (mockup: photo left, six values right)
Full-width split, 50/50, minimum height 720px, no outer side padding.
- **Left:** `/assets/images/hero/vsc-hero-2-boardroom.webp`, `object-fit: cover`, slow zoom from 1.08 to 1 on scroll.
- **Right:** soft background, padding 80px. h2 "Why business owners apply through us." Then a 2 × 3 grid, gap 40px. Each box: blue check icon that draws in, 18px title, 14px grey text.
  1. **Experienced team:** Bankers, CAs and lawyers who work on loans every day.
  2. **Everything in one place:** Loan, tax, legal and paperwork, without going anywhere else.
  3. **Strong bank network:** We work with 13+ banks and many investors.
  4. **Clear advice:** We explain your options in simple words.
  5. **Easy and digital:** Send papers, track your file and get updates from your phone.
  6. **Quick processing:** We move your file fast so there is less waiting.
- Boxes appear 80ms apart. Hover: box turns white, lifts 4px, check circle fills blue.

## CHANGE 4: TEAM (mockup: dark section, three portraits)
Full-bleed blue `#1B23A8`, white text.
- Header row, three columns: label "— Our team" and h2 "The people on your file." (one word highlighted `#C9D2FF`); one-liner "Senior partners who have worked in banking, finance and company law."; white pill button "View all team" to `/team.html`.
- Exactly **three** cards, aspect 3:4, 8px radius, gap 24px:

| Name | Role | Hover line | Image (`/assets/images/team/`) |
|---|---|---|---|
| Ravi Anjankar | Managing Partner | Ex-banker with 35 years of experience. | 01-ravi-anjankar.webp |
| Prince Tyagi | Managing Partner | Leads the company and helps owners raise capital. | 02-prince-tyagi.webp |
| CS Madhu Tyagi | Managing Partner | Keeps company papers and filings correct. | 03-madhu-tyagi.webp |

- Bottom gradient with name and role. 64px outlined circle with an arrow at bottom right (no play icon, we have no videos). Hover: image scale 1.05, hover line slides up, circle fills white.
- Remove the old team slider, its arrows, counter and script.
- If a photo is missing, show initials on a light panel. Never use stock or generated faces for real people.

## CHANGE 5: PROCESS (mockup: four bordered columns)
Light grey `#F7F7F8` background.
- Header row: label "— How it works" and h2 "From first call to **disbursement**." with a pale blue underline highlight on the last word. On the right: "Four clear steps. We check your papers before they reach the lender."
- One bordered box (1px line, 8px radius) split into four equal columns. Each: circled number, 20px title with arrow (no arrow on the last), 15px text.
  - **01 Call or apply:** Tell us the loan you need and the amount. Our team calls you back.
  - **02 Share papers:** We tell you which documents to send for your loan type.
  - **03 Verification:** We check your documents and prepare your file for the lender.
  - **04 Disbursement:** After approval, we help you get the money disbursed. Final approval is always by the bank.
- A blue 3px line fills across the top of the box as you scroll, lighting each number in turn. Hover: column turns white and the arrow moves 6px right.
- Remove the old stacked process cards and their ScrollTrigger code.

---

## SECTION ORDER AND CONTRAST
Never place two blue or full-bleed sections next to each other. The team section must have a white or soft, contained section before and after it, never "Why us" or the enquiry form. Move the team section if needed; keep the rest of the current order.

## RESPONSIVE AND ACCESSIBILITY
- Tablet: About becomes two columns with stats in a row below; Process becomes 2 × 2.
- Mobile: everything stacks; Why us photo is 320px high; value boxes are one column; team cards swipe with snap.
- Hover details also work on tap and keyboard focus.
- `prefers-reduced-motion`: no floating, drawing, zoom or counting; show final values.

## WHEN DONE
Run the build, check 375, 768, 1024 and 1440px, remove dead CSS and JS, and list any missing images or anything incomplete. Do not invent statistics, testimonials or approval promises.
