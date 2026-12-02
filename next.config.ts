import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite la recarga de desarrollo desde la vista previa del entorno.
  allowedDevOrigins: ["*.e2b.app"],
};

export default nextConfig;
