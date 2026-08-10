import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

interface HelixScrollItem {
  title: string;
  category: string;
  image: any;
}

interface HelixScrollProps {
  items: HelixScrollItem[];
}

export function HelixScroll({ items }: HelixScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Use a spring for smoother rotation and movement
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const radius = 350; // Tighter radius for closer images
  const ySpacing = 120; // Tighter vertical space
  const itemsPerRotation = 5;

  const totalItems = items.length;
  // Dynamic total rotation
  const totalRotation = (totalItems / itemsPerRotation) * 360;
  // Dynamic total vertical distance
  const totalY = totalItems * ySpacing;
  const halfY = totalY / 2;

  // We'll rotate the entire scene
  const sceneRotateY = useTransform(smoothProgress, [0, 1], [0, totalRotation]);
  
  // Move from +halfY to -halfY to center the scroll
  const sceneY = useTransform(smoothProgress, [0, 1], [halfY, -halfY]);
  
  return (
    <div ref={containerRef} className="relative w-full bg-black h-[300vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center [perspective:1000px]">
        {/* Scene Container */}
        <motion.div
          style={{
            rotateY: sceneRotateY,
            y: sceneY,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {items.map((item, i) => {
            const totalItems = items.length;
            // Distribute items evenly around the helix.
            const theta = (i / itemsPerRotation) * 360; 
            
            // Y position along the helix
            const itemY = (i - totalItems / 2) * ySpacing;
            
            // X and Z position based on theta and radius
            const radian = (theta * Math.PI) / 180;
            const x = Math.sin(radian) * radius;
            const z = Math.cos(radian) * radius;

            return (
              <motion.div
                key={i}
                className="absolute w-[60vw] sm:w-[45vw] md:w-72 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-card border border-white/10 group"
                style={{
                  x,
                  y: itemY,
                  z,
                  // Rotate the image to face outward from the center
                  rotateY: theta,
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="w-full h-full relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end">
                    <span className="text-primary text-xs font-semibold uppercase tracking-wider mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Overlay instruction */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-sm flex flex-col items-center gap-2 pointer-events-none">
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            ↓
          </motion.div>
        </div>
      </div>
    </div>
  );
}
