import type { NextConfig } from "next";

// /projects і /get-in-touch ведуть на блоки головної; /about і /contact — окремі сторінки; /contacts → /contact.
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
