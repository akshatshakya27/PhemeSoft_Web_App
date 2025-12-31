import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const services = [
  {
    icon: "/wp-content/uploads/2022/Picture1.png",
    image: "/wp-content/uploads/2022/img24.jpg",
    title: "Learning Management System (LMS)",
    color: "from-primary to-accent",
    description: "A secure, scalable, and state-of-the-art Learning Management System (LMS) designed for seamless learning delivery, tracking, and workforce training management across organizations.",
    features: [
      "Intuitive user interface and learner experience",
      "Advanced analytics and reporting dashboards",
      "Mobile-responsive and device-agnostic learning",
      "Integration with HR, ERP, and enterprise systems",
      "Scalable LMS platform for organizations of all sizes",
    ],
    benefits: "Centralize and streamline all your learning initiatives with powerful technology.",
  },
  {
    icon: "/wp-content/uploads/2022/Picture2.png",
    image: "/wp-content/uploads/2022/img20.jpg",
    title: "Curriculum & Content Development",
    color: "from-violet to-primary",
    description: "We offer end-to-end curriculum design and digital content development services that align academic learning with industry requirements and organizational goals. Our solutions enhance learner engagement, knowledge retention, and workforce readiness through outcome-driven design and multimedia-rich content.",
    features: [
      "Industry needs analysis and skill gap assessment",
      "Outcome-based, industry-aligned curriculum design",
      "High-quality educational video production",
      "Interactive simulations, scenarios, and virtual labs",
      "Gamified and microlearning modules for flexible learning",
      "Multilingual digital content development",
      "Alignment with global education and skill standards",
      "Regular curriculum updates and continuous improvement",
      "Faculty development and enablement support",
    ],
    benefits: "Bridge the academia-industry gap with relevant, updated curriculum content.",
  },
  {
    icon: "/wp-content/uploads/2022/Picture3.png",
    image: "/wp-content/uploads/2022/img18.jpg",
    title: "Skill-Based Learning Programs",
    color: "from-primary to-violet",
    description: "We design skill-based learning and workforce training programs that develop practical, industry-relevant skills to improve job performance and employability.",
    features: [
      "Customized learning paths aligned with specific job roles and skill requirements",
      "Hands-on projects and real-world scenarios for experiential learning",
      "Competency-based assessments to measure skill proficiency",
      "Industry-recognized certifications for career advancement",
      "Continuous learner progress tracking and performance reporting",
      "Corporate Reskilling & Upskilling",
    ],
    benefits: "Improve employee performance with targeted skill development programs.",
  },
  {
    icon: "/wp-content/uploads/2022/Picture4.png",
    image: "/wp-content/uploads/2022/img22.jpg",
    title: "Training & Workshops",
    color: "from-accent to-primary",
    description: "We deliver expert-led training programs and interactive workshops that provide hands-on, practical learning experiences aligned with industry and workforce needs.",
    features: [
      "Expert-led sessions conducted by industry professionals",
      "Interactive and engaging learning formats",
      "Online, offline, and hybrid training delivery options",
      "Customizable workshop content tailored to organizational goals",
      "Post-training support, resources, and learning materials",
    ],
    benefits: "Accelerate learning with immersive, expert-guided training experiences.",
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
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}>
                          <img 
                            src={service.icon} 
                            alt={service.title}
                            className="w-8 h-8 object-contain brightness-0 invert"
                          />
                        </div>
                        <h2 className="text-3xl font-heading font-bold text-foreground">
                          {service.title}
                        </h2>
                      </div>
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
                      <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-brand-lg">
                        <img 
                          src={service.image} 
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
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
