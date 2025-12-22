import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bot, Sparkles, FlaskConical, Users2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const solutions = [
  {
    icon: Bot,
    name: "Knowbots",
    tagline: "Intelligent Learning Management System",
    description: "An AI-powered LMS that personalizes learning journeys, tracks progress, and delivers actionable insights for better outcomes.",
    features: [
      "Adaptive learning paths based on individual performance",
      "AI-driven content recommendations",
      "Comprehensive analytics dashboard",
      "Certification and compliance tracking",
      "Seamless integration with enterprise systems",
      "Mobile-first responsive design",
    ],
    useCases: ["Corporate Training", "Academic Programs", "Compliance Training", "Skill Development"],
    gradient: "from-primary via-violet to-accent",
  },
  {
    icon: Sparkles,
    name: "Smartbots",
    tagline: "Interactive Learning Platform",
    description: "Engaging interactive modules with gamification elements, real-time feedback, and immersive experiences for enhanced learning retention.",
    features: [
      "Gamified learning with points and badges",
      "Real-time performance feedback",
      "Interactive simulations and scenarios",
      "Social learning and collaboration tools",
      "Leaderboards and challenges",
      "Progress visualization",
    ],
    useCases: ["Onboarding Programs", "Sales Training", "Soft Skills Development", "Team Building"],
    gradient: "from-violet via-accent to-primary",
  },
  {
    icon: FlaskConical,
    name: "iLabs",
    tagline: "Virtual Laboratory Platform",
    description: "Hands-on virtual laboratory experiences that provide safe, accessible, and cost-effective practical skill development environments.",
    features: [
      "Realistic virtual experiments",
      "Safe environment for trial and error",
      "24/7 access from anywhere",
      "Pre-configured lab environments",
      "Step-by-step guided procedures",
      "Assessment and evaluation tools",
    ],
    useCases: ["Technical Training", "Healthcare Education", "Engineering Programs", "IT Certifications"],
    gradient: "from-accent via-primary to-violet",
  },
  {
    icon: Users2,
    name: "V-Connect",
    tagline: "Industry Connect Platform",
    description: "A bridge connecting learners with industry mentors, live projects, and real-world opportunities for practical experience.",
    features: [
      "Mentor matching and scheduling",
      "Live project collaboration",
      "Industry networking events",
      "Career guidance and counseling",
      "Portfolio building tools",
      "Job placement support",
    ],
    useCases: ["Campus Recruitment", "Internship Programs", "Industry Exposure", "Career Transitions"],
    gradient: "from-primary via-accent to-violet",
  },
];

const Solutions = () => {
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
                Our Solutions
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Innovative product suite designed to revolutionize learning experiences and drive workforce transformation.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Solutions */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="space-y-24">
              {solutions.map((solution, index) => (
                <ScrollReveal key={solution.name}>
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${solution.gradient} flex items-center justify-center shadow-brand-lg`}>
                          <solution.icon className="w-8 h-8 text-primary-foreground" />
                        </div>
                        <div>
                          <h2 className="text-3xl font-heading font-bold text-foreground">{solution.name}</h2>
                          <p className="text-primary font-medium">{solution.tagline}</p>
                        </div>
                      </div>
                      
                      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        {solution.description}
                      </p>

                      <div className="mb-8">
                        <h4 className="font-heading font-semibold text-foreground mb-4">Key Features</h4>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {solution.features.map((feature) => (
                            <div key={feature} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-8">
                        <h4 className="font-heading font-semibold text-foreground mb-4">Use Cases</h4>
                        <div className="flex flex-wrap gap-2">
                          {solution.useCases.map((useCase) => (
                            <span
                              key={useCase}
                              className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
                            >
                              {useCase}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Button variant="gradient" size="lg" asChild>
                        <Link to="/#contact">
                          Request Demo
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>

                    <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      <div className={`absolute -inset-4 bg-gradient-to-br ${solution.gradient} rounded-3xl opacity-10 blur-2xl`} />
                      <div className={`relative aspect-square rounded-3xl bg-gradient-to-br ${solution.gradient} shadow-brand-lg flex items-center justify-center`}>
                        <solution.icon className="w-32 h-32 text-primary-foreground/30" />
                      </div>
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
                Transform Your Learning Experience
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                Ready to see our solutions in action? Schedule a personalized demo today.
              </p>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/#contact">
                  Schedule a Demo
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

export default Solutions;
