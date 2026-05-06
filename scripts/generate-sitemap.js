const fs = require('fs')
const baseUrl = process.env.SITE_URL || 'https://murataj.example'

const staticPages = [
  '',
  '/properties',
  '/geo',
  '/contact',
  '/legal/privacy',
  '/legal/terms'
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map(p => `
  <url>
    <loc>${baseUrl}${p}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('')}
</urlset>`

fs.writeFileSync('./public/sitemap.xml', sitemap)
console.log('Sitemap generated')
