"use client";

import { usePathname } from "next/navigation";
import { BookingPanel } from "./BookingPanel";

/** En /reservar el calendario grande vive en el panel principal; el lateral muestra solo el resumen. */
export function PanelSecundario() {
  const pathname = usePathname();
  return <BookingPanel conCalendario={!pathname.startsWith("/reservar")} />;
}
