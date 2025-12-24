import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const services = [
  {
    title: "Learning Management System – Knowbots",
    description: "A robust, scalable, and customizable LMS built to support academic institutions, training providers, and enterprises.",
    color: "from-primary to-accent",
    image: "/wp-content/uploads/2022/Picture1.png",
    alt: "Learning Management System icon",
  },
  {
    title: "Curriculum & Content Development",
    description: "We design industry-aligned curricula and digital learning content.",
    color: "from-violet to-primary",
    image: "/wp-content/uploads/2022/Picture2.png",
    alt: "Curriculum and content development icon",
  },
  {
    title: "Skill-Based Learning Programs",
    description: "Design and develop industry-focused programs.",
    color: "from-primary to-violet",
    image: "/wp-content/uploads/2022/Picture3.png",
    alt: "Skill-based learning programs icon",
  },
  {
    title: "Training and Workshops",
    description: "Focus on industry-led, virtual, and hybrid training models for maximum impact and flexibility.",
    color: "from-accent to-primary",
    image: "/wp-content/uploads/2022/Picture4.png",
    alt: "Training and workshops icon",
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Our Services
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Comprehensive Learning Solutions
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              End-to-end services designed to transform your workforce capabilities
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 100}>
              <div className="group relative h-full">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl" style={{ backgroundImage: `linear-gradient(to bottom right, var(--primary), var(--accent))` }} />
                <div className="relative h-full p-8 rounded-2xl bg-card border border-border shadow-brand-sm hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-2">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-brand-sm`}>
                    <img src={service.image} alt={service.alt} className="w-8 h-8 object-contain drop-shadow-sm" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="inline-flex items-center text-primary font-semibold text-sm group/link"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={600}>
          <div className="mt-12 text-center">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/services">
                Explore All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
