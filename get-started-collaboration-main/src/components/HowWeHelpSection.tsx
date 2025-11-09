import { Target, TrendingUp, Repeat } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Paid Ads that Convert",
    description: "Targeted Google & Meta campaigns built for local detailing markets.",
  },
  {
    icon: TrendingUp,
    title: "Local SEO Domination",
    description: "Rank #1 for \"car detailing near me\" — and stay there.",
  },
  {
    icon: Repeat,
    title: "Automated Client Retention",
    description: "Smart rebooking systems that bring customers back without lifting a finger.",
  },
];

export default function HowWeHelpSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-background/80">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase text-center mb-4">
          AI Systems That Drive
        </h2>
        <p className="text-2xl md:text-3xl text-center text-primary font-heading font-bold uppercase mb-16">
          Real Detailing Growth
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-xl p-8 shadow-card border-2 border-border/50 hover:border-primary/70 transition-all duration-300 hover:shadow-glow overflow-hidden"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
              
              <div className="relative z-10">
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors border border-primary/30">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-heading font-bold mb-4 uppercase">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Blue edge glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
