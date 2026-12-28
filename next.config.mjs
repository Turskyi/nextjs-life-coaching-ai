/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: 'play.google.com',
      },
      {
        hostname: 'img.clerk.com',
      },
      { hostname: 'lifecoach.turskyi.com' },
      { hostname: '*.public.blob.vercel-storage.com' },
    ],
  },
  async redirects() {
    return [
      // Subdomain uk.lifecoaching-ai.com redirects
      {
        source: '/',
        has: [{ type: 'host', value: 'uk.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/uk',
        permanent: true,
      },
      {
        source: '/what-is-life-coaching',
        has: [{ type: 'host', value: 'uk.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/uk/what-is-life-coaching',
        permanent: true,
      },
      {
        source: '/life-coaching-questions',
        has: [{ type: 'host', value: 'uk.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/uk/life-coaching-questions',
        permanent: true,
      },
      {
        source: '/ai-life-coach',
        has: [{ type: 'host', value: 'uk.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/uk/ai-life-coach',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'uk.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/uk',
        permanent: true,
      },

      // Subdomain en.lifecoaching-ai.com redirects
      {
        source: '/',
        has: [{ type: 'host', value: 'en.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/',
        permanent: true,
      },
      {
        source: '/what-is-life-coaching',
        has: [{ type: 'host', value: 'en.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/what-is-life-coaching',
        permanent: true,
      },
      {
        source: '/life-coaching-questions',
        has: [{ type: 'host', value: 'en.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/life-coaching-questions',
        permanent: true,
      },
      {
        source: '/ai-life-coach',
        has: [{ type: 'host', value: 'en.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/ai-life-coach',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'en.lifecoaching-ai.com' }],
        destination: 'https://lifecoaching-ai.com/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

