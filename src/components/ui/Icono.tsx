import {
  BedDouble,
  Calendar,
  Fish,
  Flame,
  Footprints,
  Handshake,
  HeartHandshake,
  Home,
  House,
  Leaf,
  Lock,
  MapPin,
  PawPrint,
  ShieldCheck,
  Smile,
  Sofa,
  Tag,
  Trees,
  Utensils,
  Waves,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

const ICONOS = {
  "bed-double": BedDouble,
  calendar: Calendar,
  fish: Fish,
  flame: Flame,
  footprints: Footprints,
  handshake: Handshake,
  "heart-handshake": HeartHandshake,
  home: Home,
  house: House,
  leaf: Leaf,
  lock: Lock,
  "map-pin": MapPin,
  "paw-print": PawPrint,
  "shield-check": ShieldCheck,
  smile: Smile,
  sofa: Sofa,
  tag: Tag,
  trees: Trees,
  utensils: Utensils,
  waves: Waves,
} satisfies Record<string, LucideIcon>;

export type NombreIcono = keyof typeof ICONOS;

export function Icono({ nombre, ...props }: { nombre: NombreIcono } & LucideProps) {
  const Componente = ICONOS[nombre];
  return <Componente aria-hidden="true" strokeWidth={1.75} {...props} />;
}
