import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

interface PixelTransitionImageProps {
  src: string;
  alt: string;
  description: string;
}

export function PixelTransitionImage({ src, alt, description }: PixelTransitionImageProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showText, setShowText] = useState(false);

  const gridSize = 10; // 10x10 block grid
  const totalCells = gridSize * gridSize;

  useEffect(() => {
    setIsTransitioning(true);
    
    // Swap the content layer exactly when the block grid fully sweeps/covers the image
    const swapTimer = setTimeout(() => {
      setShowText(isHovered);
    }, 320);

    // Stop transitioning and unmount the block grid overlay when animation completes
    const endTimer = setTimeout(() => {
      setIsTransitioning(false);
    }, 650);

    return () => {
      clearTimeout(swapTimer);
      clearTimeout(endTimer);
    };
  }, [isHovered]);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full aspect-[4/5] max-w-[340px] md:max-w-[380px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-card shadow-elegant cursor-pointer group select-none"
    >
      {/* Visual Content Layer */}
      <div className="absolute inset-0 w-full h-full flex items-center justify-center">
        {!showText ? (
          <div className="relative w-full h-full">
            <img
              src={src}
              alt={alt}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Interactive hint tag */}
            <div className="absolute bottom-6 right-6 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-widest text-white/90 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-0">
              <Sparkles className="h-3 w-3 text-primary animate-pulse" />
              Hover me
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col justify-center items-center p-8 bg-gradient-to-br from-card to-background text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-3">About Me</span>
            <p className="text-[14px] sm:text-base leading-relaxed text-white/90 font-medium tracking-wide">
              {description}
            </p>
          </div>
        )}
      </div>

      {/* Grid of pixel divs that scale up and down diagonally to hide the swap */}
      {isTransitioning && (
        <div className="absolute inset-0 w-full h-full grid grid-cols-10 grid-rows-10 pointer-events-none z-20">
          {Array.from({ length: totalCells }).map((_, idx) => {
            const row = Math.floor(idx / gridSize);
            const col = idx % gridSize;
            
            // Sweep effect from top-left to bottom-right
            const diagonalIndex = row + col;
            const delay = diagonalIndex * 0.022;

            return (
              <motion.div
                key={idx}
                initial={{ scale: 0 }}
                animate={{
                  scale: [0, 1.15, 1.15, 0],
                }}
                transition={{
                  duration: 0.55,
                  times: [0, 0.45, 0.55, 1],
                  delay: delay,
                  ease: "easeInOut",
                }}
                className="bg-background border-[0.2px] border-white/5"
                style={{
                  width: "100%",
                  height: "100%",
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
