import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Unfold gave me clarity I couldn't find anywhere else. The roadmap was exactly what I needed to transition into tech.",
    author: "Sarah Chen",
    role: "Software Engineer",
    company: "Former Marketing Manager",
  },
  {
    quote: "As a recent graduate, I felt lost. This tool helped me understand what skills to focus on and gave me a realistic timeline.",
    author: "Marcus Johnson",
    role: "Data Analyst",
    company: "Class of 2024",
  },
  {
    quote: "The skill gap analysis was eye-opening. I now have a clear learning path and have already completed two certifications.",
    author: "Emily Rodriguez",
    role: "Product Manager",
    company: "Career Changer",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32 section-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Loved by <span className="gradient-text">career builders</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands who have transformed their career trajectory with personalized roadmaps.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.author}
              className="border-border/50 bg-card hover:shadow-medium transition-all duration-300"
            >
              <CardContent className="pt-6">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-medium text-sm">
                    {testimonial.author.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{testimonial.author}</div>
                    <div className="text-xs text-muted-foreground">
                      {testimonial.role} • {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
