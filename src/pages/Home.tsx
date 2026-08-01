import Hero from "../components/hero/Hero";
import ProblemSection from "../components/sections/ProblemSection";
import ApproachSection from "../components/sections/ApproachSection";
import AutomationsSection from "../components/sections/AutomationsSection";
import ServicesSection from "../components/sections/ServicesSection";
import AboutSection from "../components/sections/AboutSection";

function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <ApproachSection />
      <AutomationsSection />
      <ServicesSection />
      <AboutSection />
    </>
  );
}

export default Home;