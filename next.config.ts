import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: false,
  partialPrefetching: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "edxuqilfcwrbivwntrns.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
    // Some local/sandbox DNS resolvers map this host to a private-range address.
    // The hostname is still restricted by remotePatterns.
    dangerouslyAllowLocalIP: true,
  },
  async redirects() {
    return [
      { source: "/vehicles", destination: "/rigs", permanent: true },
      { source: "/vehicles/:slug", destination: "/rigs/:slug", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
