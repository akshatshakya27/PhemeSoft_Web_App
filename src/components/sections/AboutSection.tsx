import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Lightbulb, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AutoplayVideo } from "@/components/AutoplayVideo";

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
                Empowering <span className="gradient-text">Future-Ready Learning</span>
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

          {/* Video */}
          <ScrollReveal delay={200}>
            <div className="relative w-full h-full min-h-96 md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center mt-8 md:mt-0">
              <div className="w-full h-full flex flex-col items-center justify-center">
                <AutoplayVideo 
                  src="/wp-content/uploads/2022/video.mp4"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
