import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Força o Next.js a carregar a URL pura, sem passar pelo processador interno
    unoptimized: true, 
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", 
      },
    ],
  },

  async rewrites() {
    return [
      {
        // Pega qualquer tentativa de carregar imagem do domínio novo
        source: "/wp-content/uploads/:path*",
        // E joga para o domínio da Hostinger que VOCÊ confirmou que abre a foto
        destination: "https://darkslategrey-eagle-485307.hostingersite.com/wp-content/uploads/:path*",
      },
    ];
  },
};

export default nextConfig;