import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

const projects = [
  {
    id: "headspace",
    title: "Headspace Onboarding",
    category: "UX Redesign",
    description: "Reducing activation cliff through emotional design and simplified flows.",
    image: "/images/headspace-hero.jpg",
    color: "#FF6B35",
    href: "/headspace"
  },
  {
    id: "rat-tracker",
    title: "NYC Rat Tracker",
    category: "Civic Tech & Gamification",
    description: "Transforming urban pest reporting into an engaging community game.",
    image: "/images/rat-tracker-hero.jpg",
    color: "#FAD765",
    href: "/rat-tracker"
  },
  {
    id: "align",
    title: "ALIGN Travel",
    category: "Product Design",
    description: "A modular travel companion that adapts to your journey in real-time.",
    image: "/images/align-hero.jpg",
    color: "#D7A5FF",
    href: "/align"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background z-10" />
          <img 
            src="/images/portfolio-hero.jpg" 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        
        <div className="container relative z-20 max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block py-1 px-3 rounded-full border border-white/10 bg-white/5 text-sm font-mono tracking-widest mb-8 text-muted-foreground">
              UX DESIGN PORTFOLIO
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-8 tracking-tight leading-none">
              Crafting <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/50">
                Digital Clarity
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
              Solving complex human problems through elegant, data-driven design systems.
            </p>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground/50">Selected Works</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
        </motion.div>
      </section>

      {/* Projects Section */}
      <section className="py-32 container max-w-6xl mx-auto px-6">
        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Text Content */}
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2 lg:pl-12' : 'lg:pr-12'}`}>
                <div className="flex items-center gap-3 mb-6">
                  <span 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: project.color }}
                  />
                  <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
                    {project.category}
                  </span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 group-hover:text-white/90 transition-colors">
                  {project.title}
                </h2>
                
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <Link href={project.href} className="inline-flex items-center gap-2 text-lg font-medium hover:gap-4 transition-all duration-300" style={{ color: project.color }}>
                  View Case Study <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              
              {/* Image Card */}
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <Link href={project.href} className="block relative rounded-2xl overflow-hidden aspect-[16/10] group-hover:shadow-2xl transition-all duration-500 border border-white/5">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* About Section */}
      <section className="py-32 bg-secondary/5 border-t border-border/50">
        <div className="container max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-8 border-2 border-white/10">
              <img src="/images/designer-avatar.jpg" alt="Designer" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-4xl font-serif font-bold mb-6">About the Designer</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              I'm a Product Designer focused on creating clarity from chaos. 
              With a background in psychology and visual arts, I build digital experiences 
              that are not just functional, but emotionally resonant.
            </p>
            <a href="mailto:hello@example.com" className="inline-block px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-white/90 transition-colors">
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
