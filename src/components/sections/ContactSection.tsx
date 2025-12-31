import { useState } from "react";
import { Mail, Phone, MapPin, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useToast } from "@/hooks/use-toast";
import { Map } from "@/components/Map";

export const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("https://formspree.io/f/xregyvgw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }),
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        toast({
          title: "Error",
          description: "Failed to send message. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-4">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-4">
              Let's Grow Together
            </h2>
            <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
              Ready to transform your workforce? Reach out and let's discuss your needs.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-6 gap-12">
          {/* Contact Info */}
          <ScrollReveal className="lg:col-span-2">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-heading font-bold text-primary-foreground mb-6">
                  Contact Information
                </h3>
                <p className="text-primary-foreground/70 mb-8">
                  Fill out the form and our team will get back to you within 24 hours.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { icon: Mail, label: "Email", value: "info@phemesoft.com", href: "mailto:info@phemesoft.com" },
                  { icon: Phone, label: "Phone", value: "080-41400440", href: "tel:080-41400440" },
                  { icon: MapPin, label: "Location", value: "No. 577 first floor, 11th Main Rd, 5th Block, Jayanagar, Bengaluru, Karnataka 560041", href: "https://maps.app.goo.gl/1ur1TqeF2pERSJ7a9" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-start gap-4 group"
                    target={item.label === "Location" ? "_blank" : undefined}
                    rel={item.label === "Location" ? "noopener noreferrer" : undefined}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary transition-colors flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm text-primary-foreground/60">{item.label}</div>
                      <div className={`text-primary-foreground font-medium group-hover:text-primary transition-colors break-words ${item.label === "Phone" || item.label === "Location" ? "number-font" : ""}`}>
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Map Container */}
              <div className="mt-10 h-48 rounded-2xl overflow-hidden border border-primary-foreground/20">
                <Map />
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal delay={200} className="lg:col-span-4">
            <form onSubmit={handleSubmit} className="p-8 md:p-10 pb-14 md:pb-20 rounded-3xl bg-background shadow-brand-lg">
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all number-font"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                  placeholder="Tell us about your training needs..."
                  required
                />
              </div>

              <Button type="submit" variant="gradient" size="xl" className="w-full" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send Message"}
                <Send className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
