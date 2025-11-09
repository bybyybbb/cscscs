import { Star, Quote, TrendingUp } from "lucide-react";

const testimonials = [
  {
    name: "Mike Rodriguez",
    business: "Elite Auto Spa",
    role: "Owner",
    rating: 5,
    text: "In 3 months, we went from 2-3 bookings a week to fully booked two weeks out. GlossWorks AI transformed our online presence.",
    metric: "+340% bookings",
  },
  {
    name: "Jennifer Kim",
    business: "Ceramic Pro Dallas",
    role: "Founder",
    rating: 5,
    text: "Their automated follow-up system brought back 40% of our one-time customers. It's like having a full marketing team for a fraction of the cost.",
    metric: "40% repeat rate",
  },
  {
    name: "Carlos Martinez",
    business: "Precision Detail Co.",
    role: "Owner",
    rating: 5,
    text: "We now rank #1 for every major detailing keyword in our city. The ROI on their SEO work has been incredible.",
    metric: "#1 local ranking",
  },
];

export default function ProofSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background/80 to-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-heading font-bold uppercase text-center mb-4">
          What Detailing Owners
        </h2>
        <p className="text-2xl md:text-3xl text-center text-primary font-heading font-bold uppercase mb-16">
          Are Saying
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 shadow-card border border-border/50 hover:border-primary/30 transition-all relative group"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              {/* Metric badge */}
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 border border-primary/20">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-semibold">{testimonial.metric}</span>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-foreground/90 mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="border-t border-border/30 pt-4">
                <p className="font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.business}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
