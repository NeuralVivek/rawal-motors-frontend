// import type { NextConfig } from 'next';

// const nextConfig: NextConfig = {
//   distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
//   outputFileTracingRoot: process.cwd(),
//   async redirects() {
//     return [
//       {
//         source: '/car-loan',
//         destination: '/contact',
//         permanent: true,
//       },
//       {
//         source: '/car-insurance',
//         destination: '/contact',
//         permanent: true,
//       },
//     ];
//   },
//   async rewrites() {
//     const backendUrl = (process.env.BACKEND_API_URL || 'http://localhost:5000').replace(/\/$/, '');
//     return [
//       {
//         source: '/uploads/:path*',
//         destination: `${backendUrl}/uploads/:path*`,
//       },
//     ];
//   },
// };

// export default nextConfig;




import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  outputFileTracingRoot: process.cwd(),

  async redirects() {
    return [
      // www to non-www canonical redirect
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.rawalmotors.com',
          },
        ],
        destination: 'https://rawalmotors.com/:path*',
        permanent: true,
      },
      {
        source: '/car-loan',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/car-insurance',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/scrap-purchase',
        destination: '/scrap-sell',
        permanent: true,
      },
      {
        source: '/car-scrap-buyers-in-delhi',
        destination: '/scrap-sell',
        permanent: true,
      },
    ];
  },

  async rewrites() {
    const backendUrl = (
      process.env.BACKEND_API_URL || 'http://localhost:5000'
    ).replace(/\/$/, '');

    return [
      {
        source: '/uploads/:path*',
        destination: `${backendUrl}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;

