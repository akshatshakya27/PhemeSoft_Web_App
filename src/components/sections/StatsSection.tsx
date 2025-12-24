import { Link } from "react-router-dom";
import { ArrowRight, Layers, Users, BookOpen, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ScrollReveal } from "@/components/ScrollReveal";

const stats = [
  { value: 18, suffix: "+", label: "Technology Domains", icon: Layers },
  { value: 80000, suffix: "+", label: "Nano Learning Objects", icon: BookOpen },
  { value: 250, suffix: "+", label: "Courseware Offerings", icon: Award },
  { value: 100, suffix: "+", label: "Industry Experts", icon: Users },
  { value: 100000, suffix: "+", label: "Learners Impacted", icon: Globe },
];

export const StatsSection = () => {
  return (
    <section className="relative py-20 bg-background overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 gradient-subtle opacity-50" />

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Our Impact
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Numbers That Speak
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Driving measurable outcomes through innovative learning solutions
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 100}>
              <div className="group relative p-6 rounded-2xl bg-card border border-border shadow-brand-sm hover:shadow-brand-md transition-all duration-300 hover:-translate-y-1 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2 number-font">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-foreground font-semibold">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={500}>
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/about">
                Discover Our Impact
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
