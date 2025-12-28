import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Code2, Rocket, BrainCircuit, LayoutDashboard } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "AI SaaS Development",
    description: "Full-cycle development of intelligent applications using cutting-edge AI models and robust backend architecture."
  },
  {
    icon: Rocket,
    title: "MVP to Production",
    description: "Rapid prototyping to validate ideas, followed by scalable engineering to handle growth and production loads."
  },
  {
    icon: BrainCircuit,
    title: "AI Integrations",
    description: "Seamless integration of LLMs (OpenAI, Anthropic) and custom ML models into existing business workflows."
  },
  {
    icon: LayoutDashboard,
    title: "B2B Dashboards",
    description: "Custom, high-performance admin panels and customer-facing dashboards designed for complex data visualization."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">Our Expertise</h2>
          <p className="text-muted-foreground text-base md:text-lg">
            We combine engineering excellence with AI capabilities to build software that defines the future.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass-card border-white/5 h-full hover:border-primary/50 transition-colors duration-300">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
