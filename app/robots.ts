// import type { MetadataRoute } from 'next';
// import { getSiteOrigin } from './seo';

// export const dynamic = 'force-dynamic';

// export default function robots(): MetadataRoute.Robots {
//   const siteOrigin = getSiteOrigin();

//   return {
//     rules: { userAgent: '*', allow: '/' },
//     ...(siteOrigin ? { sitemap: `${siteOrigin}/sitemap.xml` } : {}),
//   };
// }

import type { MetadataRoute } from 'next';
import { getSiteOrigin } from './seo';

export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  const siteOrigin = getSiteOrigin();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
        ],
      },
    ],
    sitemap: siteOrigin
      ? `${siteOrigin}/sitemap.xml`
      : undefined,
  };
}

