import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const testimonials = [
  {
    quote:
      "I’m pleased to share my experience working with Phemesoft as a cybersecurity trainer. Their exceptional support and advanced security solutions have greatly enriched my training programs. The team’s expertise, professionalism, and commitment to quality ensure a secure and updated learning environment. Their tailored approach consistently exceeds expectations. I highly recommend Phemesoft for innovative and reliable cybersecurity solutions and look forward to continued collaboration.",
    author: "Mr. Mohsin",
    role: "Cybersecurity Trainer",
    company: "Phemesoft",
    photo: "/wp-content/uploads/2022/Testimonial/mohsin.jpg",
  },
  {
    quote:
      "I have been associated with Phemesoft Software Pvt. Ltd. for over 4 years, and it has been an exceptional journey. The company offers a dynamic and supportive environment that encourages continuous learning and growth. The leadership is approachable, open to feedback, and fosters a culture of inclusivity and respect. Phemesoft’s professional approach positively impacts both employees and clients. It’s a fantastic place to grow personally and professionally.",
    author: "Mr. Rangnath",
    role: "Subject Matter Expert",
    company: "Phemesoft",
    photo: "/wp-content/uploads/2022/Testimonial/rangnath.jpg",
  },
  {
    quote:
      "As a regular user of the IBM LMS platform, I find it very user-friendly and informative. The detailed content and references enhance the overall learning experience. However, some materials need updates after thorough review. One limitation is the lack of download or print options, which affects offline access. Overall, it's a powerful tool, and adding these features would further improve the experience.",
    author: "Ms Meenakshi",
    role: "University SPOC",
    company: "Phemesoft",
    photo: "/wp-content/uploads/2022/Testimonial/meenakshi.jpg",
  },
  {
    quote:
      "My experience with Phemesoft has been truly outstanding. Their solutions have greatly enhanced our project workflow, improving both efficiency and productivity. Through this collaboration, I have not only strengthened my technical and professional skills but also gained valuable hands-on experience. I’m happy to share my positive journey with Pheme Software and highly recommend their services to others. - GD GOENKA UNIVERSITY STUDENT.",
    author: "Manish Tiwari",
    role: "GD Goenka University Student",
    company: "Phemesoft",
    photo: "/wp-content/uploads/2022/Testimonial/manish.jpg",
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
            {/* Testimonial Card */}
            <div className="relative p-8 md:p-12 rounded-3xl bg-grey-light border border-border overflow-hidden">
              {/* Quote Icon - positioned at top right inside card */}
              <div className="absolute top-6 right-6 w-16 h-16 rounded-full gradient-primary flex items-center justify-center shadow-brand-lg">
                <Quote className="w-8 h-8 text-primary-foreground" />
              </div>
              
              <div className="relative pr-20">
                <blockquote className="text-lg md:text-xl text-foreground font-normal leading-relaxed mb-8">
                  "{testimonials[activeIndex].quote}"
                </blockquote>
                
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-heading font-bold text-xl">
                    {testimonials[activeIndex].photo ? (
                      <img src={testimonials[activeIndex].photo} alt={testimonials[activeIndex].author} className="w-full h-full object-cover" />
                    ) : (
                      testimonials[activeIndex].author.charAt(0)
                    )}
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
