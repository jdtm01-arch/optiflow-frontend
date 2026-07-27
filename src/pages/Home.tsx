import Hero from "../components/hero/Hero";
import ProblemSection from "../components/sections/ProblemSection";
import ApproachSection from "../components/sections/ApproachSection";
import AutomationsSection from "../components/sections/AutomationsSection";
import ServicesSection from "../components/sections/ServicesSection";
import CasesSection from "../components/sections/CasesSection";
import AboutSection from "../components/sections/AboutSection";
import ContactSection from "../components/sections/ContactSection";

function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <ApproachSection />
      <AutomationsSection />
      <ServicesSection />
      <CasesSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}

export default Home;