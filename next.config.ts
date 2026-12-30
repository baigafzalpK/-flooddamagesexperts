import type { NextConfig } from "next";
import { redirects } from "./src/content/redirects";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // Noindex surfaces: meta tag + header belt-and-suspenders
        source: "/lp/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/thank-you/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/request-service/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/photos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Canonical host is the apex: www -> apex (308).
        source: "/:path*",
        has: [{ type: "host", value: "www.flooddamagesexperts.com" }],
        destination: "https://flooddamagesexperts.com/:path*",
        permanent: true,
      },
      {
        // http -> https on the apex (fires when the edge forwards the
        // original protocol; Cloudflare "Always Use HTTPS" is the belt
        // to this suspenders — see CHANGES.md).
        source: "/:path*",
        has: [
          { type: "host", value: "flooddamagesexperts.com" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
        destination: "https://flooddamagesexperts.com/:path*",
        permanent: true,
      },
      ...redirects,
    ];
  },
};

export default nextConfig;
