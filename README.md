# Venture Studio Capital Partners — Concept E ("Kinetic") Homepage

Static HTML5, CSS3, and vanilla JavaScript implementation of the Venture Studio Capital Partners homepage (15 sections + top announcement bar) and four stub sub-pages (`about.html`, `services.html`, `contact.html`, `privacy-policy.html`).

## Architecture
- **No frameworks**: Pure static HTML, CSS, and vanilla JS. Zero inline `style=""` or inline `<script>` / `onclick=""` handlers.
- **Design Tokens**: All colours, typography, spacing, radii, shadows, and durations are declared in `public/assets/css/tokens.css`.
- **Libraries (pinned CDN versions)**:
  - Bootstrap 5.3.3 CSS (grid & layout utilities only; no Bootstrap JS)
  - Font Awesome Free 6.5.2
  - GSAP 3.12.5 + ScrollTrigger 3.12.5
  - Lenis 1.1.18
  - Google Fonts: Urbanist (500, 600, 700) & Inter (400, 500, 600)

## Open Items & Placeholders (Flagged in HTML)
1. **Photography**: Owner cut-out (`hero/owner-cutout.webp`), Managing Partners group cut-out (`about/partners-cutout.webp`), 5 loan photos, 7 business photos, 3 process step photos, 1 banker photo, and 11 team portraits.
2. **Enquiry Form Endpoint**: Set `data-endpoint` on `#enquiry-form` in `index.html` to connect to the live backend handler.
3. **Copy & Verification**:
   - Confirm "13+ banks" vs 11 named banks listed.
   - Confirm "20+" senior partners stat wording.
   - Confirm office building name (`Rautra Karia Complex`).
   - Confirm FAQ answer on fees (`#faq-panel-4`).
   - Supply final legal copy for `privacy-policy.html`.
