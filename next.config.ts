import type { NextConfig } from "next";

// /projects веде на блок головної; /about і /contact — окремі сторінки; /contacts → /contact; /get-in-touch → блок з формою на головній.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/contacts", destination: "/contact", permanent: false },
      { source: "/get-in-touch", destination: "/#get-in-touch", permanent: true },
    ];
  },
};

export default nextConfig;
