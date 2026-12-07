import type { NextConfig } from "next";

/**
 * Sitio 100 % estático (sin backend por ahora).
 * - output: "export" genera la carpeta /out lista para GitHub Pages, Vercel o cualquier hosting estático.
 * - Las imágenes ya se optimizan a WebP con scripts/optimize-images.mjs, por eso no se usa el optimizador de Next.
 * - NEXT_PUBLIC_BASE_PATH permite publicar bajo un subdirectorio (p. ej. GitHub Pages: /cabana-el-ancla).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
