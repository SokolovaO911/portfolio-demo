import type { NextConfig } from "next";

// /projects — список кейсів; /about і /contact — окремі сторінки; /contacts → /contact; /get-in-touch → блок з формою на головній.
const nextConfig: NextConfig = {
  // У режимі GitHub локальна адмінка переходить на 127.0.0.1.
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      { source: "/contacts", destination: "/contact", permanent: false },
      { source: "/get-in-touch", destination: "/#get-in-touch", permanent: true },
    ];
  },
};

export default nextConfig;
