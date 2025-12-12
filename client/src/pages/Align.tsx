import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { ImageGallery } from "@/components/ui/image-gallery";
import { InsightCallout } from "@/components/ui/insight-callout";
import { ProjectHero } from "@/components/ui/project-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { motion } from "framer-motion";

export default function Align() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-[#D7A5FF]/30">
      <Navigation />
      
      <ProjectHero 
        title="ALIGN Travel"
        subtitle="A modular travel companion that adapts to your journey in real-time, reducing stress and preserving spontaneity."
        role="Solo Project"
        timeline="Fall 2025 • 3 Weeks"
        image="/images/align-hero.jpg"
        color="#D7A5FF"
        number="03"
      />
      
      <main className="container max-w-4xl mx-auto px-6 pb-24">
        {/* Overview */}
        <SectionHeader number="01" title="Project Overview" color="#D7A5FF" />
        
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-4">The Problem</h3>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Travelers today don't struggle because they're unprepared — they struggle because the information they need is scattered, buried, or formatted for desktop instead of real life.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Users miss buses, fail to notice schedule conflicts, or scramble to find basics because confirmation emails hide details and PDFs aren't designed for mobile.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-xl bg-secondary/5 border border-border/50">
            <h4 className="font-bold mb-2 text-[#D7A5FF]">Reduces Stress</h4>
            <p className="text-sm text-muted-foreground">Surfaces critical details exactly when needed.</p>
          </div>
          <div className="p-6 rounded-xl bg-secondary/5 border border-border/50">
            <h4 className="font-bold mb-2 text-[#D7A5FF]">Adapts Dynamically</h4>
            <p className="text-sm text-muted-foreground">Adjusts to context rather than enforcing rigid plans.</p>
          </div>
          <div className="p-6 rounded-xl bg-secondary/5 border border-border/50">
            <h4 className="font-bold mb-2 text-[#D7A5FF]">Preserves Spontaneity</h4>
            <p className="text-sm text-muted-foreground">Allows freedom while providing a safety net.</p>
          </div>
        </div>

        {/* Research */}
        <SectionHeader number="02" title="Research & Insights" color="#D7A5FF" />
        
        <InsightCallout 
          title="The Planning Paradox" 
          color="#D7A5FF"
          quote="I want freedom… but when a bus is involved, I need the app to tell me immediately."
        >
          Too much planning is bad, but urgent planning is unavoidable. People avoid rigid itineraries but crave instant clarity when unexpected events occur.
        </InsightCallout>

        <InsightCallout 
          title="Invisible Math" 
          color="#2BB7A2"
        >
          Travelers don't want to calculate transit timing, distance between events, or buffer windows. They want the system to catch these dependencies automatically.
        </InsightCallout>

        {/* Design Process */}
        <SectionHeader number="03" title="Design Process" color="#D7A5FF" />
        
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6">From Chaos to Clarity</h3>
          <p className="text-muted-foreground mb-8">
            I initially jumped too quickly into high-fidelity, which exposed structural flaws. I stepped back to build a modular card system based on strict spacing rules and hierarchy.
          </p>
          
          <ImageGallery 
            layout="grid"
            images={[
              { src: "/images/align-hero.jpg", alt: "Modular System", caption: "Developing the modular card framework" },
              { src: "/images/align-hero.jpg", alt: "Typography", caption: "Notes-like typography for legibility" },
              { src: "/images/align-hero.jpg", alt: "Dark Mode", caption: "Low-saturation palette to reduce cognitive noise" }
            ]} 
          />
        </div>

        {/* Final Deliverables */}
        <SectionHeader number="04" title="Final Deliverables" color="#D7A5FF" />
        
        <div className="space-y-16">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-[#D7A5FF]">Modular Card Framework</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Everything becomes a manageable, movable card. Cards can expand, collapse, reorder, and reveal dependencies.
            </p>
            <div className="rounded-xl overflow-hidden border border-border/50 shadow-2xl">
              <img src="/images/align-hero.jpg" alt="Modular Cards" className="w-full" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#2BB7A2]">Quiet AI Layer</h3>
              <p className="text-muted-foreground">
                AI exists underneath, supporting without overpowering. It extracts info from emails, identifies missing dependencies, and warns about timing conflicts. Not a chatbot — a safety net.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#D7A5FF]">Calm Visual Language</h3>
              <p className="text-muted-foreground">
                Spacious layouts, limited colors, large tap targets, and consistent spacing. Purple + yellow complementary pair with low saturation to reduce cognitive noise.
              </p>
            </div>
          </div>
        </div>

        {/* Learnings */}
        <SectionHeader number="05" title="What I Learned" color="#D7A5FF" />
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-secondary/5 border border-border/50">
            <h4 className="text-xl font-bold mb-4">Key Takeaways</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>• Simplicity is harder — and more valuable — than complexity</li>
              <li>• Calm design requires strong restraint</li>
              <li>• Modular components need strict spacing rules</li>
              <li>• AI succeeds only when it disappears until needed</li>
            </ul>
          </div>
          <div className="p-8 rounded-2xl bg-secondary/5 border border-border/50">
            <h4 className="text-xl font-bold mb-4">Future Improvements</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>• Build full AI extraction pipeline</li>
              <li>• Develop "alignment mode" for real-time navigation</li>
              <li>• Create group/collaborative travel flows</li>
              <li>• Strengthen accessibility + dark mode</li>
            </ul>
          </div>
        </div>

      </main>
      
      <Footer />
    </div>
  );
}
