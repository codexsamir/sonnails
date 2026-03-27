import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="container-padded relative overflow-hidden pb-14 pt-14 sm:pt-20">
      <div className="pointer-events-none absolute -top-20 right-8 h-44 w-44 animate-drift rounded-full bg-gradient-to-b from-rose/35 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute left-2 top-1/3 h-40 w-40 animate-drift rounded-full bg-gradient-to-b from-gold/30 to-transparent blur-3xl [animation-delay:1.4s]" />

      <div className="shine-border premium-panel relative grid gap-10 overflow-hidden rounded-[2.2rem] px-6 py-10 shadow-float sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-14 lg:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_83%_8%,rgba(255,77,166,0.25),transparent_42%),radial-gradient(circle_at_22%_78%,rgba(212,160,23,0.2),transparent_35%)]" />

        <Reveal className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-black/5 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-[var(--ink-soft)]">
            <Sparkles className="h-3.5 w-3.5 text-rose" />
            Estudio premium en Igualada
          </p>
          <h1 className="max-w-xl font-[var(--font-playfair)] text-4xl leading-[1.04] text-ink sm:text-5xl lg:text-6xl">
            <span className="text-glow">Uñas que te hacen destacar</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            Diseños premium, servicios de belleza y productos profesionales en Igualada.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#offer"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5"
            >
              Reserva tu cita
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/shop-services"
              className="rounded-full border border-black/15 px-7 py-3 text-sm font-medium text-ink transition duration-300 hover:border-black/30 hover:bg-black/5"
            >
              Ver tienda y servicios
            </Link>
          </div>
        </Reveal>

        <Reveal delay={2} className="relative z-10">
          <div className="rounded-[1.8rem] border border-white/35 bg-[linear-gradient(165deg,#180f12_4%,#2a1a1f_42%,#4c2d37_100%)] p-5 text-white shadow-soft">
            <div className="rounded-[1.4rem] border border-white/10 bg-[radial-gradient(circle_at_24%_18%,rgba(255,77,166,0.5),transparent_45%),radial-gradient(circle_at_75%_80%,rgba(212,160,23,0.38),transparent_40%),linear-gradient(170deg,#25171c,#120d10)] p-7">
              <p className="text-xs uppercase tracking-[0.22em] text-white/70">Firma del estudio</p>
              <p className="mt-4 font-[var(--font-playfair)] text-2xl leading-tight sm:text-3xl">
                Sets glossy esculpidos con diseño personalizado y máxima durabilidad.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 text-xs text-white/70">
                <span className="rounded-xl border border-white/15 bg-white/5 px-3 py-2">Expertas en acrílico</span>
                <span className="rounded-xl border border-white/15 bg-white/5 px-3 py-2">Acabado gel preciso</span>
                <span className="rounded-xl border border-white/15 bg-white/5 px-3 py-2">Ritual pedicura spa</span>
                <span className="rounded-xl border border-white/15 bg-white/5 px-3 py-2">Acceso profesional</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
