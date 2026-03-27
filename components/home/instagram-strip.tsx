import Link from "next/link";
import { Instagram } from "lucide-react";
import { instagramHighlights } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";

export function InstagramStrip() {
  return (
    <section className="container-padded py-10 sm:py-12">
      <Reveal>
        <div className="premium-panel shine-border rounded-[1.8rem] px-6 py-7 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.19em] text-[var(--ink-soft)]">Instagram</p>
              <h3 className="mt-2 font-[var(--font-playfair)] text-3xl text-ink">Últimas publicaciones del estudio</h3>
            </div>
            <Link
              href="https://instagram.com"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-2.5 text-sm text-ink transition duration-300 hover:-translate-y-0.5 hover:border-black/20"
            >
              <Instagram className="h-4 w-4" />
              Seguir
            </Link>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {instagramHighlights.map((item) => (
              <article
                key={item}
                className="rounded-[1.2rem] border border-black/10 bg-[linear-gradient(170deg,#fff,#f9efe5)] p-4 text-sm leading-relaxed text-[var(--ink-soft)]"
              >
                {item}
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
