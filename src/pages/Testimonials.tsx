import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const testimonials = [
  {
    quote: "Phemesoft transformed our workforce training approach. The customized LMS and expert-led workshops significantly improved our team's technical competencies. We saw a 40% improvement in productivity within the first year.",
    author: "Rajesh Kumar",
    role: "Head of Learning & Development",
    company: "Fortune 500 Bank",
    industry: "BFSI",
  },
  {
    quote: "The skill-based programs delivered by Phemesoft helped us bridge the gap between academic knowledge and industry requirements. Our placement rates improved by 35% after implementing their curriculum.",
    author: "Dr. Priya Sharma",
    role: "Dean of Engineering",
    company: "Leading Technical University",
    industry: "Education",
  },
  {
    quote: "Their iLabs virtual platform revolutionized how we conduct practical training. It's safe, accessible, and incredibly effective. Our training costs reduced by 50% while quality improved.",
    author: "Amit Patel",
    role: "Chief Technology Officer",
    company: "Healthcare Technology Company",
    industry: "Healthcare",
  },
  {
    quote: "Exceptional partnership! Phemesoft's curriculum development expertise aligned perfectly with our industry certification goals. Our employees are now globally certified and confident.",
    author: "Sarah Johnson",
    role: "Training Director",
    company: "Global Manufacturing Corporation",
    industry: "Manufacturing",
  },
  {
    quote: "The Knowbots LMS is intuitive and powerful. It has streamlined our entire learning ecosystem. The analytics dashboard gives us insights we never had before.",
    author: "Michael Chen",
    role: "VP of Human Resources",
    company: "Multinational IT Services",
    industry: "Technology",
  },
  {
    quote: "V-Connect helped our students gain real industry exposure. The mentorship program has been transformative for career readiness. Highly recommended!",
    author: "Prof. Ananya Reddy",
    role: "Placement Coordinator",
    company: "National Institute of Technology",
    industry: "Education",
  },
];

const caseStudies = [
  {
    title: "Digital Transformation at Major Bank",
    challenge: "Upskill 5,000+ employees in digital banking technologies",
    solution: "Customized LMS with AI-driven learning paths and virtual labs",
    results: ["40% improvement in digital adoption", "60% reduction in training time", "95% employee satisfaction"],
  },
  {
    title: "Healthcare Training Platform",
    challenge: "Train clinical staff across 50+ hospitals on new protocols",
    solution: "iLabs virtual simulation platform with competency-based assessments",
    results: ["Zero training-related incidents", "80% faster onboarding", "100% compliance achievement"],
  },
  {
    title: "University Industry Partnership",
    challenge: "Align engineering curriculum with industry requirements",
    solution: "Complete curriculum overhaul with industry expert involvement",
    results: ["35% increase in placements", "20+ new industry partnerships", "Industry-aligned certifications"],
  },
];

const Testimonials = () => {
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
                Success Stories
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Hear from organizations that have transformed their workforce with Phemesoft's solutions.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                  Client Testimonials
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  What Our Clients Say
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <ScrollReveal key={testimonial.author} delay={index * 100}>
                  <div className="h-full p-8 rounded-3xl bg-grey-light border border-border flex flex-col">
                    <Quote className="w-10 h-10 text-primary/20 mb-4" />
                    <blockquote className="text-foreground leading-relaxed mb-6 flex-grow">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-heading font-bold">
                        {testimonial.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-heading font-semibold text-foreground">{testimonial.author}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        <div className="text-xs text-primary">{testimonial.company}</div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="section-padding gradient-subtle">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                  Case Studies
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  Real-World Impact
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid lg:grid-cols-3 gap-8">
              {caseStudies.map((study, index) => (
                <ScrollReveal key={study.title} delay={index * 150}>
                  <div className="h-full p-8 rounded-3xl bg-card border border-border shadow-brand-sm">
                    <h3 className="text-xl font-heading font-bold text-foreground mb-6">{study.title}</h3>
                    
                    <div className="space-y-4 mb-6">
                      <div>
                        <div className="text-sm font-semibold text-primary mb-1">Challenge</div>
                        <p className="text-sm text-muted-foreground">{study.challenge}</p>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-primary mb-1">Solution</div>
                        <p className="text-sm text-muted-foreground">{study.solution}</p>
                      </div>
                    </div>

                    <div>
                      <div className="text-sm font-semibold text-primary mb-3">Results</div>
                      <ul className="space-y-2">
                        {study.results.map((result) => (
                          <li key={result} className="text-sm text-foreground flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {result}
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

        {/* CTA */}
        <section className="py-20 gradient-primary">
          <div className="container-custom text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-6">
                Ready to Write Your Success Story?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Join hundreds of organizations that have transformed their workforce with Phemesoft.
              </p>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/#contact">
                  Start Your Journey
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

export default Testimonials;
