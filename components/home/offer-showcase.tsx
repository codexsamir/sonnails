"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { offerItems, type OfferCategory } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const filters: Array<"Todas" | OfferCategory> = ["Todas", "Uñas", "Pedicura", "Tienda"];

export function OfferShowcase() {
  const [activeFilter, setActiveFilter] = useState<"Todas" | OfferCategory>("Todas");

  const visibleItems = useMemo(() => {
    const filtered =
      activeFilter === "Todas" ? offerItems : offerItems.filter((item) => item.category === activeFilter);

    return filtered.slice(0, 9);
  }, [activeFilter]);

  return (
    <section id="offer" className="section-space container-padded">
      <Reveal>
        <SectionHeading
          eyebrow="Servicios"
          title="Servicios y productos sin fricción"
          copy="Filtra por necesidad y decide rápido con tarjetas claras, visuales y directas."
        />
      </Reveal>

      <Reveal delay={1} className="mt-10 flex flex-wrap gap-3">
        {filters.map((filterName) => {
          const selected = activeFilter === filterName;

          return (
            <button
              key={filterName}
              type="button"
              onClick={() => setActiveFilter(filterName)}
              className={[
                "rounded-full px-5 py-2.5 text-sm transition duration-300",
                selected
                  ? "bg-ink text-white shadow-soft"
                  : "border border-black/10 bg-white/55 text-[var(--ink-soft)] hover:border-black/20 hover:text-ink"
              ].join(" ")}
            >
              {filterName}
            </button>
          );
        })}
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visibleItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal key={item.name} delay={index % 3 === 0 ? 1 : index % 3 === 1 ? 2 : 3}>
              <article className="premium-panel shine-border group h-full rounded-[1.6rem] p-6 shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-float">
                <div className="mb-6 flex items-start justify-between">
                  <div className="rounded-xl bg-black/5 p-2.5 text-rose transition duration-300 group-hover:scale-105">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  {item.badge ? (
                    <span className="rounded-full border border-black/10 bg-white/55 px-3 py-1 text-[0.66rem] uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                      {item.badge}
                    </span>
                  ) : null}
                </div>

                <p className="text-[0.7rem] uppercase tracking-[0.16em] text-[var(--ink-soft)]">{item.category}</p>
                <h3 className="mt-2 font-[var(--font-playfair)] text-2xl leading-tight text-ink">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">{item.description}</p>

                <div className="mt-6 flex items-center justify-between">
                  <p className="text-lg font-medium text-ink">{item.price}</p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-full border border-black/10 px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--ink-soft)] transition duration-300 hover:border-black/20 hover:text-ink"
                  >
                    {item.type === "service" ? "Reservar" : "Añadir"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={2} className="mt-10 text-center">
        <Link
          href="/shop-services"
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/65 px-6 py-3 text-sm text-ink transition duration-300 hover:-translate-y-0.5 hover:border-black/25"
        >
          Ver tienda y servicios
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}
