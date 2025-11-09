import HeroSection from "@/components/HeroSection";
import HowWeHelpSection from "@/components/HowWeHelpSection";
import ProofSection from "@/components/ProofSection";
import AgencyApplicationForm from "@/components/AgencyApplicationForm";
import ProcessSection from "@/components/ProcessSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <HowWeHelpSection />
      <ProofSection />
      
      <section id="form-section" className="py-24 px-4 bg-gradient-to-b from-background to-background/80">
        <AgencyApplicationForm />
      </section>
      
      <ProcessSection />
      <Footer />
    </div>
  );
};

export default Index;
