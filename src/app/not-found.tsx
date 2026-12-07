import { Anchor } from "lucide-react";
import { Pagina } from "@/components/shell/Pagina";
import { NeuCard, NeuLink } from "@/components/ui/neu";

export default function NoEncontrada() {
  return (
    <Pagina>
      <NeuCard className="mx-auto mt-10 max-w-lg p-10 text-center">
        <span className="mx-auto grid size-20 place-items-center rounded-full text-lake neu-inset">
          <Anchor className="size-9" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-3xl font-bold text-ink">Esta página levó anclas</h1>
        <p className="mt-3 text-ink-soft">No encontramos lo que buscas, pero la cabaña sigue en su lugar.</p>
        <NeuLink href="/" variante="accent" className="mt-6">
          Volver al inicio
        </NeuLink>
      </NeuCard>
    </Pagina>
  );
}
