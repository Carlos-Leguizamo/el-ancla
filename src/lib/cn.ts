/** Une clases condicionales sin dependencias externas. */
export function cn(...clases: (string | false | null | undefined)[]): string {
  return clases.filter(Boolean).join(" ");
}

/** Prefija rutas de /public con el basePath configurado (GitHub Pages). */
export function asset(ruta: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${ruta}`;
}
