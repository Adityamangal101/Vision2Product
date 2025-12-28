import { Mail, Phone, MapPin, Linkedin, Twitter, Github, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary/30 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold font-heading tracking-tighter mb-3">
              NEXUS<span className="text-primary">AI</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Transforming ideas into intelligent, scalable SaaS solutions for the modern web.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg border border-white/10 hover:border-primary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg border border-white/10 hover:border-primary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-all">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg border border-white/10 hover:border-primary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-all">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><button onClick={() => scrollToSection("services")} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">Services <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100" /></button></li>
              <li><button onClick={() => scrollToSection("work")} className="text-sm text-muted-foreground hover:text-primary transition-colors">Work</button></li>
              <li><button onClick={() => scrollToSection("about")} className="text-sm text-muted-foreground hover:text-primary transition-colors">About</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</button></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">AI SaaS Dev</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">MVP Design</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Integration</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboards</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-foreground mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:hello@nexusai.agency" className="text-sm text-muted-foreground hover:text-primary transition-colors">hello@nexusai.agency</a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+1234567890" className="text-sm text-muted-foreground hover:text-primary transition-colors">+1 (234) 567-890</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Nexus AI Agency. All rights reserved.
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Cookie Policy</a>
            </div>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-lg border border-white/10 hover:border-primary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-all hover:bg-primary/10"
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Decorative gradient orb */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
    </footer>
  );
}
