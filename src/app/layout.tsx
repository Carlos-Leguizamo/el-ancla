import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { LandingProvider } from "@/components/landing/LandingProvider";
import { SITE } from "@/content/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.nombre} · Cabaña a orillas de la represa de Yaguará, Huila`,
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
  themeColor: "#0e2533",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO">
      <body>
        <BookingProvider>
          <LandingProvider>{children}</LandingProvider>
        </BookingProvider>
      </body>
    </html>
  );
}
