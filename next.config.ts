import type { NextConfig } from "next";

const bookingOrigin = process.env.OPENQ_BOOKING_ORIGIN?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    if (!bookingOrigin) {
      return [];
    }

    return {
      beforeFiles: [
        {
          source: "/_expo/:path*",
          destination: `${bookingOrigin}/_expo/:path*`,
        },
        {
          source: "/assets/:path*",
          destination: `${bookingOrigin}/assets/:path*`,
        },
      ],
      afterFiles: [
        {
          source: "/:slug",
          destination: `${bookingOrigin}/:slug`,
        },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
