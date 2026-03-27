import Link from "next/link";
import { Facebook, Instagram, Music2 } from "lucide-react";

const footerColumns = [
  {
    title: "Tienda / Servicios",
    links: ["Uñas", "Pedicura", "Arte de uñas", "Productos"]
  },
  {
    title: "Nosotras",
    links: ["Nuestro salón", "Reseñas", "Galería"]
  },
  {
    title: "Soporte",
    links: ["Reservar cita", "Contacto", "Preguntas frecuentes"]
  }
];

export function SiteFooter() {
  return (
    <footer id="footer" className="container-padded pb-10 pt-14 sm:pt-20">
      <div className="rounded-[2rem] bg-[#120d10] px-6 py-10 text-white sm:px-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/65">SONNAILSSHOP</p>
            <h2 className="mt-4 font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">
              Estilo, creatividad y belleza en cada detalle.
            </h2>
            <div className="mt-8 flex items-center gap-3 text-white/75">
              <Link href="https://instagram.com" className="rounded-full border border-white/20 p-2.5 transition hover:border-white/40 hover:text-white">
                <Instagram className="h-4 w-4" />
              </Link>
              <Link href="https://facebook.com" className="rounded-full border border-white/20 p-2.5 transition hover:border-white/40 hover:text-white">
                <Facebook className="h-4 w-4" />
              </Link>
              <Link href="https://tiktok.com" className="rounded-full border border-white/20 p-2.5 transition hover:border-white/40 hover:text-white">
                <Music2 className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <p className="text-xs uppercase tracking-[0.16em] text-white/55">{column.title}</p>
                <ul className="mt-3 space-y-2.5 text-sm text-white/80">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="#" className="transition hover:text-white">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
