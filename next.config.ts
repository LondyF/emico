import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "magento.emico.dev",
      },
    ],
  },
};

export default nextConfig;
