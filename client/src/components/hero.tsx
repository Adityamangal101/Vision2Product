import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_digital_architecture_hero_background.png";

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 md:pt-24 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="AI Architecture" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 grid lg:grid-cols-2 gap-8 md:gap-12 items-center py-12 md:py-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs md:text-sm font-medium mb-4 md:mb-6"
          >
            AI SaaS Development Agency
          </motion.div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight mb-4 md:mb-6">
            We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">AI-Powered</span> SaaS Products
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 md:mb-8 leading-relaxed max-w-xl">
            From initial idea to scalable production application. We help founders and businesses launch intelligent software that solves real problems.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={scrollToContact}
                className="w-full sm:w-auto bg-primary hover:bg-primary/90 px-6 py-2 text-sm md:text-base"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="outline" 
                className="w-full sm:w-auto border-white/10 hover:bg-white/5 px-6 py-2 text-sm md:text-base"
                onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Our Work
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Animated Right Side - Interactive AI Visualization */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="hidden lg:flex items-center justify-center relative h-[500px]"
        >
          {/* Animated floating cards */}
          <div className="relative w-full h-full">
            {/* Main floating element */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-72 h-80 rounded-3xl overflow-hidden glass-card border border-primary/20 shadow-2xl"
            >
              <div className="w-full h-full bg-gradient-to-br from-primary/20 via-secondary/20 to-transparent flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(124,58,237,.1)_25%,rgba(124,58,237,.1)_50%,transparent_50%,transparent_75%,rgba(124,58,237,.1)_75%,rgba(124,58,237,.1))] bg-[length:40px_40px] animate-pulse"></div>
                <div className="text-center z-10 px-6">
                  <div className="text-5xl font-bold text-primary mb-3">AI</div>
                  <p className="text-sm text-muted-foreground">Intelligent Systems</p>
                </div>
              </div>
            </motion.div>

            {/* Secondary floating element */}
            <motion.div
              animate={{ 
                y: [0, 25, 0],
                x: [0, 15, 0],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-12 left-8 w-56 h-56 rounded-2xl glass-card border border-white/10 shadow-xl"
            >
              <div className="w-full h-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-3 rounded-full border-2 border-primary/50 border-t-primary animate-spin"></div>
                  <p className="text-xs text-muted-foreground">Building</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative orbiting dots */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-10 right-20 w-3 h-3 rounded-full bg-primary/60"></div>
              <div className="absolute bottom-32 right-10 w-2 h-2 rounded-full bg-primary/40"></div>
              <div className="absolute top-1/3 left-12 w-2 h-2 rounded-full bg-primary/50"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
