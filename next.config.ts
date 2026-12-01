import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  redirects: () => [{ source: "/study-in-india", destination: "/domestic-study", permanent: true }],
};

export default nextConfig;
