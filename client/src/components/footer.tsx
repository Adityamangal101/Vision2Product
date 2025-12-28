import { Link } from "wouter";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="py-12 border-t border-white/5 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold font-heading tracking-tighter mb-2">
              NEXUS<span className="text-primary">AI</span>
            </h3>
            <p className="text-sm text-muted-foreground">
              Building the next generation of SaaS.
            </p>
          </div>

          <div className="flex gap-8">
            <button onClick={() => scrollToSection("services")} className="text-sm text-muted-foreground hover:text-primary transition-colors">Services</button>
            <button onClick={() => scrollToSection("work")} className="text-sm text-muted-foreground hover:text-primary transition-colors">Work</button>
            <button onClick={() => scrollToSection("contact")} className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</button>
          </div>

          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Nexus AI Agency
          </div>
        </div>
      </div>
    </footer>
  );
}
