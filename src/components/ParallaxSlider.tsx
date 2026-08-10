import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  tag: string;
  height?: "short" | "medium" | "tall";
}

interface ParallaxSliderProps {
  items: ProjectItem[];
}

export function ParallaxSlider({ items }: ParallaxSliderProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [xRange, setXRange] = useState(0);
  const [sectionHeight, setSectionHeight] = useState("300vh");

  useEffect(() => {
    const updateXRange = () => {
      if (containerRef.current) {
        const scrollWidth = containerRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        // The maximum distance we can scroll left is the total width minus the viewport width
        // Add a bit of padding (e.g., 64px) so the last card doesn't touch the edge exactly
        const maxScroll = scrollWidth - viewportWidth + 64;
        setXRange(-maxScroll);
        
        // Make the section height equal to 100vh plus the exact distance we need to scroll horizontally.
        // This ensures a 1:1 natural scroll ratio (1px down = 1px left).
        setSectionHeight(`calc(100vh + ${maxScroll}px)`);
      }
    };

    updateXRange();
    // Use a small delay for initial render to ensure images/fonts are loaded
    const timeoutId = setTimeout(updateXRange, 100);
    window.addEventListener("resize", updateXRange);
    
    return () => {
      window.removeEventListener("resize", updateXRange);
      clearTimeout(timeoutId);
    };
  }, [items]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  // Adding a spring makes the scroll tied horizontal movement incredibly smooth
  const smoothProgress = useSpring(scrollYProgress, { 
    damping: 20, 
    stiffness: 100, 
    mass: 0.2 
  });
  
  const x = useTransform(smoothProgress, [0, 1], [0, xRange]);

  return (
    <section ref={targetRef} className="relative bg-[#112a23] text-[#e8eee3]" style={{ height: sectionHeight }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden pt-32 pb-12 md:pt-40 md:pb-24">
        
        {/* Header Content */}
        <div className="w-full px-6 md:px-12 mb-6 md:mb-12 flex items-end justify-between shrink-0">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight">
            Things I've made <span className="text-[#849a90]">recently.</span>
          </h2>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm text-[#849a90] hover:text-white transition-colors">
            Full archive <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Scroll Track */}
        <div className="overflow-visible">
          <motion.div ref={containerRef} style={{ x }} className="flex gap-6 px-6 md:px-12 w-max items-center">
            {items.map((item, idx) => (
              <Card key={idx} item={item} />
            ))}
          </motion.div>
        </div>
        
        {/* Mobile Link (visible only on small screens) */}
        <div className="md:hidden w-full px-6 mt-8 shrink-0">
           <a href="#" className="inline-flex items-center gap-2 text-sm text-[#849a90] hover:text-white transition-colors">
            Full archive <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Card({ item }: { item: ProjectItem }) {
  return (
    <div className="group relative shrink-0 overflow-hidden rounded-3xl bg-[#0a1a15] border border-white/5 shadow-2xl w-[85vw] sm:w-[65vw] md:w-[55vw] lg:w-[800px] h-[55vh] min-h-[350px] max-h-[600px]">
      {/* Tag */}
      <div className="absolute top-6 left-6 z-20">
        <span className="inline-block rounded-full bg-black/40 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white border border-white/10 shadow-lg">
          {item.tag}
        </span>
      </div>
      
      {/* Image with subtle hover zoom */}
      <motion.div className="absolute inset-0 w-full h-full">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Gradient overlay to ensure text readability on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </motion.div>
      
      {/* Project details on hover (optional) */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10 pointer-events-none">
        <h3 className="text-3xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out">{item.title}</h3>
        <p className="text-white/80 line-clamp-2 text-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 ease-out">{item.description}</p>
      </div>
    </div>
  );
}
