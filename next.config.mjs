/** @type {import('next').NextConfig} */
const nextConfig = {
  // scripts/build.mjs builds into its own folder, then swaps it in.
  distDir: process.env.NEXT_DIST || ".next",
  async redirects() {
    return [{ source: "/sitemap.html", destination: "/sitemap", permanent: true }];
  },
};

export default nextConfig;
