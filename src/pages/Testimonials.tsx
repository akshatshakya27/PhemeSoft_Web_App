import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const testimonials = [
  {
    quote:
      "I am pleased to share my experience as a Subject Matter Expert with Phemesoft over the past 2.5 years. It has been a rewarding journey marked by a collaborative and supportive work environment that fosters innovation and professional growth. The leadership is approachable and visionary, and the team's dedication to delivering quality solutions truly sets Phemesoft apart. I’m proud to be part of such a dynamic organization.",
    author: "Mr. Sumit Shukla",
    role: "Subject Matter Expert",
    company: "Phemesoft",
    photo: "/wp-content/uploads/2022/Testimonial/sumit.jpg",
  },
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
      "I've been collaborating with Phemesoft for the past 4–5 years as a trainer, and it has been a truly rewarding experience. Their systematic approach and clear communication make every interaction smooth and efficient. The team is both friendly and professional, making it a pleasure to work with them. I look forward to continuing this positive association.",
    author: "Mr. Ahmed",
    role: "Trainer",
    company: "Phemesoft",
    photo: "/wp-content/uploads/2022/Testimonial/ahmed.jpg",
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
      "My experience with Phemesoft has been exceptional. Their services have significantly improved our workflow efficiency and productivity then I had improved my skills and in had gain more experience in my project happy to share my testimonial with Pheme software. – KARE Student.",
    author: "Anand Ram J",
    role: "KARE Student",
    company: "Phemesoft",
    photo: "/wp-content/uploads/2022/Testimonial/anand.jpg",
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
                    <blockquote className="text-lg md:text-xl text-foreground font-normal leading-relaxed mb-6 flex-grow">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      <div className="w-14 h-14 rounded-full overflow-hidden bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-heading font-bold text-lg">
                        {testimonial.photo ? (
                          <img src={testimonial.photo} alt={testimonial.author} className="w-full h-full object-cover" />
                        ) : (
                          testimonial.author.charAt(0)
                        )}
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
