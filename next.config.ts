import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite la recarga de desarrollo desde la vista previa del entorno.
  allowedDevOrigins: ["*.e2b.app"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
