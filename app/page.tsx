import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturesBento } from "@/components/home/features-bento";
import { HeroSection } from "@/components/home/hero-section";
import { InstagramStrip } from "@/components/home/instagram-strip";
import { Newsletter } from "@/components/home/newsletter";
import { OfferShowcase } from "@/components/home/offer-showcase";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { TestimonialsMarquee } from "@/components/home/testimonials-marquee";
import { TrustBadges } from "@/components/home/trust-badges";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturesBento />
        <OfferShowcase />
        <TestimonialsMarquee />
        <CtaBanner />
        <Newsletter />
        <InstagramStrip />
      </main>
      <SiteFooter />
    </>
  );
}
