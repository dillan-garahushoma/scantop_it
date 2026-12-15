import { siteOrigin } from '../src/lib/site-origin.js';
import { catalogueData } from '../src/data/catalogue-data.js';
import { SERVICE_STORIES } from '../src/lib/service-presentation.js';
export function discoveryAssets(raw) {
  const origin = siteOrigin(raw);
  if (!origin) return {
    'robots.txt': 'User-agent: *\nDisallow: /\n'
  };
  const paths = ['/', '/products', '/services', '/support', '/contact', '/enquiry', '/privacy', ...['computers-laptops', 'servers-storage', 'networking', 'printing-scanning', 'cctv-surveillance', 'power-protection', 'software-licensing', 'accessories-peripherals', 'components-upgrades'].map(c => '/products/' + c), ...catalogueData.map(p => '/products/' + p.category + '/' + p.slug)];
  paths.push(...Object.values(SERVICE_STORIES).map(({ slug }) => '/services/' + slug));
  return {
    'robots.txt': `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}\n</urlset>\n`
  };
}
