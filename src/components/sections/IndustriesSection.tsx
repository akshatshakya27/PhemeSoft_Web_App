import { Link } from "react-router-dom";
import { ArrowRight, Building2, Stethoscope, Factory, ShoppingCart, Radio, Plane, Brain, Database, Cloud, Shield, Link2, Cpu, Fuel, Smartphone, Gamepad2, MonitorSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const industries = [
  { icon: Building2, name: "Banking, Financial Services and Insurance" },
  { icon: Factory, name: "Manufacturing" },
  { icon: ShoppingCart, name: "Retail & E-commerce" },
  { icon: Stethoscope, name: "Healthcare" },
  { icon: Radio, name: "Telecommunication" },
  { icon: Fuel, name: "Oil & Gas" },
  { icon: Plane, name: "Aerospace & Defense" },
];

const technologies = [
  { icon: Brain, name: "Artificial Intelligence" },
  { icon: MonitorSmartphone, name: "Mainframe Computing" },
  { icon: Shield, name: "Cyber Security" },
  { icon: Database, name: "Data Science" },
  { icon: Smartphone, name: "Mobile Computing" },
  { icon: Cloud, name: "Cloud Computing" },
  { icon: Gamepad2, name: "Graphics and Gaming" },
  { icon: Cpu, name: "Internet of Things" },
  { icon: Link2, name: "Blockchain Technology" },
];

export const IndustriesSection = () => {
  return (
    <section id="industries" className="section-padding gradient-hero relative overflow-hidden">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-semibold mb-4">
              Industries & Technologies
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4">
              Expertise Across Domains
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
              Delivering industry-specific learning and technology solutions across diverse sectors and emerging technologies.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Industries */}
          <ScrollReveal>
            <div className="p-8 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20">
              <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-8">
                Industries We Serve
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {industries.map((industry, index) => (
                  <div
                    key={industry.name}
                    className="group p-4 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-all shadow-brand-sm">
                      <industry.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <span className="font-medium text-primary-foreground text-sm">{industry.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Technologies */}
          <ScrollReveal delay={200}>
            <div className="p-8 rounded-3xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20">
              <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-8">
                Technologies We Master
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {technologies.map((tech, index) => (
                  <div
                    key={tech.name}
                    className="group p-4 rounded-xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-all shadow-brand-sm">
                      <tech.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <span className="font-medium text-primary-foreground text-sm">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={400}>
          <div className="mt-12 text-center">
            <Button variant="heroOutline" size="lg" asChild>
              <Link to="/industries">
                Explore Our Expertise
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
