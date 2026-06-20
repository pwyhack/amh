import SiteHeader from "./components/site-header";
import HeroSection from "./components/hero-section";
import ServicesSection from "./components/services-section";
import AboutSection from "./components/about-section";
import ProcessSection from "./components/process-section";
import WorkSection from "./components/work-section";
import CtaSection from "./components/cta-section";
import SiteFooter from "./components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ProcessSection />
        <WorkSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
