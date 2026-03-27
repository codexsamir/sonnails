"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { offerItems } from "@/data/site-content";

const categoryFilters = ["Todas", "Uñas", "Pedicura", "Arte de uñas", "Productos", "Esmaltes", "Herramientas", "Accesorios"];

type SortMode = "price" | "popularity" | "new";

function getPriceValue(price: string): number {
  if (price === "€-") {
    return 999;
  }

  const numeric = Number(price.replace("€", "").split("-")[0]);
  return Number.isNaN(numeric) ? 999 : numeric;
}

export function ShopCatalogue() {
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [sortMode, setSortMode] = useState<SortMode>("popularity");
  const [priceRange, setPriceRange] = useState(80);

  const filtered = useMemo(() => {
    const results = offerItems.filter((item) => {
      const name = item.name.toLowerCase();
      const categoryMatch =
        activeCategory === "Todas" ||
        item.category === activeCategory ||
        (activeCategory === "Arte de uñas" && (name.includes("art") || name.includes("diseño"))) ||
        (activeCategory === "Productos" && item.type === "product") ||
        (activeCategory === "Esmaltes" && (name.includes("gel") || name.includes("esmalte"))) ||
        (activeCategory === "Herramientas" && name.includes("herramientas")) ||
        (activeCategory === "Accesorios" && (name.includes("decoraciones") || name.includes("accesorios")));

      const withinRange = getPriceValue(item.price) <= priceRange;
      return categoryMatch && withinRange;
    });

    const sorted = [...results];

    sorted.sort((a, b) => {
      if (sortMode === "price") {
        return getPriceValue(a.price) - getPriceValue(b.price);
      }

      if (sortMode === "new") {
        return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      }

      return b.popularity - a.popularity;
    });

    return sorted.slice(0, 9);
  }, [activeCategory, sortMode, priceRange]);

  return (
    <section className="section-space container-padded">
      <div className="grid gap-6 lg:grid-cols-[0.28fr_0.72fr]">
        <aside className="premium-panel shine-border h-fit rounded-[1.6rem] p-6 shadow-soft">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.17em] text-[var(--ink-soft)]">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filtros
          </p>

          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.15em] text-[var(--ink-soft)]">Categoría</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {categoryFilters.map((filterName) => (
                <button
                  key={filterName}
                  type="button"
                  onClick={() => setActiveCategory(filterName)}
                  className={[
                    "rounded-full px-3.5 py-2 text-xs transition",
                    activeCategory === filterName
                      ? "bg-ink text-white"
                      : "border border-black/10 bg-white/65 text-[var(--ink-soft)] hover:border-black/20 hover:text-ink"
                  ].join(" ")}
                >
                  {filterName}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <p className="text-xs uppercase tracking-[0.15em] text-[var(--ink-soft)]">Rango de precio</p>
            <input
              type="range"
              min={10}
              max={100}
              value={priceRange}
              onChange={(event) => setPriceRange(Number(event.target.value))}
              className="mt-4 w-full accent-rose"
              aria-label="Rango de precio"
            />
            <p className="mt-2 text-sm text-[var(--ink-soft)]">Hasta €{priceRange}</p>
          </div>

          <div className="mt-7">
            <p className="text-xs uppercase tracking-[0.15em] text-[var(--ink-soft)]">Ordenar por</p>
            <div className="mt-3 space-y-2 text-sm text-[var(--ink-soft)]">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="sort"
                  checked={sortMode === "price"}
                  onChange={() => setSortMode("price")}
                  className="accent-rose"
                />
                Precio
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="sort"
                  checked={sortMode === "popularity"}
                  onChange={() => setSortMode("popularity")}
                  className="accent-rose"
                />
                Popularidad
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="sort"
                  checked={sortMode === "new"}
                  onChange={() => setSortMode("new")}
                  className="accent-rose"
                />
                Novedades
              </label>
            </div>
          </div>
        </aside>

        <div className="space-y-4">
          <header className="premium-panel shine-border rounded-[1.6rem] p-6 shadow-soft">
            <h2 className="font-[var(--font-playfair)] text-3xl leading-tight text-ink sm:text-4xl">Reserva servicios o compra esenciales</h2>
            <p className="mt-3 max-w-2xl text-[var(--ink-soft)]">
              Flujo dual: reserva de servicios y compra de productos en un único recorrido.
            </p>
          </header>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => (
              <article key={item.name} className="premium-panel shine-border rounded-[1.5rem] p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-float">
                <p className="text-[0.7rem] uppercase tracking-[0.15em] text-[var(--ink-soft)]">{item.category}</p>
                <h3 className="mt-2 font-[var(--font-playfair)] text-2xl leading-tight text-ink">{item.name}</h3>
                <p className="mt-2 text-sm text-[var(--ink-soft)]">{item.description}</p>
                <p className="mt-5 text-lg font-medium text-ink">{item.price}</p>
                <div className="mt-5 flex gap-2">
                  <button
                    type="button"
                    className="flex-1 rounded-full bg-ink px-4 py-2 text-xs uppercase tracking-[0.1em] text-white transition hover:bg-black"
                  >
                    {item.type === "service" ? "Reservar" : "Añadir al carrito"}
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-black/10 px-4 py-2 text-xs uppercase tracking-[0.1em] text-[var(--ink-soft)] transition hover:border-black/20 hover:text-ink"
                  >
                    Ver
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="premium-panel shine-border rounded-[1.6rem] p-6 shadow-soft sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--ink-soft)]">Pago + seguimiento</p>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">Listo para integrar pasarela de pago, reservas y seguimiento de pedidos.</p>
            </div>
            <Link
              href="/"
              className="mt-4 inline-flex rounded-full border border-black/10 px-5 py-2.5 text-sm text-ink transition hover:border-black/20 sm:mt-0"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
