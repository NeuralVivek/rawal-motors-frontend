import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildPageStructuredData, getCanonicalUrl, getSeoRoute, getSiteOrigin, HOMEPAGE_SEO } from './seo';
import type { SiteBootstrapData } from '../src/types/index';

const siteData: SiteBootstrapData = {
  settings: {
    brandName: 'Rawal Motor',
    logoUrl: '',
    contactPhone: '',
    whatsappNumber: '',
    email: '',
    address: '',
    locations: [],
    defaultLocation: '',
    heroHeading: 'Luxury car parts',
    heroSubtitle: 'Genuine parts for luxury vehicles',
    heroImage: '',
    heroImageAlt: '',
    socialLinks: { instagram: '', facebook: '', youtube: '' },
    homepage: {
      showHero: true,
      showCategories: true,
      showFeaturedProducts: true,
      showServices: true,
      showWhyChoose: true,
      showContactBanner: true,
      categoriesHeading: 'Categories',
      featuredHeading: 'Featured parts',
      featuredSubtitle: '',
      servicesHeading: 'Services',
      whyChooseHeading: 'Why Rawal Motor',
    },
    services: [],
    whyChoose: [],
    seoPages: [],
  },
  categories: [
    {
      id: 'cat-1',
      name: 'Engine Parts',
      slug: 'engine-parts',
      image: '',
      imageAlt: '',
      itemCount: 1,
      order: 0,
      showOnHome: true,
    },
  ],
  products: [
    {
      id: 'product-1',
      name: 'OEM Engine Assembly',
      slug: 'oem-engine-assembly',
      description: 'Inspected OEM engine assembly.',
      condition: 'used',
      categoryId: 'cat-1',
      categoryName: 'Engine Parts',
      compatibleBrands: ['Mercedes-Benz'],
      compatibleModels: 'E-Class',
      oemPartNumber: 'OEM-123',
      images: ['https://images.example.test/engine.jpg'],
      imageAlt: 'OEM engine assembly',
      visible: true,
      featured: true,
      inStock: true,
      warranty: '',
      createdAt: '2025-01-01',
    },
  ],
  featuredProducts: [],
  notifications: [],
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('SEO route metadata', () => {
  it('resolves category and product ID aliases to absolute slug canonicals', () => {
    const category = getSeoRoute('/categories/cat-1', {}, siteData);
    const product = getSeoRoute('/products/product-1', {}, siteData);

    expect(getCanonicalUrl(category, 'https://rawalmotors.com')).toBe('https://rawalmotors.com/categories/engine-parts');
    expect(getCanonicalUrl(product, 'https://rawalmotors.com')).toBe('https://rawalmotors.com/products/oem-engine-assembly');
  });

  it('uses focused homepage metadata when no CMS homepage SEO entry exists', () => {
    const route = getSeoRoute('/', {}, siteData);

    expect(route).toMatchObject({
      title: HOMEPAGE_SEO.title,
      description: HOMEPAGE_SEO.description,
      keywords: HOMEPAGE_SEO.keywords,
      canonicalPath: '/',
      indexable: true,
    });
  });

  it('sets filtered product listings to noindex and canonicalizes them to the catalogue', () => {
    const route = getSeoRoute('/products', { q: 'mercedes' }, siteData);

    expect(route.indexable).toBe(false);
    expect(route.canonicalPath).toBe('/products');
    expect(buildPageStructuredData(route, siteData)).toEqual([]);
  });

  it('creates Gurugram landing metadata and canonical breadcrumbs without FAQ markup', () => {
    const route = getSeoRoute('/car-scrap-buyers-in-gurugram', {}, siteData);
    const schemas = buildPageStructuredData(route, siteData, 'https://rawalmotors.com');
    const breadcrumbSchema = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');

    expect(route).toMatchObject({
      title: 'Car Scrap Buyers in Gurugram | Sell Old & Damaged Cars – Rawal Motors',
      description:
        'Looking for car scrap buyers in Gurugram? Contact Rawal Motors to sell old, damaged, accident and unwanted cars. Enquire today for vehicle evaluation.',
      canonicalPath: '/car-scrap-buyers-in-gurugram/',
      canonical: true,
      indexable: true,
    });
    expect(breadcrumbSchema).toMatchObject({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { position: 1, name: 'Home', item: 'https://rawalmotors.com/' },
        {
          position: 2,
          name: 'Car Scrap Buyers in Gurugram',
          item: 'https://rawalmotors.com/car-scrap-buyers-in-gurugram/',
        },
      ],
    });
    expect(schemas.some((schema) => schema['@type'] === 'FAQPage')).toBe(false);
  });

  it('creates indexable metadata and breadcrumbs for the nearby scrap buyer page', () => {
    const route = getSeoRoute('/scrap-car-buyers-near-me', {}, siteData);
    const schemas = buildPageStructuredData(route, siteData, 'https://rawalmotors.com');
    const breadcrumbSchema = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');

    expect(route).toMatchObject({
      title: 'Scrap Car Buyers Near Me | Sell Your Old Car – Rawal Motors',
      description:
        'Looking for scrap car buyers near you? Contact Rawal Motors to enquire about selling old, damaged, accident and unwanted cars. Get in touch today.',
      canonicalPath: '/scrap-car-buyers-near-me/',
      canonical: true,
      indexable: true,
    });
    expect(route.keywords).toBeUndefined();
    expect(schemas).toContainEqual(expect.objectContaining({
      '@type': 'Service',
      name: route.title,
      description: route.description,
    }));
    expect(breadcrumbSchema).toMatchObject({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { position: 1, name: 'Home', item: 'https://rawalmotors.com/' },
        {
          position: 2,
          name: 'Scrap Car Buyers Near Me',
          item: 'https://rawalmotors.com/scrap-car-buyers-near-me/',
        },
      ],
    });
  });

  it('creates an accident car landing route with trailing-slash canonical metadata', () => {
    const route = getSeoRoute('/accident-car-scrap-buyers/', {}, siteData);
    const schemas = buildPageStructuredData(route, siteData, 'https://rawalmotors.com');
    const breadcrumbSchema = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');

    expect(route).toMatchObject({
      title: 'Accident Car Scrap Buyers | Sell Damaged & Accident Cars – Rawal Motors',
      canonicalPath: '/accident-car-scrap-buyers/',
      canonical: true,
      indexable: true,
    });
    expect(route.description).toContain('accident-damaged car');
    expect(getSeoRoute('/accident-car-scrap-buyers', {}, siteData).canonicalPath).toBe(
      '/accident-car-scrap-buyers/'
    );
    expect(breadcrumbSchema).toMatchObject({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { position: 1, name: 'Home', item: 'https://rawalmotors.com/' },
        {
          position: 2,
          name: 'Accident Car Scrap Buyers',
          item: 'https://rawalmotors.com/accident-car-scrap-buyers/',
        },
      ],
    });
  });

  it('builds product metadata and Product structured data from a known product route', () => {
    const route = getSeoRoute('/products/oem-engine-assembly', {}, siteData);
    const productSchema = buildPageStructuredData(route, siteData).find(
      (schema) => schema['@type'] === 'Product'
    );

    expect(route.title).toBe('OEM Engine Assembly | Rawal Motor');
    expect(route.canonicalPath).toBe('/products/oem-engine-assembly');
    expect(productSchema).toMatchObject({
      '@type': 'Product',
      name: 'OEM Engine Assembly',
      sku: 'OEM-123',
    });
  });
});

describe('SITE_URL validation', () => {
  it('accepts a verified origin and rejects values containing a path', () => {
    vi.stubEnv('SITE_URL', 'https://store.example.test');
    expect(getSiteOrigin()).toBe('https://store.example.test');

    vi.stubEnv('SITE_URL', 'https://store.example.test/catalog');
    expect(() => getSiteOrigin()).toThrow('SITE_URL must be an absolute http(s) origin');
  });
});
