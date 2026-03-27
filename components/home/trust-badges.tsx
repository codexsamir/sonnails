import { trustBadges } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";

export function TrustBadges() {
  return (
    <section className="container-padded py-7 sm:py-9">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {trustBadges.map((item, index) => {
          const Icon = item.icon;

          return (
            <Reveal
              key={item.title}
              delay={index < 3 ? ((index + 1) as 1 | 2 | 3) : 0}
              className="premium-panel shine-border rounded-[1.3rem] px-4 py-4 shadow-soft"
            >
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/5 text-rose">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-medium leading-snug text-ink">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-soft)]">{item.copy}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
