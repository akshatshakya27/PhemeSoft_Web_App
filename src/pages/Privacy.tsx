import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary-foreground/90 mb-6">
                <ShieldCheck className="w-4 h-4" />
                Privacy Policy
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground mb-6">
                Privacy Policy
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="text-xl text-primary-foreground/80 max-w-3xl leading-relaxed">
                We process personal data in line with our privacy commitments and applicable Indian law.
              </p>
            </ScrollReveal>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom max-w-4xl space-y-8">
            <ScrollReveal>
              <div className="p-8 rounded-3xl bg-grey-light border border-border space-y-4">
                <h2 className="text-2xl font-heading font-bold text-foreground">12. Data Protection and Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your data is processed in accordance with our Privacy Policy.
                </p>
                <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc pl-5">
                  <li>We comply with applicable Indian laws, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.</li>
                  <li>We implement reasonable physical, electronic, and administrative safeguards.</li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;