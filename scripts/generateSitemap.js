import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const BASE_URL = process.env.BASE_URL || 'https://commasystem.aminafshar.ir';
const OUTPUT_DIR = path.join(__dirname, '../public');

// Static routes configuration
const staticRoutes = [
  { loc: '/', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 1.0 },
  { loc: '/about', lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: 0.8 },
  { loc: '/products', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 0.9 },
  { loc: '/projects', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 0.9 },
  { loc: '/catalog', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 0.9 },
  { loc: '/contact', lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: 0.8 },
  { loc: '/blog', lastmod: new Date().toISOString().split('T')[0], changefreq: 'weekly', priority: 0.7 },
  { loc: '/showcase', lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: 0.6 },
  { loc: '/catalog', lastmod: new Date().toISOString().split('T')[0], changefreq: 'monthly', priority: 0.5 },
];

// Mock dynamic data (replace with actual data source)
const mockDynamicData = {
  products: [
    { id: '1', slug: 'glass-door-system', updatedAt: new Date().toISOString().split('T')[0] },
    { id: '2', slug: 'handrail-system', updatedAt: new Date().toISOString().split('T')[0] },
    { id: '3', slug: 'partition-system', updatedAt: new Date().toISOString().split('T')[0] },
    { id: '4', slug: 'sauna-system', updatedAt: new Date().toISOString().split('T')[0] },
    { id: '5', slug: 'shower-system', updatedAt: new Date().toISOString().split('T')[0] },
  ],
  blogPosts: [
    { id: '1', slug: 'glass-door-trends-2024', publishedAt: new Date().toISOString().split('T')[0] },
    { id: '2', slug: 'modern-bathroom-designs', publishedAt: new Date().toISOString().split('T')[0] },
  ],
  projects: [
    { id: '1', slug: 'luxury-hotel-renovation', updatedAt: new Date().toISOString().split('T')[0] },
    { id: '2', slug: 'modern-office-complex', updatedAt: new Date().toISOString().split('T')[0] },
  ]
};

function generateSitemap() {
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  // Add static routes
  staticRoutes.forEach(route => {
    sitemap += `
  <url>
    <loc>${BASE_URL}${route.loc}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
  });

  // Add dynamic product routes
  mockDynamicData.products.forEach(product => {
    sitemap += `
  <url>
    <loc>${BASE_URL}/products/${product.slug}</loc>
    <lastmod>${product.updatedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
  });

  // Add dynamic blog post routes
  mockDynamicData.blogPosts.forEach(post => {
    sitemap += `
  <url>
    <loc>${BASE_URL}/blog/${post.slug}</loc>
    <lastmod>${post.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
  });

  // Add dynamic project routes
  mockDynamicData.projects.forEach(project => {
    sitemap += `
  <url>
    <loc>${BASE_URL}/projects/${project.slug}</loc>
    <lastmod>${project.updatedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
  });

  sitemap += `
</urlset>`;

  return sitemap;
}

function generateSitemapIndex() {
  const today = new Date().toISOString().split('T')[0];
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_URL}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-products.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-blog.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-projects.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>`;
}

// Generate and write sitemaps
try {
  // Main sitemap
  const mainSitemap = generateSitemap();
  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap.xml'), mainSitemap);
  console.log('✅ Main sitemap.xml generated successfully');

  // Sitemap index
  const sitemapIndex = generateSitemapIndex();
  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap-index.xml'), sitemapIndex);
  console.log('✅ Sitemap index generated successfully');

  // Individual category sitemaps (optional - for very large sites)
  const productsSitemap = generateProductsSitemap();
  fs.writeFileSync(path.join(OUTPUT_DIR, 'sitemap-products.xml'), productsSitemap);
  console.log('✅ Products sitemap generated successfully');

} catch (error) {
  console.error('❌ Error generating sitemaps:', error);
  process.exit(1);
}

function generateProductsSitemap() {
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  mockDynamicData.products.forEach(product => {
    sitemap += `
  <url>
    <loc>${BASE_URL}/products/${product.slug}</loc>
    <lastmod>${product.updatedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
  });

  sitemap += `
</urlset>`;

  return sitemap;
}
