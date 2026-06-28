import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

export function ParallaxTicker() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.12
  });

  // Scale scroll progress into horizontal translations (opposite directions)
  const x1 = useTransform(smoothProgress, [0, 1], ["0%", "-25%"]);
  const x2 = useTransform(smoothProgress, [0, 1], ["-25%", "0%"]);

  return (
    <div 
      ref={ref} 
      className="relative overflow-hidden py-16 border-y border-border/30 bg-card/10 backdrop-blur-sm"
    >
      <div className="flex flex-col gap-6 select-none pointer-events-none">
        {/* Row 1: Leftward Scroll */}
        <motion.div 
          style={{ x: x1 }} 
          className="flex whitespace-nowrap gap-12 text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter text-muted-foreground/10"
        >
          <span>Designing Calm Interfaces · Crafting Clean Code · Designing Calm Interfaces · Crafting Clean Code</span>
        </motion.div>
        
        {/* Row 2: Rightward Scroll */}
        <motion.div 
          style={{ x: x2 }} 
          className="flex whitespace-nowrap gap-12 text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-tighter text-primary/10"
        >
          <span>Requirements to Launch · Scalable Systems · Requirements to Launch · Scalable Systems</span>
        </motion.div>
      </div>
    </div>
  );
}
