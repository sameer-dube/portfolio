import { useState } from "react";
import { motion } from "motion/react";

interface GalleryItem {
  title: string;
  image: string;
  category: string;
}

export function CircularGallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState(0);
  const radius = 280;
  const cardWidth = 192;  // w-48
  const cardHeight = 256; // h-64

  return (
    <div className="relative mx-auto flex h-[900px] w-full max-w-5xl items-center justify-center py-10">
      <motion.div
        animate={{ rotate: -(360 / items.length) * active }}
        transition={{ type: "spring", stiffness: 50, damping: 18, mass: 0.2 }}
        className="relative h-full w-full"
      >
        {items.map((item, i) => {
          const angle = (360 / items.length) * i - 90;
          const x = Math.cos((angle * Math.PI) / 180) * radius;
          const y = Math.sin((angle * Math.PI) / 180) * radius;
          const isActive = active === i;

          return (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                x: x - (cardWidth / 2), 
                y: y - (cardHeight / 2),
                rotate: (360 / items.length) * active,
                scale: isActive ? 1.25 : 0.85,
                opacity: 1,
              }}
              transition={{ type: "spring", stiffness: 55, damping: 18 }}
              className={`absolute left-1/2 top-1/2 w-48 h-64 overflow-hidden rounded-[2rem] border shadow-elegant cursor-pointer group transition-colors duration-300 ${
                isActive 
                  ? "border-primary/50 shadow-glow" 
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div 
                className={`absolute inset-0 transition-colors duration-300 pointer-events-none ${
                  isActive ? "bg-black/10" : "bg-black/40 group-hover:bg-black/20"
                }`} 
              />
            </motion.button>
          );
        })}
      </motion.div>

      {/* Central Information Hub */}
      <motion.div
        key={active}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 m-auto flex h-64 w-64 flex-col items-center justify-center rounded-full bg-gradient-card p-6 text-center backdrop-blur-xl shadow-glow border border-white/10 pointer-events-none"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-primary">{items[active].category}</span>
        <h3 className="mt-2 text-xl font-black text-white tracking-tight leading-tight">{items[active].title}</h3>
      </motion.div>
    </div>
  );
}