import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-ai.jpg";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="AI-powered car detailing marketing" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
      </div>

      {/* Animated particles effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary rounded-full animate-pulse delay-100"></div>
        <div className="absolute bottom-1/3 left-1/2 w-1.5 h-1.5 bg-primary rounded-full animate-pulse delay-200"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 py-20 max-w-5xl mx-auto animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-heading font-bold uppercase mb-6 tracking-tight">
          Grow Your Car Detailing Business with{" "}
          <span className="bg-gradient-primary bg-clip-text text-transparent animate-shimmer bg-[length:200%_auto]">
            AI-Powered Marketing
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-foreground/90 max-w-3xl mx-auto leading-relaxed">
          We help detailing shops dominate local search, book repeat clients, and scale through automation — 
          so you can focus on what you do best: making cars shine.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button
            onClick={() => scrollToSection("form-section")}
            size="lg"
            className="px-10 py-7 text-lg font-semibold uppercase shadow-glow hover:shadow-intense transition-all group"
          >
            Apply to Work With Us
            <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </Button>
        </div>

        <p className="text-sm text-muted-foreground uppercase tracking-widest">
          Limited spots available — we only partner with serious detailers ready to scale
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}
