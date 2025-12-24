import { Check, Shield, Zap, Target, Award, Users } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const benefits = [
  { icon: Target, title: "Customized Training Programs", desc: "Tailored learning solutions aligned with your business goals and skill requirements." },
  { icon: Zap, title: "Flexible Learning Delivery", desc: "Online, offline, and hybrid training models designed for modern workforces." },
  { icon: Award, title: "Measurable Learning Outcomes", desc: "Advanced analytics and reporting to track learner progress, performance, and ROI." },
  { icon: Users, title: "Expert Facilitators", desc: "Training delivered by industry professionals with real-world expertise." },
  { icon: Shield, title: "Scalable Enterprise Solutions", desc: "Secure, enterprise-grade learning platforms that grow with your organization." },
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
                Why Choose Phemesoft
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
                Your Partner in
                <span className="gradient-text block sm:inline sm:ml-2">Workforce Excellence</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                We don’t just deliver training—we partner with organizations to create long-term workforce transformation through digital learning, skill-based training, and LMS solutions.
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

          </div>
        </div>
      </div>
    </section>
  );
};
