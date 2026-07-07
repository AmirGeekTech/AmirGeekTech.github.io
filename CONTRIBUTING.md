# Contributing

Thanks for taking a look at this project! It's primarily a personal portfolio site, so the scope for outside contributions is intentionally narrow — but bug reports and small fixes are genuinely welcome.

## What's welcome

- **Bug reports** — broken layout, a console error, a link that 404s, a translation that's wrong or missing.
- **Accessibility fixes** — better ARIA labeling, keyboard-navigation issues, contrast problems.
- **Performance fixes** — anything that noticeably speeds up load time without changing behavior.
- **Cross-browser fixes** — if something breaks in a specific browser/OS combination.

## What's probably not a fit

- Redesigns, new sections, or content changes (this is personal content, not a template — feel free to fork it for your own use instead, per the `LICENSE` scope note).
- Adding a framework, build step, or dependency. The project is intentionally plain HTML/CSS/JS.

## Reporting a bug

Please open an issue using the **Bug report** template and include:
- What you expected vs. what happened
- Browser + OS + screen size (mobile bugs especially depend on this)
- Steps to reproduce
- A screenshot or screen recording if it's a visual issue

## Submitting a fix

1. Fork the repo and create a branch: `git checkout -b fix/short-description`
2. Keep the change focused — one fix per PR is easier to review than a bundle.
3. Test in at least one desktop and one mobile browser before opening the PR.
4. Use the PR template and describe what you changed and why.

## Local development

There's no build step. Clone the repo and open `index.html` directly, or serve it locally for correct relative paths and to avoid `file://` restrictions in some browsers:

```bash
# any static server works, for example:
python3 -m http.server 8000
# then open http://localhost:8000
```

## Code style

- Plain HTML5 / CSS3 (custom properties, flexbox, grid) / vanilla JavaScript — no frameworks, no build tooling.
- Match the existing patterns: BEM-ish class names, CSS custom properties from `:root` in `style.css`, and the `data-i18n` attribute convention for any user-facing text (see `script.js`'s `translations` object).
- RTL-aware CSS: prefer logical properties (`inset-inline-start`, `margin-inline`, etc.) over `left`/`right` so Persian/Arabic (RTL) and English (LTR) both render correctly.

Thanks again for reading this far — even a one-line bug report genuinely helps.
