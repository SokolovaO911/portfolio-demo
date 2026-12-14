import type { NextConfig } from "next";

// /projects — список кейсів; /about і /contact — окремі сторінки; /contacts → /contact; /get-in-touch → блок з формою на головній.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/contacts", destination: "/contact", permanent: false },
      { source: "/get-in-touch", destination: "/#get-in-touch", permanent: true },
    ];
  },
};

export default nextConfig;
