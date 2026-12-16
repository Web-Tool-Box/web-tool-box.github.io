import fs from 'node:fs';
import path from 'node:path';
import { MetadataRoute } from 'next';
import { TOOLS } from '@/config/tools.config';
import { CATEGORIES, siteConfig } from '@/config/site';

function getMtime(relativePath: string): Date {
  try {
    return fs.statSync(path.join(process.cwd(), relativePath)).mtime;
  } catch {
    return new Date();
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, '');
  const categoryPageMtime = getMtime('src/app/category/[slug]/page.tsx');
  const toolPageMtime = getMtime('src/app/tools/[slug]/page.tsx');

  // 1. Static Core Pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: getMtime('src/app/page.tsx'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/privacy/`,
      lastModified: getMtime('src/app/privacy/page.tsx'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms/`,
      lastModified: getMtime('src/app/terms/page.tsx'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/disclaimer/`,
      lastModified: getMtime('src/app/disclaimer/page.tsx'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // 2. Category Pages
  const categoryPages: MetadataRoute.Sitemap = Object.keys(CATEGORIES).map((cat) => ({
    url: `${baseUrl}/category/${cat}/`,
    lastModified: categoryPageMtime,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // 3. Tool Pages (All tools)
  const toolPages: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}/`,
    lastModified: toolPageMtime,
    changeFrequency: 'weekly',
    priority: tool.isPopular ? 0.95 : 0.8,
  }));

  return [...staticPages, ...categoryPages, ...toolPages];
}
