import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Youtube, Instagram } from "lucide-react";
import Aurora from "./Aurora";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground relative overflow-hidden">
      {/* Aurora Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <Aurora 
          colorStops={['#2D1150', '#2D1150', '#2D1150']} 
          amplitude={1.2} 
          blend={0.6}
          speed={0.5}
        />
      </div>
      
      {/* Content Wrapper */}
      <div className="relative z-10">
      {/* Main Footer */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1 - Company Info */}
          <div className="space-y-4 lg:space-y-6">
            <div className="flex items-center gap-2">
              <img 
                src="/logo.svg" 
                alt="Phemesoft Logo" 
                className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 object-contain flex-shrink-0"
              />
              <div className="flex flex-col min-w-0 flex-1">
                <span className="font-heading font-bold text-sm sm:text-base lg:text-xl">PHEMESOFT</span>
                <span className="text-[9px] sm:text-[10px] lg:text-xs text-primary-foreground/70">Software That Matters</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-[11px] sm:text-xs lg:text-sm leading-relaxed">
              Transforming workforce excellence through skill-based learning, technology innovation, and bridging academia with industry.
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 lg:gap-4">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/company/phemesoftware-pvt-ltd/" },
                { Icon: Twitter, href: "https://x.com/" },
                { Icon: Facebook, href: "https://www.facebook.com/" },
                { Icon: Instagram, href: "https://www.instagram.com/phemesoft/?utm_source=ig_web_button_share_sheet" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300"
                  target={item.href !== "#" ? "_blank" : undefined}
                  rel={item.href !== "#" ? "noopener noreferrer" : undefined}
                >
                  <item.Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="font-heading font-semibold text-xs sm:text-sm lg:text-lg">Quick Links</h4>
            <ul className="space-y-3 sm:space-y-4">
              {[
                { label: "About Us", to: "/about" },
                { label: "Our Services", to: "/services" },
                { label: "Industries", to: "/industries" },
                { label: "Partnerships", to: "/partnerships" },
                { label: "Contact", to: "/#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:pl-2 transition-all duration-300 text-[11px] sm:text-xs lg:text-sm block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="font-heading font-semibold text-xs sm:text-sm lg:text-lg">Our Services</h4>
            <ul className="space-y-2 sm:space-y-3">
              {["Skill-Based Learning", "Curriculum & Content Development", "Training & Workshops", "LMS Solutions"].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="text-primary-foreground/70 hover:text-primary-foreground hover:pl-2 transition-all duration-300 text-[11px] sm:text-xs lg:text-sm block"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="font-heading font-semibold text-xs sm:text-sm lg:text-lg">Contact Us</h4>
            <ul className="space-y-4 sm:space-y-5">
              <li className="flex items-start gap-2 sm:gap-3">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[9px] sm:text-[10px] lg:text-sm text-primary-foreground/70">Email</p>
                  <a href="mailto:info@phemesoft.com" className="text-[11px] sm:text-xs lg:text-sm hover:text-primary transition-colors break-all">
                    info@phemesoft.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[9px] sm:text-[10px] lg:text-sm text-primary-foreground/70">Phone</p>
                  <a href="tel:080-41400440" className="text-[11px] sm:text-xs lg:text-sm hover:text-primary transition-colors number-font">
                    080-41400440
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[9px] sm:text-[10px] lg:text-sm text-primary-foreground/70">Location</p>
                  <p className="text-[11px] sm:text-xs lg:text-sm number-font">No. 577 first floor, 11th Main Rd, 5th Block, Jayanagar, Bengaluru, Karnataka 560041</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Watermark */}
        <div className="relative mt-12 lg:mt-16 overflow-hidden">
          <div className="text-center text-[70px] sm:text-[90px] md:text-[130px] lg:text-[180px] xl:text-[240px] font-heading font-bold text-primary-foreground/5 leading-none select-none whitespace-nowrap">
            Phemesoft
          </div>
        </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs sm:text-sm text-primary-foreground/60 text-center sm:text-left">
            © {currentYear} PHEMESOFT. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <Link to="/privacy" className="text-xs sm:text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs sm:text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
};
