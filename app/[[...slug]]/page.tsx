import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ClientShell } from '../client-shell';
import { getServerSiteData } from '../server-api';
import {
  buildPageStructuredData,
  buildSiteStructuredData,
  getAbsoluteImageUrl,
  getCanonicalUrl,
  getSeoRoute,
  getSiteOrigin,
  type SeoSearchParams,
} from '../seo';

type StorefrontPageProps = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<SeoSearchParams>;
};

async function getPageContext({ params, searchParams }: StorefrontPageProps) {
  const [{ slug = [] }, query] = await Promise.all([params, searchParams]);
  const path = slug.length ? `/${slug.join('/')}` : '/';
  const encodedPath = slug.length ? `/${slug.map(encodeURIComponent).join('/')}` : '/';
  const urlSearch = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (Array.isArray(value)) {
      for (const item of value) urlSearch.append(key, item);
    } else if (typeof value === 'string') {
      urlSearch.set(key, value);
    }
  }

  const queryString = urlSearch.toString();
  const initialPath = queryString ? `${encodedPath}?${queryString}` : encodedPath;
  const [siteData] = await Promise.all([getServerSiteData()]);

  return {
    path,
    query,
    initialPath,
    siteData,
    route: getSeoRoute(path, query, siteData),
    siteOrigin: getSiteOrigin(),
  };
}

export async function generateMetadata(props: StorefrontPageProps): Promise<Metadata> {
  const { route, siteData, siteOrigin } = await getPageContext(props);
  const canonicalUrl = getCanonicalUrl(route, siteOrigin);
  const socialImage =
    route.canonicalPath === '/'
      ? getAbsoluteImageUrl(siteData.settings.heroImage, siteOrigin)
      : route.canonicalPath === '/car-scrap-buyers-in-gurugram/'
        ? getAbsoluteImageUrl('/src/assets/images/scrap_luxury_suv_1796144081930.webp', siteOrigin)
        : undefined;
  const socialImageAlt =
    route.canonicalPath === '/car-scrap-buyers-in-gurugram/'
      ? 'Luxury SUV shown for a car scrap evaluation enquiry'
      : siteData.settings.heroImageAlt || 'Rawal Motor luxury car spare parts';

  return {
    title: route.title,
    description: route.description,
    keywords: route.keywords,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    robots: { index: route.indexable, follow: true },
    openGraph: {
      siteName: 'Rawal Motor',
      title: route.title,
      description: route.description,
      type: 'website',
      ...(siteOrigin && route.canonical ? { url: new URL(route.canonicalPath, siteOrigin) } : {}),
      ...(socialImage ? { images: [{ url: socialImage, alt: socialImageAlt }] } : {}),
    },
    twitter: {
      card: socialImage ? 'summary_large_image' : 'summary',
      title: route.title,
      description: route.description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
  };
}

function JsonLd({ value }: { value: Record<string, unknown> }) {
  const serialized = JSON.stringify(value).replace(/</g, '\\u003c');
  return <script type="application/ld+json" data-site-seo="" dangerouslySetInnerHTML={{ __html: serialized }} />;
}

export default async function StorefrontPage(props: StorefrontPageProps) {
  const { path, initialPath, siteData, route, siteOrigin } = await getPageContext(props);

  if (!route.canonical && path !== '/admin' && !path.startsWith('/admin/')) {
    notFound();
  }

  return (
    <>
      <JsonLd value={buildSiteStructuredData(siteData, siteOrigin)} />
      {buildPageStructuredData(route, siteData, siteOrigin).map((schema, index) => (
        <JsonLd key={`${route.canonicalPath}-${index}`} value={schema} />
      ))}
      <ClientShell initialSiteData={siteData} initialPath={initialPath} siteOrigin={siteOrigin} />
    </>
  );
}
