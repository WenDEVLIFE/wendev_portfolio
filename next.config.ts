import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize production builds
  productionBrowserSourceMaps: false,

  // Compress responses
  compress: true,

  // Optimize images
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 100],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },

  // Enable React strict mode for better dev experience
  reactStrictMode: true,

  // Baseline security headers. A script-src CSP needs per-request nonces and is
  // intentionally out of scope; these directives are safe for the current app.
  async headers() {
    const securityHeaders = [
      // Prevent the site from being framed (clickjacking).
      { key: "X-Frame-Options", value: "DENY" },
      {
        key: "Content-Security-Policy",
        value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
      },
      // Isolate the browsing context from cross-origin documents.
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];

    return [{ source: "/:path*", headers: securityHeaders }];
  },

  // NOTE: firebase-admin is already in Next.js's default serverExternalPackages
  // list, so it does not need to be listed here.

  // Experimental optimizations
  experimental: {
    // Optimize package imports to reduce bundle size
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "react-hot-toast",
      "react-markdown",
    ],
  },
};

export default nextConfig;
