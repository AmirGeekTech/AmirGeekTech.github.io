<div align="center">

# AmirGeek — Personal Portfolio Website

**Full-stack developer · AI & automation engineer · network & security specialist**

A trilingual (Persian / English / Arabic), fully static, dependency-free personal portfolio — plain HTML5, CSS3, and vanilla JavaScript. No build step, no framework, no server required.

[Live Site](https://amirgeektech.online) · [Résumé](https://amirgeektech.online/resume.html) · [Support](https://amirgeektech.online/donation.html)

</div>

---

## ✨ Features

- **Trilingual** — Persian (default, RTL), English (LTR), Arabic (RTL) — fully translated, not just the navigation.
- **Real calendar & currency conversion** — years convert algorithmically between Jalali / Gregorian / Hijri per language; pricing shows Toman (FA) or an approximate USD figure (EN/AR).
- **Zero dependencies** — no npm install, no bundler. What you see in the files is what ships.
- **Deployable anywhere static** — GitHub Pages, Cloudflare Pages, and Cloudflare Workers all work with this exact source, no changes required (see below).
- **Accessible & responsive** — semantic HTML, `aria-*` attributes, logical CSS properties for correct RTL/LTR, tested down to 320px-wide viewports.

## 📁 Project Structure

```
.
├── index.html              # main landing page
├── resume.html             # full detailed résumé (trilingual)
├── donation.html           # support / donate page (trilingual)
├── 404.html                # custom not-found page
├── style.css               # entire design system (one file, CSS custom properties)
├── script.js               # i18n, interactions, form handling — vanilla JS
├── donation.js              # copy-to-clipboard logic for the donate page
├── assets/
│   ├── images/             # portraits, banner, logo crop
│   ├── icons/              # favicon, small icons
│   ├── video/              # portfolio demo clips + poster frames
│   ├── docs/                # downloadable résumé PDF
│   └── fonts/morabba/       # licensed Persian display font (woff files)
├── worker/index.js          # Cloudflare Worker entry point (see below)
├── wrangler.toml            # Cloudflare Worker config
└── .github/                 # issue templates, PR template, Actions workflows
```

## 🚀 Deployment

You can run this on **any one** of the following — no source changes needed between them.

### Option A — GitHub Pages (simplest, fully free)

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Source**: choose **GitHub Actions** (a workflow is already included at `.github/workflows/deploy-pages.yml` and will deploy automatically on every push to `main`).
3. Your site is live at `https://<username>.github.io/<repo>/`, or attach a custom domain under **Settings → Pages → Custom domain**.

### Option B — Cloudflare Pages (connected to GitHub)

1. Cloudflare Dashboard → **Workers & Pages → Create application → Pages → Connect to Git**.
2. Select this repo. Build settings: **Framework preset: None**, **Build command: (leave empty)**, **Build output directory: `/`**.
3. Deploy. Attach your Cloudflare-managed domain under the project's **Custom domains** tab — since the domain is already on your account, this is usually automatic.

### Option C — Cloudflare Workers (adds pretty URLs, security headers, custom 404, cache rules)

This repo includes a ready-to-use Worker (`worker/index.js` + `wrangler.toml`) that serves the exact same static files through Cloudflare's Assets binding, while adding:
- `/resume` and `/donation` pretty URLs (with 301 redirects from the `.html` versions)
- Security headers (CSP, HSTS, X-Frame-Options, etc.) on every response
- Smart caching (aggressive for images/fonts/video, gentle for HTML)
- The custom `404.html`
- A clearly marked spot to add API routes later

```bash
npm install -g wrangler      # one-time
wrangler login                # one-time, opens a browser to authorize
wrangler deploy                # ships it
```

Then attach your domain: **Workers & Pages → your worker → Settings → Domains & Routes → Add**.

## 🌍 Internationalization

Every user-facing string carries a `data-i18n="key"` attribute; the Persian text authored directly in the HTML is the fallback/default, and `script.js`'s `translations` object supplies the English and Arabic strings. To add or edit a translation, search for its key in `script.js` — no other files need to change.

## 📬 Contact form

The contact form on the main site posts to [Formspree](https://formspree.io) — see the `FORM_ENDPOINT` constant at the top of `script.js` if you fork this and need to point it at your own form.

## 📄 License

Code is MIT-licensed — see [`LICENSE`](./LICENSE). Personal photos, the résumé content, and the "AmirGeek" brand/identity are **not** covered and remain all rights reserved (see the scope note at the bottom of the LICENSE file).

## 🤝 Contributing

Bug reports and small technical fixes are welcome — see [`CONTRIBUTING.md`](./CONTRIBUTING.md) for scope and guidelines, and [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) for community expectations. Found a security issue? Please see [`SECURITY.md`](./SECURITY.md) instead of opening a public issue.
