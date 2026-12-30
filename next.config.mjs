/** @type {import('next').NextConfig} */
const nextConfig = {
  // scripts/build.mjs builds into its own folder, then swaps it in.
  distDir: process.env.NEXT_DIST || ".next",
  async redirects() {
    return [
      { source: "/sitemap.html", destination: "/sitemap", permanent: true },
      { source: "/seller-packages", destination: "/packages", permanent: true },
      { source: "/packages/channel-partners", destination: "/packages", permanent: true },
      { source: "/for-dealers-builders", destination: "/post-property", permanent: true },
    ];
  },
};

export default nextConfig;
