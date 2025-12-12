import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface ProjectHeroProps {
  title: string;
  subtitle: string;
  role: string;
  timeline: string;
  image: string;
  color: string;
  number: string;
  className?: string;
}

export function ProjectHero({ title, subtitle, role, timeline, image, color, number, className }: ProjectHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className={cn("relative min-h-[90vh] flex items-center justify-center overflow-hidden", className)}>
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background z-10" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="container relative z-20 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <span 
              className="flex items-center justify-center w-10 h-10 rounded-full text-sm font-bold text-white"
              style={{ backgroundColor: color }}
            >
              {number}
            </span>
            <span className="text-sm font-mono uppercase tracking-widest text-muted-foreground">
              {timeline} • {role}
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-foreground mb-6 leading-tight">
            {title}
          </h1>
          
          <p className="text-2xl md:text-3xl text-muted-foreground font-light leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
      </motion.div>
    </div>
  );
}
