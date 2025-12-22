import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, GraduationCap, FileText, Users, MonitorPlay, Palette, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const services = [
  {
    icon: GraduationCap,
    title: "Skill-Based Learning Programs",
    description: "Comprehensive training programs designed to develop practical, industry-relevant skills that drive performance.",
    features: [
      "Customized learning paths aligned with job roles",
      "Hands-on projects and real-world scenarios",
      "Competency-based assessments",
      "Industry-recognized certifications",
      "Continuous progress tracking and reporting",
    ],
    benefits: "Improve employee performance by up to 40% with targeted skill development.",
  },
  {
    icon: FileText,
    title: "Curriculum Development",
    description: "Expert curriculum design services that align academic content with industry requirements and organizational goals.",
    features: [
      "Industry needs analysis and gap assessment",
      "Outcome-based curriculum design",
      "Alignment with global standards",
      "Regular curriculum updates and revisions",
      "Faculty development support",
    ],
    benefits: "Bridge the academia-industry gap with relevant, updated curriculum content.",
  },
  {
    icon: Users,
    title: "Training & Workshops",
    description: "Interactive workshops and training sessions delivered by industry experts with hands-on learning experiences.",
    features: [
      "Expert-led sessions by industry professionals",
      "Interactive and engaging formats",
      "Online, offline, and hybrid delivery options",
      "Customizable workshop content",
      "Post-training support and resources",
    ],
    benefits: "Accelerate learning with immersive, expert-guided training experiences.",
  },
  {
    icon: MonitorPlay,
    title: "Learning Management System",
    description: "State-of-the-art LMS solutions for seamless learning delivery, tracking, and management across your organization.",
    features: [
      "Intuitive user interface and experience",
      "Advanced analytics and reporting",
      "Mobile-responsive learning",
      "Integration with existing HR systems",
      "Scalable for enterprises of any size",
    ],
    benefits: "Centralize and streamline all your learning initiatives with powerful technology.",
  },
  {
    icon: Palette,
    title: "Content Development",
    description: "Engaging multimedia content including videos, simulations, and interactive modules that enhance learning retention.",
    features: [
      "High-quality video production",
      "Interactive simulations and scenarios",
      "Gamified learning modules",
      "Microlearning content",
      "Multilingual content support",
    ],
    benefits: "Boost engagement and retention with compelling, professionally designed content.",
  },
];

const Services = () => {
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
                Our Services
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Comprehensive learning solutions designed to transform your workforce capabilities and drive measurable business outcomes.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Services List */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="space-y-20">
              {services.map((service, index) => (
                <ScrollReveal key={service.title} delay={index * 100}>
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6">
                        <service.icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <h2 className="text-3xl font-heading font-bold text-foreground mb-4">
                        {service.title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-3 mb-8">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                        <p className="text-sm font-medium text-primary">
                          💡 {service.benefits}
                        </p>
                      </div>
                    </div>
                    <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className="absolute -inset-4 gradient-primary rounded-3xl opacity-10 blur-2xl" />
                      <div className="relative aspect-[4/3] rounded-3xl gradient-primary shadow-brand-lg flex items-center justify-center">
                        <service.icon className="w-24 h-24 text-primary-foreground/30" />
                      </div>
                    </div>
                  </div>
                  {index < services.length - 1 && (
                    <div className="border-b border-border mt-20" />
                  )}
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
                Ready to Get Started?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Contact us to discuss your specific requirements and get a customized solution.
              </p>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/#contact">
                  Request a Consultation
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

export default Services;
