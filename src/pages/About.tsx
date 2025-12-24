import { Link } from "react-router-dom";
import { ArrowLeft, Target, Eye, Lightbulb, Heart, Globe, Award, Users, BookOpen, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const values = [
  { icon: Heart, title: "Passion for Learning", desc: "We believe in the transformative power of education and continuous learning." },
  { icon: Globe, title: "Global Impact", desc: "Creating solutions that reach learners across borders and boundaries." },
  { icon: Award, title: "Excellence", desc: "Striving for the highest standards in everything we deliver." },
  { icon: Users, title: "Collaboration", desc: "Building strong partnerships with clients, academia, and industry." },
];

const milestones = [
  { year: "2008", title: "Founded", desc: "Phemesoft established with a vision to transform workforce learning" },
  { year: "2012", title: "First LMS Launch", desc: "Knowbots platform launched with 10+ enterprise clients" },
  { year: "2016", title: "Government Partnership", desc: "Strategic collaboration with Skill India mission" },
  { year: "2020", title: "100K Learners", desc: "Milestone of impacting 100,000+ learners globally" },
  { year: "2024", title: "AI Integration", desc: "Advanced AI capabilities integrated across all platforms" },
];

const About = () => {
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
                About Phemesoft
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Phemesoft is an EdTech solutions provider specializing in workforce development, curriculum design, and learning management systems, supporting academia, enterprises, and government initiatives across India.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Mission, Vision, Approach */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Target, title: "Our Mission", desc: "To empower organizations and individuals with skill-based learning solutions that drive measurable outcomes, foster innovation, and create sustainable workforce excellence." },
                { icon: Eye, title: "Our Vision", desc: "To be the global leader in workforce transformation, setting new standards in technology-driven education and creating a future where every professional thrives." },
                { icon: Lightbulb, title: "Our Approach", desc: "We combine deep industry expertise with cutting-edge technology to deliver customized, flexible, and scalable solutions that address real-world challenges." },
              ].map((item, index) => (
                <ScrollReveal key={item.title} delay={index * 150}>
                  <div className="h-full p-8 rounded-3xl bg-grey-light border border-border">
                    <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                      <item.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-4">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section-padding gradient-subtle">
          <div className="container-custom">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                  Our Journey
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                  From Vision to Impact
                </h2>
                <p className="text-lg text-muted-foreground">
                  Over 15 years of transforming how organizations develop their workforce
                </p>
              </div>
            </ScrollReveal>

            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border" />
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <ScrollReveal key={milestone.year} delay={index * 100}>
                    <div className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                      <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <div className="p-6 rounded-2xl bg-card border border-border shadow-brand-sm inline-block">
                          <div className="text-2xl font-heading font-bold gradient-text mb-2">{milestone.year}</div>
                          <h4 className="font-heading font-semibold text-foreground mb-1">{milestone.title}</h4>
                          <p className="text-sm text-muted-foreground">{milestone.desc}</p>
                        </div>
                      </div>
                      <div className="hidden md:flex w-4 h-4 rounded-full gradient-primary shadow-glow z-10" />
                      <div className="flex-1" />
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                  Our Values
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  What Drives Us
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} delay={index * 100}>
                  <div className="group text-center p-8 rounded-2xl bg-card border border-border hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-2">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all">
                      <value.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h4 className="font-heading font-semibold text-foreground mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.desc}</p>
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
                Ready to Transform Your Workforce?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Let's discuss how Phemesoft can help you achieve your training and development goals.
              </p>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/#contact">Contact Us Today</Link>
              </Button>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
