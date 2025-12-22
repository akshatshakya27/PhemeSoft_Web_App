import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const testimonials = [
  {
    quote: "Phemesoft transformed our workforce training approach. The customized LMS and expert-led workshops significantly improved our team's technical competencies.",
    author: "Rajesh Kumar",
    role: "Head of L&D",
    company: "Fortune 500 Bank",
  },
  {
    quote: "The skill-based programs delivered by Phemesoft helped us bridge the gap between academic knowledge and industry requirements. Outstanding results!",
    author: "Dr. Priya Sharma",
    role: "Dean",
    company: "Leading University",
  },
  {
    quote: "Their iLabs virtual platform revolutionized how we conduct practical training. Safe, accessible, and incredibly effective.",
    author: "Amit Patel",
    role: "CTO",
    company: "Healthcare Tech Company",
  },
  {
    quote: "Exceptional partnership! Phemesoft's curriculum development expertise aligned perfectly with our industry certification goals.",
    author: "Sarah Johnson",
    role: "Training Director",
    company: "Global Manufacturing Corp",
  },
];

export const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding bg-background">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Success stories from organizations we've partnered with
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative max-w-4xl mx-auto">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-16 h-16 rounded-full gradient-primary flex items-center justify-center shadow-brand-lg">
              <Quote className="w-8 h-8 text-primary-foreground" />
            </div>

            {/* Testimonial Card */}
            <div className="relative p-8 md:p-12 rounded-3xl bg-grey-light border border-border overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 gradient-primary opacity-5 rounded-full blur-3xl" />
              
              <div className="relative">
                <blockquote className="text-xl md:text-2xl text-foreground font-medium leading-relaxed mb-8">
                  "{testimonials[activeIndex].quote}"
                </blockquote>
                
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-xl">
                    {testimonials[activeIndex].author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-foreground">
                      {testimonials[activeIndex].author}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonials[activeIndex].role}, {testimonials[activeIndex].company}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full border border-border bg-card hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all flex items-center justify-center"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      index === activeIndex ? "bg-primary w-8" : "bg-border hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full border border-border bg-card hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all flex items-center justify-center"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/testimonials">
                View All Success Stories
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
