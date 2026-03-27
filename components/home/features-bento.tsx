import { featureCards } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturesBento() {
  return (
    <section className="section-space container-padded">
      <Reveal>
        <SectionHeading
          eyebrow="Explora"
          title="Más que un salón, un destino de belleza"
          copy="Una experiencia completa donde el diseño personalizado, el cuidado profesional y la tienda conviven sin fricción."
        />
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-5 sm:grid-cols-2">
          {featureCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index < 3 ? ((index + 1) as 1 | 2 | 3) : 0}>
                <article className="premium-panel shine-border h-full rounded-[1.6rem] p-6 shadow-soft">
                  <div className="mb-4 inline-flex rounded-xl bg-black/5 p-2.5 text-rose">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-[var(--font-playfair)] text-2xl text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">{item.copy}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={2}>
          <article className="premium-panel shine-border relative flex h-full min-h-[25rem] flex-col justify-between overflow-hidden rounded-[1.8rem] p-7 shadow-float sm:p-9">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_25%,rgba(255,77,166,0.2),transparent_32%),radial-gradient(circle_at_82%_78%,rgba(212,160,23,0.26),transparent_42%)]" />
            <p className="relative z-10 w-fit rounded-full border border-black/10 bg-white/40 px-4 py-2 text-xs uppercase tracking-[0.19em] text-[var(--ink-soft)]">
              Momento en cabina
            </p>

            <div className="relative z-10 space-y-6">
              <div className="rounded-[1.2rem] border border-black/10 bg-[linear-gradient(165deg,#fff6f0,#f7e3d7)] p-5">
                <h3 className="font-[var(--font-playfair)] text-3xl leading-tight text-ink">
                  Más que un salón: una experiencia
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                  Servicios y productos en un solo lugar, pensado para clientas y profesionales.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.16em] text-[var(--ink-soft)]">
                <span className="rounded-xl border border-black/10 bg-white/45 px-3 py-3">Looks a medida</span>
                <span className="rounded-xl border border-black/10 bg-white/45 px-3 py-3">Cuidado spa</span>
                <span className="rounded-xl border border-black/10 bg-white/45 px-3 py-3">Productos pro</span>
                <span className="rounded-xl border border-black/10 bg-white/45 px-3 py-3">Herramientas</span>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
