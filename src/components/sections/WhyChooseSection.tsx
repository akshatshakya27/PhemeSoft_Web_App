import { Check, Shield, Zap, Target, Award, Users, TrendingUp, Sparkles, Layers, Rocket } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const benefits = [
  { icon: Target, title: "Customized Training Programs", desc: "Tailored learning solutions aligned with your business goals and skill requirements." },
  { icon: Zap, title: "Flexible Learning Delivery", desc: "Online, offline, and hybrid training models designed for modern workforces." },
  { icon: Award, title: "Measurable Learning Outcomes", desc: "Advanced analytics and reporting to track learner progress, performance, and ROI." },
  { icon: Users, title: "Expert Facilitators", desc: "Training delivered by industry professionals with real-world expertise." },
  { icon: Shield, title: "Scalable Enterprise Solutions", desc: "Secure, enterprise-grade learning platforms that grow with your organization." },
];

const stats = [
  { value: "98%", label: "Client Satisfaction", icon: TrendingUp, color: "from-violet-500 to-purple-500" },
  { value: "50+", label: "Enterprise Clients", icon: Rocket, color: "from-violet-400 to-violet-600" },
  { value: "24/7", label: "Support Available", icon: Sparkles, color: "from-purple-400 to-violet-500" },
  { value: "100%", label: "Customizable", icon: Layers, color: "from-purple-500 to-indigo-600" },
];

export const WhyChooseSection = () => {
  return (
    <section className="section-padding gradient-subtle">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Modern Stats Grid */}
          <ScrollReveal>
            <div className="relative order-2 lg:order-1">
              <div className="absolute inset-0 gradient-primary rounded-3xl opacity-5 blur-3xl" />
              <div className="relative">
                {/* Featured Large Stat */}
                <div className="mb-6">
                  <div className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 md:p-10 shadow-2xl hover:shadow-3xl transition-all duration-300">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-violet-500/10 to-purple-500/10 transition-opacity duration-300" />
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-violet-500 to-purple-500 opacity-5 rounded-full blur-3xl -mr-20 -mt-20" />
                    
                    <div className="relative flex flex-row items-center justify-between gap-3 md:gap-6">
                      <div className="flex items-center gap-3 md:gap-6">
                        <div>
                          <div className="text-3xl md:text-6xl font-heading font-bold bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent number-font">
                            {stats[0].value}
                          </div>
                        </div>
                        <div>
                          <p className="text-slate-400 text-xs md:text-sm font-medium mb-0.5">Peak Performance</p>
                          <p className="text-slate-300 text-sm md:text-lg font-semibold">{stats[0].label}</p>
                        </div>
                      </div>
                      <div className="flex w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl bg-gradient-to-br from-violet-500 to-purple-500 items-center justify-center shadow-lg flex-shrink-0">
                        <TrendingUp className="w-7 h-7 md:w-10 md:h-10 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Stats Grid */}
                <div className="grid grid-cols-3 gap-2 md:gap-4">
                  {stats.slice(1).map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div key={i} className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-card border border-border hover:border-primary/50 p-3 md:p-6 hover:shadow-lg transition-all duration-300">
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${stat.color} transition-opacity duration-300`} />
                        <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-5 rounded-full blur-2xl -mr-12 -mt-12 transition-transform duration-300 group-hover:scale-150`} />
                        
                        <div className="relative">
                          <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br ${stat.color} p-1.5 md:p-2.5 mb-2 md:mb-4 shadow-lg`}>
                            <Icon className="w-full h-full text-white" />
                          </div>
                          <div className={`text-xl md:text-3xl font-heading font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1 number-font`}>
                            {stat.value}
                          </div>
                          <p className="text-xs md:text-sm text-muted-foreground font-medium">{stat.label}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl opacity-50" />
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
