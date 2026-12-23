/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/sitemap.html", destination: "/sitemap", permanent: true }];
  },
};

export default nextConfig;
