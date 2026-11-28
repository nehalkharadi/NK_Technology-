export default function sitemap() {
  const baseUrl = 'https://nk-technology.vercel.app';

  const routes = [
    '',
    '/about',
    '/services',
    '/services/web-development',
    '/services/erp-development',
    '/services/crm-development',
    '/services/custom-software',
    '/work',
    '/process',
    '/contact',
    '/privacy',
    '/terms',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route.startsWith('/services') ? 0.8 : 0.6,
  }));
}
