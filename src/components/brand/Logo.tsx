import { cn } from "@/lib/cn";

/**
 * Logotipo "techo y ancla" (opción A aprobada).
 * El techo de la cabaña corona el ancla y una línea de agua la asienta en la represa.
 */
export function LogoMark({
  size = 40,
  trazo = "#ffffff",
  agua = "#8fc1d4",
  grosor = 2.6,
  simple = false,
  className,
}: {
  size?: number;
  trazo?: string;
  agua?: string;
  grosor?: number;
  /** Versión para 32 px o menos: sin cepo ni ola. */
  simple?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={trazo}
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M9 29L32 11l23 18" />
      {!simple && <circle cx="32" cy="22" r="3.4" />}
      <path d={simple ? "M32 22V51" : "M32 25.4V51"} />
      {!simple && <path d="M25.5 31.5h13" />}
      <path d="M17 40.5c1.6 8 7.6 12.5 15 12.5s13.4-4.5 15-12.5" />
      {!simple && <path d="M14 59c3-2.4 6-2.4 9 0s6 2.4 9 0 6-2.4 9 0 6 2.4 9 0" stroke={agua} />}
    </svg>
  );
}

/** Composición horizontal: símbolo + "El Ancla" + "CABAÑA · YAGUARÁ". */
export function LogoHorizontal({
  tono = "claro",
  tamano = "md",
  className,
}: {
  /** "claro" = sobre fondo oscuro; "oscuro" = sobre fondo claro. */
  tono?: "claro" | "oscuro";
  tamano?: "md" | "lg";
  className?: string;
}) {
  const claro = tono === "claro";
  return (
    <span className={cn("flex items-center gap-3", claro ? "text-white" : "text-noche", className)}>
      <LogoMark
        size={tamano === "lg" ? 44 : 40}
        trazo={claro ? "#ffffff" : "#0e2533"}
        agua={claro ? "#8fc1d4" : "#1d4e66"}
      />
      <span className="flex flex-col leading-none">
        <span className={cn("font-serif font-semibold", tamano === "lg" ? "text-[32px]" : "text-[28px]")}>
          El Ancla
        </span>
        <span
          className={cn(
            "mt-[5px] font-semibold tracking-[0.38em]",
            tamano === "lg" ? "text-[10px]" : "text-[9px]",
            claro ? "text-agua" : "text-represa",
          )}
        >
          CABAÑA · YAGUARÁ
        </span>
      </span>
    </span>
  );
}
