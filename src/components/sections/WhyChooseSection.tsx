import { Link } from "react-router-dom";
import { ArrowRight, Check, Shield, Zap, Target, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";

const benefits = [
  { icon: Target, title: "Customized Training Plans", desc: "Tailored programs designed specifically for your organization's needs and goals." },
  { icon: Zap, title: "Flexible Delivery", desc: "Online, offline, or hybrid learning options to suit your team's preferences." },
  { icon: Award, title: "Measurable Outcomes", desc: "Clear metrics and analytics to track learning progress and ROI." },
  { icon: Users, title: "Expert Facilitators", desc: "Industry professionals with real-world experience leading your training." },
  { icon: Shield, title: "Scalable Solutions", desc: "Enterprise-grade platforms that grow with your organization." },
];

export const WhyChooseSection = () => {
  return (
    <section className="section-padding gradient-subtle">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <ScrollReveal>
            <div className="relative order-2 lg:order-1">
              <div className="absolute inset-0 gradient-primary rounded-3xl opacity-5" />
              <div className="relative p-8 md:p-12 rounded-3xl bg-card border border-border shadow-brand-lg">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: "98%", label: "Client Satisfaction" },
                    { value: "50+", label: "Enterprise Clients" },
                    { value: "24/7", label: "Support Available" },
                    { value: "100%", label: "Customizable" },
                  ].map((stat, i) => (
                    <div key={i} className="text-center p-6 rounded-2xl bg-grey-light hover:bg-primary/5 transition-colors">
                      <div className="text-3xl font-heading font-bold gradient-text mb-1">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                Why Choose Us
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
                Your Partner in 
                <span className="gradient-text"> Excellence</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                We don't just deliver training – we partner with you to create lasting transformation in your workforce capabilities.
              </p>
            </ScrollReveal>

            <div className="space-y-5 mb-10">
              {benefits.map((benefit, index) => (
                <ScrollReveal key={benefit.title} delay={300 + index * 80}>
                  <div className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors">
                      <Check className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-foreground">{benefit.title}</h4>
                      <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={700}>
              <Button variant="gradient" size="lg" asChild>
                <Link to="/about">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
