import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="py-24 border-t border-border/50 mt-24 bg-secondary/5">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif font-bold mb-8">Let's create something extraordinary.</h2>
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          Open for new opportunities and collaborations.
        </p>
        
        <div className="flex justify-center gap-8 mb-16">
          <a href="#" className="text-foreground hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="text-foreground hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="text-foreground hover:text-primary transition-colors">Email</a>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground pt-8 border-t border-border/10">
          <p>© 2025 UX Portfolio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <Link href="/headspace" className="hover:text-foreground transition-colors">Headspace</Link>
            <Link href="/rat-tracker" className="hover:text-foreground transition-colors">Rat Tracker</Link>
            <Link href="/align" className="hover:text-foreground transition-colors">ALIGN</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
