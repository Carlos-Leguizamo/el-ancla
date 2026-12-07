import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Pie } from "./Pie";

/** Contenedor del panel principal con márgenes consistentes y pie de página. */
export function Pagina({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("@container mx-auto w-full max-w-[1120px] px-5 pt-4 sm:px-8 lg:px-10 lg:pt-8", className)}>
      {children}
      <Pie />
    </div>
  );
}
