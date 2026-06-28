import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight, Code2, Palette, ShieldAlert, Sparkles, Layout } from "lucide-react";

interface HeroScrollStoryProps {
  portraitImg: string;
}

export function HeroScrollStory({ portraitImg }: HeroScrollStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Soft springs for organic motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 22,
    mass: 0.15
  });

  // Folder animations
  const folderOpacity = useTransform(smoothProgress, [0.0, 0.22, 0.30], [1.0, 1.0, 0.0]);
  const folderY = useTransform(smoothProgress, [0.0, 0.25, 0.35], [180, 0, 300]);
  const folderScale = useTransform(smoothProgress, [0.0, 0.25, 0.35], [0.9, 1.0, 0.85]);
  const folderFrontRotate = useTransform(smoothProgress, [0.0, 0.20], [0, -110]);
  const folderFrontOpacity = useTransform(smoothProgress, [0.0, 0.15, 0.22, 0.30], [1.0, 1.0, 0.8, 0.0]);

  // Heading & CTAs: wait for folder extraction, then fade out and slide up
  const textOpacity = useTransform(smoothProgress, [0.0, 0.35, 0.55], [1.0, 1.0, 0.0]);
  const textY = useTransform(smoothProgress, [0.0, 0.35, 0.55], [0, 0, -100]);
  const textScale = useTransform(smoothProgress, [0.0, 0.35, 0.55], [1.0, 1.0, 0.92]);

  // Floating Design Card (Left): slides out of folder, then spreads left and rotates away
  const leftCardX = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.80], [360, 0, 0, -420]);
  const leftCardY = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.80], [180, 0, 0, 50]);
  const leftCardRotate = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.80], [12, -6, -6, -24]);
  const leftCardOpacity = useTransform(smoothProgress, [0.0, 0.20, 0.35, 0.73], [0.0, 1.0, 1.0, 0.0]);
  const leftCardScale = useTransform(smoothProgress, [0.0, 0.25, 0.35, 1.0], [0.7, 1.0, 1.0, 1.0]);

  // Floating Development Card (Right): slides out of folder, then spreads right and rotates away
  const rightCardX = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.80], [-360, 0, 0, 420]);
  const rightCardY = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.80], [180, 0, 0, 50]);
  const rightCardRotate = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.80], [-12, 6, 6, 24]);
  const rightCardOpacity = useTransform(smoothProgress, [0.0, 0.20, 0.35, 0.73], [0.0, 1.0, 1.0, 0.0]);
  const rightCardScale = useTransform(smoothProgress, [0.0, 0.25, 0.35, 1.0], [0.7, 1.0, 1.0, 1.0]);

  // Central Portal Card: slides out of folder, then scales up to cover the screen and loses its border radius
  const portalScale = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.85], [0.85, 1.0, 1.0, 3.2]);
  const portalY = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.85], [180, 0, 0, -10]);
  const portalBorderRadius = useTransform(smoothProgress, [0.0, 0.35, 0.55, 0.82], ["2rem", "2rem", "2rem", "0rem"]);
  const portalOpacity = useTransform(smoothProgress, [0.0, 0.25, 0.35, 0.82, 0.90], [0.6, 1.0, 1.0, 1.0, 0.95]);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full">
      {/* Sticky viewport child */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background">
        
        <div className="absolute inset-0 -z-20 bg-gradient-to-b from-background/10 via-background/40 to-background pointer-events-none" />

        {/* Text Area (Centered at the top of the viewport) */}
        <motion.div
          style={{ opacity: textOpacity, y: textY, scale: textScale }}
          className="absolute top-[12vh] flex flex-col items-center text-center px-6 z-30 max-w-4xl"
        >
          {/*<span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground backdrop-blur-sm mb-6">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Available for new projects
          </span> */}
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-7xl">
            Designing calm interfaces <br />
            for <span className="text-gradient inline-block py-1">restless products.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            I'm Sameer - a Project Manager, Web Developer, and Designer crafting modern, user-focused digital products.
          </p>
        </motion.div>

        {/* Dynamic Zoom Portal & Environment Grid */}
        <div 
          style={{ perspective: 1200 }}
          className="relative w-full max-w-7xl px-6 flex items-center justify-center mt-[22vh] md:mt-[24vh] lg:mt-[26vh] z-20"
        >
          
          {/* Folder Back Cover */}
          <motion.div
            style={{
              opacity: folderOpacity,
              y: folderY,
              scale: folderScale,
            }}
            className="absolute w-[94%] sm:w-[600px] md:w-[700px] lg:w-[760px] aspect-[16/10] bg-[#151324]/90 border border-white/10 rounded-2xl shadow-2xl z-10 pointer-events-none origin-center"
          >
            <div className="absolute -top-7 left-6 h-7 w-[140px] bg-[#151324]/90 border-t border-x border-white/10 rounded-t-xl flex items-center justify-center">
              <span className="text-[9px] font-mono tracking-wider text-muted-foreground font-bold uppercase">Workspace.src</span>
            </div>
          </motion.div>

          {/* Left Floating Card: Design System Mockup */}
          <motion.div
            style={{ x: leftCardX, y: leftCardY, rotate: leftCardRotate, opacity: leftCardOpacity, scale: leftCardScale }}
            className="absolute left-6 lg:left-12 w-[220px] lg:w-[260px] p-5 rounded-2xl border border-white/10 bg-card/70 backdrop-blur-md shadow-elegant hidden md:block select-none z-20"
          >
            <div className="flex items-center gap-2 text-accent-pink">
              <Palette className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Design System</span>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-3 rounded bg-white/5 w-3/4" />
              <div className="h-3 rounded bg-white/5 w-1/2" />
              <div className="flex gap-2 pt-2">
                <div className="h-5 w-12 rounded-full bg-primary/20 border border-primary/30" />
                <div className="h-5 w-16 rounded-full bg-accent-cyan/20 border border-accent-cyan/30" />
              </div>
            </div>
          </motion.div>

          {/* Right Floating Card: Analytics / Sprint Board */}
          <motion.div
            style={{ x: rightCardX, y: rightCardY, rotate: rightCardRotate, opacity: rightCardOpacity, scale: rightCardScale }}
            className="absolute right-6 lg:right-12 w-[220px] lg:w-[260px] p-5 rounded-2xl border border-white/10 bg-card/70 backdrop-blur-md shadow-elegant hidden md:block select-none z-20"
          >
            <div className="flex items-center gap-2 text-accent-cyan">
              <Layout className="h-4 w-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Workspace Metrics</span>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">Velocity</span>
                <span className="text-white font-bold font-mono">98%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full bg-gradient-hero w-[98%]" />
              </div>
              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-muted-foreground">Cycle Time</span>
                <span className="text-white font-bold font-mono">4.2 days</span>
              </div>
            </div>
          </motion.div>

          {/* Central Portal Card: Zooming Studio Interface */}
          <motion.div
            style={{ 
              scale: portalScale, 
              y: portalY, 
              borderRadius: portalBorderRadius,
              opacity: portalOpacity
            }}
            className="w-[92%] sm:w-[580px] md:w-[680px] lg:w-[740px] aspect-[16/10] bg-card/50 border border-white/10 shadow-2xl relative overflow-hidden backdrop-blur-2xl origin-center z-20"
          >
            {/* Full-Screen Workspace inside */}
            <div className="w-full h-full grid grid-cols-1 md:grid-cols-[0.42fr_0.58fr] bg-card/10 overflow-hidden">
              
              {/* Left Column: Portrait image with smooth neutral gradient cover */}
              <div className="relative h-full overflow-hidden border-r border-white/5 hidden md:block select-none">
                <img 
                  src={portraitImg} 
                  alt="Sameer Dube" 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/80" />
              </div>

              {/* Right Column: Console Studio Panel */}
              <div className="p-6 md:p-8 flex flex-col justify-between h-full relative">
                
                {/* Window Top Controls Bar */}
                <div className="flex items-center justify-between border-b border-white/5 pb-4 select-none">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[9px] tracking-widest text-muted-foreground uppercase font-mono font-bold">sameer_studio.json</span>
                </div>

                {/* Main Code JSON Output */}
                <div className="my-auto space-y-4 text-left font-mono py-6">
                  <div className="text-primary text-[11px] sm:text-xs">const sameerDube = &#123;</div>
                  <div className="pl-4 text-muted-foreground text-[10px] sm:text-[11px] leading-relaxed">
                    role: <span className="text-white">"Jr. Project Manager"</span>,<br />
                    focus: <span className="text-accent-cyan">"Web Dev & manage"</span>,<br />
                    stack: [<span className="text-accent-pink">"React"</span>, <span className="text-accent-pink">"Framer Motion"</span>],<br />
                    status: <span className="text-white">"Available for Projects"</span>
                  </div>
                  <div className="text-primary text-[11px] sm:text-xs">&#125;;</div>
                </div>

                {/* Footer status line */}
                <div className="flex items-center justify-between border-t border-white/5 pt-4 text-[9px] text-muted-foreground select-none font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span>Live Studio Connected</span>
                  </div>
                  <span>UTF-8</span>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Folder Front Cover */}
          <motion.div
            style={{
              opacity: folderFrontOpacity,
              y: folderY,
              scale: folderScale,
              rotateX: folderFrontRotate,
              transformOrigin: "bottom",
            }}
            className="absolute w-[94%] sm:w-[600px] md:w-[700px] lg:w-[760px] aspect-[16/10] bg-gradient-to-b from-[#1c1a30] to-[#121020] border border-white/15 rounded-2xl shadow-[0_-10px_30px_rgba(0,0,0,0.6)] z-25 pointer-events-none origin-bottom flex flex-col justify-between p-6 sm:p-8"
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-primary font-bold uppercase">Sameer Studio // Portfolio</span>
              </div>
              <span className="text-[9px] font-mono text-muted-foreground/60">v1.2.0</span>
            </div>
            
            <div className="border-t border-white/5 pt-4 sm:pt-6 flex justify-between items-end">
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Active Assets</div>
                <div className="text-xs font-bold text-white font-mono">3 ITEMS SECURED</div>
              </div>
              <div className="text-[9px] font-mono text-muted-foreground/40 text-right">
                scroll down to extract
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
