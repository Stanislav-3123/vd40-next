/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // TODO: remove
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

module.exports = nextConfig;
