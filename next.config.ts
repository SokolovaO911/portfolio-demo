import type { NextConfig } from "next";

// /projects і /get-in-touch ведуть на блоки головної; /about і /contacts — окремі сторінки.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/get-in-touch", destination: "/#get-in-touch", permanent: true },
    ];
  },
};

export default nextConfig;
