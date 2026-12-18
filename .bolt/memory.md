# Project memory

## Product intent & audience

- ANSH BIKES: professional motorcycle showroom website showcasing a 12-bike catalog (Sport, Cruiser, Adventure, Naked categories).
- Users browse bikes, view details/specs, search/filter, and contact the showroom; audience is prospective buyers on mobile and desktop.

## Brand personality & voice

- Premium, stylish, professional showroom feel; confident and polished, not playful.

## Visual design & UX direction

- Theme: premium black / red / white.
- Hero: full-screen rider image with slow cinematic zoom, staggered text animations, trust stats.
- Fixed nav that becomes solid on scroll; mobile hamburger menu; "Book a Test Ride" CTA.
- Scroll-reveal animations throughout; hover effects on bike cards; smooth motion overall.
- Components: bike cards with price + key specs + rating badges; full-screen bike details modal (photo, price, colors, 8 specs, financing info, test-ride buttons); featured large showcase for new arrivals.
- Catalog data lives in a dedicated module (12 bikes with prices, specs, categories, images).
- Fully responsive mobile → desktop.
- Enquiry form shows a confirmation message on submit.

## Decisions, constraints & rationale

- Built with Vite + React; JSX, Tailwind, hooks, lucide-react icons only (no extra UI packages) per `.bolt/prompt`.
- `@/` path alias used for imports.
- Search: live text search across name/brand/category plus category and price-range dropdowns, result count, reset control.
- Contact form is client-side only — submissions are not persisted; wiring to a backend is a potential follow-up.
- Fixed bug: bikes previously stayed invisible after search/filter changed; reveal animation now re-triggers on filter updates.

## Open questions & assumptions

- Enquiry persistence (database/backend) not yet requested — confirm if needed.
- Bike inventory is static sample data; whether it should come from an API/CMS is unconfirmed.
- No authentication required so far; no secure storage in use.