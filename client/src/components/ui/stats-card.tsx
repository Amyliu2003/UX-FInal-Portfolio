import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface StatsCardProps {
  value: string;
  label: string;
  description: string;
  color?: string;
  className?: string;
  delay?: number;
}

export function StatsCard({ value, label, description, color = "var(--primary)", className, delay = 0 }: StatsCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={cn(
        "flex flex-col p-8 rounded-2xl bg-card border border-border/50 hover:border-border transition-colors relative overflow-hidden group",
        className
      )}
    >
      <div 
        className="absolute top-0 left-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: color }}
      />
      
      <span 
        className="text-7xl font-bold font-serif mb-4 tracking-tight"
        style={{ color }}
      >
        {value}
      </span>
      
      <span 
        className="text-sm font-bold uppercase tracking-wider mb-2 text-muted-foreground"
        style={{ color: color }}
      >
        {label}
      </span>
      
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export function StatsGrid({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-6 my-12", className)}>
      {children}
    </div>
  );
}
