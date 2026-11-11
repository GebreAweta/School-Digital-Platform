/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@edunexus/shared'],
  async rewrites() {
    return [
      {
        source: '/500',
        destination: '/server-error',
      },
    ];
  },
};

export default nextConfig;
