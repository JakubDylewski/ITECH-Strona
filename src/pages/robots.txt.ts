// robots.txt (SPEC 7): sterowany tą samą flagą site.indexable co meta robots w Base.astro,
// żeby oba sygnały dla wyszukiwarek zawsze były zgodne. Adres mapy witryny z Astro.site.
import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = ({ site: siteUrl }) => {
  const body = site.indexable
    ? [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${new URL('sitemap-index.xml', siteUrl).href}`,
        '',
      ].join('\n')
    : ['User-agent: *', 'Disallow: /', ''].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
