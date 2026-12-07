/**
 * Optimiza las fotos del sitio legacy y las deja listas para el nuevo sitio.
 *
 * Uso: node scripts/optimize-images.mjs <ruta-al-repo-legacy>
 *
 * - Detecta duplicados por hash SHA-256 y conserva una sola copia.
 * - Corrige la orientación EXIF.
 * - Genera dos tamaños en WebP: "lg" (1600 px) y "sm" (640 px).
 * - Escribe src/content/imagenes.generated.ts con dimensiones reales.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const legacyRoot = process.argv[2];
if (!legacyRoot) {
  console.error("Uso: node scripts/optimize-images.mjs <ruta-al-repo-legacy>");
  process.exit(1);
}

/** Origen (relativo a legacy/img) → nombre final (kebab-case, sin ñ). */
const MAPA = {
  "img_cabaña/Primera.jpeg": "acceso-sendero",
  "img_cabaña/Segunda.jpeg": "jardin-casa",
  "img_cabaña/Tercera.jpeg": "piscina-casa",
  "img_cabaña/Cuarta.jpeg": "piscina-jardin",
  "img_cabaña/Quinta.jpeg": "vista-represa",
  "img_cabaña/Sexta.jpeg": "fachada",
  "img_cabaña/Sexta2.jpeg": "fachada-lateral",
  "img_cabaña/Septima.jpeg": "corredor-hamaca",
  "img_cabaña/Octava.jpeg": "kiosco-bbq",
  "img_cabaña/Novena.jpeg": "terraza-noche",
  "img_cabaña/Decima.jpeg": "sala-tv",
  "img_cabaña/Decima2.jpeg": "sala-principal",
  "img_cabaña/Decima3.jpeg": "sala-descanso",
  "img_cabaña/Once.jpeg": "corredor-comedor",
  "img_cabaña/Doce.jpeg": "comedor",
  "img_cabaña/Doce1.jpeg": "comedor-principal",
  "img_cabaña/Doce2.jpeg": "comedor-lateral",
  "img_cabaña/Trece.jpeg": "cocina",
  "img_cabaña/Trece2.jpeg": "cocina-barra",
  "img_cabaña/HabitacionEntradaprinc.jpeg": "habitacion-entrada",
  "img_cabaña/Habitacion1erpisodere.jpeg": "habitacion-1-piso-derecha",
  "img_cabaña/Habitacion1erpisoizqui.jpeg": "habitacion-1-piso-izquierda",
  "img_cabaña/Habitacion2dopiso.jpeg": "habitacion-2-piso",
  "img_cabaña/segundo-piso.jpg": "habitacion-2-piso-camarotes",
  "img_cabaña/segundo-piso-1.jpg": "habitacion-2-piso-sencilla",
  "img_cabaña/entrada2dopiso.jpeg": "duplicado-entrada-2-piso",
  "img-carrusel/img1.jpg": "duplicado-img1",
  "img-carrusel/img2.jpg": "camino-empedrado",
  "img-carrusel/img3.jpg": "duplicado-img3",
  "img-carrusel/img4.jpg": "represa-desde-arboles",
  "img-carrusel/img5.jpg": "duplicado-img5",
  "img-carrusel/img6.jpg": "duplicado-img6",
};

const SIZES = { lg: 1600, sm: 640 };
const outDir = path.resolve("public/images");
await mkdir(outDir, { recursive: true });

const vistos = new Map(); // hash → nombre
const resultado = {};
let duplicados = 0;

for (const [origen, nombre] of Object.entries(MAPA)) {
  const buffer = await readFile(path.join(legacyRoot, "img", origen));
  const hash = createHash("sha256").update(buffer).digest("hex");
  if (vistos.has(hash)) {
    duplicados++;
    console.log(`↺ duplicado: ${origen} = ${vistos.get(hash)}`);
    continue;
  }
  vistos.set(hash, nombre);

  const base = sharp(buffer).rotate();
  for (const [sufijo, ancho] of Object.entries(SIZES)) {
    await base
      .clone()
      .resize({ width: ancho, withoutEnlargement: true })
      .webp({ quality: sufijo === "lg" ? 78 : 72 })
      .toFile(path.join(outDir, `${nombre}-${sufijo}.webp`));
  }
  const meta = await sharp(path.join(outDir, `${nombre}-lg.webp`)).metadata();
  const blur = await base.clone().resize(16).webp({ quality: 40 }).toBuffer();
  resultado[nombre] = {
    width: meta.width,
    height: meta.height,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(`✓ ${nombre} (${meta.width}×${meta.height})`);
}

const ts = `// Archivo generado por scripts/optimize-images.mjs. No editar a mano.
export const IMAGENES = ${JSON.stringify(resultado, null, 2)} as const;

export type ImagenId = keyof typeof IMAGENES;
`;
await writeFile(path.resolve("src/content/imagenes.generated.ts"), ts);
console.log(`\n${Object.keys(resultado).length} imágenes, ${duplicados} duplicados omitidos.`);
