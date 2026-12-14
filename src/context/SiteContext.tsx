import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import {
  buildPageStructuredData,
  buildSiteStructuredData,
  getAbsoluteImageUrl,
  getCanonicalUrl,
  getSeoRoute,
} from '../../app/seo';
import { fetchSiteData } from '../lib/api.ts';
import type {
  Category,
  NotificationItem,
  Product,
  SiteBootstrapData,
  SiteSettings,
} from '../types/index.ts';

interface SiteContextValue {
  settings: SiteSettings | null;
  categories: Category[];
  products: Product[];
  featuredProducts: Product[];
  notifications: NotificationItem[];
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  loading: boolean;
  error: string | null;
  refreshSite: () => Promise<void>;
  applySeoPage: (pageKey: string, overrideTitle?: string, overrideDesc?: string) => void;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

export function SiteProvider({
  children,
  initialData,
  siteOrigin,
}: {
  children: ReactNode;
  initialData: SiteBootstrapData;
  siteOrigin?: string;
}) {
  const [settings, setSettings] = useState<SiteSettings | null>(initialData.settings);
  const [categories, setCategories] = useState<Category[]>(initialData.categories);
  const [products, setProducts] = useState<Product[]>(initialData.products);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(initialData.featuredProducts);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialData.notifications);
  const [selectedLocation, setSelectedLocation] = useState(initialData.settings.defaultLocation);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshSite = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchSiteData();
      setSettings(data.settings);
      setCategories(data.categories);
      setProducts(data.products);
      setFeaturedProducts(data.featuredProducts);
      setNotifications(data.notifications);
      setSelectedLocation((prev) =>
        data.settings.locations.includes(prev) ? prev : data.settings.defaultLocation
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load storefront data.');
    } finally {
      setLoading(false);
    }
  }, []);

  const applySeoPage = useCallback(
    () => {
      if (!settings) return;
      const query: Record<string, string | string[]> = {};
      const params = new URLSearchParams(window.location.search);
      params.forEach((_value, key) => {
        const values = params.getAll(key);
        query[key] = values.length === 1 ? values[0] : values;
      });
      const siteData = { settings, categories, products, featuredProducts, notifications };
      const path = window.location.pathname.split('/').map(decodeURIComponent).join('/');
      const route = getSeoRoute(path, query, siteData);
      const pageUrl = getCanonicalUrl(route, siteOrigin);
      const image = route.canonicalPath === '/'
        ? getAbsoluteImageUrl(settings.heroImage, siteOrigin)
        : route.canonicalPath === '/car-scrap-buyers-in-gurugram/'
          ? getAbsoluteImageUrl('/src/assets/images/scrap_luxury_suv_1796144081930.webp', siteOrigin)
          : undefined;

      document.title = route.title;
      const setMeta = (attribute: 'name' | 'property', name: string, content?: string) => {
        const selector = `meta[${attribute}="${name}"]`;
        const elements = document.querySelectorAll<HTMLMetaElement>(selector);
        elements.forEach((element, index) => {
          if (!content || index > 0) element.remove();
        });
        if (!content) return;
        const element = document.querySelector<HTMLMetaElement>(selector) || document.createElement('meta');
        element.setAttribute(attribute, name);
        element.content = content;
        if (!element.isConnected) document.head.appendChild(element);
      };
      setMeta('name', 'description', route.description);
      setMeta('name', 'keywords', route.keywords);
      setMeta('name', 'robots', `${route.indexable ? 'index' : 'noindex'}, follow`);
      setMeta('property', 'og:title', route.title);
      setMeta('property', 'og:description', route.description);
      setMeta('property', 'og:url', pageUrl);
      setMeta('property', 'og:image', image);
      setMeta('property', 'og:image:alt', image
        ? route.canonicalPath === '/car-scrap-buyers-in-gurugram/'
          ? 'Luxury SUV shown for a car scrap evaluation enquiry'
          : settings.heroImageAlt || 'Rawal Motor luxury car spare parts'
        : undefined);
      setMeta('name', 'twitter:title', route.title);
      setMeta('name', 'twitter:description', route.description);
      setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');
      setMeta('name', 'twitter:image', image);

      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!pageUrl) {
        canonical?.remove();
      } else {
        if (!canonical) {
          canonical = document.createElement('link');
          canonical.rel = 'canonical';
          document.head.appendChild(canonical);
        }
        canonical.href = pageUrl;
      }

      document.querySelectorAll('script[data-site-seo]').forEach((script) => script.remove());
      for (const schema of [
        buildSiteStructuredData(siteData, siteOrigin),
        ...buildPageStructuredData(route, siteData, siteOrigin),
      ]) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.siteSeo = '';
        script.textContent = JSON.stringify(schema).replace(/</g, '\\u003c');
        document.body.appendChild(script);
      }
    },
    [settings, categories, products, featuredProducts, notifications, siteOrigin]
  );

  return (
    <SiteContext.Provider
      value={{
        settings,
        categories,
        products,
        featuredProducts,
        notifications,
        selectedLocation,
        setSelectedLocation,
        loading,
        error,
        refreshSite,
        applySeoPage,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within SiteProvider');
  return ctx;
}
