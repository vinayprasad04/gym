import { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Served at /sitemap.xml — submit this URL in Google Search Console.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/training', '/achievements', '/pricing', '/about', '/contact', '/terms'];
  const lastModified = new Date();
  return pages.map((p) => ({ url: `${site.url}${p}`, lastModified }));
}
