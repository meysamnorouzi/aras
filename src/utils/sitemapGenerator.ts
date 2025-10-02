export interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export interface SitemapConfig {
  baseUrl: string;
  routes: SitemapUrl[];
  dynamicRoutes?: {
    products?: Array<{ id: string; slug: string; updatedAt: string }>;
    blogPosts?: Array<{ id: string; slug: string; publishedAt: string }>;
    projects?: Array<{ id: string; slug: string; updatedAt: string }>;
  };
}

export function generateSitemap(config: SitemapConfig): string {
  const { baseUrl, routes, dynamicRoutes } = config;
  
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  // Add static routes
  routes.forEach(route => {
    sitemap += `
  <url>
    <loc>${baseUrl}${route.loc}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`;
  });

  // Add dynamic product routes
  if (dynamicRoutes?.products) {
    dynamicRoutes.products.forEach(product => {
      sitemap += `
  <url>
    <loc>${baseUrl}/products/${product.slug}</loc>
    <lastmod>${product.updatedAt}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    });
  }

  // Add dynamic blog post routes
  if (dynamicRoutes?.blogPosts) {
    dynamicRoutes.blogPosts.forEach(post => {
      sitemap += `
  <url>
    <loc>${baseUrl}/blog/${post.slug}</loc>
    <lastmod>${post.publishedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    });
  }

  // Add dynamic project routes
  if (dynamicRoutes?.projects) {
    dynamicRoutes.projects.forEach(project => {
      sitemap += `
  <url>
    <loc>${baseUrl}/projects/${project.slug}</loc>
    <lastmod>${project.updatedAt}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
    });
  }

  sitemap += `
</urlset>`;

  return sitemap;
}

export function generateSitemapIndex(sitemaps: Array<{ name: string; url: string; lastmod: string }>): string {
  let sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  sitemaps.forEach(sitemap => {
    sitemapIndex += `
  <sitemap>
    <loc>${sitemap.url}</loc>
    <lastmod>${sitemap.lastmod}</lastmod>
  </sitemap>`;
  });

  sitemapIndex += `
</sitemapindex>`;

  return sitemapIndex;
}
