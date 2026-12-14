import type { MetadataRoute } from 'next';
import { CAR_OFFERINGS, SERVICE_OFFERINGS } from '../src/lib/offerings';
import { getServerSiteData } from './server-api';
import { getSiteOrigin } from './seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteOrigin = getSiteOrigin();
  const siteData = await getServerSiteData();
  const paths = new Set([
    '/',
    '/products',
    '/new-parts',
    '/used-parts',
    '/scrap-sell/',
    '/car-scrap-buyers-in-gurugram/',
    '/scrap-car-buyers-near-me/',
    '/accident-car-scrap-buyers/',
    '/contact',
    ...siteData.categories.map((category) => `/categories/${encodeURIComponent(category.slug)}`),
    ...siteData.products.map((product) => `/products/${encodeURIComponent(product.slug)}`),
    ...SERVICE_OFFERINGS.map((service) => `/services/${encodeURIComponent(service.slug)}`),
    ...CAR_OFFERINGS.map((car) => `/cars/${encodeURIComponent(car.slug)}`),
  ]);

  if (paths.size > 50000) {
    throw new Error('Sitemap exceeds 50,000 URLs and must be split.');
  }

  return [...paths].map((path) => ({ url: new URL(path, siteOrigin).toString() }));
}
