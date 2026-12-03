import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  redirects: () => [
    {
      source: "/free-consultation",
      destination: "/contact-us#book",
      permanent: true,
    },
    { source: "/about", destination: "/about-us", permanent: true },
    {
      source: "/study-abroad",
      destination: "/international-admissions",
      permanent: true,
    },
    {
      source: "/study-in-india",
      destination: "/domestic-admissions",
      permanent: true,
    },
    {
      source: "/domestic-study",
      destination: "/domestic-admissions",
      permanent: true,
    },
    {
      source: "/work-abroad",
      destination: "/work-and-earn-abroad",
      permanent: true,
    },
    {
      source: "/digital-marketing",
      destination: "/digital-marketing-solutions",
      permanent: true,
    },
    { source: "/privacy", destination: "/privacy-policy", permanent: true },
  ],
};

export default nextConfig;
