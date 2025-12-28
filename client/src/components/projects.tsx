import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import project1 from "@assets/generated_images/mobile_app_mockup_for_lost_&_found.png";
import project2 from "@assets/generated_images/ai_data_dashboard_interface.png";
import project3 from "@assets/generated_images/business_automation_workflow_diagram.png";

const projects = [
  {
    title: "Lost2Found",
    category: "Mobile SaaS",
    description: "A digital lost & found platform using AI image recognition to match lost items with found reports in real-time.",
    image: project1,
    tags: ["React Native", "Computer Vision", "Node.js"]
  },
  {
    title: "LogStream AI",
    category: "DevTools",
    description: "Intelligent log classification system that detects anomalies and predicts system failures before they happen.",
    image: project2,
    tags: ["Next.js", "Python", "TensorFlow"]
  },
  {
    title: "AutoFlow",
    category: "B2B Automation",
    description: "Visual workflow builder allowing enterprises to automate complex business logic with drag-and-drop ease.",
    image: project3,
    tags: ["React Flow", "LangChain", "PostgreSQL"]
  }
];

export default function Projects() {
  return (
    <section id="work" className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-12 md:mb-16"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">Selected Work</h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl">
              Real-world applications solving complex problems with AI.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-xl bg-card border border-white/5 shadow-2xl">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                      <span className="text-primary text-sm font-medium">{project.category}</span>
                    </div>
                    <Button size="icon" variant="ghost" className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink className="h-5 w-5" />
                    </Button>
                  </div>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-white/5 hover:bg-white/10 text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
