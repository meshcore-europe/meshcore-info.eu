// The Astro build, on meshcore-info.eu and on staging.meshcore-info.eu. Only meshcore-info.eu itself is
// indexed. On any other host (staging, a workers.dev or preview URL) every response says noindex and
// robots.txt disallows everything, so a test copy never shows up in search. next.meshcore-info.eu, the old
// address of staging, redirects there, so the links to it in issues keep working.

import { cacheFor } from './cache.js';
import { fwProxy } from './fw-proxy.js';
import { cardPath, onOrigin } from './og.js';
import { where } from './where.js';

const NOINDEX = 'noindex, nofollow, noarchive';
const INDEXED_HOST = 'meshcore-info.eu';
const OLD_STAGING_HOST = 'next.meshcore-info.eu';
const STAGING_HOST = 'staging.meshcore-info.eu';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === OLD_STAGING_HOST) {
      url.hostname = STAGING_HOST;
      return Response.redirect(url.toString(), 301);
    }
    const indexed = url.hostname === INDEXED_HOST;
    if (url.pathname === '/robots.txt' && !indexed) {
      return new Response('User-agent: *\nDisallow: /\n', {
        headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': NOINDEX, 'cache-control': 'no-store' },
      });
    }
    if (url.pathname === '/fw-proxy') return fwProxy(request);
    if (url.pathname === '/where') return where(request);
    const card = cardPath(url.pathname, new Date());
    const asset = await env.ASSETS.fetch(card === url.pathname ? request : new Request(new URL(card, url), request));
    let response = new Response(asset.body, asset);
    if (!indexed) response.headers.set('x-robots-tag', NOINDEX);
    response.headers.set('cache-control', cacheFor(url.pathname, response.headers.get('content-type') || ''));
    // The search index (/search/<lang>.json), the info blocks (/blocks/<lang>.json) and the help file
    // (/help/<lang>.json) are read by other MeshCore sites from their own pages.
    if (/^\/(search|blocks|help)\/[a-z]{2}\.json$/.test(url.pathname)) response.headers.set('access-control-allow-origin', '*');
    if (typeof HTMLRewriter !== 'undefined' && (response.headers.get('content-type') || '').startsWith('text/html')) {
      response = new HTMLRewriter()
        .on('meta[property="og:image"], meta[name="twitter:image"]', {
          element(el) { el.setAttribute('content', onOrigin(el.getAttribute('content') || '', url.origin)); },
        })
        .transform(response);
    }
    return response;
  },
};
