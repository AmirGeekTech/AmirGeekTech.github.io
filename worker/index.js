/**
 * AmirGeek — Cloudflare Worker entry point
 * ============================================================================
 * This runs the exact same static site (index.html, resume.html, donation.html,
 * style.css, script.js, assets/) with no source changes required. It adds:
 *
 *   - Pretty URLs        /resume   -> resume.html   (and vice-versa redirects)
 *   - Security headers    on every response
 *   - Cache-Control       aggressive for hashed/static assets, gentle for HTML
 *   - A custom 404 page
 *   - A clear place to bolt on future API routes (see the ROUTES section)
 *
 * Deploy: `wrangler deploy` (see wrangler.toml next to this file).
 * The static files themselves are served by Cloudflare's Assets binding
 * (configured in wrangler.toml) — this Worker only wraps that with the
 * behavior above, so nothing about the site's HTML/CSS/JS needs to change.
 * ============================================================================
 */

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    "media-src 'self'",
    "connect-src 'self' https://formspree.io",
    "frame-ancestors 'none'",
  ].join('; '),
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
};

// Pages that should be reachable both with and without ".html"
const PRETTY_ROUTES = {
  '/resume': '/resume.html',
  '/donation': '/donation.html',
  '/donate': '/donation.html', // convenience alias
  '/support': '/donation.html', // convenience alias
};

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(key, value);
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

function cacheControlFor(pathname) {
  if (/\.(woff2?|jpg|jpeg|png|webp|svg|mp4|ico)$/i.test(pathname)) {
    return 'public, max-age=31536000, immutable'; // media/fonts rarely change
  }
  if (/\.(css|js)$/i.test(pathname)) {
    return 'public, max-age=3600, must-revalidate'; // re-check hourly
  }
  return 'public, max-age=0, must-revalidate'; // HTML: always re-validate
}

async function notFound(env, request) {
  try {
    const res = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url), request));
    if (res.status !== 404) {
      return new Response(res.body, { status: 404, headers: res.headers });
    }
  } catch (e) { /* fall through to plain-text fallback below */ }

  return new Response(
    '404 — Page not found.\n\nGo back home: /',
    { status: 404, headers: { 'Content-Type': 'text/plain; charset=UTF-8' } },
  );
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    let { pathname } = url;

    // ---- Future API routes go here --------------------------------------
    // Example:
    // if (pathname.startsWith('/api/')) {
    //   return handleApi(request, env, ctx);
    // }
    // -----------------------------------------------------------------------

    // Redirect "/resume.html" -> "/resume" (canonical pretty URL), and same
    // for donation, so search engines and links converge on one clean form.
    const reversePretty = Object.entries(PRETTY_ROUTES).find(([, target]) => target === pathname);
    if (pathname.endsWith('.html') && pathname !== '/index.html' && reversePretty) {
      const dest = new URL(reversePretty[0], url.origin);
      return Response.redirect(dest.toString(), 301);
    }

    // Serve pretty URLs by rewriting to their real .html file internally.
    if (PRETTY_ROUTES[pathname]) {
      pathname = PRETTY_ROUTES[pathname];
    }

    // Normalize "/index.html" -> "/" (avoid duplicate-content URLs)
    if (pathname === '/index.html') {
      return Response.redirect(new URL('/', url.origin).toString(), 301);
    }

    const assetRequest = new Request(new URL(pathname, url.origin), request);
    let response;
    try {
      response = await env.ASSETS.fetch(assetRequest);
    } catch (err) {
      return notFound(env, request);
    }

    if (response.status === 404) {
      return withSecurityHeaders(await notFound(env, request));
    }

    const headers = new Headers(response.headers);
    headers.set('Cache-Control', cacheControlFor(pathname));
    response = new Response(response.body, { status: response.status, statusText: response.statusText, headers });

    return withSecurityHeaders(response);
  },
};
