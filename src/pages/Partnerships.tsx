import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Building, GraduationCap, Handshake, Globe, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const partnerCategories = [
  {
    icon: Building,
    title: "Government Collaborations",
    description: "Strategic partnerships with government bodies for national skill development initiatives and workforce transformation.",
    partners: [
      { name: "Ministry of Education", type: "Policy Partner" },
      { name: "Skill India Mission", type: "Implementation Partner" },
      { name: "State Skill Development Missions", type: "Regional Partners" },
      { name: "NSDC", type: "Training Partner" },
    ],
    initiatives: [
      "National Skill Development Programs",
      "Digital India Initiatives",
      "Make in India Training Programs",
      "State-level Skill Certifications",
    ],
  },
  {
    icon: Handshake,
    title: "Industry Partners",
    description: "Collaborating with global technology leaders and industry associations to bring industry-relevant learning.",
    partners: [
      { name: "IBM", type: "Technology Partner" },
      { name: "NASSCOM", type: "Industry Association" },
      { name: "Tech Mahindra", type: "Training Partner" },
      { name: "Infosys", type: "Certification Partner" },
    ],
    initiatives: [
      "Industry-ready Certification Programs",
      "Technology Skill Academies",
      "Corporate Training Solutions",
      "Innovation Labs",
    ],
  },
  {
    icon: GraduationCap,
    title: "Academic Institutions",
    description: "Partnerships with leading universities and colleges to bridge academic and industry gaps.",
    partners: [
      { name: "IITs", type: "Premier Institutes" },
      { name: "NITs", type: "Technical Institutions" },
      { name: "Central Universities", type: "Academic Partners" },
      { name: "AICTE Approved Colleges", type: "Curriculum Partners" },
    ],
    initiatives: [
      "Industry-aligned Curriculum",
      "Faculty Development Programs",
      "Student Internship Programs",
      "Campus-to-Corporate Bridges",
    ],
  },
];

const csrInitiatives = [
  { icon: Globe, title: "Rural Skill Development", desc: "Training programs for rural youth in emerging technologies" },
  { icon: Award, title: "Women in Tech", desc: "Empowering women with technology and leadership skills" },
  { icon: Users, title: "Underprivileged Youth", desc: "Free certifications for economically disadvantaged students" },
];

const Partnerships = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-hero-pattern opacity-30" />
          <div className="container-custom relative z-10">
            <ScrollReveal>
              <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
                Our Partnerships
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Building strategic alliances with government, industry, and academia for comprehensive workforce development.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Partner Categories */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="space-y-20">
              {partnerCategories.map((category, index) => (
                <ScrollReveal key={category.title}>
                  <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                        <category.icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                        {category.title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        {category.description}
                      </p>

                      <div className="mb-8">
                        <h4 className="font-heading font-semibold text-foreground mb-4">Key Partners</h4>
                        <div className="grid sm:grid-cols-2 gap-4">
                          {category.partners.map((partner) => (
                            <div key={partner.name} className="p-4 rounded-xl bg-grey-light border border-border">
                              <div className="font-medium text-foreground">{partner.name}</div>
                              <div className="text-sm text-primary">{partner.type}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={`p-8 rounded-3xl bg-grey-light border border-border ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <h4 className="font-heading font-semibold text-foreground mb-6">Key Initiatives</h4>
                      <ul className="space-y-4">
                        {category.initiatives.map((initiative, i) => (
                          <li key={initiative} className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
                              {i + 1}
                            </div>
                            <span className="text-muted-foreground">{initiative}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CSR */}
        <section className="section-padding gradient-subtle">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                  CSR Initiatives
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  Making a Difference
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {csrInitiatives.map((initiative, index) => (
                <ScrollReveal key={initiative.title} delay={index * 100}>
                  <div className="text-center p-8 rounded-3xl bg-card border border-border shadow-brand-sm">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <initiative.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-3">{initiative.title}</h3>
                    <p className="text-muted-foreground">{initiative.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 gradient-primary">
          <div className="container-custom text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-6">
                Interested in Partnering?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Join our ecosystem of partners to drive workforce transformation together.
              </p>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/#contact">
                  Become a Partner
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Partnerships;
