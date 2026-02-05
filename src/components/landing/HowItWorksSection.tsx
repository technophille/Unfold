import { UserCircle, Brain, Rocket } from "lucide-react";

const steps = [
  {
    icon: UserCircle,
    step: "01",
    title: "Build Your Profile",
    description: "Tell us about your interests, skills, education, and career aspirations. The more we know, the better your roadmap.",
  },
  {
    icon: Brain,
    step: "02",
    title: "AI Analysis",
    description: "Our AI engine processes your profile against thousands of career paths, identifying the best matches and opportunities.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Get Your Roadmap",
    description: "Receive a personalized, step-by-step career roadmap with clear phases, skills to acquire, and actionable milestones.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How it <span className="gradient-text">works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to transform career confusion into clarity.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connector line */}
            <div className="absolute left-8 top-12 bottom-12 w-px bg-border hidden md:block" />
            
            <div className="space-y-12">
              {steps.map((item, index) => (
                <div key={item.step} className="relative flex gap-6 items-start">
                  {/* Icon */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shadow-medium">
                      <item.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <div className="text-sm font-medium text-primary mb-1">Step {item.step}</div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
