import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { ImageGallery } from "@/components/ui/image-gallery";
import { InsightCallout } from "@/components/ui/insight-callout";
import { ProjectHero } from "@/components/ui/project-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { motion } from "framer-motion";

export default function RatTracker() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-[#FAD765]/30">
      <Navigation />
      
      <ProjectHero 
        title="NYC Rat Tracker"
        subtitle="Gamifying urban pest reporting to engage citizens and improve city sanitation data."
        role="Product Designer"
        timeline="Fall 2025 • 3 Weeks"
        image="/images/rat-tracker-hero.jpg"
        color="#FAD765"
        number="02"
      />
      
      <main className="container max-w-4xl mx-auto px-6 pb-24">
        {/* Overview */}
        <SectionHeader number="01" title="Project Overview" color="#FAD765" />
        
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-4">The Problem</h3>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            New York currently lacks a channel that residents want to use consistently for reporting rat sightings. Reporting feels unpleasant, tedious, or pointless. Existing tools are too serious and bureaucratic.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            This creates a data gap: City agencies lack precise, real-time data needed for targeted cleanup, while residents feel helpless against the "unofficial roommates" of NYC.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-2xl bg-[#FAD765]/10 border border-[#FAD765]/20">
            <h3 className="text-xl font-bold mb-4 text-[#FAD765]">Ranger Mode</h3>
            <p className="text-muted-foreground">
              For "The Collector" persona. Motivated by exploration, humor, discovery, and collectibles. Gamified reporting that feels like Pokemon Go.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-[#9D89F5]/10 border border-[#9D89F5]/20">
            <h3 className="text-xl font-bold mb-4 text-[#9D89F5]">Walker Mode</h3>
            <p className="text-muted-foreground">
              For "The Avoider" persona. Motivated by safety, emotional reassurance, and predictable commuting. Heatmaps to avoid hotspots.
            </p>
          </div>
        </div>

        {/* Research */}
        <SectionHeader number="02" title="Research & Insights" color="#FAD765" />
        
        <InsightCallout 
          title="Dual Personas, Divergent Needs" 
          color="#FAD765"
        >
          We discovered two distinct user types: Miguel (The Collector) who treats sightings as anecdotes, and Sarah (The Avoider) who experiences genuine anxiety. Their opposing needs directly shaped the dual-mode interface.
        </InsightCallout>

        <InsightCallout 
          title="Gamification as Civic Duty" 
          color="#9D89F5"
          quote="You're not reporting rats. You're collecting NYC Rat Pokémon."
        >
          Reporting tools feel too serious. By framing it as a game, we encourage consistent contribution from users who would otherwise ignore the issue.
        </InsightCallout>

        {/* Design Process */}
        <SectionHeader number="03" title="Design Process" color="#FAD765" />
        
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6">AI-Assisted Prototyping</h3>
          <p className="text-muted-foreground mb-8">
            We used Figma Make to generate starting layouts and style variations. While it accelerated early stages, it struggled with precise pixel alignment and complex component logic, requiring significant manual refinement.
          </p>
          
          <ImageGallery 
            layout="masonry"
            images={[
              { src: "/images/rat-tracker-hero.jpg", alt: "Map Interface", caption: "Dual-mode map interface design" },
              { src: "/images/rat-tracker-hero.jpg", alt: "Character Design", caption: "Friendly avatar design system" },
              { src: "/images/rat-tracker-hero.jpg", alt: "Reporting Flow", caption: "Gamified reporting flow screens" },
              { src: "/images/rat-tracker-hero.jpg", alt: "Heatmap", caption: "Data visualization for rat hotspots" }
            ]} 
          />
        </div>

        {/* Final Deliverables */}
        <SectionHeader number="04" title="Final Deliverables" color="#FAD765" />
        
        <div className="space-y-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Collector Mode Flow</h3>
              <p className="text-muted-foreground mb-4">
                Login → Choose Ranger → Map → Filter Pins → Add Post → Rat-a-Dex.
              </p>
              <p className="text-muted-foreground">
                Designed around bright colors, friendly avatars, fast posting flow, and collectibles/badges.
              </p>
            </div>
            <div className="rounded-xl overflow-hidden border border-border/50 shadow-2xl">
              <img src="/images/rat-tracker-hero.jpg" alt="Collector Mode" className="w-full" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 rounded-xl overflow-hidden border border-border/50 shadow-2xl">
              <img src="/images/rat-tracker-hero.jpg" alt="Walker Mode" className="w-full" />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-2xl font-bold mb-4">Walker Mode Flow</h3>
              <p className="text-muted-foreground mb-4">
                Login → Choose Walker → Map → View density → Follow safer route.
              </p>
              <p className="text-muted-foreground">
                Designed around soft purple palette, no rat imagery, reduced visual noise, and reassurance language.
              </p>
            </div>
          </div>
        </div>

        {/* Learnings */}
        <SectionHeader number="05" title="What We Learned" color="#FAD765" />
        
        <div className="bg-secondary/5 p-8 rounded-2xl border border-border/50">
          <ul className="space-y-4 text-lg text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-[#FAD765] font-bold">01</span>
              AI accelerates the early stages, but requires careful oversight.
            </li>
            <li className="flex gap-3">
              <span className="text-[#FAD765] font-bold">02</span>
              Emotionally divergent personas require different UI tones.
            </li>
            <li className="flex gap-3">
              <span className="text-[#FAD765] font-bold">03</span>
              Dual-mode design is an effective way to support conflicting motivations within a single app.
            </li>
            <li className="flex gap-3">
              <span className="text-[#FAD765] font-bold">04</span>
              Static map layers are often necessary for prototyping unless real APIs are available.
            </li>
          </ul>
        </div>

      </main>
      
      <Footer />
    </div>
  );
}
