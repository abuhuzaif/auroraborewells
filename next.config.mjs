/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // www.auroraborewells.in -> auroraborewells.in
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.auroraborewells.in' }],
        destination: 'https://auroraborewells.in/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: '/sw.js', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
    ];
  },
};

export default nextConfig;
