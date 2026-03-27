import type { LucideIcon } from "lucide-react";
import {
  Brush,
  Gem,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  WandSparkles,
  Droplets,
  Wrench,
  CircleDot
} from "lucide-react";

export type BadgeItem = {
  title: string;
  copy: string;
  icon: LucideIcon;
};

export type FeatureItem = {
  title: string;
  copy: string;
  icon: LucideIcon;
};

export type OfferCategory = "Uñas" | "Pedicura" | "Tienda";

export type OfferItem = {
  name: string;
  description: string;
  price: string;
  category: OfferCategory;
  badge?: string;
  icon: LucideIcon;
  type: "service" | "product";
  popularity: number;
  isNew?: boolean;
};

export type Testimonial = {
  name: string;
  city: string;
  quote: string;
  service: string;
};

export const navItems = [
  { label: "Servicios", href: "/#offer" },
  { label: "Tienda", href: "/shop-services" },
  { label: "Reseñas", href: "/#testimonials" },
  { label: "Contacto", href: "/#footer" }
];

export const trustBadges: BadgeItem[] = [
  {
    title: "Artistas expertas",
    copy: "Precisión y creatividad en cada diseño.",
    icon: Brush
  },
  {
    title: "Salón muy valorado",
    copy: "Confianza de clientas satisfechas.",
    icon: ShieldCheck
  },
  {
    title: "Tienda profesional",
    copy: "Todo lo necesario para el cuidado de uñas.",
    icon: ShoppingBag
  },
  {
    title: "Diseños personalizados",
    copy: "Estilos únicos adaptados a ti.",
    icon: Sparkles
  }
];

export const featureCards: FeatureItem[] = [
  {
    title: "Arte de uñas creativo",
    copy: "Desde estilos minimalistas hasta looks impactantes.",
    icon: WandSparkles
  },
  {
    title: "Resultados duraderos",
    copy: "Materiales de alta calidad para brillo y resistencia.",
    icon: Gem
  },
  {
    title: "Especialistas en belleza",
    copy: "Profesionales con atención extrema al detalle.",
    icon: ShieldCheck
  },
  {
    title: "Tienda para profesionales",
    copy: "Productos de nivel técnico para manicuristas.",
    icon: Store
  }
];

export const offerItems: OfferItem[] = [
  {
    name: "Uñas acrílicas",
    description: "Set completo esculpido",
    price: "€45-70",
    category: "Uñas",
    badge: "Popular",
    icon: Gem,
    type: "service",
    popularity: 97
  },
  {
    name: "Uñas de gel",
    description: "Acabado duradero en gel",
    price: "€35-55",
    category: "Uñas",
    icon: Droplets,
    type: "service",
    popularity: 92
  },
  {
    name: "Manicura semipermanente",
    description: "Esmaltado de larga duración",
    price: "€25-35",
    category: "Uñas",
    badge: "Más vendido",
    icon: Sparkles,
    type: "service",
    popularity: 99
  },
  {
    name: "Diseño de nail art",
    description: "Diseños creativos personalizados",
    price: "€5-25",
    category: "Uñas",
    badge: "Creativo",
    icon: Brush,
    type: "service",
    popularity: 94
  },
  {
    name: "Relleno de uñas",
    description: "Mantenimiento del set",
    price: "€30-50",
    category: "Uñas",
    icon: Wrench,
    type: "service",
    popularity: 84
  },
  {
    name: "Pedicura spa",
    description: "Tratamiento relajante de pies",
    price: "€35-50",
    category: "Pedicura",
    badge: "Relax",
    icon: Droplets,
    type: "service",
    popularity: 90
  },
  {
    name: "Reparación de uñas",
    description: "Arreglo de uñas rotas",
    price: "€5-10",
    category: "Uñas",
    icon: CircleDot,
    type: "service",
    popularity: 81
  },
  {
    name: "Kit profesional",
    description: "Kit inicial para técnicas",
    price: "€-",
    category: "Tienda",
    badge: "Tendencia",
    icon: ShoppingBag,
    type: "product",
    popularity: 95,
    isNew: true
  },
  {
    name: "Esmalte gel",
    description: "Esmalte profesional",
    price: "€-",
    category: "Tienda",
    icon: Droplets,
    type: "product",
    popularity: 88
  },
  {
    name: "Herramientas de uñas",
    description: "Limas, pinceles y accesorios",
    price: "€-",
    category: "Tienda",
    badge: "Esencial",
    icon: Wrench,
    type: "product",
    popularity: 91
  },
  {
    name: "Decoraciones de uñas",
    description: "Rinestones, stickers y más",
    price: "€-",
    category: "Tienda",
    badge: "Divertido",
    icon: Sparkles,
    type: "product",
    popularity: 89,
    isNew: true
  }
];

export const testimonialItems: Testimonial[] = [
  {
    name: "Laura",
    city: "Igualada",
    quote: "Uñas increíbles, justo como quería.",
    service: "Uñas acrílicas"
  },
  {
    name: "Marta",
    city: "Barcelona",
    quote: "Muy profesionales y creativas.",
    service: "Arte de uñas"
  },
  {
    name: "Claudia",
    city: "Igualada",
    quote: "Duración perfecta, me encantan.",
    service: "Uñas de gel"
  },
  {
    name: "Sara",
    city: "Manresa",
    quote: "Gran variedad de productos.",
    service: "Compra en tienda"
  },
  {
    name: "Ana",
    city: "Igualada",
    quote: "Siempre salgo encantada.",
    service: "Manicura"
  },
  {
    name: "Lucia",
    city: "Barcelona",
    quote: "Diseños únicos y muy bonitos.",
    service: "Arte de uñas"
  },
  {
    name: "Paula",
    city: "Igualada",
    quote: "Atención excelente.",
    service: "Pedicura"
  },
  {
    name: "Elena",
    city: "Tarragona",
    quote: "Productos de muy buena calidad.",
    service: "Tienda"
  },
  {
    name: "Andrea",
    city: "Igualada",
    quote: "Las mejores uñas que he tenido.",
    service: "Uñas acrílicas"
  }
];

export const instagramHighlights = [
  "Set almendrado glossy con acabado cromado",
  "Detrás de cámaras: nail art de precisión",
  "Novedades para profesionales",
  "Color tendencia del mes"
];
