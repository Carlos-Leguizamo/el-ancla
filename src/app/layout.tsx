import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { AppShell } from "@/components/shell/AppShell";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.nombre} · Yaguará, Huila`, template: `%s · ${SITE.nombre}` },
  description: SITE.descripcion,
  applicationName: SITE.nombre,
  keywords: ["cabaña", "Yaguará", "Huila", "represa", "alquiler", "piscina", "pet friendly", "finca"],
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: SITE.nombre,
    title: SITE.nombre,
    description: SITE.descripcion,
    images: [{ url: "/images/piscina-casa-lg.webp", width: 1280, height: 960, alt: "Piscina de Cabaña El Ancla" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ece7e0" },
    { media: "(prefers-color-scheme: dark)", color: "#2a2723" },
  ],
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <BookingProvider>
            <AppShell>{children}</AppShell>
          </BookingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
