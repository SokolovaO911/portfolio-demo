import type { NextConfig } from "next";

// /work — список кейсів (старий /projects перенаправлено); /about і /contact — окремі сторінки; /contacts → /contact; /get-in-touch → блок з формою на головній.
const nextConfig: NextConfig = {
  // У режимі GitHub локальна адмінка переходить на 127.0.0.1.
  allowedDevOrigins: ["127.0.0.1"],
  // Картинки превʼю чернеток беруться прямо з репозиторію.
  images: {
    remotePatterns: [new URL("https://raw.githubusercontent.com/SokolovaO911/portfolio-demo/**")],
  },
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
      { source: "/contacts", destination: "/contact", permanent: false },
      { source: "/get-in-touch", destination: "/#get-in-touch", permanent: true },
    ];
  },
};

export default nextConfig;
