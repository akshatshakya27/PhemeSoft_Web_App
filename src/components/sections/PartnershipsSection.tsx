import { Link } from "react-router-dom";
import { ArrowRight, Building, GraduationCap, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const partnerCategories = [
  {
    icon: Building,
    title: "Government Collaborations",
    description: "Strategic partnerships with government bodies for national skill development initiatives.",
    partners: ["Ministry of Education", "Skill India", "State Governments"],
  },
  {
    icon: Handshake,
    title: "Industry Partners",
    description: "Collaborating with global technology leaders to bring industry-relevant learning.",
    partners: ["IBM", "NASSCOM", "Tech Mahindra"],
  },
  {
    icon: GraduationCap,
    title: "Academic Institutions",
    description: "Partnerships with leading universities to bridge academic and industry gaps.",
    partners: ["IITs", "NITs", "Central Universities"],
  },
];

export const PartnershipsSection = () => {
  return (
    <section className="section-padding gradient-subtle">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Our Partners
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Strategic Partnerships
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Building bridges with government, industry, and academia for holistic development
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {partnerCategories.map((category, index) => (
            <ScrollReveal key={category.title} delay={index * 150}>
              <div className="group h-full p-8 rounded-3xl bg-card border border-border shadow-brand-sm hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-2">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <category.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                  {category.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.partners.map((partner) => (
                    <span
                      key={partner}
                      className="text-xs font-medium text-primary bg-primary/10 px-3 py-1.5 rounded-full"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={500}>
          <div className="text-center">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/partnerships">
                View All Partners
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
