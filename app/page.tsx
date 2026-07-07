import { BeforeAfterSection } from "@/components/landing/before-after-section";
import { CtaBannerSection } from "@/components/landing/cta-banner-section";
import { DirectionsSection } from "@/components/landing/directions-section";
import { HeroSection } from "@/components/landing/hero-section";
import { LandingInteractions } from "@/components/landing/landing-interactions";
import { MobileStickyCallButton } from "@/components/landing/mobile-sticky-call-button";
import { ServiceSection } from "@/components/landing/service-section";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ServiceSection />
        <BeforeAfterSection />
        <CtaBannerSection />
        <DirectionsSection />
        <SiteFooter />
      </main>
      <MobileStickyCallButton />
      <LandingInteractions />
    </>
  );
}
