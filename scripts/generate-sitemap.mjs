// Generates public/sitemap.xml from the YAML content tree.
// Runs automatically before `npm run build` (see "prebuild" in package.json).
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';

const root = path.resolve(import.meta.dirname, '..');
const siteUrl = (
  process.env.VITE_WEBSITE_URL || 'https://bettersipocot.org'
).replace(/\/$/, '');
const read = file => load(fs.readFileSync(path.join(root, file), 'utf8'));

// Keep this list limited to canonical pages that provide useful content.
// Search results and data-driven project detail pages are intentionally omitted.
const urls = [
  '/',
  '/projects',
  '/statistics',
  '/services/education',
  '/services/health-services',
  '/services/churches-worship',
  '/services/banking-financial-services',
].map(loc => ({ loc }));

for (const [type, file] of [
  ['services', 'src/data/services.yaml'],
  ['government', 'src/data/government.yaml'],
]) {
  urls.push({ loc: `/${type}` });
  for (const cat of read(file).categories ?? []) {
    urls.push({ loc: `/${type}/${cat.slug}` });
    const indexFile = `content/${type}/${cat.slug}/index.yaml`;
    if (!fs.existsSync(path.join(root, indexFile))) continue;
    for (const page of read(indexFile).pages ?? []) {
      if (!page.slug) continue;
      urls.push({ loc: `/${type}/${cat.slug}/${page.slug}` });
    }
  }
}


// Include the statically generated barangay directory and its detail routes.
const barangaySource = fs.readFileSync(path.join(root, 'src/data/barangays.ts'), 'utf8');
const barangaySlugs = [...barangaySource.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map(match => match[1]);
urls.push({ loc: '/government/barangays' });
for (const slug of barangaySlugs) {
  urls.push({ loc: `/government/barangays/${slug}` });
}

// Remove duplicate routes while preserving order.
const uniqueUrls = [...new Map(urls.map(url => [url.loc, url])).values()];
const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls
  .map(
    u => `  <url><loc>${escapeXml(`${siteUrl}${u.loc === '/' ? '' : u.loc}`)}</loc></url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(root, 'public/sitemap.xml'), xml);
console.log(`sitemap.xml: ${uniqueUrls.length} URLs`);
