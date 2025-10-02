// SEO Configuration for CommaSystem
// Update these values according to your needs

export const seoConfig = {
  // Your website's base URL (required for sitemaps)
  baseUrl: process.env.BASE_URL || 'https://commasystem.aminafshar.ir',
  
  // Sitemap change frequencies
  changeFrequencies: {
    home: 'weekly',
    products: 'weekly',
    projects: 'weekly',
    catalog: 'weekly',
    blog: 'daily',
    about: 'monthly',
    contact: 'monthly',
    showcase: 'monthly'
  },
  
  // Sitemap priorities (0.0 to 1.0)
  priorities: {
    home: 1.0,
    products: 0.9,
    projects: 0.9,
    catalog: 0.9,
    blog: 0.8,
    about: 0.8,
    contact: 0.7,
    showcase: 0.6
  },
  
  // Crawl settings
  crawlDelay: 1,
  
  // Dynamic content settings
  dynamicContent: {
    enabled: true,
    maxProducts: 1000,
    maxBlogPosts: 500,
    maxProjects: 200
  },
  
  // Search engine specific settings
  searchEngines: {
    google: true,
    bing: true,
    yandex: true,
    baidu: false
  }
};

// Static routes configuration
export const staticRoutes = [
  { path: '/', name: 'home' },
  { path: '/about', name: 'about' },
  { path: '/products', name: 'products' },
  { path: '/projects', name: 'projects' },
  { path: '/catalog', name: 'catalog' },
  { path: '/contact', name: 'contact' },
  { path: '/blog', name: 'blog' },
  { path: '/showcase', name: 'showcase' }
];
