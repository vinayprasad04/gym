import { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Served at /robots.txt. The member/admin system stays out of Google.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin', '/dashboard', '/login', '/signup', '/auth/', '/checkout/', '/pay/'],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
