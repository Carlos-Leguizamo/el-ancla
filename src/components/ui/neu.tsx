import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Primitivas neumórficas                                              */
/* ------------------------------------------------------------------ */

type Variante = "raised" | "accent" | "ghost";

const base =
  "focus-ring neu-press inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight select-none disabled:pointer-events-none disabled:opacity-45";

const variantes: Record<Variante, string> = {
  raised: "neu-raised-sm text-ink hover:text-lake",
  accent:
    "bg-lake text-white shadow-[6px_6px_14px_var(--shadow-dark),-6px_-6px_14px_var(--shadow-light),inset_1px_1px_0_rgb(255_255_255/0.25)] hover:bg-lake-strong dark:text-[#10232b]",
  ghost: "text-ink-soft hover:text-ink",
};

const tamanos = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
};

interface EstiloBoton {
  variante?: Variante;
  tamano?: keyof typeof tamanos;
}

export function NeuButton({
  variante = "raised",
  tamano = "md",
  className,
  ...props
}: EstiloBoton & ComponentProps<"button">) {
  return <button type="button" className={cn(base, variantes[variante], tamanos[tamano], className)} {...props} />;
}

export function NeuLink({
  variante = "raised",
  tamano = "md",
  className,
  externo,
  ...props
}: EstiloBoton & ComponentProps<typeof Link> & { externo?: boolean }) {
  const cls = cn(base, variantes[variante], tamanos[tamano], className);
  if (externo) {
    const { href, ...rest } = props;
    return (
      <a
        href={String(href)}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        {...(rest as ComponentProps<"a">)}
      />
    );
  }
  return <Link className={cls} {...props} />;
}

export function NeuIconButton({
  label,
  className,
  activo,
  ...props
}: { label: string; activo?: boolean } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "grid size-11 shrink-0 neu-press place-items-center rounded-full text-ink-soft focus-ring hover:text-lake disabled:opacity-40",
        activo ? "text-lake neu-pressed" : "neu-raised-sm",
        className,
      )}
      {...props}
    />
  );
}

export function NeuCard({
  as: Tag = "div",
  className,
  tallado,
  ...props
}: { as?: "div" | "section" | "article" | "aside"; tallado?: boolean } & Omit<ComponentProps<"div">, "ref">) {
  return <Tag className={cn("rounded-neu-xl", tallado ? "neu-inset" : "neu-raised", className)} {...props} />;
}

/** Círculo tallado para alojar un icono. */
export function IconoTallado({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl text-lake neu-inset-sm", className)}>
      {children}
    </span>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink-soft neu-raised-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Encabezado({
  eyebrow,
  titulo,
  texto,
  className,
  as: H = "h2",
}: {
  eyebrow?: string;
  titulo: string;
  texto?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <header className={cn("max-w-2xl", className)}>
      {eyebrow && <p className="mb-2 text-[13px] font-semibold tracking-[0.12em] text-clay uppercase">{eyebrow}</p>}
      <H
        className={cn(
          "font-bold text-ink",
          H === "h1" ? "text-[clamp(2rem,4vw,3rem)] leading-[1.05]" : "text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight",
        )}
      >
        {titulo}
      </H>
      {texto && <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{texto}</p>}
    </header>
  );
}
