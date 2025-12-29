import { Mail, Phone, MapPin, Linkedin, Twitter, Github, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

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
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h3 className="text-xl sm:text-2xl font-bold font-heading tracking-tighter mb-3">
              Vision<span className="text-primary">2</span>Product
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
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
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-foreground mb-4 md:mb-6">Navigation</h4>
            <ul className="space-y-3 md:space-y-4">
              <li><button onClick={() => scrollToSection("services")} className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Services</button></li>
              <li><button onClick={() => scrollToSection("work")} className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Work</button></li>
              <li><button onClick={() => scrollToSection("about")} className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">About</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Contact</button></li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-foreground mb-4 md:mb-6">Services</h4>
            <ul className="space-y-3 md:space-y-4">
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">AI SaaS Dev</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">MVP Design</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Integration</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Dashboards</a></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-foreground mb-4 md:mb-6">Get in Touch</h4>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <a href="mailto:hello@vision2product.com" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors break-all">hello@vision2product.com</a>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <a href="tel:+919893199683" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">+91 9893199683</a>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-muted-foreground">Indore, Madhya Pradesh</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 md:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 text-center sm:text-left">
            <div className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Vision2Product. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6">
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
