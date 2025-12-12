import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  number: string | number;
  title: string;
  subtitle?: string;
  className?: string;
  color?: string;
}

export function SectionHeader({ number, title, subtitle, className, color = "var(--primary)" }: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4 mb-12 mt-24", className)}>
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4"
      >
        <div 
          className="flex items-center justify-center w-12 h-12 rounded-full text-xl font-bold text-white shadow-lg"
          style={{ backgroundColor: color }}
        >
          {number}
        </div>
        <h2 className="text-4xl font-serif font-bold text-foreground">{title}</h2>
      </motion.div>
      
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-muted-foreground max-w-2xl ml-16"
        >
          {subtitle}
        </motion.p>
      )}
      
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="h-[1px] w-full bg-border mt-4 origin-left"
      />
    </div>
  );
}
