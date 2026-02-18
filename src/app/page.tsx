import Hero from "@/components/sections/Hero";
import IntroSection from "@/components/sections/IntroSection";
import SpecialtiesSection from "@/components/sections/SpecialtiesSection";
import SupportSection from "@/components/sections/SupportSection";
import AboutSection from "@/components/sections/AboutSection";
import OfficeSection from "@/components/sections/OfficeSection";
import FAQSection from "@/components/sections/FAQSection";
import BackgroundSection from "@/components/sections/BackgroundSection";
import FinalCTASection from "@/components/sections/FinalCTASection";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <SpecialtiesSection />
      <SupportSection />
      <AboutSection />
      <OfficeSection />
      <FAQSection />
      <BackgroundSection />
      <FinalCTASection />
      <Contact />
    </>
  );
}
