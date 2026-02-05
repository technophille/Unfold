import { Target, BarChart3, Map, RefreshCw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Target,
    title: "Personalized Career Paths",
    description: "AI analyzes your unique profile to suggest careers that truly align with who you are and what you want.",
  },
  {
    icon: BarChart3,
    title: "Skill Gap Analysis",
    description: "Identify exactly which skills you need to develop and get recommendations for courses and resources.",
  },
  {
    icon: Map,
    title: "Step-by-Step Roadmaps",
    description: "Clear, actionable phases from foundation to positioning, with milestones and timelines.",
  },
  {
    icon: RefreshCw,
    title: "Adaptive & Dynamic Updates",
    description: "Your roadmap evolves with you. Update your progress and get refreshed recommendations.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 section-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to{" "}
            <span className="gradient-text">navigate your future</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered platform provides comprehensive tools and insights to help you 
            make informed career decisions.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="group border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/20 hover:shadow-medium transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
