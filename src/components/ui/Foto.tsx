import type { ComponentProps } from "react";
import { IMAGENES, type ImagenId } from "@/content/imagenes.generated";
import { asset, cn } from "@/lib/cn";

/**
 * Imagen responsive optimizada (WebP 640/1600 px) con placeholder difuminado.
 * Se usa <img> nativo porque el sitio es una exportación estática y las
 * variantes ya se generan en build con scripts/optimize-images.mjs.
 */
export function Foto({
  id,
  alt,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  prioridad,
  className,
  ...resto
}: {
  id: ImagenId;
  alt: string;
  sizes?: string;
  prioridad?: boolean;
  className?: string;
} & Omit<ComponentProps<"img">, "src" | "srcSet" | "alt" | "width" | "height">) {
  const img = IMAGENES[id];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/images/${id}-lg.webp`)}
      srcSet={`${asset(`/images/${id}-sm.webp`)} 640w, ${asset(`/images/${id}-lg.webp`)} 1600w`}
      sizes={sizes}
      width={img.width}
      height={img.height}
      alt={alt}
      loading={prioridad ? "eager" : "lazy"}
      fetchPriority={prioridad ? "high" : undefined}
      decoding="async"
      style={{ backgroundImage: `url(${img.blur})`, backgroundSize: "cover" }}
      className={cn("h-full w-full object-cover", className)}
      {...resto}
    />
  );
}
