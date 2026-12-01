import type { NextConfig } from "next";

// Старі адреси ведуть на блоки головної сторінки.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contacts", destination: "/#contacts", permanent: true },
      { source: "/get-in-touch", destination: "/#get-in-touch", permanent: true },
    ];
  },
};

export default nextConfig;
