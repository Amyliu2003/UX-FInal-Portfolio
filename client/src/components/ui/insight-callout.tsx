import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface InsightCalloutProps {
  title: string;
  children: React.ReactNode;
  quote?: string;
  color?: string;
  className?: string;
}

export function InsightCallout({ title, children, quote, color = "var(--primary)", className }: InsightCalloutProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        "relative p-8 rounded-xl bg-secondary/30 border border-border my-8 overflow-hidden",
        className
      )}
    >
      <div 
        className="absolute top-0 left-0 w-1 h-full"
        style={{ backgroundColor: color }}
      />
      
      <div className="flex items-start gap-3 mb-4">
        <Star className="w-6 h-6 mt-1 fill-current" style={{ color }} />
        <h3 className="text-2xl font-bold text-foreground">{title}</h3>
      </div>
      
      <div className="text-lg text-muted-foreground leading-relaxed pl-9">
        {children}
      </div>
      
      {quote && (
        <div className="mt-6 pl-9 pt-6 border-t border-border/50">
          <p className="text-xl font-serif italic text-foreground/90">
            "{quote}"
          </p>
        </div>
      )}
    </motion.div>
  );
}
