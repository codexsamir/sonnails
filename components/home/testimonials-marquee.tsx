import { testimonialItems } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const loopedTestimonials = testimonialItems.concat(testimonialItems);

export function TestimonialsMarquee() {
  return (
    <section id="testimonials" className="section-space overflow-hidden">
      <div className="container-padded">
        <Reveal>
          <SectionHeading
            eyebrow="Confianza"
            title="Reseñas reales de clientas satisfechas"
            copy="Opiniones de clientas de Igualada y alrededores que vuelven por el resultado y el trato."
          />
        </Reveal>
      </div>

      <div className="marquee-wrap mt-12">
        <div className="marquee-track flex w-[200%] animate-marquee gap-5 px-5 sm:px-8 lg:px-12">
          {loopedTestimonials.map((item, index) => (
            <article
              key={item.name + item.city + index}
              className="premium-panel shine-border min-h-[14rem] w-[18rem] flex-none rounded-[1.6rem] p-6 shadow-soft sm:w-[22rem]"
            >
              <p className="text-sm leading-relaxed text-ink">"{item.quote}"</p>
              <p className="mt-6 font-medium text-ink">{item.name} - {item.city} ⭐⭐⭐⭐⭐</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--ink-soft)]">Servicio: {item.service}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
