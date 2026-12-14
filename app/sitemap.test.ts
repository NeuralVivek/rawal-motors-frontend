import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { getServerSiteData } = vi.hoisted(() => ({ getServerSiteData: vi.fn() }));
vi.mock('./server-api', () => ({ getServerSiteData }));

import sitemap from './sitemap';

describe('sitemap', () => {
  afterEach(() => vi.unstubAllEnvs());

  beforeEach(() => {
    vi.stubEnv('SITE_URL', 'https://rawalmotors.com');
    getServerSiteData.mockReset();
  });

  it('includes canonical public routes without invented modification dates', async () => {
    getServerSiteData.mockResolvedValue({
      categories: [{ slug: 'engine-parts' }],
      products: [{ slug: 'engine-assembly' }],
    });

    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain('https://rawalmotors.com/scrap-car-buyers-near-me/');
    expect(urls).toContain('https://rawalmotors.com/categories/engine-parts');
    expect(urls).toContain('https://rawalmotors.com/products/engine-assembly');
    expect(new Set(urls).size).toBe(urls.length);
    expect(entries.every((entry) => entry.lastModified === undefined)).toBe(true);
    expect(urls.some((url) => url.includes('/admin') || url.includes('/scrap-purchase'))).toBe(false);
  });

  it('does not publish an incomplete sitemap when catalogue retrieval fails', async () => {
    getServerSiteData.mockRejectedValue(new Error('backend unavailable'));
    await expect(sitemap()).rejects.toThrow('backend unavailable');
  });
});
