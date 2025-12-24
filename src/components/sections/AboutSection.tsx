import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-grey-light">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                About Phemesoft
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
                Bridging Academia 
                <span className="gradient-text"> & Industry</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Empowering Future-Ready Learning. We deliver technology-driven learning platforms and training programs that translate academic knowledge into industry-relevant skills.
              </p>
            </ScrollReveal>

            <div className="space-y-6 mb-10">
              {[
                { icon: Target, title: "Our Mission", desc: "To empower organizations with skill-based learning that drives measurable outcomes." },
                { icon: Eye, title: "Our Vision", desc: "To be the global leader in workforce excellence and technology-driven education." },
                { icon: Lightbulb, title: "Our Approach", desc: "Customized, flexible, and scalable solutions tailored to industry needs." },
              ].map((item, index) => (
                <ScrollReveal key={item.title} delay={300 + index * 100}>
                  <div className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={600}>
              <Button variant="gradient" size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>

          {/* Visual */}
          <ScrollReveal delay={200}>
            <div className="relative">
              <div className="absolute -inset-4 gradient-primary rounded-3xl opacity-10 blur-2xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="group relative h-48 rounded-2xl overflow-hidden shadow-brand-lg">
                    <img 
                      src="/wp-content/uploads/2022/learning-laptop.jpg" 
                      alt="Digital Learning"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  </div>
                  <div className="h-32 rounded-2xl bg-card border border-border shadow-brand-md flex items-center justify-center hover:shadow-brand-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-3xl font-heading font-bold gradient-text number-font">15+</div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="h-32 rounded-2xl bg-card border border-border shadow-brand-md flex items-center justify-center hover:shadow-brand-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-3xl font-heading font-bold gradient-text">Global</div>
                      <div className="text-sm text-muted-foreground">Reach</div>
                    </div>
                  </div>
                  <div className="group relative h-48 rounded-2xl overflow-hidden shadow-brand-lg">
                    <img 
                      src="/wp-content/uploads/2022/learning-group.jpg" 
                      alt="Collaborative Learning"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-violet/60 via-violet/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
