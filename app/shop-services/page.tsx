import type { Metadata } from "next";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { ShopCatalogue } from "@/components/shop/shop-catalogue";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Tienda y Servicios | SON-NAILS Igualada",
  description:
    "Explora servicios de uñas y productos profesionales con filtros por categoría, ordenación y flujo de reserva/compra."
};

export default function ShopServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="container-padded pt-14 sm:pt-20">
          <Reveal>
            <div className="premium-panel shine-border rounded-[2rem] px-6 py-10 shadow-float sm:px-10">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--ink-soft)]">Tienda y servicios</p>
              <h1 className="mt-4 max-w-3xl font-[var(--font-playfair)] text-4xl leading-tight text-ink sm:text-5xl lg:text-6xl">
                Reserva tratamientos y compra productos profesionales
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
                Experiencia híbrida para clientas y profesionales: reserva inmediata y compra en un mismo flujo.
              </p>
            </div>
          </Reveal>
        </section>

        <ShopCatalogue />
      </main>
      <SiteFooter />
    </>
  );
}
