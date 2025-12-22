import { Link } from "react-router-dom";
import { ArrowRight, Bot, Sparkles, FlaskConical, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const solutions = [
  {
    icon: Bot,
    name: "Knowbots",
    tagline: "Intelligent LMS",
    description: "AI-powered Learning Management System with personalized learning paths and smart analytics.",
    features: ["Adaptive Learning", "Progress Tracking", "Certification"],
    gradient: "from-primary via-violet to-accent",
  },
  {
    icon: Sparkles,
    name: "Smartbots",
    tagline: "Interactive Learning",
    description: "Engaging interactive modules with gamification and real-time feedback for enhanced retention.",
    features: ["Gamification", "Real-time Feedback", "Simulations"],
    gradient: "from-violet via-accent to-primary",
  },
  {
    icon: FlaskConical,
    name: "iLabs",
    tagline: "Virtual Labs",
    description: "Hands-on virtual laboratory experiences for practical skill development in safe environments.",
    features: ["Virtual Experiments", "Safe Environment", "24/7 Access"],
    gradient: "from-accent via-primary to-violet",
  },
  {
    icon: Users2,
    name: "V-Connect",
    tagline: "Industry Connect",
    description: "Platform connecting learners with industry mentors and real-world project opportunities.",
    features: ["Mentorship", "Live Projects", "Networking"],
    gradient: "from-primary via-accent to-violet",
  },
];

export const SolutionsSection = () => {
  return (
    <section id="solutions" className="section-padding bg-foreground">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-4">
              Our Solutions
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4">
              Innovative Product Suite
            </h2>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Cutting-edge platforms designed to revolutionize learning experiences
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <ScrollReveal key={solution.name} delay={index * 150}>
              <div className="group relative h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                <div className="relative h-full p-8 rounded-3xl bg-background/5 backdrop-blur-sm border border-primary-foreground/10 hover:border-primary/50 transition-all duration-300">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center group-hover:scale-110 transition-transform shadow-glow`}>
                      <solution.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <span className="text-xs font-medium text-primary bg-primary/20 px-3 py-1 rounded-full">
                      {solution.tagline}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-3">
                    {solution.name}
                  </h3>
                  <p className="text-primary-foreground/70 mb-6 leading-relaxed">
                    {solution.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {solution.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs font-medium text-primary-foreground/60 bg-primary-foreground/5 px-3 py-1.5 rounded-full border border-primary-foreground/10"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link
                    to="/solutions"
                    className="inline-flex items-center text-primary font-semibold group/link"
                  >
                    Explore {solution.name}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={600}>
          <div className="mt-12 text-center">
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/solutions">
                View All Solutions
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
