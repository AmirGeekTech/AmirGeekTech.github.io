# Changelog

All notable changes to this project are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.2.0] — 2026-07-07

### Added
- `donation.html` — a dedicated support/donate page with per-coin wallet cards, copy-to-clipboard, and success animation.
- Full trilingual support (Persian / English / Arabic) for `resume.html` and `donation.html`, matching the system already used on `index.html`.
- "Support" link added to the primary navigation (desktop and mobile).
- Real algorithmic calendar conversion (Jalali / Gregorian / Hijri) for year displays, recomputed per language instead of static text.
- Cloudflare Worker entry point (`worker/index.js`) with pretty URLs, security headers, cache rules, and a custom 404 page.
- Formspree integration for the contact form (auto-submits without opening an email client).
- GitHub repository scaffolding: issue templates, PR template, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`.

### Fixed
- **Mobile menu, root cause:** the drawer was nested inside a `<header>` that used `backdrop-filter`, which (per spec) makes that header a containing block for its fixed-position descendants — trapping the menu inside the header's own box instead of covering the viewport. The menu now lives as a sibling of `<header>`.
- **Mobile menu, second bug:** the drawer's own close (✕) button was being visually and interactively covered by the sticky header, which had a higher `z-index` — clicks landed on the header instead of the button underneath. Fixed by raising the drawer/backdrop above the header in stacking order.
- **Mobile menu, Safari/WebKit compositing bug:** combining `backdrop-filter` + `transform` + `overflow` on the same element is a known WebKit issue that can silently fail to paint children. Split into two layers: an outer element that only handles the slide `transform`, and an inner layer that only handles `backdrop-filter` + scrolling.
- Horizontal scroll at narrow viewports (~320px), caused by (a) the header's CTA button not fitting next to the hamburger icon, and (b) a decorative glow effect bleeding past its container. Added a global `overflow-x: hidden` safety net plus the two targeted fixes.
- Arabic translations were incomplete (falling back to Persian/English in many places) and used a Persian-script rendering of the brand name that isn't valid Arabic. Rewritten in full, plus switched to the Cairo typeface for Arabic (Persian fonts don't cover Arabic-specific glyphs cleanly).
- Company name typo ("Niro Motor" was previously misspelled).

### Changed
- Donation page copy reframed from project-oriented ("if this project helped you") to personal-services-oriented ("if my work/services have helped you"), per feedback that the wording didn't fit a personal portfolio.
- Pricing now displays in Toman (FA) or an approximate USD conversion (EN/AR), clearly labeled as approximate.

## [1.1.0] — 2026-07-05

### Added
- Companies/collaborations section, categorized tech-skills matrix, video portfolio section, pricing section.
- Real GitHub repositories linked in the Lab section (previously placeholder names).
- Custom cursor, card-tilt, and magnetic-button micro-interactions.
- Real Morabba font files wired into `@font-face`.

### Fixed
- Assorted copy corrections (email address, social handles, hero handle typo).

## [1.0.0] — 2026-07-01

### Added
- Initial release: `index.html`, `style.css`, `script.js` — hero, services, tech stack, case studies, journey timeline, lab, testimonials, FAQ, contact form, footer.
- Trilingual toggle (FA default / EN / AR) with FA and EN fully translated.
- `resume.html` — full detailed résumé page (Persian only at this stage).
