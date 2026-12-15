import { Animaciones } from "@/components/landing/Animaciones";
import { Footer, LlegarTarifas, ResenasYCta, WhatsAppFab } from "@/components/landing/Cierre";
import { Cotizador } from "@/components/landing/Cotizador";
import { Espacios, Experiencias } from "@/components/landing/Espacios";
import { Galeria } from "@/components/landing/Galeria";
import { BookingBar, Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { MenuMovil, Visor } from "@/components/landing/Overlays";
import { Cinta, LaCabana, Loader, Pilares } from "@/components/landing/Secciones";
import { Shell } from "@/components/landing/Shell";

export default function Inicio() {
  return (
    <>
      <Loader />
      <Shell>
        <Navbar />
        <main>
          <Hero />
          <BookingBar />
          <Pilares />
          <Cinta />
          <LaCabana />
          <Espacios />
          <Experiencias />
          <Galeria />
          <LlegarTarifas />
          <ResenasYCta />
        </main>
        <Footer />
      </Shell>
      <WhatsAppFab />
      <MenuMovil />
      <Visor />
      <Cotizador />
      <Animaciones />
    </>
  );
}
