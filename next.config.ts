import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  // Las muestras de diseño son HTML propio en public/disenos.
  async rewrites() {
    return [{ source: "/disenos/:rubro", destination: "/disenos/:rubro/index.html" }];
  },
};

export default nextConfig;
