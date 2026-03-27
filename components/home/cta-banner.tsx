import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const values = ["Diseños personalizados", "Productos profesionales", "Equipo de confianza"];

export function CtaBanner() {
  return (
    <section className="container-padded py-8 sm:py-12">
      <Reveal>
        <div className="shine-border premium-panel rounded-[2rem] bg-[linear-gradient(135deg,#fff8f2,#f9ecdf_55%,#f3e3d3)] px-6 py-9 text-ink shadow-float sm:px-10 sm:py-12 lg:flex lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-soft)]">Reserva</p>
            <h2 className="mt-4 font-[var(--font-playfair)] text-4xl leading-tight sm:text-5xl">¿Lista para tu próximo look?</h2>
            <div className="mt-7 flex flex-wrap gap-3">
              {values.map((value) => (
                <span
                  key={value}
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/55 px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--ink-soft)]"
                >
                  <Check className="h-3.5 w-3.5 text-gold" />
                  {value}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            <Link
              href="/#offer"
              className="inline-flex rounded-full bg-white px-7 py-3 text-sm font-medium text-ink transition duration-300 hover:-translate-y-0.5"
            >
              Reservar ahora
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
