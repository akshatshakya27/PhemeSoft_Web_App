import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Building2, Stethoscope, Factory, ShoppingCart, Radio, Plane, Brain, Database, Cloud, Shield, Link2, Cpu, Fuel, Smartphone, Gamepad2, MonitorSmartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const industries = [
  { 
    icon: Building2, 
    name: "BFSI", 
    fullName: "Banking, Financial Services & Insurance",
    description: "Regulatory compliance, risk management, and customer service excellence training for financial professionals.",
    skills: ["Risk Management", "Regulatory Compliance", "Customer Relations", "Fintech"]
  },
  { 
    icon: Stethoscope, 
    name: "Healthcare", 
    fullName: "Healthcare & Life Sciences",
    description: "Clinical skills, patient care, and healthcare technology training for medical professionals.",
    skills: ["Clinical Skills", "Patient Care", "Medical Technology", "Healthcare IT"]
  },
  { 
    icon: Factory, 
    name: "Manufacturing", 
    fullName: "Manufacturing & Engineering",
    description: "Industry 4.0, automation, and quality management training for manufacturing excellence.",
    skills: ["Lean Manufacturing", "Quality Control", "Automation", "Safety Protocols"]
  },
  { 
    icon: ShoppingCart, 
    name: "Retail", 
    fullName: "Retail & E-commerce",
    description: "Customer experience, supply chain, and digital commerce training for retail success.",
    skills: ["Customer Experience", "Supply Chain", "Digital Commerce", "Analytics"]
  },
  { 
    icon: Radio, 
    name: "Telecommunications", 
    fullName: "Telecommunications",
    description: "Network management, 5G technologies, and customer service training for telecom professionals.",
    skills: ["Network Management", "5G Technologies", "Customer Service", "IoT"]
  },
  { 
    icon: Fuel, 
    name: "Oil & Gas", 
    fullName: "Oil & Gas & Energy",
    description: "Safety compliance, operational efficiency, and energy management training for resource industries.",
    skills: ["Safety Protocols", "Process Optimization", "Energy Management", "Compliance"]
  },
  { 
    icon: Plane, 
    name: "Aerospace & Defense", 
    fullName: "Aerospace & Defense",
    description: "Aviation safety, defense systems, and engineering excellence training for critical industries.",
    skills: ["Aviation Safety", "Systems Engineering", "Quality Assurance", "Security"]
  },
];

const technologies = [
  { 
    icon: Brain, 
    name: "Artificial Intelligence & Machine Learning",
    description: "From fundamentals to advanced applications in deep learning, NLP, and computer vision.",
    topics: ["Deep Learning", "NLP", "Computer Vision", "MLOps"]
  },
  { 
    icon: MonitorSmartphone, 
    name: "Mainframe Computing",
    description: "Enterprise mainframe systems, legacy application maintenance, and modern mainframe architecture.",
    topics: ["COBOL", "Systems Programming", "Enterprise Solutions", "Modernization"]
  },
  { 
    icon: Shield, 
    name: "Cybersecurity & Information Security",
    description: "Security frameworks, ethical hacking, and compliance training for secure operations.",
    topics: ["Ethical Hacking", "Security Frameworks", "Compliance", "Incident Response"]
  },
  { 
    icon: Database, 
    name: "Data Science & Analytics",
    description: "Comprehensive data analytics, visualization, and business intelligence training.",
    topics: ["Data Analytics", "Visualization", "Statistics", "Big Data"]
  },
  { 
    icon: Smartphone, 
    name: "Mobile Computing & App Development",
    description: "Native and cross-platform mobile development for iOS, Android, and progressive web apps.",
    topics: ["iOS Development", "Android Development", "Flutter", "React Native"]
  },
  { 
    icon: Cloud, 
    name: "Cloud Computing & DevOps",
    description: "Multi-cloud architecture, DevOps, and cloud-native application development.",
    topics: ["AWS", "Azure", "GCP", "DevOps"]
  },
  { 
    icon: Gamepad2, 
    name: "Graphics & Gaming",
    description: "Game development, 3D graphics, and interactive multimedia solutions.",
    topics: ["Unity", "Unreal Engine", "3D Graphics", "Game Physics"]
  },
  { 
    icon: Cpu, 
    name: "Internet of Things (IoT)",
    description: "Connected devices, edge computing, and industrial IoT applications.",
    topics: ["Edge Computing", "Sensors", "Industrial IoT", "Smart Devices"]
  },
  { 
    icon: Link2, 
    name: "Blockchain Technology",
    description: "Distributed ledger technology, smart contracts, and cryptocurrency fundamentals.",
    topics: ["Smart Contracts", "DeFi", "NFTs", "Enterprise Blockchain"]
  },
];

const Industries = () => {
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
                Industries & Technologies
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                Delivering industry-specific learning and technology solutions across diverse sectors and emerging technologies.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Industries */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                  Industry Expertise
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  Industries We Serve
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map((industry, index) => (
                <ScrollReveal key={industry.name} delay={index * 100}>
                  <div className="group h-full p-8 rounded-3xl bg-grey-light border border-border hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-2">
                    <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <industry.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-2">{industry.name}</h3>
                    <p className="text-sm text-primary mb-4">{industry.fullName}</p>
                    <p className="text-muted-foreground mb-6">{industry.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {industry.skills.map((skill) => (
                        <span key={skill} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="section-padding gradient-subtle">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center mb-16">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                  Technology Domains
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  Technologies We Master
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {technologies.map((tech, index) => (
                <ScrollReveal key={tech.name} delay={index * 100}>
                  <div className="group h-full p-8 rounded-3xl bg-card border border-border shadow-brand-sm hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-2">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all">
                      <tech.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-foreground mb-3">{tech.name}</h3>
                    <p className="text-muted-foreground mb-6">{tech.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {tech.topics.map((topic) => (
                        <span key={topic} className="text-xs px-2 py-1 rounded-full bg-grey-light border border-border text-muted-foreground">
                          {topic}
                        </span>
                      ))}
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
                Need Specialized Training?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
                We offer customized solutions for your specific industry and technology requirements.
              </p>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/#contact">
                  Discuss Your Needs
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

export default Industries;
