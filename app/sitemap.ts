// import type { MetadataRoute } from 'next';
// import { CAR_OFFERINGS, SERVICE_OFFERINGS } from '../src/lib/offerings';
// import { getServerSiteData } from './server-api';
// import { getSiteOrigin } from './seo';

// export const dynamic = 'force-dynamic';

// export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
//   const siteOrigin = getSiteOrigin();
//   if (!siteOrigin) return [];

//   const siteData = await getServerSiteData();
//   const paths = new Set([
//     '/',
//     '/products',
//     '/new-parts',
//     '/used-parts',
//     '/scrap-purchase',
//     '/contact',
//     ...siteData.categories.map((category) => `/categories/${encodeURIComponent(category.slug)}`),
//     ...siteData.products.map((product) => `/products/${encodeURIComponent(product.slug)}`),
//     ...SERVICE_OFFERINGS.map((service) => `/services/${service.slug}`),
//     ...CAR_OFFERINGS.map((car) => `/cars/${car.slug}`),
//   ]);

//   return [...paths].map((path) => ({
//     url: new URL(path, siteOrigin).toString(),
//   }));
// }

import type { MetadataRoute } from 'next';
import { CAR_OFFERINGS, SERVICE_OFFERINGS } from '../src/lib/offerings';
import { getServerSiteData } from './server-api';
import { getSiteOrigin } from './seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteOrigin = getSiteOrigin();

  if (!siteOrigin) {
    return [];
  }

  const now = new Date();

  // Static website pages
  const staticPaths = [
    '/',
    '/products',
    '/new-parts',
    '/used-parts',
    '/scrap-sell/',
    '/car-scrap-buyers-in-gurugram/',
    '/scrap-car-buyers-near-me/',
    '/accident-car-scrap-buyers/',
    '/contact',
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: new URL(path, siteOrigin).toString(),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.8,
  }));

  try {
    // Fetch categories and products from backend
    const siteData = await getServerSiteData();

    // Dynamic category URLs
    const categoryUrls: MetadataRoute.Sitemap =
      siteData.categories.map((category) => ({
        url: new URL(
          `/categories/${encodeURIComponent(category.slug)}`,
          siteOrigin
        ).toString(),
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.7,
      }));

    // Dynamic product URLs
    const productUrls: MetadataRoute.Sitemap =
      siteData.products.map((product) => ({
        url: new URL(
          `/products/${encodeURIComponent(product.slug)}`,
          siteOrigin
        ).toString(),
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.8,
      }));

    // Service URLs
    const serviceUrls: MetadataRoute.Sitemap =
      SERVICE_OFFERINGS.map((service) => ({
        url: new URL(
          `/services/${encodeURIComponent(service.slug)}`,
          siteOrigin
        ).toString(),
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7,
      }));

    // Car URLs
    const carUrls: MetadataRoute.Sitemap =
      CAR_OFFERINGS.map((car) => ({
        url: new URL(
          `/cars/${encodeURIComponent(car.slug)}`,
          siteOrigin
        ).toString(),
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.7,
      }));

    // Combine all URLs
    const allUrls: MetadataRoute.Sitemap = [
      ...staticUrls,
      ...categoryUrls,
      ...productUrls,
      ...serviceUrls,
      ...carUrls,
    ];

    // Remove duplicate URLs
    const uniqueUrls = Array.from(
      new Map(allUrls.map((item) => [item.url, item])).values()
    );

    return uniqueUrls;
  } catch (error) {
    console.error('Sitemap generation error:', error);

    // Keep static pages available if backend fails
    return staticUrls;
  }
}

