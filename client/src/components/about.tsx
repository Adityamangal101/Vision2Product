import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Production-Ready Architecture",
  "Scalable Cloud Infrastructure",
  "Modern Tech Stack (React, Node, Python)",
  "Security & Compliance First"
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-6 leading-tight">
              We build software that <br/>
              <span className="text-primary">means business.</span>
            </h2>
            <div className="space-y-4 md:space-y-6 text-base md:text-lg text-muted-foreground">
              <p>
                Nexus AI isn't just another dev shop. We are a technical partner for founders and enterprises who need to move fast without breaking things.
              </p>
              <p>
                Our focus is simple: clean code, scalable architecture, and user experiences that convert. We don't just write software; we engineer solutions that solve actual business problems.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20 p-1">
              <div className="w-full h-full bg-card rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
                <div className="text-center p-8 z-10">
                  <div className="text-6xl font-bold font-heading text-primary mb-2">50+</div>
                  <div className="text-xl font-medium text-muted-foreground">SaaS Products Launched</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
