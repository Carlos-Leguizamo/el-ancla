import { MessageCircle, Users, type LucideProps } from "lucide-react";

/**
 * Iconos genéricos para los canales de contacto.
 * Si el propietario quiere los logotipos oficiales, se deben descargar de los
 * kits de marca de cada plataforma y respetar sus guías de uso.
 */
export function IconoWhatsApp(props: LucideProps) {
  return <MessageCircle aria-hidden="true" strokeWidth={2} {...props} />;
}

export function IconoFacebook(props: LucideProps) {
  return <Users aria-hidden="true" strokeWidth={2} {...props} />;
}
