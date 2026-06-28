import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Code2, Palette, ShieldAlert, ArrowDownRight, Layers, Lightbulb, Target } from "lucide-react";
import { BorderGlow } from "./BorderGlow";

interface AboutSplitScrollProps {
  portraitImg: string;
}

interface StageDetail {
  id: number;
  role: string;
  subtitle: string;
  tagline: string;
  icon: any;
  colorClass: string;
  glowColor: string;
  details: string[];
}

export function AboutSplitScroll({ portraitImg }: AboutSplitScrollProps) {
  const [activeStage, setActiveStage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const stages: StageDetail[] = [
    {
      id: 0,
      role: "The Strategist",
      subtitle: "PROJECT MANAGEMENT",
      tagline: "Scoping, Planning & Delivering Value",
      icon: <Target className="h-6 w-6" />,
      colorClass: "text-primary border-primary/20 bg-primary/5",
      glowColor: "rgba(245, 180, 60, 0.25)", // Amber glow
      details: ["Requirement Analysis", "Timeline Management", "Stakeholder Communication"]
    },
    {
      id: 1,
      role: "The Engineer",
      subtitle: "FRONTEND ENGINEERING",
      tagline: "Clean, Responsive & Fast Architectures",
      icon: <Code2 className="h-6 w-6" />,
      colorClass: "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5",
      glowColor: "rgba(80, 200, 230, 0.25)", // Cyan glow
      details: ["React & TypeScript", "Tailwind CSS & Styling", "Motion & Framer Work"]
    },
    {
      id: 2,
      role: "The Creative",
      subtitle: "PRODUCT DESIGN",
      tagline: "Aesthetics, Layouts & Micro-interactions",
      icon: <Palette className="h-6 w-6" />,
      colorClass: "text-accent-pink border-accent-pink/20 bg-accent-pink/5",
      glowColor: "rgba(232, 90, 170, 0.25)", // Magenta glow
      details: ["UI/UX Prototyping", "Design Systems", "Interactive Delights"]
    }
  ];

  // Stage styles for visual column portrait image
  const getPortraitStyle = (stage: number) => {
    switch (stage) {
      case 0:
        return { scale: 1, rotate: 2, borderRadius: "2rem" };
      case 1:
        return { scale: 1.05, rotate: -2, borderRadius: "2.5rem" };
      case 2:
        return { scale: 0.98, rotate: 0, borderRadius: "1.75rem" };
      default:
        return { scale: 1, rotate: 0 };
    }
  };

  return (
    <div ref={containerRef} className="relative w-full bg-background/50">
      
      {/* Sticky layout container */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:gap-16 lg:grid-cols-[1fr_1.3fr] lg:items-start relative">
          
          {/* Sticky Visual Stage (Left Column) */}
          <div className="lg:sticky lg:top-0 lg:h-screen flex items-center py-12 lg:py-0 z-20">
            <div className="relative w-full aspect-[4/5] max-w-[420px] mx-auto lg:max-w-none">
              
              {/* Dynamic Glow Blob backdrop */}
              <motion.div
                animate={{
                  backgroundColor: stages[activeStage].glowColor,
                  boxShadow: `0 0 100px 30px ${stages[activeStage].glowColor}`,
                }}
                transition={{ duration: 0.6 }}
                className="absolute inset-4 -z-10 rounded-full blur-3xl"
              />

              {/* Decorative Orbits rotating slowly */}
              <div className="absolute inset-0 -z-10 animate-spin-slow opacity-60">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="3 6" className="text-border" />
                  <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.15" className="text-border/40" />
                </svg>
              </div>

              {/* Portrait Image with dynamic tilt/scale */}
              <motion.div
                animate={getPortraitStyle(activeStage)}
                transition={{ type: "spring", stiffness: 90, damping: 15 }}
                className="w-full h-full overflow-hidden border border-white/10 shadow-elegant bg-card/40 relative group"
              >
                <img
                  src={portraitImg}
                  alt="Portrait of Sameer Dube"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Floating overlay stage badge */}
                <div className="absolute -bottom-6 -right-6 rounded-2xl bg-gradient-hero p-6 text-primary-foreground shadow-glow">
                  <div className="text-3xl font-extrabold">1+</div>
                  <div className="text-[10px] uppercase tracking-widest font-semibold opacity-90">Years crafting</div>
                </div>
              </motion.div>

              {/* Interactive badge floating in relative to active stage */}
              <div className="absolute -top-6 -left-6 md:-left-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.8 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={`flex items-center gap-3 rounded-2xl border border-white/10 bg-card/85 backdrop-blur-xl p-4 shadow-elegant max-w-[280px]`}
                  >
                    <div className={`p-3 rounded-xl border ${stages[activeStage].colorClass}`}>
                      {stages[activeStage].icon}
                    </div>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground block">
                        {stages[activeStage].subtitle}
                      </span>
                      <h4 className="text-sm font-extrabold text-foreground tracking-tight mt-0.5">
                        {stages[activeStage].role}
                      </h4>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>

          {/* Scrolling Story Cards (Right Column) */}
          <div className="space-y-20 lg:space-y-0 py-8 lg:py-24">
            
            {/* Stage 01: Project Manager */}
            <motion.div
              onViewportEnter={() => setActiveStage(0)}
              viewport={{ amount: 0.55 }}
              className="min-h-[50vh] lg:min-h-[80vh] flex flex-col justify-center"
            >
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-primary font-bold">
                  01 — Stage One
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                  A project manager's <br />
                  <span className="text-gradient">perspective.</span>
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-2">
                  I approach web development with a structural, delivery-focused mindset. By aligning business objectives, defining clear milestones, and maintaining strict timelines, I ensure projects run smoothly from discovery to deployment.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 pt-6">
                  {stages[0].details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/30 p-4 transition-colors hover:border-primary/20">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium text-foreground">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stage 02: Engineer */}
            <motion.div
              onViewportEnter={() => setActiveStage(1)}
              viewport={{ amount: 0.55 }}
              className="min-h-[50vh] lg:min-h-[80vh] flex flex-col justify-center"
            >
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-accent-cyan font-bold">
                  02 — Stage Two
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                  A developer's <br />
                  <span className="text-gradient">mindset.</span>
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-2">
                  Writing clean, semantic, and efficient code is at the core of my workflow. I construct interactive, responsive web applications using React, TypeScript, and modern styling solutions. Performance and usability are never optional.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 pt-6">
                  {stages[1].details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/30 p-4 transition-colors hover:border-accent-cyan/20">
                      <div className="h-2 w-2 rounded-full bg-accent-cyan" />
                      <span className="text-sm font-medium text-foreground">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stage 03: Designer */}
            <motion.div
              onViewportEnter={() => setActiveStage(2)}
              viewport={{ amount: 0.55 }}
              className="min-h-[50vh] lg:min-h-[80vh] flex flex-col justify-center"
            >
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-widest text-accent-pink font-bold">
                  03 — Stage Three
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                  Crafting cohesive <br />
                  <span className="text-gradient">design systems.</span>
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed pt-2">
                  Interfaces must reduce cognitive load while staying delightful. I curate typography systems, harmonious HSL palettes, and refined micro-animations that make digital products feel elegant, polished, and intuitive.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 pt-6">
                  {stages[2].details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/30 p-4 transition-colors hover:border-accent-pink/20">
                      <div className="h-2 w-2 rounded-full bg-accent-pink" />
                      <span className="text-sm font-medium text-foreground">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

    </div>
  );
}
