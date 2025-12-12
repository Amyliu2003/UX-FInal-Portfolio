import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { ImageGallery } from "@/components/ui/image-gallery";
import { InsightCallout } from "@/components/ui/insight-callout";
import { ProjectHero } from "@/components/ui/project-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { StatsCard, StatsGrid } from "@/components/ui/stats-card";
import { motion } from "framer-motion";

export default function Headspace() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-[#FF6B35]/30">
      <Navigation />
      
      <ProjectHero 
        title="Headspace Onboarding"
        subtitle="Redesigning the first-time user experience to reduce drop-off and build emotional trust."
        role="UX Designer"
        timeline="Fall 2025 • 2 Hours"
        image="/images/headspace-hero.jpg"
        color="#FF6B35"
        number="01"
      />
      
      <main className="container max-w-4xl mx-auto px-6 pb-24">
        {/* Overview */}
        <SectionHeader number="01" title="Project Overview" color="#FF6B35" />
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-[#FF6B35]">!</span> The Problem
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Critical Drop-off in the First-Time User Experience (FTUE). The current flow is generic, too long, and prioritizes administrative tasks over core value. This creates an "Activation Cliff" where users abandon the app before experiencing its benefits.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-[#FF6B35]">🎯</span> Design Goal
            </h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2"><span className="text-[#FF6B35]">•</span> Reduce cognitive load</li>
              <li className="flex gap-2"><span className="text-[#FF6B35]">•</span> Improve emotional clarity and calm</li>
              <li className="flex gap-2"><span className="text-[#FF6B35]">•</span> Personalize the experience</li>
              <li className="flex gap-2"><span className="text-[#FF6B35]">•</span> Build early trust before monetization</li>
            </ul>
          </div>
        </div>

        <StatsGrid>
          <StatsCard 
            value="42%" 
            label="Goal Selection Drop-off" 
            description="Current flow is perceived as 'Generic' and 'Too Long'."
            color="#FF6B35"
            delay={0}
          />
          <StatsCard 
            value="27%" 
            label="24-Hour Activation" 
            description="Failure in handoff to core product value."
            color="#FAD765"
            delay={0.1}
          />
          <StatsCard 
            value="12%" 
            label="Retention (Week 1)" 
            description="Habit formation not initiated by current flow."
            color="#4A90E2"
            delay={0.2}
          />
        </StatsGrid>

        {/* Research */}
        <SectionHeader number="02" title="Research & Insights" color="#FF6B35" />
        
        <p className="text-lg text-muted-foreground mb-8">
          Because of time constraints, we focused on light-weight, high-impact methods including heuristic evaluation, rapid usability observations, and competitive analysis of Calm, Balance, and Finch.
        </p>

        <InsightCallout 
          title="Early paywall introduces anxiety" 
          color="#FF6B35"
          quote="I just want to see if this works for me, but they're asking for money before I even breathe."
        >
          Users encounter a paywall too quickly, facing unclear hierarchies and competing prompts before understanding the value or emotional tone of the product.
        </InsightCallout>

        <InsightCallout 
          title="Cognitive Overload" 
          color="#FAD765"
        >
          Overloaded goal lists make the user think too much. Icons and dots were ambiguous, causing misinterpretation. Task-like home feed makes mindfulness feel like homework.
        </InsightCallout>

        {/* Ideation */}
        <SectionHeader number="03" title="Ideation & Exploration" color="#FF6B35" />
        
        <div className="space-y-8 mb-12">
          <div className="p-8 rounded-2xl bg-secondary/10 border border-border/50">
            <h3 className="text-2xl font-bold mb-4">Early Decisions</h3>
            <ul className="grid md:grid-cols-2 gap-4">
              <li className="flex gap-3 items-start">
                <span className="text-[#FF6B35] font-bold">01</span>
                <span className="text-muted-foreground">Highlight the entire card instead of using tiny dots</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-[#FF6B35] font-bold">02</span>
                <span className="text-muted-foreground">Remove bright, overly energetic colors from high-stress moments</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-[#FF6B35] font-bold">03</span>
                <span className="text-muted-foreground">Reduce words → increase whitespace</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-[#FF6B35] font-bold">04</span>
                <span className="text-muted-foreground">Keep interaction steps minimal</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Design Process */}
        <SectionHeader number="04" title="Design Process" color="#FF6B35" />
        
        <div className="mb-12 w-full max-w-none -mx-6 md:-mx-12 lg:-mx-24 px-6 md:px-12 lg:px-24 bg-secondary/5 py-12">
          <div className="container max-w-6xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">Flow Evolution</h3>
            <p className="text-muted-foreground mb-8 max-w-3xl">
              We started by mapping the existing flow, identifying friction points, and then streamlining the experience to focus on core value delivery.
            </p>
            
            <ImageGallery 
              layout="masonry"
              images={[
                { src: "/images/headspace-initial-flow.png", alt: "Initial Flow", caption: "The original onboarding flow: lengthy, generic, and high-friction." },
                { src: "/images/headspace-trimmed-flow.png", alt: "Trimmed Flow", caption: "Our streamlined flow: focused, personalized, and reduced cognitive load." },
                { src: "/images/headspace-audit.png", alt: "Audit", caption: "Detailed audit of the existing flow identifying specific pain points." }
              ]} 
            />
          </div>
        </div>





        {/* Final Deliverables */}
        <SectionHeader number="05" title="Final Deliverables" color="#FF6B35" />
        
        <div className="space-y-24 mb-24">
          {/* Home Screen */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Adaptive Home Screen</h3>
              <p className="text-muted-foreground mb-6">
                We replaced time-of-day tasks with adaptive recommendations based on user goals. No more "homework" feel—just relevant content when you need it.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> No time-of-day pressure</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Personalized content feed</li>
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden border border-border/50 shadow-2xl bg-secondary/5">
              <img src="/images/headspace-final-deliverables.png" alt="Home Feed" className="w-full h-auto object-contain" />
            </div>
          </div>

          {/* Goal Selection */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 rounded-xl overflow-hidden border border-border/50 shadow-2xl bg-secondary/5">
              <img src="/images/headspace-goal-selection-v2.png" alt="Goal Selection" className="w-full h-auto object-contain" />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-2xl font-bold mb-4">Simplified Goal Selection</h3>
              <p className="text-muted-foreground mb-6">
                We drastically reduced the number of choices to prevent cognitive overload. Clear, human language helps users identify their needs instantly.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Fewer, clearer options</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Reduced decision fatigue</li>
              </ul>
            </div>
          </div>

          {/* Feature Introduction */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Feature Introduction</h3>
              <p className="text-muted-foreground mb-6">
                A consistent hierarchy and accessible text ensure users understand the value proposition before being asked to commit.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Clear value proposition</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Consistent visual hierarchy</li>
              </ul>
            </div>
            <div className="rounded-xl overflow-hidden border border-border/50 shadow-2xl bg-secondary/5">
              <img src="/images/headspace-home-feed.png" alt="Feature Intro" className="w-full h-auto object-contain" />
            </div>
          </div>

          {/* Trial Screen */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 rounded-xl overflow-hidden border border-border/50 shadow-2xl bg-secondary/5">
              <img src="/images/headspace-trial-comparison.png" alt="Trial Screen" className="w-full h-auto object-contain" />
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-2xl font-bold mb-4">Frictionless Trial</h3>
              <p className="text-muted-foreground mb-6">
                We introduced a conceptual 48-hour frictionless trial that requires no credit card, building trust before asking for payment.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> No credit card required</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35]" /> Builds trust first</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Reflection */}
        <SectionHeader number="06" title="Reflection" color="#FF6B35" />
        
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="p-6 rounded-xl bg-secondary/5 border border-border/50">
            <h4 className="text-lg font-bold mb-4 text-[#FF6B35] flex items-center gap-2">
              <span>👍</span> What Went Well
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-2 items-start">
                <span className="text-[#FF6B35] mt-1">•</span>
                <span>Cognitive load was significantly reduced by simplifying choices.</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-[#FF6B35] mt-1">•</span>
                <span>Calm design principles (spacing, rhythm, tone) created a more welcoming atmosphere.</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-[#FF6B35] mt-1">•</span>
                <span>Trust was prioritized over immediate monetization, leading to better long-term retention potential.</span>
              </li>
            </ul>
          </div>
          <div className="p-6 rounded-xl bg-secondary/5 border border-border/50">
            <h4 className="text-lg font-bold mb-4 text-[#4A90E2] flex items-center gap-2">
              <span>🔧</span> What Could Be Improved
            </h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-2 items-start">
                <span className="text-[#4A90E2] mt-1">•</span>
                <span>Angled texts in the UI are not fully meeting accessibility standards.</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-[#4A90E2] mt-1">•</span>
                <span>The orange accent color could be shifted to yellow for better anxiety reduction.</span>
              </li>
              <li className="flex gap-2 items-start">
                <span className="text-[#4A90E2] mt-1">•</span>
                <span>Further testing on goal categories to ensure they resonate with all user segments.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* What I Learned */}
        <SectionHeader number="07" title="What I Learned" color="#FF6B35" />
        
        <div className="mb-16">
          <ul className="grid md:grid-cols-2 gap-x-12 gap-y-8 text-lg text-muted-foreground">
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] font-bold mt-1">•</span>
              <span><strong className="text-foreground">Emotional design increases activation.</strong> Users are more likely to engage when the interface feels welcoming and calm.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] font-bold mt-1">•</span>
              <span><strong className="text-foreground">Early “quick wins” are crucial for habit-building apps.</strong> Giving users a sense of accomplishment early on encourages retention.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] font-bold mt-1">•</span>
              <span><strong className="text-foreground">Paywalls should follow value demonstration, not precede it.</strong> Asking for money before showing value creates friction and anxiety.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] font-bold mt-1">•</span>
              <span><strong className="text-foreground">Personalization doesn’t need complexity — mood-based is enough.</strong> Simple inputs can lead to highly relevant experiences without overwhelming the user.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] font-bold mt-1">•</span>
              <span><strong className="text-foreground">Microcopy drastically affects perceived pressure and engagement.</strong> The right words can reduce anxiety and guide users smoothly.</span>
            </li>
          </ul>
        </div>

        {/* Credit & Transparency */}
        <SectionHeader number="08" title="Credit & Transparency" color="#FF6B35" />
        
        <div className="p-8 rounded-2xl bg-secondary/5 border border-border/50 mb-16">
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] mt-1">✦</span>
              <span><strong>Team Format:</strong> 4 teammates, each redesigning one screen</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] mt-1">✦</span>
              <span><strong>Time Limit:</strong> 2-hour in-class sprint</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] mt-1">✦</span>
              <span><strong>My Screen Contribution:</strong> Adaptive home feed redesign (removing time-based tasks, switching to full-card highlight, reducing anxiety through color changes)</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] mt-1">✦</span>
              <div className="flex flex-col gap-1">
                <span><strong>Teammates’ Contributions:</strong></span>
                <ul className="list-disc list-inside pl-2 space-y-1 opacity-80">
                  <li>Goal selection simplification</li>
                  <li>Feature intro screen redesign</li>
                  <li>Trial paywall concept</li>
                </ul>
              </div>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] mt-1">✦</span>
              <span><strong>Tools Used:</strong> Figma</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-[#FF6B35] mt-1">✦</span>
              <span><strong>External assets:</strong> Headspace screenshots, brand references</span>
            </li>
          </ul>
        </div>



      </main>
      
      <Footer />
    </div>
  );
}
