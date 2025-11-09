import { FileText, Calendar, Rocket } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Step 1 — Apply",
    description: "Fill out the short form above.",
  },
  {
    icon: Calendar,
    title: "Step 2 — Strategy Call",
    description: "We'll review your goals and audit your online presence.",
  },
  {
    icon: Rocket,
    title: "Step 3 — Launch & Scale",
    description: "Start attracting more high-ticket clients through AI-powered marketing.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-background/80">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase text-center mb-16">
          What Happens After You Apply?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative text-center"
            >
              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/20"></div>
              )}
              
              <div className="relative z-10 mb-6 inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-primary shadow-glow">
                <step.icon className="w-10 h-10 text-primary-foreground" />
              </div>
              
              <h3 className="text-xl font-heading font-bold mb-3 uppercase">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
