import Link from "next/link";
import { LogoMark } from "@/components/brand/Logo";

export default function NoEncontrada() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-noche px-6 text-center text-white">
      <LogoMark size={88} />
      <h1 className="font-serif text-5xl font-medium">Esta página levó anclas</h1>
      <p className="max-w-md text-white/70">No encontramos lo que buscas, pero la cabaña sigue en su lugar.</p>
      <Link href="/" className="inline-flex h-[52px] items-center rounded-full bg-white px-7 font-bold text-noche">
        Volver al inicio
      </Link>
    </main>
  );
}
