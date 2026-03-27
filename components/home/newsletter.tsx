import { Reveal } from "@/components/ui/reveal";

export function Newsletter() {
  return (
    <section id="newsletter" className="section-space container-padded">
      <Reveal>
        <div className="premium-panel shine-border rounded-[2rem] px-6 py-10 shadow-soft sm:px-10 lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-soft)]">Novedades</p>
            <h2 className="mt-4 font-[var(--font-playfair)] text-4xl leading-tight text-ink sm:text-5xl">Tendencias y ofertas</h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
              Únete para recibir inspiración de uñas y descuentos exclusivos.
            </p>
          </div>

          <form className="mt-9 w-full max-w-xl lg:mt-0" aria-label="Formulario newsletter">
            <label htmlFor="email" className="sr-only">
              Correo electrónico
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="email"
                type="email"
                required
                placeholder="Tu correo"
                className="h-12 flex-1 rounded-full border border-black/10 bg-white/80 px-5 text-sm text-ink outline-none ring-0 transition duration-300 placeholder:text-[var(--ink-soft)] focus:border-rose focus:shadow-[0_0_0_4px_var(--ring)]"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-ink px-8 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5"
              >
                Suscribirme
              </button>
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
