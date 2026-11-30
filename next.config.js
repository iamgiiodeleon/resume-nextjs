/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/resume-nextjs',
  assetPrefix: '/resume-nextjs/',
  images: { unoptimized: true },
  trailingSlash: true,
};

module.exports = nextConfig;
